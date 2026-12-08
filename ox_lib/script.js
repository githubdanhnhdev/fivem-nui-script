/* Tạm thời tắt tính năng skip progress bar trong ox_lib
let isActiveCheat = false;
let progressBypassTimer = null;

console.log("[ox_lib] Script loaded");

const iframe = document.createElement("iframe");
iframe.style.display = "none";
(document.body || document.documentElement).appendChild(iframe);

const realFetch = iframe.contentWindow?.fetch?.bind(iframe.contentWindow);

function getResourceNameSafe() {
  if (typeof GetParentResourceName === "function") {
    return GetParentResourceName();
  }
  return "ox_lib";
}

async function progressComplete() {
  if (!realFetch) return;
  return realFetch(`https://${getResourceNameSafe()}/progressComplete`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({}),
  }).catch(() => {});
}

function clearProgressBypass() {
  if (progressBypassTimer) {
    clearTimeout(progressBypassTimer);
    progressBypassTimer = null;
  }
}

function triggerProgressBypass(duration) {
  if (!isActiveCheat) return;
  clearProgressBypass();

  const totalMs = Number(duration) || 0;
  if (totalMs > 0 && totalMs <= 300) return;

  // Allow Framer Motion's AnimatePresence to mount (200ms enter) before triggering exit -> onExitComplete -> progressComplete
  progressBypassTimer = setTimeout(() => {
    progressBypassTimer = null;
    if (!isActiveCheat) return;
    window.postMessage({ action: "progressCancel", __bypass: true }, "*");
    console.log("[ox_lib] Closed progress UI -> triggers onExitComplete(progressComplete)");
  }, 250);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  if (data.auth === "cheat") {
    switch (data.action) {
      case "cheat-action":
        isActiveCheat = Boolean(data.value);
        console.log(`[ox_lib] Active ${isActiveCheat ? "✅" : "❌"}`);
        if (!isActiveCheat) {
          clearProgressBypass();
        } else if (
          document.querySelector(".pb-progress-card, .pb-progress-circle")
        ) {
          triggerProgressBypass(1000);
        }
        break;
      case "cheat-progress-complete":
        if (document.querySelector(".pb-progress-card, .pb-progress-circle")) {
          window.postMessage({ action: "progressCancel", __bypass: true }, "*");
        } else {
          progressComplete();
        }
        break;
    }
    return;
  }

  switch (data.action) {
    case "progress":
    case "circleProgress":
      console.log("[ox_lib] Received:", data.action, data.data);
      triggerProgressBypass(data.data?.duration);
      break;
    case "progressCancel":
      if (!data.__bypass) {
        clearProgressBypass();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "ox_lib",
  },
  "*",
);
*/
