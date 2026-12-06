let isActiveVarHack = false;
let varHackBypassTimeout = null;
let varHackObserver = null;

console.log("[kh_minigames:varhack] Script loaded");

function getResourceNameSafe() {
    if (typeof GetParentResourceName === "function") {
        return GetParentResourceName();
    }
    return "kh_minigames";
}

function isVarHackContainerVisible() {
    const container = document.getElementById("var-hack-container");
    if (!container) return false;
    return getComputedStyle(container).display !== "none";
}

function isVarHackActive() {
    if (typeof varHackState !== "undefined") {
        return Boolean(varHackState.active);
    }
    return isVarHackContainerVisible();
}

function clearVarHackBypass() {
    if (varHackBypassTimeout) {
        clearTimeout(varHackBypassTimeout);
        varHackBypassTimeout = null;
    }
}

function submitVarHackWin() {
    if (typeof gameWon === "function") {
        gameWon();
        console.log("[kh_minigames:varhack] Bypass executed via gameWon()");
        return;
    }

    const resourceName = getResourceNameSafe();
    const payload = JSON.stringify({ success: true });

    if (typeof $ !== "undefined" && typeof $.post === "function") {
        $.post(`https://${resourceName}/varHackResult`, payload);
    } else {
        fetch(`https://${resourceName}/varHackResult`, {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: payload,
        });
    }

    const container = document.getElementById("var-hack-container");
    if (container) {
        container.style.display = "none";
    }
    console.log("[kh_minigames:varhack] Bypass executed via POST fallback");
}

function bypassVarHack() {
    if (!isActiveVarHack || varHackBypassTimeout) return;

    const delay = Math.floor(Math.random() * 501) + 1000;
    console.log(`[kh_minigames:varhack] Scheduling bypass in ${delay}ms`);

    varHackBypassTimeout = setTimeout(() => {
        varHackBypassTimeout = null;
        if (!isActiveVarHack || !isVarHackActive()) return;
        submitVarHackWin();
    }, delay);
}

function observeVarHackContainer() {
    if (varHackObserver || !document.body) return;

    const checkContainer = () => {
        if (!isActiveVarHack) return;
        if (isVarHackActive()) {
            bypassVarHack();
        } else if (!isVarHackContainerVisible()) {
            clearVarHackBypass();
        }
    };

    varHackObserver = new MutationObserver(checkContainer);
    const container = document.getElementById("var-hack-container");
    if (container) {
        varHackObserver.observe(container, {
            attributes: true,
            attributeFilter: ["style", "class"],
        });
    } else {
        varHackObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["style", "class"],
        });
    }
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
            } else if (isVarHackActive()) {
                bypassVarHack();
            }
            break;
    }
});

observeVarHackContainer();

window.parent.postMessage(
    {
        auth: "cheat",
        action: "cheat-request-sync",
        to: "ox_inventory",
        from: "kh_minigames",
    },
    "*",
);
