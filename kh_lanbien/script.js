let isActiveCheat = false;
let auditionBypassTimer = null;
let auditionFallbackResultTimer = null;
let hookedEndAudition = null;

console.log("[kh_lanbien] Script loaded");

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "kh_lanbien";
}

function clearAuditionBypass() {
  if (auditionBypassTimer) {
    clearTimeout(auditionBypassTimer);
    auditionBypassTimer = null;
  }
  if (auditionFallbackResultTimer) {
    clearTimeout(auditionFallbackResultTimer);
    auditionFallbackResultTimer = null;
  }
}

function tryHookEndAuditionGame() {
  if (
    typeof endAuditionGame === "function" &&
    !endAuditionGame.__cheatHooked
  ) {
    hookedEndAudition = endAuditionGame;
    const wrapped = function (success, rating) {
      if (isActiveCheat) {
        return hookedEndAudition.call(this, true, "perfect");
      }
      return hookedEndAudition.call(this, success, rating);
    };
    wrapped.__cheatHooked = true;
    endAuditionGame = wrapped;
    console.log("[kh_lanbien] endAuditionGame hooked successfully ✅");
  }
}

function completeAuditionWin() {
  tryHookEndAuditionGame();

  if (typeof showAuditionFeedback === "function") {
    showAuditionFeedback("perfect");
  }

  if (typeof endAuditionGame === "function") {
    endAuditionGame(true, "perfect");
    console.log("[kh_lanbien] Bypass executed via endAuditionGame()");
    return;
  }

  if (typeof window.stopAuditionGame === "function") {
    window.stopAuditionGame();
  }

  const ball = document.querySelector(".audition-ball");
  if (ball) {
    ball.classList.remove("fail");
    ball.classList.add("success");
  }

  const feedback = document.getElementById("audition-feedback");
  if (feedback) {
    feedback.className = "audition-feedback perfect show";
    feedback.textContent = "PERFECT";
  }

  auditionFallbackResultTimer = setTimeout(() => {
    auditionFallbackResultTimer = null;
    fetch(`https://${getResourceNameSafe()}/auditionResult`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({ success: true, rating: "perfect" }),
    }).catch(() => {});

    const container = document.getElementById("audition-container");
    if (container) {
      container.classList.remove("visible");
    }
    console.log("[kh_lanbien] Bypass executed via auditionResult fallback");
  }, 800);
}

function scheduleAuditionBypass(config) {
  if (!isActiveCheat) return;
  clearAuditionBypass();

  const speed = Number(config?.speed) || 1.0;
  const ballDuration = 100 / (0.03 * speed);
  const maxSafeDelay = Math.max(200, Math.floor(ballDuration * 0.7));
  const delay = Math.min(maxSafeDelay, Math.floor(Math.random() * 501) + 900);

  console.log(`[kh_lanbien] Scheduling bypass in ${delay}ms`);
  auditionBypassTimer = setTimeout(() => {
    auditionBypassTimer = null;
    if (!isActiveCheat) return;
    completeAuditionWin();
  }, delay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "startAudition":
      tryHookEndAuditionGame();
      scheduleAuditionBypass(data.config);
      break;
    case "endAudition":
    case "forceClose":
      clearAuditionBypass();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_lanbien] Active ${isActiveCheat ? "✅" : "❌"}`);
      tryHookEndAuditionGame();
      if (!isActiveCheat) {
        clearAuditionBypass();
      }
      break;
  }
});

tryHookEndAuditionGame();

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_lanbien",
  },
  "*",
);


function completeAuditionWin() {
  tryHookEndAuditionGame();

  if (typeof showAuditionFeedback === "function") {
    showAuditionFeedback("perfect");
  }

  if (typeof endAuditionGame === "function") {
    endAuditionGame(true, "perfect");
    console.log("[kh_lanbien] Bypass executed via endAuditionGame()");
    return;
  }

  if (typeof window.stopAuditionGame === "function") {
    window.stopAuditionGame();
  }

  const ball = document.querySelector(".audition-ball");
  if (ball) {
    ball.classList.remove("fail");
    ball.classList.add("success");
  }

  const feedback = document.getElementById("audition-feedback");
  if (feedback) {
    feedback.className = "audition-feedback perfect show";
    feedback.textContent = "PERFECT";
  }

  auditionFallbackResultTimer = setTimeout(() => {
    auditionFallbackResultTimer = null;
    fetch(`https://${getResourceNameSafe()}/auditionResult`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({ success: true, rating: "perfect" }),
    }).catch(() => {});

    const container = document.getElementById("audition-container");
    if (container) {
      container.classList.remove("visible");
    }
    console.log("[kh_lanbien] Bypass executed via auditionResult fallback");
  }, 800);
}

function scheduleAuditionBypass(config) {
  if (!isActiveCheat) return;
  clearAuditionBypass();

  const speed = Number(config?.speed) || 1.0;
  const ballDuration = 100 / (0.03 * speed);
  const maxSafeDelay = Math.max(200, Math.floor(ballDuration * 0.7));
  const delay = Math.min(maxSafeDelay, Math.floor(Math.random() * 501) + 900);

  console.log(`[kh_lanbien] Scheduling bypass in ${delay}ms`);
  auditionBypassTimer = setTimeout(() => {
    auditionBypassTimer = null;
    if (!isActiveCheat) return;
    completeAuditionWin();
  }, delay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "startAudition":
      tryHookEndAuditionGame();
      scheduleAuditionBypass(data.config);
      break;
    case "endAudition":
    case "forceClose":
      clearAuditionBypass();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_lanbien] Active ${isActiveCheat ? "✅" : "❌"}`);
      tryHookEndAuditionGame();
      if (!isActiveCheat) {
        clearAuditionBypass();
      }
      break;
  }
});

tryHookEndAuditionGame();

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_lanbien",
  },
  "*",
);