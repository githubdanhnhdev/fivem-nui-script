let isActiveCheat = false;
let fishStartTimer = null;
let fishHideTimer = null;
let fishRafId = null;
let isGameOpen = false;
let sessionResultSent = false;
let heldKey = null;
let lastFishCx = null;
let prevFishDir = 0;
let humanReactUntil = 0;
let minKeyHoldUntil = 0;
let fishTargetBias = 0;
let nextBiasAt = 0;

const rawFetch = window.fetch.bind(window);

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "kh_fishgame";
}

function dispatchFishKey(type, key) {
  const code = key === "q" ? "KeyQ" : "KeyE";
  const keyCode = key === "q" ? 81 : 69;
  const ev = new KeyboardEvent(type, {
    key,
    code,
    keyCode,
    which: keyCode,
    bubbles: true,
    cancelable: true,
  });
  document.dispatchEvent(ev);
}

function setHeldKey(nextKey) {
  if (heldKey === nextKey) return;
  if (heldKey) {
    dispatchFishKey("keyup", heldKey);
  }
  heldKey = nextKey;
  if (heldKey) {
    dispatchFishKey("keydown", heldKey);
  }
}

function notifyFishingState(state, active, extra = {}) {
  window.parent.postMessage(
    {
      auth: "cheat",
      action: "cheat-fishing-state",
      transient: true,
      to: "ox_inventory",
      from: "kh_fishgame",
      state,
      active,
      ...extra,
    },
    "*",
  );
}

function clearFishTimers() {
  if (fishStartTimer) {
    clearTimeout(fishStartTimer);
    fishStartTimer = null;
  }
  if (fishHideTimer) {
    clearTimeout(fishHideTimer);
    fishHideTimer = null;
  }
  if (fishRafId !== null) {
    cancelAnimationFrame(fishRafId);
    fishRafId = null;
  }
  setHeldKey(null);
}

function finishFishGameWin() {
  if (!isGameOpen || sessionResultSent) return;
  sessionResultSent = true;
  isGameOpen = false;
  clearFishTimers();

  rawFetch(`https://${getResourceNameSafe()}/gameResult`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify(true),
  }).catch(() => {});

  notifyFishingState("minigame_done", false, { success: true });

  const fishGameWrapper = document.querySelector(".fishgame-wrapper");
  if (fishGameWrapper) {
    fishGameWrapper.classList.add("exit");
    fishHideTimer = setTimeout(() => {
      fishHideTimer = null;
      fishGameWrapper.style.display = "none";
    }, 700);
  }
}

function trackFishLoop(now) {
  fishRafId = null;
  if (!isActiveCheat || !isGameOpen || sessionResultSent) {
    setHeldKey(null);
    return;
  }

  const ts = now || performance.now();
  if (ts >= nextBiasAt) {
    // Slightly imperfect center aim so box drifts naturally instead of pixel-locking
    fishTargetBias = (Math.random() * 2 - 1) * 14;
    nextBiasAt = ts + 450 + Math.random() * 500;
  }

  const fish = document.querySelector(".fish");
  const box = document.querySelector(".moving-box");
  if (fish && box) {
    const fishRect = fish.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    if (fishRect.width > 0 && boxRect.width > 0) {
      const fishCx = fishRect.left + fishRect.width / 2;
      const boxCx = boxRect.left + boxRect.width / 2;
      const vx = lastFishCx === null ? 0 : fishCx - lastFishCx;
      lastFishCx = fishCx;

      const curDir = Math.abs(vx) > 0.6 ? Math.sign(vx) : prevFishDir;
      if (prevFishDir !== 0 && curDir !== 0 && curDir !== prevFishDir) {
        humanReactUntil = Math.max(humanReactUntil, ts + 95 + Math.random() * 80);
      }
      if (curDir !== 0) prevFishDir = curDir;

      const diff = (fishCx + fishTargetBias) - boxCx;

      if (ts >= minKeyHoldUntil && ts >= humanReactUntil) {
        if (heldKey === "e") {
          if (diff <= 5) {
            setHeldKey(null);
            humanReactUntil = ts + 35 + Math.random() * 55;
          }
        } else if (heldKey === "q") {
          if (diff >= -5) {
            setHeldKey(null);
            humanReactUntil = ts + 35 + Math.random() * 55;
          }
        } else {
          if (diff > 15) {
            setHeldKey("e");
            minKeyHoldUntil = ts + 65 + Math.random() * 45;
          } else if (diff < -15) {
            setHeldKey("q");
            minKeyHoldUntil = ts + 65 + Math.random() * 45;
          }
        }
      }
    }
  }

  fishRafId = requestAnimationFrame(trackFishLoop);
}

function scheduleFishSimulation() {
  if (!isActiveCheat || !isGameOpen || sessionResultSent || fishStartTimer || fishRafId !== null) {
    return;
  }
  lastFishCx = null;
  prevFishDir = 0;
  humanReactUntil = 0;
  minKeyHoldUntil = 0;
  fishTargetBias = 0;
  nextBiasAt = 0;
  const delay = Math.floor(Math.random() * 170) + 230;
  fishStartTimer = setTimeout(() => {
    fishStartTimer = null;
    if (isActiveCheat && isGameOpen && !sessionResultSent) {
      fishRafId = requestAnimationFrame(trackFishLoop);
    }
  }, delay);
}

if (!window.__khFishFetchHooked) {
  window.__khFishFetchHooked = true;
  window.fetch = function (url, options, ...rest) {
    if (typeof url === "string" && url.includes("/gameResult")) {
      if (sessionResultSent) {
        return Promise.resolve(new Response("ok"));
      }
      if (isActiveCheat && options?.body === "false") {
        finishFishGameWin();
        return Promise.resolve(new Response("ok"));
      }
      sessionResultSent = true;
      isGameOpen = false;
      clearFishTimers();
      notifyFishingState("minigame_done", false, {
        success: options?.body !== "false",
      });
    }
    return rawFetch(url, options, ...rest);
  };
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "showGame":
      clearFishTimers();
      isGameOpen = true;
      sessionResultSent = false;
      notifyFishingState("minigame", true);
      scheduleFishSimulation();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_fishgame] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        if (fishStartTimer) {
          clearTimeout(fishStartTimer);
          fishStartTimer = null;
        }
        if (fishRafId !== null) {
          cancelAnimationFrame(fishRafId);
          fishRafId = null;
        }
        setHeldKey(null);
      } else {
        scheduleFishSimulation();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_fishgame",
  },
  "*",
);
