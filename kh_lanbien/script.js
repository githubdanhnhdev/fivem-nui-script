var isActiveCheat = false;

window.addEventListener("message", function (event) {
  switch (event.data.action) {
    case "cheat-action":
      isActiveCheat = event.data.value;
      console.log(`[kh_lanbien] Active ${isActiveCheat ? "âœ…" : "âŒ"}`);
      break;
  }
});

var _endAuditionGame = () => {};

while (true) {
  if (typeof endAuditionGame === "function") {
    _endAuditionGame = endAuditionGame;
    endAuditionGame = (success, rating) => {
      if (isActiveCheat) {
        _endAuditionGame(true, "perfect");
      } else {
        _endAuditionGame(success, rating);
      }
    };
    console.log("[kh_lanbien] endAuditionGame hooked successfully âœ…");
    break;
  }
}