var isActiveCheat = false;

const fishGame = document.querySelector(".fishgame");
const movingBox = document.createElement("div");
movingBox.classList.add("moving-box");
fishGame.appendChild(movingBox);

const fishGameWrapper = document.querySelector(".fishgame-wrapper");

function endGame(success) {
  fetch(`https://${GetParentResourceName()}/gameResult`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify(success),
  });

  fishGameWrapper.classList.add("exit");
  setTimeout(() => {
    fishGameWrapper.style.display = "none";
  }, 700);
}

document.addEventListener("keyup", (event) => {
  if (!isActiveCheat) return;

  if (event.key === "e") {
    endGame(true);
  }
});

window.addEventListener("message", function (event) {
  switch (event.data.action) {
    case "cheat-action":
      isActiveCheat = event.data.value;
      console.log(`[kh_fishgame] Active ${isActiveCheat ? "âœ…" : "âŒ"}`);
      break;
  }
});