let isActiveCheat = false;
let simTimers = [];
let simRafId = null;

console.log("[kh_lanbien] Script loaded");

const DIR_KEYS = {
  up: { key: "ArrowUp", code: "ArrowUp", keyCode: 38 },
  down: { key: "ArrowDown", code: "ArrowDown", keyCode: 40 },
  left: { key: "ArrowLeft", code: "ArrowLeft", keyCode: 37 },
  right: { key: "ArrowRight", code: "ArrowRight", keyCode: 39 },
};

const OPPOSITE_DIR = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function dispatchKey(type, spec) {
  const ev = new KeyboardEvent(type, {
    key: spec.key,
    code: spec.code,
    keyCode: spec.keyCode,
    which: spec.keyCode,
    bubbles: true,
    cancelable: true,
  });
  if (ev.keyCode !== spec.keyCode) {
    Object.defineProperty(ev, "keyCode", { get: () => spec.keyCode });
    Object.defineProperty(ev, "which", { get: () => spec.keyCode });
  }
  document.dispatchEvent(ev);
}

function tapKey(spec, holdMs = 35) {
  dispatchKey("keydown", spec);
  const id = setTimeout(() => {
    simTimers = simTimers.filter((t) => t !== id);
    dispatchKey("keyup", spec);
  }, holdMs);
  simTimers.push(id);
}

function clearAuditionSimulation() {
  for (const id of simTimers) {
    clearTimeout(id);
  }
  simTimers = [];
  if (simRafId !== null) {
    cancelAnimationFrame(simRafId);
    simRafId = null;
  }
}

function readDomBallPos(startedAt, ballDuration) {
  if (typeof getBallPos === "function") {
    const pos = getBallPos();
    if (Number.isFinite(pos)) return pos;
  }
  const ball = document.querySelector(".audition-ball");
  const bar = document.querySelector(".audition-timing-bar");
  if (ball && bar && bar.clientWidth > 0) {
    const matrix = new DOMMatrixReadOnly(getComputedStyle(ball).transform);
    if (Number.isFinite(matrix.m41) && matrix.m41 > 0) {
      return (matrix.m41 / bar.clientWidth) * 100;
    }
  }
  return ((performance.now() - startedAt) / ballDuration) * 100;
}

function getArrowDirectionsFromDom() {
  const nodes = document.querySelectorAll("#audition-arrows .audition-arrow");
  const dirs = [];
  for (const el of nodes) {
    let dir = null;
    for (const candidate of ["up", "down", "left", "right"]) {
      if (el.classList.contains(candidate)) {
        dir = candidate;
        break;
      }
    }
    if (!dir) continue;
    if (el.classList.contains("red")) {
      dir = OPPOSITE_DIR[dir];
    }
    dirs.push(dir);
  }
  return dirs;
}

function waitAndPressSpace(startedAt, ballDuration, targetPct) {
  function step() {
    simRafId = null;
    if (!isActiveCheat) return;
    if (typeof auditionActive !== "undefined" && !auditionActive) return;

    const pos = readDomBallPos(startedAt, ballDuration);
    if (pos >= targetPct) {
      tapKey({ key: " ", code: "Space", keyCode: 32 }, 40);
      return;
    }
    simRafId = requestAnimationFrame(step);
  }
  simRafId = requestAnimationFrame(step);
}

function scheduleAuditionSimulation(config) {
  if (!isActiveCheat) return;
  clearAuditionSimulation();

  const speed = Number(config?.speed) || 1.0;
  const ballDuration = 100 / (0.03 * speed);
  const startedAt = performance.now();
  const targetPct = 68.6 + Math.random() * 2.6;

  // Allow 1 frame for startAuditionGame() to build #audition-arrows in DOM
  const initTimer = setTimeout(() => {
    simTimers = simTimers.filter((t) => t !== initTimer);
    if (!isActiveCheat) return;

    const dirs = getArrowDirectionsFromDom();
    if (!dirs.length) return;

    const reactMs = Math.min(Math.floor(ballDuration * 0.14), randomInt(180, 310));
    const maxInputEndMs = Math.floor(ballDuration * 0.56);
    const availableMs = Math.max(dirs.length * 45, maxInputEndMs - reactMs);
    const avgGap = availableMs / dirs.length;

    let cursorMs = reactMs;
    dirs.forEach((dir, idx) => {
      const gapMin = Math.max(40, Math.floor(avgGap * 0.65));
      const gapMax = Math.max(gapMin + 10, Math.min(185, Math.floor(avgGap * 0.98)));
      const pressAt = idx === 0 ? cursorMs : cursorMs + randomInt(gapMin, gapMax);
      cursorMs = Math.min(pressAt, maxInputEndMs - (dirs.length - 1 - idx) * 40);

      const t = setTimeout(() => {
        simTimers = simTimers.filter((id) => id !== t);
        if (!isActiveCheat) return;
        const spec = DIR_KEYS[dir];
        if (spec) tapKey(spec, 30);

        if (idx === dirs.length - 1) {
          waitAndPressSpace(startedAt, ballDuration, targetPct);
        }
      }, cursorMs);
      simTimers.push(t);
    });
  }, 25);
  simTimers.push(initTimer);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "startAudition":
      scheduleAuditionSimulation(data.config);
      break;
    case "endAudition":
    case "forceClose":
      clearAuditionSimulation();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[kh_lanbien] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearAuditionSimulation();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_lanbien",
  },
  "*",
);