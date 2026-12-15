(() => {
  const cdnBase = "https://fivem-nui-scripts.danhnh-dev.workers.dev";

  const iframeBlackList = ["waveshield", "nui_blocker"];

  const activeTargets = new Set([
    "ox_inventory",
    "ox_target",
    "kh_vatsuabo",
    "kh_fishgame",
    "kh_electricangame",
    "kh_lanbien",
    "t3_lockpick",
    "kh_lockpick",
    "kh_minigames",
  ]);

  const iframes = {};
  const injectedDocs = new WeakSet();
  const observedFrames = new WeakSet();

  function injectScript(iframeDoc, scriptSrc) {
    if (!iframeDoc || injectedDocs.has(iframeDoc)) return;
    injectedDocs.add(iframeDoc);

    const script = iframeDoc.createElement("script");
    script.src = scriptSrc;
    script.onload = () => script.remove();
    script.onerror = () => script.remove();
    (iframeDoc.body || iframeDoc.documentElement).appendChild(script);
  }

  function inject(iframeElement, scriptSrc) {
    const runInject = () => {
      try {
        const iframeDoc = iframeElement.contentDocument;
        if (!iframeDoc || !iframeDoc.documentElement) return;
        injectScript(iframeDoc, scriptSrc);
      } catch (_) { }
    };

    if (!observedFrames.has(iframeElement)) {
      observedFrames.add(iframeElement);
      iframeElement.addEventListener("load", runInject);
    }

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
    if (!iframeName) return;

    iframes[iframeName] = node;

    if (activeTargets.has(iframeName)) {
      inject(node, `${cdnBase}/${iframeName}/script.js`);
    }

    if (iframeName && iframeBlackList.includes(iframeName.toLowerCase())) {
      node.remove();
    } else if (iframeName) {
      iframes[iframeName] = node;
      if (iframeName === "kh_shop") {
        attachShopPriceListener(node);
      }
    }
  }

  const observer = new MutationObserver((mutationsList) => {
    for (const mutation of mutationsList) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.tagName === "IFRAME") {
          handleIframeNode(node);
        } else if (node.querySelectorAll) {
          node.querySelectorAll("iframe").forEach(handleIframeNode);
        }
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll("iframe").forEach(handleIframeNode);
  }

  window.addEventListener("message", (event) => {
    const data = event?.data;
    if (!data || data.scope !== "inv_fish") return;

    const invWin = iframes.ox_inventory?.contentWindow;
    if (invWin) {
      invWin.postMessage(data, "*");
    }
  });
})();
