var isActiveCheat = false;

function cheatMain() {
  if (!isActiveCheat) return;

  setTimeout(() => {
    cheatUnlock();
  }, 1000);
}

function cheatUnlock() {
  new Audio("sounds/unlock.mp3").play();
  wrench.classList.remove("shake-small");
  setTimeout(() => {
    wrench.classList.add("rotate");
    setTimeout(() => {
      lockContainer.classList.add("hide");
      $.post("https://t3_lockpick/succeed");
      wrench.classList.remove("rotate");
    }, 1000);
  }, 50);
}

window.addEventListener("message", function (event) {
  switch (event.data.action) {
    case "startLockpick":
      cheatMain();
      break;
    case "cheat-action":
      isActiveCheat = event.data.value;
      console.log(`[t3_lockpick] Active ${isActiveCheat ? "âœ…" : "âŒ"}`);
      break;
  }
});