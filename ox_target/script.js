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
    body: `["${targetRegion}",${index + 1},${value}]`,
    method: "POST",
  });
}

function autoSetTarget(data) {
  const globalTargets = data.options.globalTarget;
  const localEntitys = data.options.localEntity;
  const models = data.options.model;
  const zones = data.zones?.[0];

  const indexInModels = models
    ? models.findIndex((model) => auto_targets_model.includes(model.name))
    : -1;
  const indexInGlobalTargets = globalTargets
    ? globalTargets.findIndex((target) =>
      auto_targets_global.includes(target.name),
    )
    : -1;
  const indexInLocalEntitys = localEntitys
    ? localEntitys.findIndex((entity) =>
      auto_targets_localEntity.includes(entity.label),
    )
    : -1;
  const indexInZones = zones
    ? zones.findIndex(
      (zone) => !zone.hide && auto_targets_zone.includes(zone.items),
    )
    : -1;
  if (indexInModels !== -1) {
    postNUISelect("model", indexInModels);
  } else if (indexInGlobalTargets !== -1) {
    postNUISelect("globalTarget", indexInGlobalTargets);
  } else if (indexInLocalEntitys !== -1) {
    postNUISelect("localEntity", indexInLocalEntitys);
  } else if (indexInZones !== -1) {
    postNUISelect("zones", indexInZones, 1);
  }
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (data.event === "setTarget") {
    autoSetTarget(data);
  }
});