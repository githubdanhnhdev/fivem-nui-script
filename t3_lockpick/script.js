(() => {
  const isActiveCheat = true;
  let cheatTimers = [];
let simRafId = null;
let holdingTension = false;

function dispatchDocKey(type, key, code, keyCode) {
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
  document.dispatchEvent(ev);
}

function clearCheatTimers() {
  while (cheatTimers.length > 0) {
    clearTimeout(cheatTimers.pop());
  }
  if (simRafId !== null) {
    cancelAnimationFrame(simRafId);
    simRafId = null;
  }
  if (holdingTension) {
    holdingTension = false;
    dispatchDocKey("keyup", "d", "KeyD", 68);
  }
}

function isLockActive() {
  return (
    typeof lockContainer !== "undefined" &&
    lockContainer &&
    !lockContainer.classList.contains("hide")
  );
}

function scheduleTimer(fn, ms) {
  const id = setTimeout(() => {
    cheatTimers = cheatTimers.filter((t) => t !== id);
    fn();
  }, ms);
  cheatTimers.push(id);
}

function moveHookTo(clientX, clientY) {
  if (typeof lockContainer === "undefined" || !lockContainer) return;
  lockContainer.dispatchEvent(
    new MouseEvent("mousemove", {
      clientX,
      clientY,
      bubbles: true,
      cancelable: true,
    }),
  );
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cheatMain() {
  clearCheatTimers();
  if (!isActiveCheat) return;

  const startDelay = randInt(240, 420);
  scheduleTimer(() => {
    if (!isActiveCheat || !isLockActive()) return;
    if (typeof correctOrder === "undefined" || !Array.isArray(correctOrder) || !correctOrder.length) {
      return;
    }

    const rect = lockContainer.getBoundingClientRect();
    const safeY = rect.top + rect.height * 0.72 + (typeof end !== "undefined" && end ? end.offsetHeight : 30) + 18.5;
    const startFromRight = Math.random() < 0.4;
    let curX = rect.left + rect.width * (startFromRight ? (0.78 + Math.random() * 0.1) : (0.1 + Math.random() * 0.08));
    let curY = safeY;
    moveHookTo(curX, curY);

    // Build human action queue: scan adjacent unpicked pins naturally before landing on each target pin
    const actions = [];
    let probeBudget = Math.min(4, Math.max(2, Math.floor(correctOrder.length * 0.65)));
    let simCurX = curX;

    const getPinX = (id) => {
      const el = document.getElementById(id);
      if (!el) return simCurX;
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    };

    for (let i = 0; i < correctOrder.length; i++) {
      const targetId = correctOrder[i];
      const targetX = getPinX(targetId);

      if (probeBudget > 0 && i < correctOrder.length - 1) {
        const remaining = correctOrder.slice(i + 1).filter((id) => {
          const px = getPinX(id);
          const between =
            (simCurX <= px && px <= targetX) ||
            (targetX <= px && px <= simCurX) ||
            Math.abs(px - targetX) < 120;
          return between;
        });

        const picks = remaining
          .sort((a, b) => Math.abs(getPinX(a) - simCurX) - Math.abs(getPinX(b) - simCurX))
          .slice(0, Math.min(2, probeBudget));

        for (const decoyId of picks) {
          if (Math.random() < 0.72) {
            actions.push({ id: decoyId, isProbe: true });
            simCurX = getPinX(decoyId);
            probeBudget--;
            if (probeBudget <= 0) break;
          }
        }
      }

      actions.push({ id: targetId, isProbe: false });
      simCurX = targetX;
    }

    let actionIdx = 0;
    let stage = "moveX"; // moveX -> liftY -> dropY
    let pauseUntil = performance.now() + randInt(120, 210);
    let wobblePhase = 0;
    let tensionReady = false;

    function tick(now) {
      simRafId = null;
      if (!isActiveCheat || !isLockActive()) {
        clearCheatTimers();
        return;
      }

      if (now < pauseUntil) {
        simRafId = requestAnimationFrame(tick);
        return;
      }

      if (typeof currentPin !== "undefined" && currentPin >= correctOrder.length) {
        // Wait for native 1300ms unlock animation + container hide without releasing 'd' early
        simRafId = requestAnimationFrame(tick);
        return;
      }

      const act = actions[actionIdx];
      if (!act) return;
      const pinEl = document.getElementById(act.id);
      if (!pinEl) return;

      if (stage === "moveX") {
        const endRect = end.getBoundingClientRect();
        const pinRect = pinEl.getBoundingClientRect();
        const endCx = endRect.left + endRect.width / 2;
        const pinCx = pinRect.left + pinRect.width / 2;
        const dx = pinCx - endCx;

        if (Math.abs(dx) <= 2.5) {
          if (!tensionReady) {
            tensionReady = true;
            holdingTension = true;
            dispatchDocKey("keydown", "d", "KeyD", 68);
          }
          stage = "liftY";
          pauseUntil = now + randInt(65, 130);
        } else {
          wobblePhase += 0.35;
          curX += Math.sign(dx) * Math.min(Math.abs(dx), Math.max(2.3, Math.abs(dx) * (0.19 + Math.random() * 0.1)));
          const driftY = safeY + Math.sin(wobblePhase) * 2.4;
          moveHookTo(curX, driftY);
          curY = driftY;
        }
      } else if (stage === "liftY") {
        if (act.isProbe) {
          // Gently push decoy pin just enough to make it shake without ever crossing top <= 145
          const pinTopPx = parseInt(pinEl.parentNode?.style?.top || "250", 10);
          if (pinEl.classList.contains("shake") || pinTopPx <= 148) {
            stage = "dropY";
            pauseUntil = now + randInt(120, 200);
          } else {
            curY -= 2.2 + Math.random() * 1.0;
            if (curY < rect.top + 80) curY = rect.top + 80;
            moveHookTo(curX + (Math.random() - 0.5) * 1.4, curY);
          }
        } else if (pinEl.classList.contains("correct")) {
          stage = "dropY";
          pauseUntil = now + randInt(80, 145);
        } else {
          curY -= 3.1 + Math.random() * 1.5;
          if (curY < rect.top + 80) curY = rect.top + 80;
          moveHookTo(curX + (Math.random() - 0.5) * 1.4, curY);
        }
      } else if (stage === "dropY") {
        curY += 4.8 + Math.random() * 1.7;
        if (curY >= safeY) {
          curY = safeY;
          moveHookTo(curX, curY);
          actionIdx++;
          if (actionIdx >= actions.length) {
            simRafId = requestAnimationFrame(tick);
            return;
          }
          stage = "moveX";
          pauseUntil = now + randInt(75, 145);
        } else {
          moveHookTo(curX, curY);
        }
      }

      simRafId = requestAnimationFrame(tick);
    }

    simRafId = requestAnimationFrame(tick);
  }, startDelay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  if (data.action === "startLockpick") {
    cheatMain();
  }
});
})();
