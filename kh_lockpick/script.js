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

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cheatMain() {
  clearLockpickSimulation();
  if (!isActiveCheat || !isLockpickOpen) return;

  const reactMs = randInt(230, 410);
  scheduleTimer(() => {
    if (!isActiveCheat || !isLockpickOpen) return;
    if (typeof gameOver !== "undefined" && gameOver) return;

    const solve = typeof solveDeg !== "undefined" ? solveDeg : 0;
    const smoothing =
      typeof mouseSmoothing !== "undefined" ? mouseSmoothing : 2;
    let virtualX =
      typeof lastMousePos !== "undefined" && lastMousePos ? lastMousePos : 500;
    dispatchMouseMove(virtualX);

    function sweepToAngle(goalAngle, allowOvershoot, onArrived) {
      const cur0 = typeof pinRot !== "undefined" ? pinRot : 0;
      const overshoot =
        allowOvershoot && Math.abs(goalAngle - cur0) > 14
          ? (Math.random() < 0.5 ? -1 : 1) * (Math.random() * 7 + 3)
          : 0;
      const sweepTarget = Math.max(-88, Math.min(88, goalAngle + overshoot));
      let phase = overshoot !== 0 ? "sweep" : "settle";
      const startedAt = performance.now();

      function moveStep() {
        simRafId = null;
        if (!isActiveCheat || !isLockpickOpen) return;
        if (typeof gameOver !== "undefined" && gameOver) return;

        const curRot = typeof pinRot !== "undefined" ? pinRot : 0;
        const goal = phase === "sweep" ? sweepTarget : goalAngle;
        const diff = goal - curRot;

        if (Math.abs(diff) <= 0.9) {
          if (phase === "sweep") {
            phase = "settle";
            scheduleTimer(() => {
              if (!isActiveCheat || !isLockpickOpen) return;
              simRafId = requestAnimationFrame(moveStep);
            }, randInt(35, 80));
            return;
          }
          onArrived();
          return;
        }

        if (performance.now() - startedAt > 2600) {
          onArrived();
          return;
        }
        const maxDegPerFrame = phase === "sweep" ? 5.2 : 2.3;
        const jitter = 0.85 + Math.random() * 0.3;
        const stepDeg =
          Math.sign(diff) *
          Math.min(
            Math.abs(diff),
            Math.max(0.7, Math.abs(diff) * 0.22 * jitter, maxDegPerFrame * 0.42),
          );
        virtualX += stepDeg * smoothing;
        dispatchMouseMove(virtualX, 315 + Math.round((Math.random() - 0.5) * 6));
        simRafId = requestAnimationFrame(moveStep);
      }

      simRafId = requestAnimationFrame(moveStep);
    }

    function holdDToUnlock() {
      if (!isActiveCheat || !isLockpickOpen) return;
      if (typeof gameOver !== "undefined" && gameOver) return;
      holdingD = true;
      dispatchBodyKey("keydown", "d", "KeyD", 68);

      const watchKeyRelease = () => {
        simRafId = null;
        if (!holdingD) return;
        if (
          !isActiveCheat ||
          !isLockpickOpen ||
          (typeof gameOver !== "undefined" && gameOver)
        ) {
          holdingD = false;
          dispatchBodyKey("keyup", "d", "KeyD", 68);
          return;
        }
        simRafId = requestAnimationFrame(watchKeyRelease);
      };
      simRafId = requestAnimationFrame(watchKeyRelease);
    }

    // Build 0-2 realistic exploratory probe angles before settling on solveDeg
    const health = typeof pinHealth !== "undefined" ? pinHealth : 100;
    const probeAngles = [];
    if (health >= 70 && Math.random() < 0.78) {
      const sign1 = solve > 30 ? -1 : solve < -30 ? 1 : Math.random() < 0.5 ? 1 : -1;
      probeAngles.push(Math.max(-85, Math.min(85, solve + sign1 * randInt(19, 34))));
      if (health >= 85 && Math.random() < 0.45) {
        const sign2 = Math.random() < 0.65 ? sign1 : -sign1;
        probeAngles.push(Math.max(-85, Math.min(85, solve + sign2 * randInt(9, 16))));
      }
    }

    const finalTarget = Math.max(-89, Math.min(89, solve + (Math.random() * 2.4 - 1.2)));

    function runProbe(idx) {
      if (!isActiveCheat || !isLockpickOpen) return;
      if (typeof gameOver !== "undefined" && gameOver) return;
      if (idx >= probeAngles.length || (typeof pinHealth !== "undefined" && pinHealth <= 45)) {
        sweepToAngle(finalTarget, true, () => {
          scheduleTimer(holdDToUnlock, randInt(100, 185));
        });
        return;
      }

      sweepToAngle(probeAngles[idx], true, () => {
        scheduleTimer(() => {
          if (!isActiveCheat || !isLockpickOpen) return;
          if (typeof gameOver !== "undefined" && gameOver) return;
          holdingD = true;
          dispatchBodyKey("keydown", "d", "KeyD", 68);
          // Brief tension check: feel resistance without breaking the pick
          scheduleTimer(() => {
            if (holdingD) {
              holdingD = false;
              dispatchBodyKey("keyup", "d", "KeyD", 68);
            }
            scheduleTimer(() => runProbe(idx + 1), randInt(140, 230));
          }, randInt(95, 145));
        }, randInt(75, 135));
      });
    }

    runProbe(0);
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
