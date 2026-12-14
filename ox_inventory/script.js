let alpineInjected = false;
const localStorageKey = "cheatMenuData_v2";
const ROD_PRIORITY = ["rod_5", "rod_4", "rod_3", "rod_2", "rod_1"];
const BAIT_ITEMS = new Set(["worms", "artificial_bait"]);

let playerSlots = {};
let hasInventorySnapshot = false;
let isInvOpen = false;
let isBaitPromptOpen = false;
let baitPromptOpenedAt = 0;
let consecutiveBaitPrompts = 0;
let isCasting = false;
let castingResetTimer = null;
let isFishMinigameOpen = false;
let autoFishTimer = null;
let shopPriceNextUpdateAt = 0;
let shopPriceLastUpdatedAt = 0;
let shopCountdownTimer = null;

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
      autoFishing: false,
      kh_electricangame: false,
      lockpick: false,
      kh_lanbien: false,
      kh_minigames: false,
      shopPriceNotify: true,
      // ox_lib: false,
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
  data.isMenuVisible = false;
  data.isBoxVisible = false;
  data.selectedCategory = "";
  data.filterBalo = false;
  data.shopCountdownText = "Chờ tín hiệu...";
  data.shopLastUpdateText = "";

  const wrapper = document.createElement("div");
  wrapper.setAttribute("x-data", JSON.stringify(data));
  wrapper.id = "cheat-menu-main";

  // Add wrapper to body
  document.body.appendChild(wrapper);

  setTimeout(() => {
    const liveConfigs = wrapper._x_dataStack?.[0]?.configs;
    if (!liveConfigs) return;
    for (const [key, value] of Object.entries(liveConfigs)) {
      syncConfig(key, value);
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
      postMessageParent({
        action: "cheat-shop-price-request",
        to: "root",
        transient: true,
      });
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
      <div class="cheat-main" x-show="isMenuVisible">
        <div class="hide-btn" @click="isMenuVisible = false">-</div>
        <div class="cheat-menu">
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('kh_fishgame')">
              <span class="switch-label">Câu cá</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.kh_fishgame" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="menu-item">
            <div class="switch-container" onclick="changeValue('autoFishing')">
              <span class="switch-label">Auto thả cần</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.autoFishing" />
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
            <div class="switch-container" onclick="changeValue('shopPriceNotify')">
              <span class="switch-label">Báo đổi giá</span>
              <label class="switch">
                <input type="checkbox" x-model="configs.shopPriceNotify" />
                <span class="slider"></span>
              </label>
            </div>
          </div>
          <div class="shop-timer-card">
            <div class="shop-timer-row">
              <span class="shop-timer-label">Đổi giá shop</span>
              <span class="shop-timer-value" x-text="shopCountdownText"></span>
            </div>
            <div
              class="shop-timer-sub"
              x-show="shopLastUpdateText"
              x-text="shopLastUpdateText"
            ></div>
          </div>
          <!-- Tạm ẩn Progress do ox_lib Lua kiểm tra GetGameTimer()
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
          -->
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

function clearAutoFishTimer() {
  if (autoFishTimer) {
    clearTimeout(autoFishTimer);
    autoFishTimer = null;
  }
}

function clearCastingResetTimer() {
  if (castingResetTimer) {
    clearTimeout(castingResetTimer);
    castingResetTimer = null;
  }
}

function formatDurationMMSS(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatClockTime(ts) {
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function refreshShopCountdownUI() {
  const wrapper = document.getElementById("cheat-menu-main");
  const data = wrapper?._x_dataStack?.[0];
  if (!data) return;

  if (!shopPriceNextUpdateAt) {
    data.shopCountdownText = "Chờ tín hiệu...";
    data.shopLastUpdateText = "";
    return;
  }

  const remainingSec = Math.ceil((shopPriceNextUpdateAt - Date.now()) / 1000);
  data.shopCountdownText =
    remainingSec > 0 ? formatDurationMMSS(remainingSec) : "Sắp cập nhật...";
  data.shopLastUpdateText = shopPriceLastUpdatedAt
    ? `Lần trước: ${formatClockTime(shopPriceLastUpdatedAt)}`
    : "";
}

function stopShopCountdownTimer() {
  if (shopCountdownTimer) {
    clearInterval(shopCountdownTimer);
    shopCountdownTimer = null;
  }
}

function startShopCountdownTimer() {
  stopShopCountdownTimer();
  refreshShopCountdownUI();
  shopCountdownTimer = setInterval(refreshShopCountdownUI, 1000);
}

function isAutoFishingEnabled() {
  const wrapper = document.getElementById("cheat-menu-main");
  return Boolean(wrapper?._x_dataStack?.[0]?.configs?.autoFishing);
}

function setInventorySlots(items) {
  playerSlots = {};
  hasInventorySnapshot = true;
  if (!items || typeof items !== "object") return;

  const entries = Array.isArray(items)
    ? items.map((item, idx) => [item?.slot ?? idx + 1, item])
    : Object.entries(items);

  for (const [key, item] of entries) {
    if (!item || !item.name || (item.count !== undefined && item.count <= 0)) {
      continue;
    }
    const slot = Number(item.slot ?? key);
    if (!Number.isFinite(slot) || slot <= 0) continue;
    playerSlots[slot] = { ...item, slot };
  }
}

function applySlotUpdates(updates) {
  if (!Array.isArray(updates)) return;
  for (const entry of updates) {
    if (!entry) continue;
    if (
      entry.inventory &&
      entry.inventory !== "player" &&
      typeof entry.inventory !== "number"
    ) {
      continue;
    }
    const item = entry.item;
    const slot = Number(item?.slot);
    if (!Number.isFinite(slot) || slot <= 0) continue;

    if (item && item.name && item.count > 0) {
      playerSlots[slot] = { ...item, slot };
    } else {
      delete playerSlots[slot];
    }
  }
}

function findBestRodSlot() {
  const slots = Object.values(playerSlots);
  for (const rodName of ROD_PRIORITY) {
    const match = slots.find((item) => {
      if (item.name !== rodName) return false;
      const dur = item.metadata?.durability;
      return dur === undefined || Number(dur) > 0;
    });
    if (match) return match;
  }
  return null;
}

function hasAnyBait() {
  return Object.values(playerSlots).some(
    (item) => BAIT_ITEMS.has(item.name) && Number(item.count ?? 1) > 0,
  );
}

function triggerUseRod() {
  if (
    !isAutoFishingEnabled() ||
    isInvOpen ||
    isBaitPromptOpen ||
    isCasting ||
    isFishMinigameOpen ||
    !hasInventorySnapshot
  ) {
    return;
  }

  const rod = findBestRodSlot();
  if (!rod) {
    console.log(
      "[ox_inventory] Auto thả cần tạm dừng: không tìm thấy rod_1–rod_5 còn độ bền",
    );
    return;
  }

  if (!hasAnyBait()) {
    console.log(
      "[ox_inventory] Auto thả cần tạm dừng: hết mồi câu (worms / artificial_bait)",
    );
    return;
  }

  fetch("https://ox_inventory/useItem", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(rod.slot),
  }).catch(() => {});
  console.log(
    `[ox_inventory] Auto thả cần: dùng ${rod.name} ở slot ${rod.slot}`,
  );
}

function scheduleAutoFish(minMs, maxMs) {
  clearAutoFishTimer();
  if (
    !isAutoFishingEnabled() ||
    isInvOpen ||
    isBaitPromptOpen ||
    isCasting ||
    isFishMinigameOpen
  ) {
    return;
  }
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  autoFishTimer = setTimeout(() => {
    autoFishTimer = null;
    triggerUseRod();
  }, delay);
}

function syncConfig(key, value) {
  if (key === "ox_lib") return;
  if (key === "shopPriceNotify") {
    postMessageParent({
      action: "cheat-shop-notify-config",
      to: "root",
      transient: true,
      value: Boolean(value),
    });
    return;
  }
  if (key === "autoFishing") {
    consecutiveBaitPrompts = 0;
    if (!value) {
      clearAutoFishTimer();
    }
    return;
  }
  if (key === "lockpick") {
    postMessageParent({ to: "t3_lockpick", value });
    postMessageParent({ to: "kh_lockpick", value });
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

function toggleCheatMenu() {
  if (!isInvOpen) return;
  const wrapper = document.getElementById("cheat-menu-main");
  const data = wrapper?._x_dataStack?.[0];
  if (!data) return;

  data.isBoxVisible = true;
  data.isMenuVisible = !data.isMenuVisible;
  if (data.isMenuVisible) {
    postMessageParent({
      action: "cheat-shop-price-request",
      to: "root",
      transient: true,
    });
    startShopCountdownTimer();
  } else {
    stopShopCountdownTimer();
  }
}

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
    if (!isInvOpen) return;
    event.preventDefault();
    toggleCheatMenu();
  }
});

window.addEventListener("message", function (event) {
  if (alpineInjected && !document.getElementById("cheat-menu-main")) {
    init();
  }

  const wrapper = document.getElementById("cheat-menu-main");
  if (!wrapper || !wrapper._x_dataStack) return;

  switch (event.data.action) {
    case "init":
      if (event.data.data?.leftInventory?.items) {
        setInventorySlots(event.data.data.leftInventory.items);
      }
      break;
    case "setupInventory":
      isInvOpen = true;
      clearAutoFishTimer();
      if (event.data.data?.leftInventory?.items) {
        setInventorySlots(event.data.data.leftInventory.items);
      }
      wrapper._x_dataStack[0].isMenuVisible = false;
      wrapper._x_dataStack[0].isBoxVisible = true;
      stopShopCountdownTimer();
      postMessageParent({
        action: "cheat-shop-price-request",
        to: "root",
        transient: true,
      });
      // console.log("Cheat box shown via setupInventory");
      break;
    case "refreshSlots":
      if (event.data.data?.items) {
        applySlotUpdates(event.data.data.items);
      }
      break;
    case "closeInventory":
      isInvOpen = false;
      stopShopCountdownTimer();
      wrapper._x_dataStack[0].isMenuVisible = false;
      wrapper._x_dataStack[0].isBoxVisible = false;
      saveData(wrapper._x_dataStack[0]);
      consecutiveBaitPrompts = 0;
      if (isAutoFishingEnabled()) {
        scheduleAutoFish(450, 750);
      }
      // console.log("Cheat box hidden via closeInventory");
      break;
  }

  if (event.data && event.data.auth === "cheat") {
    switch (event.data.action) {
      case "cheat-send-data":
        break;
      case "cheat-toggle-menu":
        toggleCheatMenu();
        break;
      case "cheat-shop-price-sync":
        if (typeof event.data.nextUpdateAt === "number") {
          shopPriceNextUpdateAt = event.data.nextUpdateAt;
        }
        if (typeof event.data.lastUpdatedAt === "number") {
          shopPriceLastUpdatedAt = event.data.lastUpdatedAt;
        }
        refreshShopCountdownUI();
        break;
      case "cheat-request-sync": {
        const configs = wrapper._x_dataStack[0].configs;
        for (const [key, val] of Object.entries(configs)) {
          syncConfig(key, val);
        }
        break;
      }
      case "cheat-fishing-state":
        switch (event.data.state) {
          case "bait_prompt":
            clearAutoFishTimer();
            clearCastingResetTimer();
            isCasting = false;
            isBaitPromptOpen = true;
            baitPromptOpenedAt = Date.now();
            consecutiveBaitPrompts++;
            break;
          case "casting":
            clearAutoFishTimer();
            clearCastingResetTimer();
            isBaitPromptOpen = false;
            isCasting = true;
            consecutiveBaitPrompts = 0;
            break;
          case "textui_hide":
            if (isBaitPromptOpen) {
              const elapsed = Date.now() - baitPromptOpenedAt;
              isBaitPromptOpen = false;
              if (
                elapsed < 9500 &&
                consecutiveBaitPrompts < 2 &&
                isAutoFishingEnabled()
              ) {
                scheduleAutoFish(1100, 1400);
              }
            } else if (isCasting) {
              // HideUI() runs both on felt_bite (2-4s before FishGame) and on [E] cancel.
              clearCastingResetTimer();
              castingResetTimer = setTimeout(() => {
                castingResetTimer = null;
                if (!isFishMinigameOpen) {
                  isCasting = false;
                }
              }, 6000);
            }
            break;
          case "minigame":
            clearAutoFishTimer();
            clearCastingResetTimer();
            isBaitPromptOpen = false;
            isCasting = false;
            isFishMinigameOpen = true;
            consecutiveBaitPrompts = 0;
            break;
          case "minigame_done":
            clearCastingResetTimer();
            isCasting = false;
            isFishMinigameOpen = false;
            consecutiveBaitPrompts = 0;
            if (isAutoFishingEnabled()) {
              scheduleAutoFish(1400, 2100);
            }
            break;
        }
        break;
    }
  }
});