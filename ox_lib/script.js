/* Tạm thời tắt tính năng rút ngắn / skip progress bar trong ox_lib
let isActiveCheat = false;
let targetDurationMs = 5000;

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

function clampDurationMs(seconds) {
  const sec = Number(seconds);
  if (!Number.isFinite(sec)) return 5000;
  return Math.min(60000, Math.max(1000, Math.round(sec * 1000)));
}

async function progressComplete() {
  if (!realFetch) return;
  return realFetch(`https://${getResourceNameSafe()}/progressComplete`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({}),
  }).catch(() => {});
}

// Capture-phase listener runs BEFORE ox_lib's React bubble listener so we can
// rewrite data.duration cleanly and let React run + emit progressComplete naturally.
window.addEventListener(
  "message",
  function (event) {
    const data = event.data;
    if (!data || data.__scaled) return;

    if (data.auth === "cheat") {
      switch (data.action) {
        case "cheat-action":
          isActiveCheat = Boolean(data.value);
          if (data.seconds !== undefined) {
            targetDurationMs = clampDurationMs(data.seconds);
          }
          console.log(
            `[ox_lib] Active ${isActiveCheat ? "✅" : "❌"} (${targetDurationMs / 1000}s)`,
          );
          break;
        case "cheat-progress-complete":
          progressComplete();
          break;
      }
      return;
    }

    if (
      isActiveCheat &&
      (data.action === "progress" || data.action === "circleProgress") &&
      data.data &&
      typeof data.data === "object"
    ) {
      const origDuration = Number(data.data.duration) || 0;
      if (origDuration > targetDurationMs && origDuration > 1500) {
        event.stopImmediatePropagation();
        console.log(
          `[ox_lib] Scaled ${data.action} ("${data.data.label || ""}"): ${origDuration}ms -> ${targetDurationMs}ms`,
        );
        window.dispatchEvent(
          new MessageEvent("message", {
            data: {
              ...data,
              __scaled: true,
              data: {
                ...data.data,
                duration: targetDurationMs,
              },
            },
          }),
        );
      }
    }
  },
  true,
);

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

// Theo dõi TextUI của kh_fishing để phối hợp Auto thả cần và tránh kẹt khi chọn mồi
window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data || data.auth === "cheat") return;

  if (data.action === "textUi") {
    const text = String(data.data?.text || "");
    const icon = String(data.data?.icon || "");

    if (text.includes("CHUẨN BỊ MỒI CÂU")) {
      window.parent.postMessage(
        {
          auth: "cheat",
          action: "cheat-fishing-state",
          transient: true,
          to: "ox_inventory",
          from: "ox_lib",
          state: "bait_prompt",
          active: true,
        },
        "*",
      );
    } else if (text.includes("Hủy") && icon === "ban") {
      window.parent.postMessage(
        {
          auth: "cheat",
          action: "cheat-fishing-state",
          transient: true,
          to: "ox_inventory",
          from: "ox_lib",
          state: "casting",
          active: true,
        },
        "*",
      );
    }
  } else if (data.action === "textUiHide") {
    window.parent.postMessage(
      {
        auth: "cheat",
        action: "cheat-fishing-state",
        transient: true,
        to: "ox_inventory",
        from: "ox_lib",
        state: "textui_hide",
        active: false,
      },
      "*",
    );
  }
});
