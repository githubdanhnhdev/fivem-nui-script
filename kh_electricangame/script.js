let isActiveCheat = false;

function cheatMain(toggle) {
  if (!isActiveCheat) return;

  if (toggle) {
    this.setTimeout(() => {
      EndTask(true);
    }, 2000);
  }
}

window.addEventListener("message", function (event) {
  switch (event.data.action) {
    case "ui":
      cheatMain(event.data.toggle);
      break;
    case "cheat-action":
      isActiveCheat = event.data.value;
      console.log(`[kh_electricangame] active ${isActiveCheat ? "âœ…" : "âŒ"}`);
      break;
  }
});