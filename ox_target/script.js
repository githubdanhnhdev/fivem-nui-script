(() => {
  const auto_targets_model = ["kh_vatsuabo_open_ui", "trash_search"];

  const auto_targets_global = [];

  const auto_targets_localEntity = ["Mở Rương Huyền Tinh", "Chặt cây"];

  const auto_targets_zone = [
    "scissors_1",
    "scissors_2",
    "scissors_3",
    "scissors_4",
    "scissors_5",
    "bonggon",
    "pickaxe_1",
    "pickaxe_2",
    "pickaxe_3",
    "pickaxe_4",
    "pickaxe_5",
    "stone",
    "goldpan_1",
    "goldpan_2",
    "goldpan_3",
    "goldpan_4",
    "goldpan_5",
  ];

  const normalizedModelTargets = new Set(
    auto_targets_model.map((v) => String(v).trim().toLowerCase()),
  );
  const normalizedGlobalTargets = new Set(
    auto_targets_global.map((v) => String(v).trim().toLowerCase()),
  );
  const normalizedEntityLabels = new Set(
    auto_targets_localEntity.map((v) => String(v).trim().toLowerCase()),
  );
  const normalizedZoneItems = new Set(
    auto_targets_zone.map((v) => String(v).trim().toLowerCase()),
  );

  const SELECT_COOLDOWN_MS = 850;
  const HUMAN_DELAY_MIN_MS = 620;
  const HUMAN_DELAY_MAX_MS = 780;
  let lastSelectAt = 0;
  let pendingTimer = null;
  let pendingAction = null;

  function getTargetResourceName() {
    if (typeof GetParentResourceName === "function") {
      return GetParentResourceName();
    }
    return "ox_target";
  }

  function normalizeStr(val) {
    return typeof val === "string" ? val.trim().toLowerCase() : "";
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function clearPendingSelect() {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    pendingAction = null;
  }

  function postNUISelect(targetRegion, index, value = null) {
    const now = Date.now();
    if (now - lastSelectAt < SELECT_COOLDOWN_MS) return;
    lastSelectAt = now;

    fetch(`https://${getTargetResourceName()}/select`, {
      headers: {
        "content-type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify([targetRegion, index + 1, value]),
      method: "POST",
    }).catch(() => {});
  }

  function findMatchedTarget(data) {
    const options = data?.options || {};
    const globalTargets = options.globalTarget;
    const localEntitys = options.localEntity;
    const entities = options.entity;
    const models = options.model;
    const zoneGroups = Array.isArray(data?.zones) ? data.zones : [];

    const indexInModels = Array.isArray(models)
      ? models.findIndex(
          (model) =>
            !model.hide &&
            (normalizedModelTargets.has(normalizeStr(model.name)) ||
              normalizedEntityLabels.has(normalizeStr(model.label))),
        )
      : -1;
    if (indexInModels !== -1) {
      const m = models[indexInModels];
      return {
        region: "model",
        index: indexInModels,
        value: null,
        key: `model:${normalizeStr(m.name || m.label)}`,
      };
    }

    const indexInGlobalTargets = Array.isArray(globalTargets)
      ? globalTargets.findIndex(
          (target) =>
            !target.hide &&
            normalizedGlobalTargets.has(normalizeStr(target.name)),
        )
      : -1;
    if (indexInGlobalTargets !== -1) {
      const g = globalTargets[indexInGlobalTargets];
      return {
        region: "globalTarget",
        index: indexInGlobalTargets,
        value: null,
        key: `globalTarget:${normalizeStr(g.name || g.label)}`,
      };
    }

    const indexInLocalEntitys = Array.isArray(localEntitys)
      ? localEntitys.findIndex(
          (entity) =>
            !entity.hide && normalizedEntityLabels.has(normalizeStr(entity.label)),
        )
      : -1;
    if (indexInLocalEntitys !== -1) {
      const e = localEntitys[indexInLocalEntitys];
      return {
        region: "localEntity",
        index: indexInLocalEntitys,
        value: null,
        key: `localEntity:${normalizeStr(e.name || e.label)}`,
      };
    }

    const indexInEntities = Array.isArray(entities)
      ? entities.findIndex(
          (entity) =>
            !entity.hide && normalizedEntityLabels.has(normalizeStr(entity.label)),
        )
      : -1;
    if (indexInEntities !== -1) {
      const e = entities[indexInEntities];
      return {
        region: "entity",
        index: indexInEntities,
        value: null,
        key: `entity:${normalizeStr(e.name || e.label)}`,
      };
    }

    for (let zIdx = 0; zIdx < zoneGroups.length; zIdx++) {
      const zoneOptions = zoneGroups[zIdx];
      if (!Array.isArray(zoneOptions)) continue;
      const indexInZones = zoneOptions.findIndex(
        (zone) =>
          !zone.hide &&
          (normalizedZoneItems.has(normalizeStr(zone.items)) ||
            normalizedEntityLabels.has(normalizeStr(zone.label))),
      );
      if (indexInZones !== -1) {
        const z = zoneOptions[indexInZones];
        return {
          region: "zones",
          index: indexInZones,
          value: zIdx + 1,
          key: `zones:${zIdx + 1}:${normalizeStr(z.name || z.label || z.items)}`,
        };
      }
    }

    return null;
  }

  function autoSetTarget(data) {
    const match = findMatchedTarget(data);
    if (!match) {
      clearPendingSelect();
      return;
    }

    if (pendingTimer && pendingAction && pendingAction.key === match.key) {
      pendingAction = match;
      return;
    }

    clearPendingSelect();
    pendingAction = match;
    const delayMs = randInt(HUMAN_DELAY_MIN_MS, HUMAN_DELAY_MAX_MS);
    pendingTimer = setTimeout(() => {
      const act = pendingAction;
      pendingTimer = null;
      pendingAction = null;
      if (act) {
        postNUISelect(act.region, act.index, act.value);
      }
    }, delayMs);
  }

  window.addEventListener("message", function (event) {
    const data = event.data;
    if (!data) return;

    if (data.event === "leftTarget" || (data.event === "visible" && !data.state)) {
      clearPendingSelect();
      return;
    }

    if (data.event === "setTarget") {
      autoSetTarget(data);
    }
  });
})();
