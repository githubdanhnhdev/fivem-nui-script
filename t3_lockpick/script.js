let isActiveCheat = false;
let cheatTimers = [];

function clearCheatTimers() {
  while (cheatTimers.length > 0) {
    clearTimeout(cheatTimers.pop());
  }
}

function isLockActive() {
  return (
    typeof lockContainer !== "undefined" &&
    lockContainer &&
    !lockContainer.classList.contains("hide")
  );
}

function cheatMain() {
  clearCheatTimers();
  if (!isActiveCheat) return;

  const delay = Math.floor(Math.random() * 501) + 700;
  cheatTimers.push(
    setTimeout(() => {
      if (!isActiveCheat || !isLockActive()) return;
      cheatUnlock();
    }, delay),
  );
}

function cheatUnlock() {
  if (!isActiveCheat || !isLockActive()) return;

  try {
    new Audio("sounds/unlock.mp3").play().catch(() => {});
  } catch (_) {}

  if (typeof wrench !== "undefined" && wrench) {
    wrench.classList.remove("shake-small");
  }

  cheatTimers.push(
    setTimeout(() => {
      if (!isActiveCheat || !isLockActive()) return;
      if (typeof wrench !== "undefined" && wrench) {
        wrench.classList.add("rotate");
      }

      cheatTimers.push(
        setTimeout(() => {
          if (!isActiveCheat || !isLockActive()) {
            if (typeof wrench !== "undefined" && wrench) {
              wrench.classList.remove("rotate");
            }
            return;
          }
          lockContainer.classList.add("hide");
          if (typeof $ !== "undefined") {
            $.post("https://t3_lockpick/succeed");
          } else {
            fetch("https://t3_lockpick/succeed", {
              method: "POST",
              headers: { "Content-Type": "application/json; charset=UTF-8" },
              body: "{}",
            }).catch(() => {});
          }
          if (typeof wrench !== "undefined" && wrench) {
            wrench.classList.remove("rotate");
          }
        }, 1000),
      );
    }, 50),
  );
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  switch (data.action) {
    case "startLockpick":
      cheatMain();
      break;
    case "cheat-action":
      isActiveCheat = Boolean(data.value);
      console.log(`[t3_lockpick] Active ${isActiveCheat ? "✅" : "❌"}`);
      if (!isActiveCheat) {
        clearCheatTimers();
      } else if (isLockActive()) {
        cheatMain();
      }
      break;
  }
});

window.parent.postMessage(
  {
    auth: "cheat",
    action: "cheat-request-sync",
    to: "ox_inventory",
    from: "t3_lockpick",
  },
  "*",
);
