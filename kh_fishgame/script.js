let isActiveCheat = false;
let fishStartTimer = null;
let fishHideTimer = null;
let fishRafId = null;
let isGameOpen = false;
let sessionResultSent = false;
let heldKey = null;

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

function trackFishLoop() {
  fishRafId = null;
  if (!isActiveCheat || !isGameOpen || sessionResultSent) {
    setHeldKey(null);
    return;
  }

  const fish = document.querySelector(".fish");
  const box = document.querySelector(".moving-box");
  if (fish && box) {
    const fishRect = fish.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    if (fishRect.width > 0 && boxRect.width > 0) {
      const fishCx = fishRect.left + fishRect.width / 2;
      const boxCx = boxRect.left + boxRect.width / 2;
      const diff = fishCx - boxCx;

      if (heldKey === "e") {
        if (diff <= 4) setHeldKey(null);
      } else if (heldKey === "q") {
        if (diff >= -4) setHeldKey(null);
      } else {
        if (diff > 12) setHeldKey("e");
        else if (diff < -12) setHeldKey("q");
      }
    }
  }

  fishRafId = requestAnimationFrame(trackFishLoop);
}

function scheduleFishSimulation() {
  if (!isActiveCheat || !isGameOpen || sessionResultSent || fishStartTimer || fishRafId !== null) {
    return;
  }
  const delay = Math.floor(Math.random() * 140) + 200;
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
