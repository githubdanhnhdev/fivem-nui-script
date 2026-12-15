(() => {
  function getResourceNameSafe() {
    if (typeof GetParentResourceName === "function") {
      return GetParentResourceName();
    }
    return "kh_vatsuabo";
  }

  function autoVatSuaBo(data) {
    const cows = data?.cows;
    if (!Array.isArray(cows)) return;
    for (const cow of cows) {
      if (cow.canMilk) {
        fetch(`https://${getResourceNameSafe()}/startMilking`, {
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({ cowId: cow.id }),
          method: "POST",
        }).catch(() => {});
      }
    }
  }

  window.addEventListener("message", function (event) {
    const data = event?.data;
    if (data?.action === "openUI") {
      autoVatSuaBo(data);
    }
  });
})();
