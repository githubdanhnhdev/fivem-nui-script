const auto_targets_model = ["kh_vatsuabo_open_ui", "trash_search"];

const auto_targets_global = [];

const auto_targets_localEntity = ["Má»Ÿ RÆ°Æ¡ng Huyá»n Tinh"];

const auto_targets_zone = [
  "scissors_1", // "Thu hoáº¡ch nho (KÃ©o +1) "
  "scissors_2", // "Thu hoáº¡ch nho (KÃ©o +2) "
  "scissors_3", // "Thu hoáº¡ch nho (KÃ©o +3) "
  "scissors_4", // "Thu hoáº¡ch nho (KÃ©o +4) "
  "scissors_5", // "Thu hoáº¡ch nho (KÃ©o +5) "
  "bonggon", // "Sá»­ dá»¥ng mÃ¡y may",
  "pickaxe_1", // "Khai thÃ¡c Ä‘Ã¡ (Cuá»‘c chim +1) "
  "pickaxe_2", // "Khai thÃ¡c Ä‘Ã¡ (Cuá»‘c chim +2) "
  "pickaxe_3", // "Khai thÃ¡c Ä‘Ã¡ (Cuá»‘c chim +3) "
  "pickaxe_4", // "Khai thÃ¡c Ä‘Ã¡ (Cuá»‘c chim +4) "
  "pickaxe_5", // "Khai thÃ¡c Ä‘Ã¡ (Cuá»‘c chim +5) "
  "stone", // "Sá»­ dá»¥ng BÃ n cáº¯t",
  "goldpan_1", // "ÄÃ£i vÃ ng (Cháº£o Ä‘Ã£i vÃ ng +1)"
  "goldpan_2", // "ÄÃ£i vÃ ng (Cháº£o Ä‘Ã£i vÃ ng +2)"
  "goldpan_3", // "ÄÃ£i vÃ ng (Cháº£o Ä‘Ã£i vÃ ng +3)"
  "goldpan_4", // "ÄÃ£i vÃ ng (Cháº£o Ä‘Ã£i vÃ ng +4)"
  "goldpan_5", // "ÄÃ£i vÃ ng (Cháº£o Ä‘Ã£i vÃ ng +5)"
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