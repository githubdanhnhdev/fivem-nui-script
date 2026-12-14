let isActiveCheat = false;
let isLockpickOpen = false;
let simRafId = null;
let simTimers = [];
let holdingD = false;

function dispatchBodyKey(type, key, code, keyCode) {
  const ev = new KeyboardEvent(type, {
    key,
    code,
    keyCode,
    which: keyCode,
    bubbles: true,
    cancelable: true,
  });
  if (ev.keyCode !== keyCode) {
    Object.defineProperty(ev, "keyCode", { get: () => keyCode });
    Object.defineProperty(ev, "which", { get: () => keyCode });
  }
  document.body.dispatchEvent(ev);
}

function dispatchMouseMove(clientX, clientY = 320) {
  document.body.dispatchEvent(
    new MouseEvent("mousemove", {
      clientX,
      clientY,
      bubbles: true,
      cancelable: true,
    }),
  );
}

function clearLockpickSimulation() {
  for (const id of simTimers) {
    clearTimeout(id);
  }
  simTimers = [];
  if (simRafId !== null) {
    cancelAnimationFrame(simRafId);
    simRafId = null;
  }
  if (holdingD) {
    holdingD = false;
    dispatchBodyKey("keyup", "d", "KeyD", 68);
  }
}

function scheduleTimer(fn, ms) {
  const id = setTimeout(() => {
    simTimers = simTimers.filter((t) => t !== id);
    fn();
  }, ms);
  simTimers.push(id);
}

function cheatMain() {
  clearLockpickSimulation();
  if (!isActiveCheat || !isLockpickOpen) return;

  const reactMs = Math.floor(Math.random() * 180) + 220;
  scheduleTimer(() => {
    if (!isActiveCheat || !isLockpickOpen) return;
    if (typeof gameOver !== "undefined" && gameOver) return;

    const targetAngle =
      (typeof solveDeg !== "undefined" ? solveDeg : 0) +
      (Math.random() * 2.6 - 1.3);
    const smoothing =
      typeof mouseSmoothing !== "undefined" ? mouseSmoothing : 2;

    // Prime lastMousePos without jumping pinRot
    let virtualX =
      typeof lastMousePos !== "undefined" && lastMousePos ? lastMousePos : 500;
    dispatchMouseMove(virtualX);

    const overshoot =
      Math.abs(targetAngle - (typeof pinRot !== "undefined" ? pinRot : 0)) > 15
        ? (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 6 + 3)
        : 0;
    const sweepTarget = Math.max(-90, Math.min(90, targetAngle + overshoot));
    let phase = overshoot !== 0 ? "sweep" : "settle";
    const startedAt = performance.now();

    function moveStep() {
      simRafId = null;
      if (!isActiveCheat || !isLockpickOpen) return;
      if (typeof gameOver !== "undefined" && gameOver) return;

      const curRot = typeof pinRot !== "undefined" ? pinRot : 0;
      const goal = phase === "sweep" ? sweepTarget : targetAngle;
      const diff = goal - curRot;

      if (Math.abs(diff) <= 0.9) {
        if (phase === "sweep") {
          phase = "settle";
          simRafId = requestAnimationFrame(moveStep);
          return;
        }
        // Pause briefly after aligning pick, then push cylinder with 'd'
        scheduleTimer(() => {
          if (!isActiveCheat || !isLockpickOpen) return;
          if (typeof gameOver !== "undefined" && gameOver) return;
          holdingD = true;
          dispatchBodyKey("keydown", "d", "KeyD", 68);

          const watchKeyRelease = () => {
            simRafId = null;
            if (!holdingD) return;
            if (!isActiveCheat || !isLockpickOpen || (typeof gameOver !== "undefined" && gameOver)) {
              holdingD = false;
              dispatchBodyKey("keyup", "d", "KeyD", 68);
              return;
            }
            simRafId = requestAnimationFrame(watchKeyRelease);
          };
          simRafId = requestAnimationFrame(watchKeyRelease);
        }, Math.floor(Math.random() * 100) + 110);
        return;
      }

      if (performance.now() - startedAt > 2500) return;
      const maxDegPerFrame = phase === "sweep" ? 5.5 : 2.6;
      const stepDeg =
        Math.sign(diff) * Math.min(Math.abs(diff), Math.max(0.8, Math.abs(diff) * 0.24, maxDegPerFrame * 0.45));
      virtualX += stepDeg * smoothing;
      dispatchMouseMove(virtualX);
      simRafId = requestAnimationFrame(moveStep);
    }

    simRafId = requestAnimationFrame(moveStep);
  }, reactMs);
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
        clearLockpickSimulation();
      }
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_lockpick] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearLockpickSimulation();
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
