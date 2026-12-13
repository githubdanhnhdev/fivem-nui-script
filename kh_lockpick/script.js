let isActiveCheat = false;
let lockpickTimer = null;
let isLockpickOpen = false;

function clearLockpickTimer() {
  if (lockpickTimer) {
    clearTimeout(lockpickTimer);
    lockpickTimer = null;
  }
}

function cheatMain() {
  clearLockpickTimer();
  if (!isActiveCheat || !isLockpickOpen) return;

  const delay = Math.floor(Math.random() * 501) + 900;
  lockpickTimer = setTimeout(() => {
    lockpickTimer = null;
    if (!isActiveCheat || !isLockpickOpen) return;
    if (typeof gameOver !== "undefined" && gameOver) return;

    isLockpickOpen = false;
    if (typeof cylRotationInterval !== "undefined" && cylRotationInterval) {
      clearInterval(cylRotationInterval);
    }
    if (typeof unlock === "function") {
      unlock();
    }
  }, delay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "ui":
      isLockpickOpen = Boolean(data.toggle);
      if (isLockpickOpen) {
        cheatMain();
      } else {
        clearLockpickTimer();
      }
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_lockpick] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearLockpickTimer();
      } else if (isLockpickOpen) {
        cheatMain();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_lockpick",
  },
  "*",
);
