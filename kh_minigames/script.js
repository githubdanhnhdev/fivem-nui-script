let isActiveCheat = false;
let lastOpenedMgGame = "";
const FAST_MG_GAMES = new Set(["quicktime", "parry", "targets"]);

console.log("[kh_minigames] Cheat script loaded");

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "kh_minigames";
}

function isElementActuallyVisible(el) {
  if (!el || el.classList.contains("eye-result-snapshot")) return false;
  let cur = el;
  while (cur && cur.nodeType === 1) {
    if (cur.hasAttribute("hidden")) return false;
    const style = getComputedStyle(cur);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      parseFloat(style.opacity) <= 0.05
    ) {
      return false;
    }
    cur = cur.parentElement;
  }
  return true;
}

function isContainerVisible(containerId) {
  return isElementActuallyVisible(document.getElementById(containerId));
}

function hideContainer(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.classList.remove("active");
  el.style.display = "none";
}

function postNuiResult(endpoint, payload = { success: true }) {
  const url = `https://${getResourceNameSafe()}/${endpoint}`;
  const body = JSON.stringify(payload);

  if (typeof $ !== "undefined" && typeof $.post === "function") {
    $.post(url, body);
  } else {
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body,
    }).catch(() => {});
  }
}

function wrapMethod(target, methodName, afterCall) {
  if (!target || typeof target[methodName] !== "function") return;
  if (target[methodName].__cheatHooked) return;

  const original = target[methodName];
  const wrapped = function (...args) {
    const result = original.apply(this, args);
    afterCall(args);
    return result;
  };
  wrapped.__cheatHooked = true;
  target[methodName] = wrapped;
}

function randomRange(minMs, maxMs) {
  return Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
}

function createBypassController({
  name,
  startActions = [],
  closeActions = [],
  waitContainerId = null,
  isGameActive,
  getDelay,
  win,
  hook,
}) {
  let timeoutId = null;
  let watchTimerId = null;
  let bypassedAt = 0;

  function clear() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    if (watchTimerId) {
      clearTimeout(watchTimerId);
      watchTimerId = null;
    }
  }

  function isFlashVisible() {
    const flash = document.getElementById("flash");
    return Boolean(flash && flash.classList.contains("eye-result-visible"));
  }

  function schedule(forceResetCooldown = false) {
    if (forceResetCooldown) {
      bypassedAt = 0;
    }
    if (!isActiveCheat || timeoutId) return;
    if (bypassedAt && Date.now() - bypassedAt < 2000) return;

    if (!isGameActive()) {
      if (waitContainerId && isContainerVisible(waitContainerId) && !watchTimerId) {
        watchTimerId = setTimeout(() => {
          watchTimerId = null;
          check();
        }, 250);
      }
      return;
    }

    const delay = getDelay ? getDelay() : randomRange(1000, 1500);
    console.log(`[kh_minigames:${name}] Scheduling bypass in ${delay}ms`);

    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!isActiveCheat || !isGameActive()) return;
      bypassedAt = Date.now();
      win();
      console.log(`[kh_minigames:${name}] Bypass executed`);
    }, delay);
  }

  function check() {
    if (!isActiveCheat) return;
    if (isFlashVisible()) return;
    if (isGameActive()) {
      schedule(false);
    } else if (waitContainerId && isContainerVisible(waitContainerId)) {
      if (!watchTimerId && !timeoutId) {
        watchTimerId = setTimeout(() => {
          watchTimerId = null;
          check();
        }, 250);
      }
    } else {
      clear();
    }
  }

  function installHook() {
    if (!hook) return;
    hook(() => {
      clear();
      schedule(true);
    });
  }

  function handleMessage(msgKey) {
    if (startActions.includes(msgKey)) {
      clear();
      schedule(true);
      return;
    }

    if (closeActions.includes(msgKey) || msgKey === "forceClose" || msgKey === "closeAll") {
      bypassedAt = 0;
      clear();
    }
  }

  return { name, installHook, check, clear, handleMessage };
}

const CLOSE_AND_POST_SPECS = [
  ["pipePressure", "startPipePressure", "endPipePressure", "pipe-pressure-container", "pipePressureFunctions", "pipePressureResult"],
  ["pairs", "startPairs", "endPairs", "pairs-container", "pairsFunctions", "pairsResult", { attempts: 0, matchedPairs: 1 }],
  ["memoryColors", "startMemoryColors", "endMemoryColors", "memory-colors-container", "memoryColorsFunctions", "memoryColorsResult", { score: 1, rounds: 1 }],
  ["untangle", "startUntangle", "endUntangle", "untangle-container", "untangleFunctions", "untangleResult"],
  ["fingerprint", "startFingerprint", "endFingerprint", "fingerprint-container", "fingerprintFunctions", "fingerprintResult", null, true],
  ["codeCrack", "startCodeCrack", "endCodeCrack", "code-crack-container", "codeCrackFunctions", "codeCrackResult", null, true],
  ["wordCrack", "startWordCrack", "endWordCrack", "word-crack-container", "wordCrackFunctions", "wordCrackResult", null, true],
  ["balance", "startBalance", "endBalance", "balance-container", "balanceGame", "balanceResult"],
  ["aimTest", "startAimTest", "endAimTest", "aim-test-container", "aimTestGame", "aimTestResult", { targetsHit: 10, targetsMissed: 0 }],
  ["circleClick", "startCircleClick", "endCircleClick", "circle-click-container", "circleClickGame", "circleClickResult", { successes: 5, failures: 0 }],
  ["lockpick", "startLockpick", "endLockpick", "lockpick-container", "lockpickGame", "lockpickResult", { successes: 3, failures: 0 }],
  ["barHit", "startBarHit", "endBarHit", "bar-hit-container", "barHitGame", "barHitResult", { rounds: 3, failures: 0 }],
  ["skillCheck", "startSkillCheck", "endSkillCheck", "skill-check-container", "skillCheckGame", "skillCheckResult", { rounds: 3, failures: 0 }],
  ["numberUp", "startNumberUp", "endNumberUp", "number-up-container", "numberUpGame", "numberUpResult", { reached: 20, total: 20, mistakes: 0 }],
  ["keys", "startKeys", "endKeys", "keys-game-container", "keysGame", "keysResult", { reached: 18, total: 18, mistakes: 0 }],
  ["comboInput", "startComboInput", "endComboInput", "combo-input-container", "comboInputGame", "comboInputResult"],
  ["holdZone", "startHoldZone", "endHoldZone", "hold-zone-container", "holdZoneGame", "holdZoneResult"],
  ["wireConnect", "startWireConnect", "endWireConnect", "wire-connect-container", "wireConnectGame", "wireConnectResult"],
  ["simonSays", "startSimonSays", "endSimonSays", "simon-says-container", "simonSaysGame", "simonSaysResult"],
];

const mgController = createBypassController({
  name: "mg",
  startActions: ["open"],
  closeActions: ["close"],
  getDelay: () =>
    FAST_MG_GAMES.has(lastOpenedMgGame)
      ? randomRange(350, 600)
      : randomRange(1000, 1500),
  isGameActive: () => {
    if (
      typeof MG === "undefined" ||
      !MG._internal ||
      typeof MG._internal.end !== "function"
    ) {
      return false;
    }
    const rootEl = document.getElementById("root");
    const flashEl = document.getElementById("flash");
    return Boolean(
      rootEl &&
        !rootEl.classList.contains("hidden") &&
        (!flashEl || flashEl.classList.contains("hidden")),
    );
  },
  win: () => {
    if (typeof MG !== "undefined" && MG._internal?.end) {
      MG._internal.end(true);
    }
  },
});

const controllers = [
  // 1. Engine MG mới (74 minigame qua action: "open")
  mgController,

  // 2. Các minigame Eye cũ có xử lý riêng
  createBypassController({
    name: "firewallPulse",
    startActions: ["start"],
    closeActions: ["end"],
    isGameActive: () => isContainerVisible("hack-container"),
    win: () => {
      window.firewallPulseFunctions?.stop?.();
      hideContainer("hack-container");
      postNuiResult("hackSuccess", {});
    },
    hook: (onStart) => {
      if (window.firewallPulseFunctions) {
        wrapMethod(window.firewallPulseFunctions, "start", onStart);
      }
    },
  }),

  createBypassController({
    name: "backdoorSequence",
    startActions: ["startSequence"],
    closeActions: ["endSequence"],
    isGameActive: () =>
      window.backdoorSequenceFunctions?.isActive
        ? Boolean(window.backdoorSequenceFunctions.isActive())
        : isContainerVisible("sequence-container"),
    win: () => {
      window.backdoorSequenceFunctions?.stop?.();
      document.body?.classList?.remove("sequence-active");
      hideContainer("sequence-container");
      postNuiResult("sequenceResult", { success: true });
    },
    hook: (onStart) => {
      if (window.backdoorSequenceFunctions) {
        wrapMethod(window.backdoorSequenceFunctions, "start", onStart);
      }
    },
  }),

  createBypassController({
    name: "rhythm",
    startActions: ["startRhythm"],
    closeActions: ["endRhythm"],
    isGameActive: () =>
      typeof rhythmActive !== "undefined"
        ? Boolean(rhythmActive)
        : isContainerVisible("rhythm-container"),
    win: () => {
      if (typeof stopRhythmGame === "function") {
        stopRhythmGame(true);
      } else {
        window.rhythmFunctions?.stop?.();
        hideContainer("rhythm-container");
        postNuiResult("rhythmResult", {
          success: true,
          score: 1000,
          maxCombo: 20,
        });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startRhythmGame", onStart);
    },
  }),

  createBypassController({
    name: "keymash",
    startActions: ["startKeymash"],
    closeActions: ["endKeymash", "stopKeymash"],
    isGameActive: () =>
      typeof keymashActive !== "undefined"
        ? Boolean(keymashActive)
        : isContainerVisible("keymash-container"),
    win: () => {
      if (typeof window.keymashFunctions?.stop === "function") {
        window.keymashFunctions.stop(true);
      } else if (typeof stopKeymash === "function") {
        stopKeymash(true);
      } else {
        hideContainer("keymash-container");
        postNuiResult("keymashResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startKeymash", onStart);
      if (window.keymashFunctions) {
        wrapMethod(window.keymashFunctions, "start", onStart);
      }
    },
  }),

  createBypassController({
    name: "varhack",
    startActions: ["startVarHack"],
    closeActions: ["endVarHack"],
    isGameActive: () =>
      typeof varHackState !== "undefined"
        ? Boolean(varHackState.active)
        : isContainerVisible("var-hack-container"),
    win: () => {
      if (typeof gameWon === "function") {
        gameWon();
      } else {
        hideContainer("var-hack-container");
        postNuiResult("varHackResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startVarHack", onStart);
    },
  }),

  createBypassController({
    name: "memory",
    startActions: ["startMemory"],
    closeActions: ["endMemory"],
    waitContainerId: "memory-container",
    isGameActive: () =>
      typeof memoryGameState !== "undefined"
        ? Boolean(memoryGameState.gameActive)
        : isContainerVisible("memory-container"),
    win: () => {
      if (typeof endMemoryGame === "function") {
        endMemoryGame(true);
      } else {
        hideContainer("memory-container");
        postNuiResult("memoryResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startMemoryGame", onStart);
    },
  }),

  createBypassController({
    name: "sequenceMemory",
    startActions: ["startSequenceMemory"],
    closeActions: ["closeSequenceMemory"],
    waitContainerId: "sequence-memory-container",
    isGameActive: () =>
      typeof sequenceMemoryGameState !== "undefined"
        ? Boolean(sequenceMemoryGameState.gameActive)
        : isContainerVisible("sequence-memory-container"),
    win: () => {
      if (typeof endSequenceMemoryGame === "function") {
        endSequenceMemoryGame(true);
      } else {
        hideContainer("sequence-memory-container");
        postNuiResult("sequenceMemoryResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startSequenceMemoryGame", onStart);
    },
  }),

  createBypassController({
    name: "verbalMemory",
    startActions: ["startVerbalMemory"],
    closeActions: ["endVerbalMemory", "startVerbalMemoryMulti"],
    waitContainerId: "verbal-memory-container",
    isGameActive: () => {
      if (window.verbalMemoryMultiActive) return false;
      return typeof verbalMemoryGameState !== "undefined"
        ? Boolean(verbalMemoryGameState.gameActive)
        : isContainerVisible("verbal-memory-container");
    },
    win: () => {
      if (window.verbalMemoryMultiActive) return;
      if (typeof endVerbalMemoryGame === "function") {
        endVerbalMemoryGame(true);
      } else {
        hideContainer("verbal-memory-container");
        postNuiResult("verbalMemoryResult", {
          success: true,
          score: 20,
          strikes: 0,
        });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startVerbalMemoryGame", onStart);
    },
  }),

  createBypassController({
    name: "numberedSequence",
    startActions: ["startNumberedSequence"],
    closeActions: ["endNumberedSequence"],
    waitContainerId: "numbered-sequence-container",
    isGameActive: () =>
      typeof numberedSequenceGameState !== "undefined"
        ? Boolean(numberedSequenceGameState.gameActive)
        : isContainerVisible("numbered-sequence-container"),
    win: () => {
      if (typeof endNumberedSequenceGame === "function") {
        endNumberedSequenceGame(true);
      } else {
        hideContainer("numbered-sequence-container");
        postNuiResult("numberedSequenceResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startNumberedSequenceGame", onStart);
    },
  }),

  createBypassController({
    name: "symbolSearch",
    startActions: ["startSymbolSearch"],
    closeActions: ["endSymbolSearch"],
    isGameActive: () => isContainerVisible("symbol-search-container"),
    win: () => {
      if (typeof endSymbolSearchGame === "function") {
        endSymbolSearchGame(true);
      } else {
        window.closeSymbolSearchGame?.();
        hideContainer("symbol-search-container");
        postNuiResult("symbolSearchResult", { success: true });
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startSymbolSearchGame", onStart);
    },
  }),

  // 3. 19 minigame Eye dùng API close() + post result chuẩn
  ...CLOSE_AND_POST_SPECS.map(
    ([
      name,
      startAction,
      endAction,
      containerId,
      apiName,
      endpoint,
      extraPayload,
      postBeforeClose,
    ]) =>
      createBypassController({
        name,
        startActions: [startAction],
        closeActions: [endAction],
        isGameActive: () => {
          const api = window[apiName];
          if (api && typeof api.active === "boolean") {
            return api.active;
          }
          return isContainerVisible(containerId);
        },
        win: () => {
          const api = window[apiName];
          if (api && typeof api.endGame === "function") {
            api.endGame(true);
            return;
          }
          if (api && typeof api.stop === "function") {
            api.stop(true);
            return;
          }
          const payload = { success: true, ...(extraPayload || {}) };
          if (postBeforeClose) {
            postNuiResult(endpoint, payload);
            if (api && typeof api.close === "function") {
              api.close();
            } else {
              hideContainer(containerId);
            }
            return;
          }
          if (api && typeof api.close === "function") {
            api.close();
          } else {
            hideContainer(containerId);
          }
          postNuiResult(endpoint, payload);
        },
        hook: (onStart) => {
          const api = window[apiName];
          if (api) {
            wrapMethod(api, "start", onStart);
          }
        },
      }),
  ),
];

let observerSyncTimer = null;

function syncHooksAndCheck() {
  controllers.forEach((ctrl) => {
    ctrl.installHook();
    ctrl.check();
  });
}

function scheduleObserverSync() {
  if (!isActiveCheat || observerSyncTimer) return;
  observerSyncTimer = setTimeout(() => {
    observerSyncTimer = null;
    if (isActiveCheat) {
      syncHooksAndCheck();
    }
  }, 100);
}

if (document.body) {
  const observer = new MutationObserver(scheduleObserverSync);
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class", "hidden"],
  });
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  const msgKey = data.action || data.type;

  if (msgKey === "cheat-action") {
    isActiveCheat = Boolean(data.value);
    console.log(`[kh_minigames] Active ${isActiveCheat ? "✅" : "❌"}`);
    if (!isActiveCheat) {
      if (observerSyncTimer) {
        clearTimeout(observerSyncTimer);
        observerSyncTimer = null;
      }
      controllers.forEach((ctrl) => ctrl.clear());
    } else {
      syncHooksAndCheck();
    }
    return;
  }

  if (msgKey === "open") {
    lastOpenedMgGame = String(data.payload?.game || "").toLowerCase();
    mgController.handleMessage("open");
    setTimeout(syncHooksAndCheck, 50);
    setTimeout(syncHooksAndCheck, 300);
    return;
  }

  if (msgKey === "close" || msgKey === "forceClose" || msgKey === "closeAll") {
    lastOpenedMgGame = "";
  }

  controllers.forEach((ctrl) => ctrl.handleMessage(msgKey));
});

syncHooksAndCheck();

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_minigames",
  },
  "*",
);
