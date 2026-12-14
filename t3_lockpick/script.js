let isActiveCheat = false;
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
    let curX = rect.left + rect.width * (0.12 + Math.random() * 0.08);
    let curY = safeY;
    moveHookTo(curX, curY);

    holdingTension = true;
    dispatchDocKey("keydown", "d", "KeyD", 68);

    // Build human action queue: mostly real pins in order, interspersed with 1-2 safe feel-tests on unpicked pins
    const actions = [];
    let probeBudget = Math.min(2, Math.max(1, Math.floor(correctOrder.length / 2)));
    for (let i = 0; i < correctOrder.length; i++) {
      if (probeBudget > 0 && i < correctOrder.length - 1 && Math.random() < 0.45) {
        const candidates = correctOrder.slice(i + 1);
        const decoyId = candidates[Math.floor(Math.random() * candidates.length)];
        if (decoyId) {
          actions.push({ id: decoyId, isProbe: true });
          probeBudget--;
        }
      }
      actions.push({ id: correctOrder[i], isProbe: false });
    }

    let actionIdx = 0;
    let stage = "moveX"; // moveX -> liftY -> dropY
    let pauseUntil = performance.now() + randInt(90, 160);
    let wobblePhase = 0;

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
          stage = "liftY";
          pauseUntil = now + randInt(55, 115);
        } else {
          wobblePhase += 0.35;
          curX += Math.sign(dx) * Math.min(Math.abs(dx), Math.max(2.6, Math.abs(dx) * (0.22 + Math.random() * 0.1)));
          const driftY = safeY + Math.sin(wobblePhase) * 2.2;
          moveHookTo(curX, driftY);
          curY = driftY;
        }
      } else if (stage === "liftY") {
        if (act.isProbe) {
          // Gently push decoy pin just enough to make it shake without ever crossing top <= 145
          const pinTopPx = parseInt(pinEl.parentNode?.style?.top || "250", 10);
          if (pinEl.classList.contains("shake") || pinTopPx <= 149) {
            stage = "dropY";
            pauseUntil = now + randInt(110, 185);
          } else {
            curY -= 2.4 + Math.random() * 1.1;
            if (curY < rect.top + 80) curY = rect.top + 80;
            moveHookTo(curX + (Math.random() - 0.5) * 1.2, curY);
          }
        } else if (pinEl.classList.contains("correct")) {
          stage = "dropY";
          pauseUntil = now + randInt(70, 135);
        } else {
          curY -= 3.4 + Math.random() * 1.6;
          if (curY < rect.top + 80) curY = rect.top + 80;
          moveHookTo(curX + (Math.random() - 0.5) * 1.2, curY);
        }
      } else if (stage === "dropY") {
        curY += 5.2 + Math.random() * 1.8;
        if (curY >= safeY) {
          curY = safeY;
          moveHookTo(curX, curY);
          actionIdx++;
          if (actionIdx >= actions.length) {
            simRafId = requestAnimationFrame(tick);
            return;
          }
          stage = "moveX";
          pauseUntil = now + randInt(60, 125);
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

  switch (data.action) {
    case "startLockpick":
      cheatMain();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[t3_lockpick] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearCheatTimers();
      } else if (isLockActive()) {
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
    from: "t3_lockpick",
  },
  "*",
);
