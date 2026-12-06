let isActiveVarHack = false;
let varHackBypassTimeout = null;

function clearVarHackBypass() {
  if (varHackBypassTimeout) {
    clearTimeout(varHackBypassTimeout);
    varHackBypassTimeout = null;
  }
}

function bypassVarHack() {
  if (!isActiveVarHack || varHackBypassTimeout) return;

  const delay = Math.floor(Math.random() * 501) + 1000;
  varHackBypassTimeout = setTimeout(() => {
    varHackBypassTimeout = null;
    if (!isActiveVarHack) return;
    if (typeof varHackState !== "undefined" && !varHackState.active) return;

    if (typeof gameWon === "function") {
      gameWon();
    } else if (typeof $ !== "undefined") {
      $.post(
        `https://${"kh_minigames"}/varHackResult`,
        JSON.stringify({ success: true }),
      );
    }
  }, delay);
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "startVarHack":
      clearVarHackBypass();
      bypassVarHack();
      break;
    case "endVarHack":
    case "forceClose":
      clearVarHackBypass();
      break;
    case "cheat-varhack":
      isActiveVarHack = Boolean(data.value);
      console.log(`[kh_minigames:varhack] Active ${isActiveVarHack ? "✅" : "❌"}`);
      if (!isActiveVarHack) {
        clearVarHackBypass();
      } else if (typeof varHackState !== "undefined" && varHackState.active) {
        bypassVarHack();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "kh_minigames",
  },
  "*",
);
