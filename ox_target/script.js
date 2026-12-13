const auto_targets_model = ["kh_vatsuabo_open_ui", "trash_search"];

const auto_targets_global = [];

const auto_targets_localEntity = ["Mở rương huyền tinh"];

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

function postNUISelect(targetRegion, index, value = null) {
  fetch("https://ox_target/select", {
    headers: {
      "content-type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify([targetRegion, index + 1, value]),
    method: "POST",
  }).catch(() => {});
}

function autoSetTarget(data) {
  const options = data?.options || {};
  const globalTargets = options.globalTarget;
  const localEntitys = options.localEntity;
  const models = options.model;
  const zoneGroups = Array.isArray(data?.zones) ? data.zones : [];

  const indexInModels = Array.isArray(models)
    ? models.findIndex(
        (model) => !model.hide && auto_targets_model.includes(model.name),
      )
    : -1;
  const indexInGlobalTargets = Array.isArray(globalTargets)
    ? globalTargets.findIndex(
        (target) => !target.hide && auto_targets_global.includes(target.name),
      )
    : -1;
  const indexInLocalEntitys = Array.isArray(localEntitys)
    ? localEntitys.findIndex(
        (entity) =>
          !entity.hide && auto_targets_localEntity.includes(entity.label),
      )
    : -1;

  if (indexInModels !== -1) {
    postNUISelect("model", indexInModels);
  } else if (indexInGlobalTargets !== -1) {
    postNUISelect("globalTarget", indexInGlobalTargets);
  } else if (indexInLocalEntitys !== -1) {
    postNUISelect("localEntity", indexInLocalEntitys);
  } else {
    for (let zIdx = 0; zIdx < zoneGroups.length; zIdx++) {
      const zoneOptions = zoneGroups[zIdx];
      if (!Array.isArray(zoneOptions)) continue;
      const indexInZones = zoneOptions.findIndex(
        (zone) => !zone.hide && auto_targets_zone.includes(zone.items),
      );
      if (indexInZones !== -1) {
        postNUISelect("zones", indexInZones, zIdx + 1);
        break;
      }
    }
  }
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (data?.event === "setTarget") {
    autoSetTarget(data);
  }
});
