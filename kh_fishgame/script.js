let isActiveCheat = false;
let fishBypassTimer = null;
let fishHideTimer = null;
let isGameOpen = false;
let sessionResultSent = false;

const rawFetch = window.fetch.bind(window);

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "kh_fishgame";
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
  if (fishBypassTimer) {
    clearTimeout(fishBypassTimer);
    fishBypassTimer = null;
  }
  if (fishHideTimer) {
    clearTimeout(fishHideTimer);
    fishHideTimer = null;
  }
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

function scheduleFishBypass() {
  if (!isActiveCheat || !isGameOpen || sessionResultSent || fishBypassTimer) {
    return;
  }
  const delay = Math.floor(Math.random() * 501) + 900;
  fishBypassTimer = setTimeout(() => {
    fishBypassTimer = null;
    if (isActiveCheat && isGameOpen && !sessionResultSent) {
      finishFishGameWin();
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

document.addEventListener("keyup", (event) => {
  if (!isActiveCheat || !isGameOpen || sessionResultSent) return;
  if (event.key === "e" || event.key === "E") {
    finishFishGameWin();
  }
});

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "showGame":
      clearFishTimers();
      isGameOpen = true;
      sessionResultSent = false;
      notifyFishingState("minigame", true);
      scheduleFishBypass();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_fishgame] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        if (fishBypassTimer) {
          clearTimeout(fishBypassTimer);
          fishBypassTimer = null;
        }
      } else {
        scheduleFishBypass();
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
