let alpineInjected = false;
const localStorageKey = "cheatMenuData_v2";

// Load Alpine.js
const alpineScript = document.createElement("script");
alpineScript.src =
  "https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js";
alpineScript.onload = function () {
  if (!alpineInjected) {
    alpineInjected = true;
    init();
  }
};
document.head.appendChild(alpineScript);

// Initialize the application
function init() {
  const initialized = createAlpineWrapper();
  if (initialized) {
    // Inject HTML into the wrapper
    injectHTML();

    // Initialize Alpine.js
    initializeAlpine();
  }
}

function clampOxLibSeconds(val) {
  const num = Math.round(Number(val));
  if (!Number.isFinite(num)) return 5;
  return Math.min(60, Math.max(1, num));
}

// Load data from localStorage or return defaults
function loadData() {
  const defaultData = {
    isMenuVisible: false,
    isBoxVisible: false,
    oxLibSeconds: 5,
    configs: {
      kh_fishgame: false,
      kh_electricangame: false,
      lockpick: false,
      kh_lanbien: false,
      kh_minigames: false,
      ox_lib: false,
    },
  };

  const stored = localStorage.getItem(localStorageKey);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return {
        ...defaultData,
        ...parsed,
        oxLibSeconds: clampOxLibSeconds(parsed.oxLibSeconds ?? defaultData.oxLibSeconds),
        configs: {
          ...defaultData.configs,
          ...(parsed.configs || {}),
        },
      };
    } catch (e) {
      console.error("Error parsing stored data:", e);
      return defaultData;
    }
  }
  return defaultData;
}

// Save data to localStorage
function saveData(data) {
  try {
    localStorage.setItem(localStorageKey, JSON.stringify(data));
  } catch (e) {
    console.error("Error saving data:", e);
  }
}

// Create wrapper div with Alpine.js x-data
function createAlpineWrapper() {
  if (document.getElementById("cheat-menu-main")) {
    return false;
  }

  const data = loadData();
  data.isBoxVisible = false;
  data.selectedCategory = "";
  data.filterBalo = false;

  const wrapper = document.createElement("div");
  wrapper.setAttribute("x-data", JSON.stringify(data));
  wrapper.id = "cheat-menu-main";

  // Add wrapper to body
  document.body.appendChild(wrapper);

  setTimeout(() => {
    const configs = data.configs;
    for (const [key, value] of Object.entries(configs)) {
      changeValue(key, value);
    }
  }, 20000);

  return true;
}

// Initialize Alpine.js
function initializeAlpine() {
  // Wait for Alpine.js to be loaded
  if (typeof Alpine !== "undefined") {
    // Force Alpine.js to reinitialize the wrapper
    const wrapper = document.getElementById("cheat-menu-main");
    if (wrapper) {
      Alpine.initTree(wrapper);
      if (wrapper._x_dataStack?.[0]?.configs) {
        for (const [key, val] of Object.entries(wrapper._x_dataStack[0].configs)) {
          syncConfig(key, val);
        }
      }
    }
  } else {
    // If Alpine.js not loaded yet, wait and try again
    setTimeout(initializeAlpine, 100);
  }
}

// Inject HTML structure into the Alpine.js wrapper
function injectHTML() {
  const html = `
    <div class="cheat-box" x-show="isBoxVisible">
      <div
        class="show-btn"
        @click="isMenuVisible = true"
        x-show="!isMenuVisible"
      >
        +
      </div>
      <div class="cheat-main" x-show="isMenuVisible">
        <div class="hide-btn" @click="isMenuVisible = false">-</div>
        <div class="cheat-menu">
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('kh_fishgame')">
              <span class="switch-label">Cấu cá</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.kh_fishgame" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('kh_electricangame')">
              <span class="switch-label">Nghề điện</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.kh_electricangame" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('lockpick')">
              <span class="switch-label">Lockpick</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.lockpick" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('kh_lanbien')">
              <span class="switch-label">Lặn biển</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.kh_lanbien" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('kh_minigames')">
              <span class="switch-label">Minigames</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.kh_minigames" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('ox_lib')">
              <span class="switch-label">Progress</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.ox_lib" />
                <span class="slider"></span>
              </label>
            </div>
            <div class="number-row" x-show="configs.ox_lib" @click.stop>
              <span class="number-label">Thời gian (s)</span>
              <div class="number-controls">
                <button
                  type="button"
                  class="step-btn"
                  @click.stop="updateOxLibSeconds(oxLibSeconds - 1)"
                >-</button>
                <input
                  type="number"
                  class="number-input"
                  min="1"
                  max="60"
                  step="1"
                  x-model.number="oxLibSeconds"
                  @change="updateOxLibSeconds(oxLibSeconds)"
                  @click.stop
                />
                <button
                  type="button"
                  class="step-btn"
                  @click.stop="updateOxLibSeconds(oxLibSeconds + 1)"
                >+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  // <img:src="'nui://ox_inventory/web/images/' + item.name + '.png'" alt = "item image" class="item-image" />

  // Inject into the Alpine.js wrapper
  const wrapper = document.getElementById("cheat-menu-main");
  if (wrapper) {
    wrapper.innerHTML = html;
  }
}

function syncConfig(key, value) {
  if (key === "lockpick") {
    postMessageParent({ to: "t3_lockpick", value });
    postMessageParent({ to: "kh_lockpick", value });
  } else if (key === "ox_lib") {
    const wrapper = document.getElementById("cheat-menu-main");
    const seconds = clampOxLibSeconds(wrapper?._x_dataStack?.[0]?.oxLibSeconds);
    postMessageParent({ to: "ox_lib", value, seconds });
  } else {
    postMessageParent({ to: key, value });
  }
}

function updateOxLibSeconds(nextVal) {
  const wrapper = document.getElementById("cheat-menu-main");
  if (!wrapper || !wrapper._x_dataStack) return;

  const data = wrapper._x_dataStack[0];
  data.oxLibSeconds = clampOxLibSeconds(nextVal);
  saveData(data);
  syncConfig("ox_lib", data.configs.ox_lib);
}

function changeValue(key, value) {
  const wrapper = document.getElementById("cheat-menu-main");
  if (!wrapper || !wrapper._x_dataStack) return;

  const data = wrapper._x_dataStack[0];

  if (typeof value === "boolean") {
    data.configs[key] = value;
  } else {
    data.configs[key] = !data.configs[key];
  }

  saveData(data);
  syncConfig(key, data.configs[key]);

  // console.log(`${key} changed:`, data.configs[key]);
}

function postMessageParent({ action, to, value, seconds }) {
  if (!action) {
    action = "cheat-action";
  }
  if (!to) return;

  const msg = { auth: "cheat", action, to, value, from: "ox_inventory" };
  if (seconds !== undefined) {
    msg.seconds = seconds;
  }

  window.parent.postMessage(msg, "*");
}

window.addEventListener("message", function (event) {
  if (alpineInjected) init();

  const wrapper = document.getElementById("cheat-menu-main");
  if (!wrapper || !wrapper._x_dataStack) return;

  switch (event.data.action) {
    case "setupInventory":
      wrapper._x_dataStack[0].isBoxVisible = true;
      // console.log("Cheat box shown via setupInventory");
      break;
    case "closeInventory":
      wrapper._x_dataStack[0].isBoxVisible = false;
      // console.log("Cheat box hidden via closeInventory");
      break;
  }

  if (event.data && event.data.auth === "cheat") {
    switch (event.data.action) {
      case "cheat-send-data":
        break;
      case "cheat-request-sync": {
        const configs = wrapper._x_dataStack[0].configs;
        for (const [key, val] of Object.entries(configs)) {
          syncConfig(key, val);
        }
        break;
      }
    }
  }
});