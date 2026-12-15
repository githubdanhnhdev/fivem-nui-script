(() => {
  const isActiveCheat = true;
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
      let microPauseUntil = 0;
      let virtualY = 315 + randInt(-10, 10);
      const startedAt = performance.now();

      function moveStep(now) {
        simRafId = null;
        if (!isActiveCheat || !isLockpickOpen) return;
        if (typeof gameOver !== "undefined" && gameOver) return;

        if (now < microPauseUntil) {
          simRafId = requestAnimationFrame(moveStep);
          return;
        }

        const curRot = typeof pinRot !== "undefined" ? pinRot : 0;
        const goal = phase === "sweep" ? sweepTarget : goalAngle;
        const diff = goal - curRot;

        if (Math.abs(diff) <= 0.9) {
          if (phase === "sweep") {
            phase = "settle";
            scheduleTimer(() => {
              if (!isActiveCheat || !isLockpickOpen) return;
              simRafId = requestAnimationFrame(moveStep);
            }, randInt(55, 115));
            return;
          }
          onArrived();
          return;
        }

        if (performance.now() - startedAt > 2800) {
          onArrived();
          return;
        }

        if (phase === "sweep" && Math.abs(diff) > 18 && Math.random() < 0.05) {
          microPauseUntil = now + randInt(35, 75);
          simRafId = requestAnimationFrame(moveStep);
          return;
        }

        const maxDegPerFrame = phase === "sweep" ? 4.8 : 2.1;
        const jitter = 0.8 + Math.random() * 0.4;
        const stepDeg =
          Math.sign(diff) *
          Math.min(
            Math.abs(diff),
            Math.max(0.65, Math.abs(diff) * 0.2 * jitter, maxDegPerFrame * 0.4),
          );
        virtualX += stepDeg * smoothing;
        virtualY += (Math.random() - 0.5) * 3.5;
        dispatchMouseMove(virtualX, Math.round(virtualY));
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

    // Build realistic exploratory probes (may test opposite side briefly, then zero in)
    const health = typeof pinHealth !== "undefined" ? pinHealth : 100;
    const probes = [];
    if (health >= 80 && Math.random() < 0.58) {
      const oppSign = solve >= 0 ? -1 : 1;
      const oppAngle = Math.max(-80, Math.min(80, oppSign * randInt(24, 52)));
      probes.push({ angle: oppAngle, holdMin: 65, holdMax: 105 });
    }
    if (health >= 70 && Math.random() < 0.82) {
      const nearSign = Math.random() < 0.5 ? 1 : -1;
      const nearAngle = Math.max(-84, Math.min(84, solve + nearSign * randInt(16, 28)));
      probes.push({ angle: nearAngle, holdMin: 120, holdMax: 185 });
    }

    const finalTarget = Math.max(-89, Math.min(89, solve + (Math.random() * 2.6 - 1.3)));

    function runProbe(idx) {
      if (!isActiveCheat || !isLockpickOpen) return;
      if (typeof gameOver !== "undefined" && gameOver) return;
      if (idx >= probes.length || (typeof pinHealth !== "undefined" && pinHealth <= 55)) {
        sweepToAngle(finalTarget, true, () => {
          scheduleTimer(holdDToUnlock, randInt(115, 210));
        });
        return;
      }

      const p = probes[idx];
      sweepToAngle(p.angle, true, () => {
        scheduleTimer(() => {
          if (!isActiveCheat || !isLockpickOpen) return;
          if (typeof gameOver !== "undefined" && gameOver) return;
          holdingD = true;
          dispatchBodyKey("keydown", "d", "KeyD", 68);
          scheduleTimer(() => {
            if (holdingD) {
              holdingD = false;
              dispatchBodyKey("keyup", "d", "KeyD", 68);
            }
            scheduleTimer(() => runProbe(idx + 1), randInt(165, 265));
          }, randInt(p.holdMin, p.holdMax));
        }, randInt(85, 150));
      });
    }

    runProbe(0);
  }, reactMs);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  if (data.action === "ui") {
    isLockpickOpen = Boolean(data.toggle);
    if (isLockpickOpen) {
      cheatMain();
    } else {
      clearLockpickSimulation();
    }
  }
});
})();
