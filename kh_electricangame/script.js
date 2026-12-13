let isActiveCheat = false;
let taskTimer = null;
let isTaskOpen = false;

function clearTaskTimer() {
  if (taskTimer) {
    clearTimeout(taskTimer);
    taskTimer = null;
  }
}

function cheatMain(toggle) {
  clearTaskTimer();
  isTaskOpen = Boolean(toggle);
  if (!isActiveCheat || !isTaskOpen) return;

  // kh_thodien checks MinRepairTimeSeconds = 4 (4000ms); EndTask(true) waits 1500ms,
  // so 2700..3700ms + 1500ms = 4200..5200ms total (min + 200..1200ms).
  const delay = Math.floor(Math.random() * 1001) + 2700;
  taskTimer = setTimeout(() => {
    taskTimer = null;
    if (!isActiveCheat || !isTaskOpen) return;
    isTaskOpen = false;
    if (typeof EndTask === "function") {
      EndTask(true);
    }
  }, delay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "ui":
      cheatMain(data.toggle);
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_electricangame] active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearTaskTimer();
      } else if (isTaskOpen) {
        cheatMain(true);
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_electricangame",
  },
  "*",
);
