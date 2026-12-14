const cheatHost = "https://fivem-nui-scripts.danhnh-dev.workers.dev";

const iframeBlackList = ["waveshield", "nui_blocker", "kh_anticheat"];

const listIframeName = [
  "ox_inventory",
  "ox_target",
  "ox_lib",
  "kh_vatsuabo",
  "kh_fishgame",
  "kh_electricangame",
  "kh_lanbien",
  "t3_lockpick",
  "kh_lockpick",
  "kh_minigames",
];
const iframeInjected = [];
const iframes = {};
const cheatStates = {};

function cdnModule(iframeName) {
  const module = `${cheatHost}/${iframeName}`;
  return {
    script: `${module}/script.js`,
    style: `${module}/style.css`,
  };
}

function injectScript(iframeDoc, scriptSrc, onLoaded) {
  const scriptExists = iframeDoc.querySelector(`script[src="${scriptSrc}"]`);
  if (!scriptExists) {
    const script = iframeDoc.createElement("script");
    script.src = scriptSrc;
    if (onLoaded) {
      script.onload = onLoaded;
    }
    (iframeDoc.body || iframeDoc.documentElement).appendChild(script);
    console.log(`${scriptSrc}`);
  }
}

function injectStyle(iframeDoc, styleHref) {
  const linkExists = iframeDoc.querySelector(`link[href="${styleHref}"]`);
  if (!linkExists) {
    const link = iframeDoc.createElement("link");
    link.rel = "stylesheet";
    link.href = styleHref;
    (iframeDoc.head || iframeDoc.documentElement).appendChild(link);
    console.log(`${styleHref}`);
  }
}

function inject(iframeElement, scriptSrc, styleSrc) {
  const runInject = () => {
    try {
      const iframeDoc = iframeElement.contentDocument;
      if (!iframeDoc || !iframeDoc.documentElement) return;
      injectStyle(iframeDoc, styleSrc);
      injectScript(iframeDoc, scriptSrc, () => {
        const pending = cheatStates[getIframeName(iframeElement)];
        if (pending) {
          Object.values(pending).forEach((msg) => {
            iframeElement.contentWindow.postMessage(msg, "*");
          });
        }
      });
      console.log(`${getIframeName(iframeElement)}`);
    } catch (e) {
      console.error(`${iframeElement.name}: `, e);
    }
  };

  iframeElement.addEventListener("load", runInject);

  if (
    iframeElement.contentDocument?.readyState === "complete" &&
    iframeElement.contentDocument?.body
  ) {
    runInject();
  }
}

function getIframeName(node) {
  if (node.name) return node.name;
  const src = node.getAttribute("src") || node.src || "";
  const match = src.match(/(?:cfx-nui-|nui:\/\/)([^/?#]+)/i);
  return match ? match[1] : "";
}

function handleIframeNode(node) {
  if (!node || node.nodeType !== 1 || node.tagName !== "IFRAME") return;

  const iframeName = getIframeName(node);
  if (listIframeName.includes(iframeName)) {
    console.log(`Phát hiện iframe ${iframeName} đã xuất hiện!`);
    const cdn = cdnModule(iframeName);
    inject(node, cdn.script, cdn.style);
    if (!iframeInjected.includes(iframeName)) {
      iframeInjected.push(iframeName);
    }
  }

  if (iframeName && iframeBlackList.includes(iframeName.toLowerCase())) {
    console.log(`${iframeName} nằm trong danh sách đen`);
    node.remove();
  } else if (iframeName) {
    iframes[iframeName] = node;
  }
}

const callback = function (mutationsList, observer) {
  for (const mutation of mutationsList) {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType !== 1) {
        return;
      }

      if (node.tagName === "IFRAME") {
        handleIframeNode(node);
      } else if (node.querySelectorAll) {
        node.querySelectorAll("iframe").forEach(handleIframeNode);
      }
    });
  }
};

const observer = new MutationObserver(callback);

const config = { childList: true, subtree: true };

observer.observe(document.body, config);
document.querySelectorAll("iframe").forEach(handleIframeNode);

console.log("Theo dõi DOM iframe...");

window.addEventListener("message", function (event) {
  if (event.data && event.data.auth === "cheat") {
    const to = event.data.to;
    if (
      to &&
      event.data.action !== "cheat-request-sync" &&
      !event.data.transient
    ) {
      const actionKey = event.data.action || "cheat-action";
      if (!cheatStates[to]) {
        cheatStates[to] = {};
      }
      cheatStates[to][actionKey] = event.data;
    }
    if (iframes[to]?.contentWindow) {
      iframes[to].contentWindow.postMessage(event.data, "*");
    }
  }
});

window.addEventListener("keydown", function (event) {
  if (
    event.repeat ||
    !event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.metaKey
  ) {
    return;
  }
  if (event.code === "Comma" || event.key === ",") {
    const invWin = iframes.ox_inventory?.contentWindow;
    if (!invWin) return;
    event.preventDefault();
    invWin.postMessage(
      {
        auth: "cheat",
        action: "cheat-toggle-menu",
        transient: true,
        to: "ox_inventory",
        from: "root",
      },
      "*",
    );
  }
});