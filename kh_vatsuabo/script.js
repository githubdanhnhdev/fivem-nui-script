function autoVatSuaBo(data) {
  const cows = data.cows;
  for (const cow of cows) {
    if (cow.canMilk) {
      fetch("https://kh_vatsuabo/startMilking", {
        headers: {
          "content-type": "application/json",
        },
        body: `{"cowId":${cow.id}}`,
        method: "POST",
      });
    }
  }
}
window.addEventListener("message", function (event) {
  const data = event.data;
  if (data.action === "openUI") {
    autoVatSuaBo(data);
  }
});