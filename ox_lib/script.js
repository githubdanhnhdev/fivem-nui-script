const iframe = document.createElement("iframe");
iframe.style.display = "none";
document.body.appendChild(iframe);

const realFetch = iframe.contentWindow.fetch;

async function progressComplete() {
  realFetch("https://ox_lib/progressComplete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: null,
  });
}

window.addEventListener("message", function (event) {
  if (event.data.auth === "cheat") {
    switch (event.data.action) {
      case "cheat-progress-complete":
        // progressComplete();
        break;
    }
  }
});