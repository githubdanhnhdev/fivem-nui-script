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
    iframeDoc.body.appendChild(script);
    console.log(`${scriptSrc}`);
  }
}

function injectStyle(iframeDoc, styleHref) {
  const linkExists = iframeDoc.querySelector(`link[href="${styleHref}"]`);
  if (!linkExists) {
    const link = iframeDoc.createElement("link");
    link.rel = "stylesheet";
    link.href = styleHref;
    iframeDoc.head.appendChild(link);
    console.log(`${styleHref}`);
  }
}

function inject(iframeElement, scriptSrc, styleSrc) {
  iframeElement.onload = () => {
    try {
      const iframeDoc = iframeElement.contentDocument;
      injectStyle(iframeDoc, styleSrc);
      injectScript(iframeDoc, scriptSrc, () => {
        const pending = cheatStates[iframeElement.name];
        if (pending) {
          Object.values(pending).forEach((msg) => {
            iframeElement.contentWindow.postMessage(msg, "*");
          });
        }
      });
      console.log(`${iframeElement.name}`);
    } catch (e) {
      console.error(`${iframeElement.name}: `, e);
    }
  };

  if (iframeElement.contentDocument?.readyState === "complete") {
    iframeElement.onload();
  }
}

const callback = function (mutationsList, observer) {
  for (const mutation of mutationsList) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType !== 1) {
          return;
        }

        if (node.tagName === "IFRAME") {
          const iframeName = node.name;
          if (listIframeName.includes(node.name)) {
            console.log(`PhÃ¡t hiá»‡n iframe ${iframeName} Ä‘Ã£ xuáº¥t hiá»‡n!`);
            const cdn = cdnModule(iframeName);
            inject(node, cdn.script, cdn.style);
            if (!iframeInjected.includes(iframeName)) {
              iframeInjected.push(iframeName);
            }

            if (iframeInjected.length === listIframeName.length) {
              console.log("wait 180s",
              );
              setTimeout(() => {
                observer.disconnect();
              }, 180000);
            }
          }


          if (iframeBlackList.includes(node.name.toLowerCase())) {
            console.log(
              `${node.name} nằm trong danh sách đen`,
            );
            node.remove();
          } else {
            iframes[iframeName] = node;
          }
        }
      });
    }
  }

const observer = new MutationObserver(callback);

const config = { childList: true, subtree: false };

observer.observe(document.body, config);

console.log("Theo dõi DOM iframe...");

window.addEventListener("message", function (event) {
  if (event.data && event.data.auth === "cheat") {
    const to = event.data.to;
    if (to && event.data.action !== "cheat-request-sync") {
      const actionKey = event.data.action || "cheat-action";
      if (!cheatStates[to]) {
        cheatStates[to] = {};
      }
      cheatStates[to][actionKey] = event.data;
    }
    if (iframes[to]) {
      iframes[to].contentWindow.postMessage(event.data, "*");
    }
  }
});