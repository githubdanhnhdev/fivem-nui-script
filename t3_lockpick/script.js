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

function cheatMain() {
  clearCheatTimers();
  if (!isActiveCheat) return;

  const startDelay = Math.floor(Math.random() * 180) + 220;
  scheduleTimer(() => {
    if (!isActiveCheat || !isLockActive()) return;
    if (typeof correctOrder === "undefined" || !Array.isArray(correctOrder) || !correctOrder.length) {
      return;
    }

    const rect = lockContainer.getBoundingClientRect();
    const safeY = rect.top + rect.height * 0.72 + (typeof end !== "undefined" && end ? end.offsetHeight : 30) + 18.5;
    let curX = rect.left + rect.width * 0.15;
    let curY = safeY;
    moveHookTo(curX, curY);

    holdingTension = true;
    dispatchDocKey("keydown", "d", "KeyD", 68);

    let pinIdx = 0;
    let stage = "moveX"; // moveX -> liftY -> dropY
    let pauseUntil = performance.now() + 90;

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

      const targetId = correctOrder[pinIdx];
      const pinEl = targetId ? document.getElementById(targetId) : null;
      if (!pinEl) return;

      if (stage === "moveX") {
        const endRect = end.getBoundingClientRect();
        const pinRect = pinEl.getBoundingClientRect();
        const endCx = endRect.left + endRect.width / 2;
        const pinCx = pinRect.left + pinRect.width / 2;
        const dx = pinCx - endCx;

        if (Math.abs(dx) <= 2.5) {
          stage = "liftY";
          pauseUntil = now + Math.floor(Math.random() * 60) + 45;
        } else {
          curX += Math.sign(dx) * Math.min(Math.abs(dx), Math.max(3, Math.abs(dx) * 0.28));
          moveHookTo(curX, safeY);
          curY = safeY;
        }
      } else if (stage === "liftY") {
        if (pinEl.classList.contains("correct")) {
          stage = "dropY";
          pauseUntil = now + Math.floor(Math.random() * 70) + 60;
        } else {
          curY -= 4.5;
          if (curY < rect.top + 80) curY = rect.top + 80;
          moveHookTo(curX, curY);
        }
      } else if (stage === "dropY") {
        curY += 6.5;
        if (curY >= safeY) {
          curY = safeY;
          moveHookTo(curX, curY);
          pinIdx++;
          if (pinIdx >= correctOrder.length) {
            simRafId = requestAnimationFrame(tick);
            return;
          }
          stage = "moveX";
          pauseUntil = now + Math.floor(Math.random() * 70) + 50;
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
