var isActiveCheat = false;

function cheatMain() {
  if (!isActiveCheat) return;

  setTimeout(() => {
    if (cylRotationInterval) {
      clearInterval(cylRotationInterval);
    }
    unlock();
  }, 1000);
}

window.addEventListener("message", function (event) {
  switch (event.data.action) {
    case "ui":
      if (event.data.toggle) {
        cheatMain();
      }
      break;
    case "cheat-action":
      isActiveCheat = event.data.value;
      console.log(`[kh_lockpick] Active ${isActiveCheat ? "âœ…" : "âŒ"}`);
      break;
  }
});