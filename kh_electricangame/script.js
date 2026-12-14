let isActiveCheat = false;
let isTaskOpen = false;
let simRafId = null;
let simDelayTimer = null;
let taskOpenedAt = 0;
let lastClickedNum = 0;

function clearTaskSimulation() {
  if (simRafId !== null) {
    cancelAnimationFrame(simRafId);
    simRafId = null;
  }
  if (simDelayTimer) {
    clearTimeout(simDelayTimer);
    simDelayTimer = null;
  }
}

function runDistributorLoop() {
  simRafId = null;
  if (!isActiveCheat || !isTaskOpen) return;

  const currentNum =
    typeof distributorNumber !== "undefined" ? distributorNumber : 0;
  if (currentNum >= 4) {
    isTaskOpen = false;
    return;
  }

  const activeBlock = document.querySelector(
    ".distributor__block.distributor__block_active",
  );
  if (
    activeBlock &&
    activeBlock.classList.contains("distributor__block_set") &&
    lastClickedNum !== currentNum &&
    !simDelayTimer
  ) {
    const elapsed = performance.now() - taskOpenedAt;
    // Respect MinRepairTimeSeconds = 4 (4000ms = >=2700ms play + 1500ms EndTask modal)
    const canFinishBlock3 = currentNum < 3 || elapsed >= 2700;
    if (canFinishBlock3) {
      const jitterMs = Math.floor(Math.random() * 15) + 6;
      simDelayTimer = setTimeout(() => {
        simDelayTimer = null;
        if (!isActiveCheat || !isTaskOpen) return;
        const blockNow = document.querySelector(
          ".distributor__block.distributor__block_active",
        );
        if (!blockNow || !blockNow.classList.contains("distributor__block_set")) {
          return;
        }
        const btn = blockNow.querySelector(".distributor__btn");
        if (btn && !btn.disabled) {
          lastClickedNum = currentNum;
          btn.click();
          if (currentNum >= 3) {
            isTaskOpen = false;
            return;
          }
        }
      }, jitterMs);
    }
  }

  if (isTaskOpen) {
    simRafId = requestAnimationFrame(runDistributorLoop);
  }
}

function cheatMain(toggle) {
  clearTaskSimulation();
  isTaskOpen = Boolean(toggle);
  if (!isActiveCheat || !isTaskOpen) return;

  taskOpenedAt = performance.now();
  lastClickedNum = 0;
  simDelayTimer = setTimeout(() => {
    simDelayTimer = null;
    if (isActiveCheat && isTaskOpen) {
      simRafId = requestAnimationFrame(runDistributorLoop);
    }
  }, 180);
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
        clearTaskSimulation();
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
