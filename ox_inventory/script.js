(() => {
  const ROD_PRIORITY = ["rod_5", "rod_4", "rod_3", "rod_2", "rod_1"];
  const BAIT_ITEMS = new Set(["worms", "artificial_bait"]);

  try {
    localStorage.removeItem("cheatMenuData_v2");
  } catch (_) {}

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

  function getResourceNameSafe() {
    if (typeof GetParentResourceName === "function") {
      return GetParentResourceName();
    }
    return "ox_inventory";
  }

  function triggerUseRod() {
    if (
      isInvOpen ||
      isBaitPromptOpen ||
      isCasting ||
      isFishMinigameOpen ||
      !hasInventorySnapshot
    ) {
      return;
    }

    const rod = findBestRodSlot();
    if (!rod || !hasAnyBait()) {
      return;
    }

    fetch(`https://${getResourceNameSafe()}/useItem`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify(rod.slot),
    }).catch(() => {});
  }

  function scheduleAutoFish(minMs, maxMs) {
    clearAutoFishTimer();
    if (isInvOpen || isBaitPromptOpen || isCasting || isFishMinigameOpen) {
      return;
    }
    const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
    autoFishTimer = setTimeout(() => {
      autoFishTimer = null;
      triggerUseRod();
    }, delay);
  }

  window.addEventListener("message", function (event) {
    const data = event?.data;
    if (!data) return;

    switch (data.action) {
      case "init":
        if (data.data?.leftInventory?.items) {
          setInventorySlots(data.data.leftInventory.items);
        }
        break;
      case "setupInventory":
        isInvOpen = true;
        clearAutoFishTimer();
        if (data.data?.leftInventory?.items) {
          setInventorySlots(data.data.leftInventory.items);
        }
        break;
      case "refreshSlots":
        if (data.data?.items) {
          applySlotUpdates(data.data.items);
        }
        break;
      case "closeInventory":
        isInvOpen = false;
        consecutiveBaitPrompts = 0;
        scheduleAutoFish(450, 750);
        break;
    }

    if (data.scope === "inv_fish") {
      switch (data.state) {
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
            if (elapsed < 9500 && consecutiveBaitPrompts < 2) {
              scheduleAutoFish(1100, 1400);
            }
          } else if (isCasting) {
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
          scheduleAutoFish(1400, 2100);
          break;
      }
    }
  });
})();
