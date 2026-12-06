console.log("[kh_minigames] Cheat script loaded");

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "kh_minigames";
}

function isElementActuallyVisible(el) {
  if (!el) return false;
  let cur = el;
  while (cur && cur.nodeType === 1) {
    if (cur.hasAttribute("hidden")) return false;
    const style = getComputedStyle(cur);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      style.opacity === "0"
    ) {
      return false;
    }
    cur = cur.parentElement;
  }
  return true;
}

function postResult(endpoint, containerId) {
  const resourceName = getResourceNameSafe();
  const payload = JSON.stringify({ success: true });

  if (typeof $ !== "undefined" && typeof $.post === "function") {
    $.post(`https://${resourceName}/${endpoint}`, payload);
  } else {
    fetch(`https://${resourceName}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: payload,
    });
  }

  const container = document.getElementById(containerId);
  if (container) {
    container.style.display = "none";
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
  console.log(`[kh_minigames] Hooked ${methodName}()`);
}

function createBypassController({
  name,
  containerId,
  cheatAction,
  startAction,
  closeActions,
  isGameActive,
  win,
  hook,
}) {
  let enabled = false;
  let timeoutId = null;

  function clear() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  }

  function isActive() {
    return Boolean(isGameActive());
  }

  function schedule() {
    if (!enabled || timeoutId) return;

    const delay = Math.floor(Math.random() * 501) + 1000;
    console.log(`[kh_minigames:${name}] Scheduling bypass in ${delay}ms`);

    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!enabled || !isActive()) return;
      win();
      console.log(`[kh_minigames:${name}] Bypass executed`);
    }, delay);
  }

  function check() {
    if (!enabled) return;
    if (isActive()) {
      schedule();
    } else {
      clear();
    }
  }

  function installHook() {
    hook(() => {
      clear();
      schedule();
    });
  }

  function handleMessage(data) {
    if (data.action === cheatAction) {
      enabled = Boolean(data.value);
      console.log(`[kh_minigames:${name}] Active ${enabled ? "✅" : "❌"}`);
      installHook();
      if (!enabled) {
        clear();
      } else {
        check();
      }
      return;
    }

    if (data.action === startAction) {
      clear();
      schedule();
      return;
    }

    if (closeActions.includes(data.action)) {
      clear();
    }
  }

  return { name, installHook, check, handleMessage };
}

const controllers = [
  createBypassController({
    name: "varhack",
    containerId: "var-hack-container",
    cheatAction: "cheat-varhack",
    startAction: "startVarHack",
    closeActions: ["endVarHack", "forceClose", "close"],
    isGameActive: () =>
      typeof varHackState !== "undefined"
        ? Boolean(varHackState.active)
        : isElementActuallyVisible(
            document.getElementById("var-hack-container"),
          ),
    win: () => {
      if (typeof gameWon === "function") {
        gameWon();
      } else {
        postResult("varHackResult", "var-hack-container");
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startVarHack", onStart);
    },
  }),
  createBypassController({
    name: "keymash",
    containerId: "keymash-container",
    cheatAction: "cheat-keymash",
    startAction: "startKeymash",
    closeActions: ["endKeymash", "forceClose", "close"],
    isGameActive: () =>
      typeof keymashActive !== "undefined"
        ? Boolean(keymashActive)
        : isElementActuallyVisible(
            document.getElementById("keymash-container"),
          ),
    win: () => {
      if (typeof window.keymashFunctions?.stop === "function") {
        window.keymashFunctions.stop(true);
      } else if (typeof stopKeymash === "function") {
        stopKeymash(true);
      } else {
        postResult("keymashResult", "keymash-container");
      }
    },
    hook: (onStart) => {
      wrapMethod(globalThis, "startKeymash", onStart);
      if (window.keymashFunctions) {
        wrapMethod(window.keymashFunctions, "start", onStart);
      }
    },
  }),
];

function syncHooksAndCheck() {
  controllers.forEach((ctrl) => {
    ctrl.installHook();
    ctrl.check();
  });
}

if (document.body) {
  const observer = new MutationObserver(syncHooksAndCheck);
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

  if (data.action === "open") {
    setTimeout(syncHooksAndCheck, 50);
    setTimeout(syncHooksAndCheck, 300);
    return;
  }

  controllers.forEach((ctrl) => ctrl.handleMessage(data));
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
