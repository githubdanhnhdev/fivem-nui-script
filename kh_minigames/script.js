(() => {
  const isActiveCheat = true;
  let lastOpenedMgGame = "";
  let activeBot = null;
  let botGen = 0;

const WORD_CRACK_LIST = [
  "ADMIN", "ALARM", "ALERT", "BLOCK", "BRAKE", "BREAK", "BURST", "CABLE", "CACHE",
  "CHAIN", "CHAOS", "CHASE", "CHEAP", "CHECK", "CHIEF", "CHORD", "CLAIM", "CLASH",
  "CLASS", "CLEAN", "CLEAR", "CLICK", "CLIMB", "CLOCK", "CLONE", "CLOSE", "CLOUD",
  "COACH", "COAST", "CODER", "CORPS", "COULD", "COUNT", "COURT", "COVER", "CRACK",
  "CRAFT", "CRASH", "CRAZY", "CREAM", "CRIME", "CRISP", "CROSS", "CROWD", "CROWN",
  "CRUEL", "CRUSH", "CRYPT", "CYBER", "CYCLE", "DANCE", "DEATH", "DEBUG", "DECAY",
  "DECOY", "DELTA", "DENSE", "DEPOT", "DEPTH", "DRAFT", "DRAIN", "DRAMA", "DRANK",
  "DREAM", "DRESS", "DRIFT", "DRILL", "DRINK", "DRIVE", "DROIT", "DRONE", "DROWN",
  "EJECT", "ELITE", "EMAIL", "EMPTY", "ENEMY", "ENJOY", "ENTER", "ENTRY", "EQUAL",
  "ERROR", "EVENT", "EXACT", "EXCEL", "EXIST", "EXTRA", "FAITH", "FALSE", "FAULT",
  "FEVER", "FIBER", "FIELD", "FIFTH", "FIGHT", "FINAL", "FIRST", "FIXED", "FLAME",
  "FLASH", "FLASK", "FLESH", "FLOAT", "FLOOD", "FLOOR", "FLOUR", "FLUID", "FLUSH",
  "FOCUS", "FORCE", "FORGE", "FORUM", "FOUND", "FRAME", "FRANK", "FRAUD", "FRESH",
  "FRONT", "FRUIT", "GAMMA", "GHOST", "GIANT", "GIVEN", "GLASS", "GLEAM", "GLIDE",
  "GLOBE", "GLOOM", "GLORY", "GLYPH", "GRACE", "GRADE", "GRAIN", "GRAND", "GRANT",
  "GRAPH", "GRASP", "GRASS", "GRAVE", "GREAT", "GREEN", "GRIND", "GROSS", "GROUP",
  "GUARD", "GUESS", "GUEST", "GUIDE", "GUILD", "GUILT", "HASTE", "HAVEN", "HEART",
  "HEIST", "HENCE", "HORSE", "HOTEL", "HOURS", "HOUSE", "HUMAN", "HYPER", "IDEAL",
  "IMAGE", "INDEX", "INNER", "INPUT", "INTEL", "INTER", "ISSUE", "JOINT", "JUDGE",
  "JUICE", "KNIFE", "KNOCK", "KNOWN", "LABEL", "LABOR", "LASER", "LATCH", "LATER",
  "LAUGH", "LAYER", "LEARN", "LEASE", "LEAVE", "LEGAL", "LEMON", "LEVEL", "LEVER",
  "LIGHT", "LIMIT", "LINUX", "LIVER", "LOBBY", "LOCAL", "LODGE", "LOGIC", "LOGIN",
  "LOOSE", "LOWER", "LOYAL", "LUCKY", "LUNCH", "LYING", "MACRO", "MAGIC", "MAJOR",
  "MAKER", "MARCH", "MARRY", "MATCH", "MAYOR", "MEDIA", "MERCY", "MERGE", "MERIT",
  "METAL", "METER", "MICRO", "MIGHT", "MINOR", "MINUS", "MIXED", "MODEL", "MODEM",
  "MONEY", "MONTH", "MORAL", "MOTOR", "MOUNT", "MOUSE", "MOUTH", "MOVIE", "MULTI",
  "MUSIC", "NAIVE", "NAKED", "NERVE", "NEVER", "NIGHT", "NINTH", "NOBLE", "NOISE",
  "NORTH", "NOTED", "NOVEL", "NURSE", "OCCUR", "OCEAN", "OFFER", "OFTEN", "OMEGA",
  "ONION", "ONSET", "OPERA", "ORBIT", "ORDER", "OTHER", "OUGHT", "OUTER", "OWNER",
  "OXIDE", "OZONE", "PAINT", "PANEL", "PANIC", "PAPER", "PARTY", "PASTA", "PATCH",
  "PAUSE", "PEACE", "PEARL", "PENNY", "PHASE", "PHONE", "PHOTO", "PIANO", "PIECE",
  "PILOT", "PINCH", "PITCH", "PIXEL", "PLACE", "PLAIN", "PLANE", "PLANT", "PLATE",
  "PLAZA", "PLEAD", "POINT", "POLAR", "POUND", "POWER", "PRESS", "PRICE", "PRIDE",
  "PRIME", "PRINT", "PRIOR", "PRIZE", "PROBE", "PROOF", "PROSE", "PROUD", "PROVE",
  "PROXY", "PULSE", "PUNCH", "PUPIL", "PURSE", "QUEEN", "QUERY", "QUEST", "QUEUE",
  "QUICK", "QUIET", "QUOTA", "QUOTE", "RADAR", "RADIO", "RAISE", "RALLY", "RANGE",
  "RAPID", "RATIO", "REACH", "REACT", "REALM", "REBEL", "REFER", "REIGN", "RELAY",
  "REMIT", "RENAL", "RENEW", "REPAY", "REPLY", "RESET", "RIDER", "RIDGE", "RIFLE",
  "RIGHT", "RIGID", "RISKY", "RIVAL", "RIVER", "ROBOT", "ROCKY", "ROGUE", "ROMAN",
  "ROUGH", "ROUND", "ROUTE", "ROYAL", "RUGBY", "RULED", "RURAL", "SADLY", "SAINT",
  "SALAD", "SALON", "SANDY", "SATAN", "SAUCE", "SCALE", "SCARE", "SCENE", "SCENT",
  "SCOPE", "SCORE", "SCOUT", "SCRAP", "SERVE", "SETUP", "SEVEN", "SHADE", "SHAFT",
  "SHAKE", "SHALL", "SHAME", "SHAPE", "SHARE", "SHARK", "SHARP", "SHEEP", "SHEER",
  "SHEET", "SHELF", "SHELL", "SHIFT", "SHINE", "SHIRT", "SHOCK", "SHOOT", "SHORE",
  "SHORT", "SHOUT", "SHOWN", "SIGHT", "SIGMA", "SIGN", "SILLY", "SINCE", "SIXTH",
  "SIXTY", "SIZED", "SKILL", "SKIRT", "SKULL", "SLATE", "SLAVE", "SLEEP", "SLICE",
  "SLIDE", "SLOPE", "SMALL", "SMART", "SMELL", "SMILE", "SMITH", "SMOKE", "SNAKE",
  "SOLID", "SOLVE", "SORRY", "SOUND", "SOUTH", "SPACE", "SPARE", "SPARK", "SPAWN",
  "SPEAK", "SPEAR", "SPEED", "SPELL", "SPEND", "SPICE", "SPINE", "SPLIT", "SPOKE",
  "SPORT", "SPOOF", "SPRAY", "SQUAD", "STACK", "STAFF", "STAGE", "STAIN", "STAKE",
  "STALE", "STAMP", "STAND", "STARK", "START", "STATE", "STAYS", "STEAD", "STEAL",
  "STEAM", "STEEL", "STEEP", "STEER", "STERN", "STICK", "STIFF", "STILL", "STOCK",
  "STONE", "STOOD", "STORE", "STORM", "STORY", "STOVE", "STRIP", "STUCK", "STUDY",
  "STUFF", "STYLE", "SUGAR", "SUITE", "SUNNY", "SUPER", "SURGE", "SWAMP", "SWEAR",
  "SWEAT", "SWEEP", "SWEET", "SWEPT", "SWIFT", "SWING", "SWORD", "SYNTH", "TABLE",
  "TAKEN", "TASTE", "TEACH", "TEETH", "TEMPO", "TENSE", "TENTH", "TERMS", "TERRA",
  "TERRY", "TEXAS", "THANK", "THEFT", "THEIR", "THEME", "THERE", "THESE", "THICK",
  "THIEF", "THING", "THINK", "THIRD", "THOSE", "THREE", "THREW", "THROW", "THUMB",
  "TIGER", "TIGHT", "TIMES", "TIRED", "TITLE", "TODAY", "TOKEN", "TONAL", "TOOTH",
  "TOPIC", "TOTAL", "TOUCH", "TOUGH", "TOWER", "TOXIC", "TRACE", "TRACK", "TRADE",
  "TRAIL", "TRAIN", "TRAIT", "TRASH", "TREAT", "TREND", "TRIAL", "TRIBE", "TRICK",
  "TRIED", "TROOP", "TRUCK", "TRULY", "TRUMP", "TRUNK", "TRUST", "TRUTH", "TUMOR",
  "TUNER", "TWIST", "ULTRA", "UNCLE", "UNDER", "UNIFY", "UNION", "UNITE", "UNITY",
  "UNTIL", "UPPER", "UPSET", "URBAN", "USAGE", "USUAL", "VALID", "VALUE", "VAULT",
  "VENOM", "VENUE", "VERSE", "VIDEO", "VIGOR", "VINYL", "VIRAL", "VIRUS", "VISIT",
  "VITAL", "VIVID", "VOCAL", "VOICE", "VOTER", "WAGON", "WASTE", "WATCH", "WATER",
  "WAVED", "WEIGH", "WEIRD", "WHEAT", "WHEEL", "WHERE", "WHICH", "WHILE", "WHITE",
  "WHOLE", "WHOSE", "WIDTH", "WIRED", "WITCH", "WOMAN", "WOODS", "WORLD", "WORRY",
  "WORSE", "WORST", "WORTH", "WOULD", "WOUND", "WRATH", "WRECK", "WRIST", "WRITE",
  "WRONG", "WROTE", "XENON", "YACHT", "YIELD", "YOUNG", "YOUTH", "ZEBRA", "ZONAL",
];

function randomRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isElementActuallyVisible(el) {
  if (!el || el.classList.contains("eye-result-snapshot")) return false;
  let cur = el;
  while (cur && cur.nodeType === 1) {
    if (cur.hasAttribute("hidden")) return false;
    const style = getComputedStyle(cur);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      parseFloat(style.opacity) <= 0.05
    ) {
      return false;
    }
    cur = cur.parentElement;
  }
  return true;
}

function isContainerVisible(id) {
  return isElementActuallyVisible(document.getElementById(id));
}

function isFlashVisible() {
  const flash = document.getElementById("flash");
  return Boolean(
    flash &&
      (!flash.classList.contains("hidden") ||
        flash.classList.contains("eye-result-visible")),
  );
}

// ── Keyboard & Mouse Input Primitives ─────────────────────────────────────

function getKeySpec(input) {
  const raw = String(input || "").trim().toUpperCase();
  if (raw === "SPACE" || raw === " ") {
    return { key: " ", code: "Space", keyCode: 32 };
  }
  if (raw === "ENTER") {
    return { key: "Enter", code: "Enter", keyCode: 13 };
  }
  if (raw === "BACKSPACE") {
    return { key: "Backspace", code: "Backspace", keyCode: 8 };
  }
  if (raw === "UP" || raw === "ARROWUP" || raw === "↑") {
    return { key: "ArrowUp", code: "ArrowUp", keyCode: 38 };
  }
  if (raw === "DOWN" || raw === "ARROWDOWN" || raw === "↓") {
    return { key: "ArrowDown", code: "ArrowDown", keyCode: 40 };
  }
  if (raw === "LEFT" || raw === "ARROWLEFT" || raw === "←") {
    return { key: "ArrowLeft", code: "ArrowLeft", keyCode: 37 };
  }
  if (raw === "RIGHT" || raw === "ARROWRIGHT" || raw === "→") {
    return { key: "ArrowRight", code: "ArrowRight", keyCode: 39 };
  }
  if (/^[0-9]$/.test(raw)) {
    const kc = raw.charCodeAt(0);
    return { key: raw, code: "Digit" + raw, keyCode: kc };
  }
  if (/^[A-Z]$/.test(raw)) {
    const kc = raw.charCodeAt(0);
    return { key: raw.toLowerCase(), code: "Key" + raw, keyCode: kc };
  }
  return { key: raw, code: raw, keyCode: raw.charCodeAt(0) || 69 };
}

function dispatchKey(type, specOrName, target = document) {
  const spec = typeof specOrName === "string" ? getKeySpec(specOrName) : specOrName;
  const ev = new KeyboardEvent(type, {
    key: spec.key,
    code: spec.code,
    keyCode: spec.keyCode,
    which: spec.keyCode,
    bubbles: true,
    cancelable: true,
  });
  if (ev.keyCode !== spec.keyCode) {
    Object.defineProperty(ev, "keyCode", { get: () => spec.keyCode });
    Object.defineProperty(ev, "which", { get: () => spec.keyCode });
  }
  target.dispatchEvent(ev);
}

function tapKey(ctx, specOrName, holdMs = 45) {
  const spec = typeof specOrName === "string" ? getKeySpec(specOrName) : specOrName;
  const jitterHold = Math.max(24, holdMs + randomRange(-6, 20));
  dispatchKey("keydown", spec);
  ctx.setTimeout(() => dispatchKey("keyup", spec), jitterHold);
}

function tapExactChar(ctx, ch, holdMs = 42) {
  const kc = ch.toUpperCase().charCodeAt(0);
  const spec = { key: ch, code: ch === " " ? "Space" : "Key" + ch.toUpperCase(), keyCode: kc };
  const jitterHold = Math.max(24, holdMs + randomRange(-5, 18));
  dispatchKey("keydown", spec);
  ctx.setTimeout(() => dispatchKey("keyup", spec), jitterHold);
}

function holdKey(ctx, name, shouldHold) {
  const spec = getKeySpec(name);
  const wasHeld = ctx.heldKeys.has(spec.code);
  if (shouldHold && !wasHeld) {
    ctx.heldKeys.set(spec.code, spec);
    dispatchKey("keydown", spec);
  } else if (!shouldHold && wasHeld) {
    ctx.heldKeys.delete(spec.code);
    dispatchKey("keyup", spec);
  }
}

function clickElement(el) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const jitterX = (Math.random() - 0.5) * Math.min(10, rect.width * 0.28);
  const jitterY = (Math.random() - 0.5) * Math.min(8, rect.height * 0.26);
  const cx = rect.left + rect.width / 2 + jitterX;
  const cy = rect.top + rect.height / 2 + jitterY;
  el.dispatchEvent(
    new MouseEvent("mousemove", {
      clientX: cx,
      clientY: cy,
      bubbles: true,
      cancelable: true,
    }),
  );
  el.dispatchEvent(
    new MouseEvent("click", {
      clientX: cx,
      clientY: cy,
      bubbles: true,
      cancelable: true,
    }),
  );
}

function canvasToClient(canvas, x, y) {
  const rect = canvas.getBoundingClientRect();
  return {
    clientX: rect.left + (x / (canvas.width || 1)) * rect.width,
    clientY: rect.top + (y / (canvas.height || 1)) * rect.height,
  };
}

const canvasCursorMemory = new WeakMap();

function dispatchCanvasMouse(canvas, type, x, y, target = canvas) {
  canvasCursorMemory.set(canvas, { x, y });
  const pt = canvasToClient(canvas, x, y);
  target.dispatchEvent(
    new MouseEvent(type, {
      clientX: pt.clientX,
      clientY: pt.clientY,
      button: 0,
      bubbles: true,
      cancelable: true,
    }),
  );
}

function clickCanvas(canvas, x, y, includeDown = false, jitterPx = 2.0) {
  const jx = x + (Math.random() * 2 - 1) * jitterPx;
  const jy = y + (Math.random() * 2 - 1) * jitterPx;
  dispatchCanvasMouse(canvas, "mousemove", jx, jy);
  if (includeDown) {
    dispatchCanvasMouse(canvas, "mousedown", jx, jy);
    dispatchCanvasMouse(canvas, "mouseup", jx, jy, window);
  }
  dispatchCanvasMouse(canvas, "click", jx, jy);
}

function glideClickCanvas(ctx, canvas, x, y, durationMs = 110, jitterPx = 2.0, onDone) {
  const prev = canvasCursorMemory.get(canvas) || {
    x: (canvas.width || 400) / 2 + randomRange(-40, 40),
    y: (canvas.height || 300) / 2 + randomRange(-30, 30),
  };
  const jx = x + (Math.random() * 2 - 1) * jitterPx;
  const jy = y + (Math.random() * 2 - 1) * jitterPx;
  const dist = Math.hypot(jx - prev.x, jy - prev.y);
  const steps = Math.max(3, Math.min(9, Math.round(dist / 35)));
  const arcSign = Math.random() < 0.5 ? -1 : 1;
  const arcMag = Math.min(18, dist * 0.08) * arcSign;
  const dx = jx - prev.x, dy = jy - prev.y;
  const nx = dist > 1 ? -dy / dist : 0, ny = dist > 1 ? dx / dist : 0;
  let step = 0;

  function tick() {
    if (!ctx.isAlive() || !canvas.isConnected) return;
    step++;
    const rawT = Math.min(1, step / steps);
    const t = rawT * rawT * (3 - 2 * rawT);
    const arc = Math.sin(Math.PI * rawT) * arcMag;
    const curX = prev.x + dx * t + nx * arc;
    const curY = prev.y + dy * t + ny * arc;
    dispatchCanvasMouse(canvas, "mousemove", curX, curY);
    if (step < steps) {
      ctx.setTimeout(tick, Math.max(12, Math.round(durationMs / steps)));
    } else {
      clickCanvas(canvas, jx, jy, false, 0);
      if (onDone) onDone();
    }
  }
  ctx.setTimeout(tick, Math.max(12, Math.round(durationMs / steps)));
}

function dragCanvas(ctx, canvas, x1, y1, x2, y2, durationMs, onDone) {
  const sx = x1 + (Math.random() * 2 - 1) * 1.5;
  const sy = y1 + (Math.random() * 2 - 1) * 1.5;
  const ex = x2 + (Math.random() * 2 - 1) * 1.8;
  const ey = y2 + (Math.random() * 2 - 1) * 1.8;
  dispatchCanvasMouse(canvas, "mousemove", sx, sy);
  dispatchCanvasMouse(canvas, "mousedown", sx, sy);
  const steps = Math.max(5, Math.round(durationMs / 20));
  const dist = Math.hypot(ex - sx, ey - sy);
  const arcMag = Math.min(20, dist * 0.07) * (Math.random() < 0.5 ? -1 : 1);
  const dx = ex - sx, dy = ey - sy;
  const nx = dist > 1 ? -dy / dist : 0, ny = dist > 1 ? dx / dist : 0;
  let step = 0;

  function tick() {
    step++;
    const rawT = Math.min(1, step / steps);
    const t = rawT * rawT * (3 - 2 * rawT);
    const arc = Math.sin(Math.PI * rawT) * arcMag;
    const curX = sx + dx * t + nx * arc;
    const curY = sy + dy * t + ny * arc;
    dispatchCanvasMouse(canvas, "mousemove", curX, curY);
    if (t < 1) {
      ctx.setTimeout(tick, Math.max(12, Math.round(durationMs / steps)));
    } else {
      dispatchCanvasMouse(canvas, "mouseup", ex, ey, window);
      dispatchCanvasMouse(canvas, "mouseup", ex, ey, canvas);
      if (onDone) onDone();
    }
  }
  ctx.setTimeout(tick, Math.max(12, Math.round(durationMs / steps)));
}

// ── Color Normalization & Canvas Draw-Call Spy ────────────────────────────

const _colorCtx = (() => {
  try {
    return document.createElement("canvas").getContext("2d");
  } catch {
    return null;
  }
})();

function parseColorRgb(colorStr) {
  if (!colorStr || typeof colorStr !== "string") return null;
  const s = colorStr.trim().toLowerCase();
  if (s === "transparent" || s === "none") return null;
  let norm = s;
  if (_colorCtx && !s.startsWith("rgb")) {
    _colorCtx.fillStyle = "#010203";
    _colorCtx.fillStyle = colorStr;
    norm = _colorCtx.fillStyle.toLowerCase();
  }
  if (norm.startsWith("#")) {
    const h = norm.slice(1);
    const n = h.length === 3
      ? [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16)]
      : [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    return { r: n[0], g: n[1], b: n[2], a: 1 };
  }
  const m = norm.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (m) {
    return {
      r: Number(m[1]),
      g: Number(m[2]),
      b: Number(m[3]),
      a: m[4] !== undefined ? Number(m[4]) : 1,
    };
  }
  return null;
}

function sameColor(c1, c2, tol = 28) {
  const a = typeof c1 === "string" ? parseColorRgb(c1) : c1;
  const b = typeof c2 === "string" ? parseColorRgb(c2) : c2;
  if (!a || !b || a.a < 0.05 || b.a < 0.05) return false;
  return (
    Math.abs(a.r - b.r) <= tol &&
    Math.abs(a.g - b.g) <= tol &&
    Math.abs(a.b - b.b) <= tol
  );
}

function getThemeColors() {
  const cs = getComputedStyle(document.documentElement);
  return {
    accent: parseColorRgb((cs.getPropertyValue("--accent") || "#49b2ff").trim() || "#49b2ff"),
    success: parseColorRgb((cs.getPropertyValue("--success") || "#0077ff").trim() || "#0077ff"),
    danger: parseColorRgb((cs.getPropertyValue("--danger") || "#ff3b5c").trim() || "#ff3b5c"),
    white: { r: 255, g: 255, b: 255, a: 1 },
    orange: { r: 255, g: 138, b: 0, a: 1 },
  };
}

const canvasFrames = new WeakMap();

const canvasSpySym = Symbol();

(function installCanvasSpy() {
  if (
    typeof CanvasRenderingContext2D === "undefined" ||
    CanvasRenderingContext2D.prototype[canvasSpySym]
  ) {
    return;
  }
  CanvasRenderingContext2D.prototype[canvasSpySym] = true;

  const proto = CanvasRenderingContext2D.prototype;
  const orig = {
    clearRect: proto.clearRect,
    beginPath: proto.beginPath,
    moveTo: proto.moveTo,
    lineTo: proto.lineTo,
    bezierCurveTo: proto.bezierCurveTo,
    arc: proto.arc,
    rect: proto.rect,
    ellipse: proto.ellipse,
    fillRect: proto.fillRect,
    strokeRect: proto.strokeRect,
    fill: proto.fill,
    stroke: proto.stroke,
    fillText: proto.fillText,
  };

  function ensureRecorder(ctx) {
    const canvas = ctx?.canvas;
    if (!canvas) return null;
    // Only record active minigame canvases
    if (canvas.id !== "untangle-canvas" && !canvas.closest("#board")) return null;
    let rec = canvasFrames.get(canvas);
    if (!rec) {
      rec = { cur: [], last: [], path: [] };
      canvasFrames.set(canvas, rec);
    }
    return rec;
  }

  function txPoint(ctx, x, y) {
    const m = ctx.getTransform();
    return {
      x: m.a * x + m.c * y + m.e,
      y: m.b * x + m.d * y + m.f,
    };
  }

  proto.clearRect = function (x, y, w, h) {
    const rec = ensureRecorder(this);
    if (rec && w >= 80 && h >= 80) {
      rec.last = rec.cur;
      rec.cur = [];
      rec.path = [];
    }
    return orig.clearRect.apply(this, arguments);
  };

  proto.beginPath = function () {
    const rec = ensureRecorder(this);
    if (rec) rec.path = [];
    return orig.beginPath.apply(this, arguments);
  };

  proto.moveTo = function (x, y) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.path.push({ op: "M", x: p.x, y: p.y });
    }
    return orig.moveTo.apply(this, arguments);
  };

  proto.lineTo = function (x, y) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.path.push({ op: "L", x: p.x, y: p.y });
    }
    return orig.lineTo.apply(this, arguments);
  };

  proto.bezierCurveTo = function (cp1x, cp1y, cp2x, cp2y, x, y) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.path.push({ op: "B", x: p.x, y: p.y });
    }
    return orig.bezierCurveTo.apply(this, arguments);
  };

  proto.arc = function (x, y, r, startAngle, endAngle) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.path.push({ op: "A", x: p.x, y: p.y, r, startAngle, endAngle });
    }
    return orig.arc.apply(this, arguments);
  };

  proto.rect = function (x, y, w, h) {
    const rec = ensureRecorder(this);
    if (rec) {
      const m = this.getTransform();
      const p = txPoint(this, x, y);
      rec.path.push({ op: "R", x: p.x, y: p.y, w: m.a * w, h: m.d * h });
    }
    return orig.rect.apply(this, arguments);
  };

  proto.ellipse = function (x, y, rx, ry, rot, sa, ea) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.path.push({ op: "E", x: p.x, y: p.y, rx, ry, rot, sa, ea });
    }
    return orig.ellipse.apply(this, arguments);
  };

  proto.fillRect = function (x, y, w, h) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.cur.push({
        kind: "fillRect",
        x: p.x,
        y: p.y,
        w,
        h,
        fillStyle: this.fillStyle,
        shadowColor: this.shadowColor,
        globalAlpha: this.globalAlpha,
      });
    }
    return orig.fillRect.apply(this, arguments);
  };

  proto.strokeRect = function (x, y, w, h) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.cur.push({
        kind: "strokeRect",
        x: p.x,
        y: p.y,
        w,
        h,
        strokeStyle: this.strokeStyle,
        lineWidth: this.lineWidth,
      });
    }
    return orig.strokeRect.apply(this, arguments);
  };

  proto.fill = function () {
    const rec = ensureRecorder(this);
    if (rec && rec.path.length) {
      rec.cur.push({
        kind: "fill",
        path: rec.path.slice(),
        fillStyle: this.fillStyle,
        shadowColor: this.shadowColor,
        globalAlpha: this.globalAlpha,
      });
    }
    return orig.fill.apply(this, arguments);
  };

  proto.stroke = function () {
    const rec = ensureRecorder(this);
    if (rec && rec.path.length) {
      rec.cur.push({
        kind: "stroke",
        path: rec.path.slice(),
        strokeStyle: this.strokeStyle,
        lineWidth: this.lineWidth,
        shadowColor: this.shadowColor,
        globalAlpha: this.globalAlpha,
      });
    }
    return orig.stroke.apply(this, arguments);
  };

  proto.fillText = function (text, x, y) {
    const rec = ensureRecorder(this);
    if (rec) {
      const p = txPoint(this, x, y);
      rec.cur.push({
        kind: "text",
        text: String(text),
        x: p.x,
        y: p.y,
        fillStyle: this.fillStyle,
      });
    }
    return orig.fillText.apply(this, arguments);
  };
})();

function getLatestCanvasFrame(canvas) {
  const rec = canvasFrames.get(canvas);
  if (!rec) return [];
  return rec.last.length ? rec.last : rec.cur;
}

// ── Session / Bot Lifecycle ───────────────────────────────────────────────

function stopActiveBot() {
  botGen++;
  if (!activeBot) return;
  const bot = activeBot;
  activeBot = null;

  for (const id of bot.timers) clearTimeout(id);
  for (const id of bot.intervals) clearInterval(id);
  for (const id of bot.rafs) cancelAnimationFrame(id);
  for (const ob of bot.observers) {
    try { ob.disconnect(); } catch {}
  }
  for (const [, spec] of bot.heldKeys) {
    try { dispatchKey("keyup", spec); } catch {}
  }
  for (const fn of bot.cleanups) {
    try { fn(); } catch {}
  }
}

function createBotContext(name) {
  stopActiveBot();
  const myGen = ++botGen;
  const ctx = {
    name,
    gen: myGen,
    timers: new Set(),
    intervals: new Set(),
    rafs: new Set(),
    observers: new Set(),
    heldKeys: new Map(),
    cleanups: [],
    isAlive() {
      return isActiveCheat && activeBot === ctx && botGen === myGen;
    },
    setTimeout(fn, ms) {
      const id = setTimeout(() => {
        ctx.timers.delete(id);
        if (ctx.isAlive()) fn();
      }, ms);
      ctx.timers.add(id);
      return id;
    },
    setInterval(fn, ms) {
      const id = setInterval(() => {
        if (ctx.isAlive()) fn();
      }, ms);
      ctx.intervals.add(id);
      return id;
    },
    rafLoop(fn) {
      function step(ts) {
        ctx.rafs.delete(id);
        if (!ctx.isAlive()) return;
        const cont = fn(ts);
        if (cont !== false && ctx.isAlive()) {
          id = requestAnimationFrame(step);
          ctx.rafs.add(id);
        }
      }
      let id = requestAnimationFrame(step);
      ctx.rafs.add(id);
      return id;
    },
    observe(target, opts, cb) {
      const ob = new MutationObserver(() => {
        if (ctx.isAlive()) cb();
      });
      ob.observe(target, opts);
      ctx.observers.add(ob);
      return ob;
    },
    onCleanup(fn) {
      ctx.cleanups.push(fn);
    },
  };
  activeBot = ctx;
  return ctx;
}

// ── Pipe Pressure Grid Solver (pure DOM SVG reading) ──────────────────────

function solvePipePressureFromDom() {
  const cells = Array.from(document.querySelectorAll("#pipe-grid .pipe-cell"));
  if (!cells.length) return null;

  let maxR = 0, maxC = 0;
  let start = null, end = null;
  const grid = new Map();

  for (const el of cells) {
    const r = parseInt(el.getAttribute("data-row"), 10);
    const c = parseInt(el.getAttribute("data-col"), 10);
    maxR = Math.max(maxR, r);
    maxC = Math.max(maxC, c);

    const lines = Array.from(el.querySelectorAll("svg line"));
    const baseMask = [0, 0, 0, 0]; // [top, right, bottom, left]
    for (const ln of lines) {
      const x1 = ln.getAttribute("x1"), y1 = ln.getAttribute("y1");
      const x2 = ln.getAttribute("x2"), y2 = ln.getAttribute("y2");
      if (y1 === "0" || y2 === "0") baseMask[0] = 1;
      if (x1 === "50" || x2 === "50") baseMask[1] = 1;
      if (y1 === "50" || y2 === "50") baseMask[2] = 1;
      if (x1 === "0" || x2 === "0") baseMask[3] = 1;
    }
    const isStart = el.classList.contains("start-cell");
    const isEnd = el.classList.contains("end-cell");
    if (isStart) start = `${r},${c}`;
    if (isEnd) end = `${r},${c}`;
    grid.set(`${r},${c}`, { r, c, el, mask: baseMask, isEnd });
  }
  if (!start || !end) return null;

  const rotMask = (m, k) => {
    const out = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) out[(i + k) % 4] = m[i];
    return out;
  };
  const DIRS = [
    [-1, 0, 0, 2],
    [0, 1, 1, 3],
    [1, 0, 2, 0],
    [0, -1, 3, 1],
  ];

  // Shortest click-cost Dijkstra over rotating tiles on path from start to end
  const rows = maxR + 1, cols = maxC + 1;
  const best = new Map();
  const queue = [];

  for (let sr = 0; sr < 4; sr++) {
    const k = `${start}|${sr}`;
    best.set(k, { cost: sr, prev: null, cellKey: start, rot: sr });
    queue.push({ key: k, r: grid.get(start).r, c: grid.get(start).c, rot: sr, cost: sr });
  }

  let endGoalKey = null;
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost);
    const cur = queue.shift();
    const curCellKey = `${cur.r},${cur.c}`;
    if (curCellKey === end) {
      endGoalKey = cur.key;
      break;
    }
    if (cur.cost > best.get(cur.key).cost) continue;

    const myMask = rotMask(grid.get(curCellKey).mask, cur.rot);
    for (const [dr, dc, outDir, inDir] of DIRS) {
      if (!myMask[outDir]) continue;
      const nr = cur.r + dr, nc = cur.c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const nKey = `${nr},${nc}`;
      const nCell = grid.get(nKey);
      const maxRot = nCell.isEnd ? 1 : 4;
      for (let rOpt = 0; rOpt < maxRot; rOpt++) {
        const nMask = rotMask(nCell.mask, rOpt);
        if (!nMask[inDir]) continue;
        const nCost = cur.cost + rOpt;
        const stateKey = `${nKey}|${rOpt}`;
        const prevBest = best.get(stateKey);
        if (!prevBest || nCost < prevBest.cost) {
          best.set(stateKey, { cost: nCost, prev: cur.key, cellKey: nKey, rot: rOpt });
          queue.push({ key: stateKey, r: nr, c: nc, rot: rOpt, cost: nCost });
        }
      }
    }
  }

  if (!endGoalKey) return null;
  const clicks = [];
  let trace = endGoalKey;
  while (trace) {
    const node = best.get(trace);
    const cell = grid.get(node.cellKey);
    for (let i = 0; i < node.rot; i++) {
      clicks.push(cell.el);
    }
    trace = node.prev;
  }
  return clicks.reverse();
}

// ── WordCrack / CodeCrack Deductive Solvers ───────────────────────────────

function evaluateMastermind(guess, secret) {
  const res = new Array(secret.length);
  const sCopy = secret.slice();
  const gCopy = guess.slice();
  for (let i = 0; i < secret.length; i++) {
    if (gCopy[i] === sCopy[i]) {
      res[i] = "correct";
      sCopy[i] = null;
      gCopy[i] = null;
    }
  }
  for (let i = 0; i < secret.length; i++) {
    if (gCopy[i] === null) continue;
    const idx = sCopy.indexOf(gCopy[i]);
    if (idx !== -1) {
      res[i] = "wrong-position";
      sCopy[idx] = null;
    } else {
      res[i] = "not";
    }
  }
  return res;
}

// ── 29 Eye Game Bots ──────────────────────────────────────────────────────

const EYE_BOTS = {
  varhack: {
    containerId: "var-hack-container",
    isActive: () =>
      typeof varHackState !== "undefined"
        ? Boolean(varHackState.active)
        : isContainerVisible("var-hack-container"),
    run(ctx) {
      let nextNum = 1;
      let clicking = false;
      ctx.setInterval(() => {
        if (clicking) return;
        const groups = document.querySelector("#var-hack-container .var-groups");
        if (!groups || !groups.classList.contains("playing")) return;
        const target = groups.querySelector(`.var-group[data-number="${nextNum}"]:not(.good)`);
        if (!target) return;
        clicking = true;
        ctx.setTimeout(() => {
          clicking = false;
          if (!groups.classList.contains("playing")) return;
          clickElement(target);
          nextNum++;
        }, randomRange(130, 240));
      }, 60);
    },
  },

  keymash: {
    containerId: "keymash-container",
    isActive: () =>
      typeof keymashActive !== "undefined"
        ? Boolean(keymashActive)
        : isContainerVisible("keymash-container"),
    run(ctx) {
      ctx.setTimeout(() => {
        const step = () => {
          if (!ctx.isAlive()) return;
          if (typeof keymashActive !== "undefined" && !keymashActive) return;
          const keyTxt = document.getElementById("target-key")?.textContent?.trim() || "E";
          tapKey(ctx, keyTxt, randomRange(28, 46));
          ctx.setTimeout(step, randomRange(85, 130));
        };
        step();
      }, randomRange(180, 300));
    },
  },

  firewallPulse: {
    containerId: "hack-container",
    isActive: () => isContainerVisible("hack-container"),
    run(ctx) {
      let cooldownUntil = 0;
      let hitOffsetRatio = 0.25 + Math.random() * 0.45;
      ctx.rafLoop((now) => {
        if (!isContainerVisible("hack-container")) return false;
        if (now < cooldownUntil) return;
        const bar = document.querySelector("#hack-container .pulse-bar");
        const zone = document.querySelector("#hack-container .safe-zone");
        const btn = document.getElementById("hack-button");
        if (!bar || !zone || !btn) return;
        const bRect = bar.getBoundingClientRect();
        const zRect = zone.getBoundingClientRect();
        if (zRect.width <= 0 || bRect.width <= 0) return;
        const bCx = bRect.left + bRect.width / 2;
        const hitX = zRect.left + zRect.width * hitOffsetRatio;
        if (bCx >= zRect.left + 4 && bCx <= zRect.right - 4 && Math.abs(bCx - hitX) <= Math.max(14, zRect.width * 0.28)) {
          cooldownUntil = now + 260;
          hitOffsetRatio = 0.22 + Math.random() * 0.52;
          clickElement(btn);
        }
      });
    },
  },

  backdoorSequence: {
    containerId: "sequence-container",
    isActive: () =>
      window.backdoorSequenceFunctions?.isActive
        ? Boolean(window.backdoorSequenceFunctions.isActive())
        : isContainerVisible("sequence-container"),
    run(ctx) {
      let busy = false;
      ctx.setInterval(() => {
        if (busy) return;
        if (window.backdoorSequenceFunctions?.isActive && !window.backdoorSequenceFunctions.isActive()) {
          return;
        }
        const curBox = document.querySelector("#sequence-container .current-key .key-box");
        const ch = curBox?.textContent?.trim();
        if (!ch) return;
        busy = true;
        ctx.setTimeout(() => {
          busy = false;
          const latest = document.querySelector("#sequence-container .current-key .key-box")?.textContent?.trim();
          if (latest) tapKey(ctx, latest, 30);
        }, randomRange(125, 220));
      }, 50);
    },
  },

  rhythm: {
    containerId: "rhythm-container",
    isActive: () =>
      typeof rhythmActive !== "undefined"
        ? Boolean(rhythmActive)
        : isContainerVisible("rhythm-container"),
    run(ctx) {
      const hitSet = new WeakSet();
      ctx.rafLoop(() => {
        if (typeof rhythmActive !== "undefined" && !rhythmActive) return false;
        const hitZone = document.querySelector("#rhythm-container .hit-zone");
        if (!hitZone) return;
        const hitTop = hitZone.offsetTop;
        const notes = typeof rhythmNotes !== "undefined" ? rhythmNotes : [];
        const keys = typeof rhythmKeys !== "undefined" ? rhythmKeys : ["A", "S", "D", "F"];
        for (const n of notes) {
          if (!n || n.hit || hitSet.has(n)) continue;
          if (Math.abs(n.position - hitTop) <= 8) {
            hitSet.add(n);
            const k = keys[n.lane];
            if (k) tapKey(ctx, k, 40);
          }
        }
      });
    },
  },

  memory: {
    containerId: "memory-container",
    isActive: () => isContainerVisible("memory-container"),
    run(ctx) {
      let recorded = [];
      let roundStarted = false;
      let replaying = false;

      ctx.setInterval(() => {
        if (!isContainerVisible("memory-container")) return;
        const lit = Array.from(document.querySelectorAll("#memory-container .memory-square.lit"))
          .map((el) => el.getAttribute("data-index"));
        if (lit.length > 0) {
          recorded = lit;
          roundStarted = true;
          replaying = false;
          return;
        }

        const isPlay = typeof memoryGameState !== "undefined"
          ? Boolean(memoryGameState.gameActive && !memoryGameState.showingPattern)
          : roundStarted;
        if (roundStarted && isPlay && recorded.length > 0 && !replaying) {
          replaying = true;
          const seq = recorded.slice();
          recorded = [];
          roundStarted = false;
          let i = 0;
          const next = () => {
            if (!ctx.isAlive() || i >= seq.length) return;
            const sq = document.querySelector(`#memory-container .memory-square[data-index="${seq[i]}"]`);
            i++;
            if (sq) clickElement(sq);
            const pause = i > 3 && Math.random() < 0.25 ? randomRange(90, 170) : 0;
            ctx.setTimeout(next, randomRange(175, 285) + pause);
          };
          ctx.setTimeout(next, randomRange(320, 490));
        }
      }, 60);
    },
  },

  sequenceMemory: {
    containerId: "sequence-memory-container",
    isActive: () => isContainerVisible("sequence-memory-container"),
    run(ctx) {
      let seq = [];
      let lastLitIdx = null;
      let replaying = false;
      let wasShowing = false;

      ctx.setInterval(() => {
        if (!isContainerVisible("sequence-memory-container")) return;
        const msg = document.getElementById("sequence-memory-message")?.textContent || "";
        const showing = typeof sequenceMemoryGameState !== "undefined"
          ? Boolean(sequenceMemoryGameState.showingPattern)
          : msg.includes("Quan sát");

        if (showing) {
          if (!wasShowing) {
            seq = [];
            lastLitIdx = null;
            replaying = false;
          }
          wasShowing = true;
          const lit = document.querySelector("#sequence-memory-container .sequence-memory-square.lit");
          const idx = lit ? lit.getAttribute("data-index") : null;
          if (idx !== null && idx !== lastLitIdx) {
            seq.push(idx);
          }
          lastLitIdx = idx;
          return;
        }

        wasShowing = false;
        const canInput = typeof sequenceMemoryGameState !== "undefined"
          ? Boolean(sequenceMemoryGameState.gameActive)
          : msg.includes("Lặp lại");

        if (canInput && seq.length > 0 && !replaying) {
          replaying = true;
          const toClick = seq.slice();
          let i = 0;
          const next = () => {
            if (!ctx.isAlive() || i >= toClick.length) return;
            const sq = document.querySelector(`#sequence-memory-container .sequence-memory-square[data-index="${toClick[i]}"]`);
            i++;
            if (sq) clickElement(sq);
            ctx.setTimeout(next, randomRange(210, 330));
          };
          ctx.setTimeout(next, randomRange(280, 420));
        }
      }, 45);
    },
  },

  verbalMemory: {
    containerId: "verbal-memory-container",
    isActive: () =>
      !window.verbalMemoryMultiActive && isContainerVisible("verbal-memory-container"),
    run(ctx) {
      const seen = new Set();
      let handledIdx = -1;
      let pending = false;

      ctx.setInterval(() => {
        if (window.verbalMemoryMultiActive || pending) return;
        if (typeof verbalMemoryGameState === "undefined" || !verbalMemoryGameState.gameActive) return;
        const idx = verbalMemoryGameState.currentWordIndex;
        if (idx === handledIdx) return;
        const word = document.getElementById("verbal-memory-current-word")?.textContent?.trim();
        if (!word) return;

        handledIdx = idx;
        pending = true;
        const isSeen = seen.has(word);
        if (!isSeen) seen.add(word);

        ctx.setTimeout(() => {
          pending = false;
          const btn = document.getElementById(
            isSeen ? "verbal-memory-seen-btn" : "verbal-memory-new-btn",
          );
          if (btn) clickElement(btn);
        }, randomRange(380, 650));
      }, 60);
    },
  },

  numberedSequence: {
    containerId: "numbered-sequence-container",
    isActive: () => isContainerVisible("numbered-sequence-container"),
    run(ctx) {
      let map = new Map();
      let replaying = false;

      ctx.setInterval(() => {
        if (!isContainerVisible("numbered-sequence-container")) return;
        const litEls = document.querySelectorAll("#numbered-sequence-container .numbered-sequence-square.lit");
        for (const el of litEls) {
          const n = parseInt(el.textContent?.trim(), 10);
          if (Number.isFinite(n)) {
            if (n === 1 && !replaying && map.size > 1 && !map.has(1)) {
              map.clear();
            }
            map.set(n, el.getAttribute("data-index"));
          }
        }

        const isActive = typeof numberedSequenceGameState !== "undefined"
          ? Boolean(numberedSequenceGameState.gameActive && !numberedSequenceGameState.showingPattern)
          : litEls.length === 0 && map.size > 0;

        if (isActive && map.size > 0 && !replaying) {
          replaying = true;
          const ordered = Array.from(map.entries())
            .sort((a, b) => a[0] - b[0])
            .map((e) => e[1]);
          map.clear();
          let i = 0;
          const next = () => {
            if (!ctx.isAlive()) return;
            if (i >= ordered.length) {
              replaying = false;
              return;
            }
            const sq = document.querySelector(
              `#numbered-sequence-container .numbered-sequence-square[data-index="${ordered[i]}"]`,
            );
            i++;
            if (sq) clickElement(sq);
            ctx.setTimeout(next, randomRange(175, 290));
          };
          ctx.setTimeout(next, randomRange(250, 390));
        }
      }, 55);
    },
  },

  symbolSearch: {
    containerId: "symbol-search-container",
    isActive: () => isContainerVisible("symbol-search-container"),
    run(ctx) {
      let busy = false;
      ctx.setInterval(() => {
        if (busy) return;
        if (typeof symbolSearchState === "undefined" || !symbolSearchState.gameActive) return;

        const targetTokens = (document.getElementById("symbol-search-target")?.textContent || "")
          .trim()
          .split(/\s+/)
          .filter(Boolean);
        if (!targetTokens.length) return;

        const gridSize = symbolSearchState.config?.gridSize || 6;
        const flat = [];
        for (let r = 0; r < gridSize; r++) {
          for (let c = 0; c < gridSize; c++) {
            const cell = document.querySelector(
              `#symbol-search-container .symbol-search-cell[data-row="${r}"][data-col="${c}"]`,
            );
            flat.push(cell ? cell.textContent.trim() : "");
          }
        }

        let matchIdx = -1;
        for (let i = 0; i < flat.length; i++) {
          let ok = true;
          for (let j = 0; j < targetTokens.length; j++) {
            if (flat[(i + j) % flat.length] !== targetTokens[j]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            matchIdx = i;
            break;
          }
        }
        if (matchIdx === -1) return;

        const tRow = Math.floor(matchIdx / gridSize);
        const tCol = matchIdx % gridSize;
        const { row: cRow, col: cCol } = symbolSearchState.markerPosition;

        busy = true;
        ctx.setTimeout(() => {
          busy = false;
          if (!symbolSearchState.gameActive) return;
          if (cRow < tRow) tapKey(ctx, "ArrowDown", 30);
          else if (cRow > tRow) tapKey(ctx, "ArrowUp", 30);
          else if (cCol < tCol) tapKey(ctx, "ArrowRight", 30);
          else if (cCol > tCol) tapKey(ctx, "ArrowLeft", 30);
          else tapKey(ctx, "Enter", 35);
        }, randomRange(85, 135));
      }, 45);
    },
  },

  pipePressure: {
    containerId: "pipe-pressure-container",
    isActive: () => isContainerVisible("pipe-pressure-container"),
    run(ctx) {
      ctx.setTimeout(() => {
        const clicks = solvePipePressureFromDom();
        if (!clicks || !clicks.length) return;
        let i = 0;
        const next = () => {
          if (!ctx.isAlive() || !isContainerVisible("pipe-pressure-container")) return;
          if (i >= clicks.length) {
            // Re-check once in case layout needs additional twist
            const more = solvePipePressureFromDom();
            if (more && more.length) {
              clicks.push(...more);
            } else {
              return;
            }
          }
          clickElement(clicks[i++]);
          const scanPause = i % 4 === 0 ? randomRange(110, 210) : 0;
          ctx.setTimeout(next, randomRange(145, 255) + scanPause);
        };
        next();
      }, randomRange(480, 760));
    },
  },

  pairs: {
    containerId: "pairs-container",
    isActive: () => isContainerVisible("pairs-container"),
    run(ctx) {
      ctx.setTimeout(() => {
        const step = () => {
          if (!ctx.isAlive() || !isContainerVisible("pairs-container")) return;
          const cells = Array.from(
            document.querySelectorAll("#pairs-grid .pairs-cell:not(.matched):not(.pairs-extra)"),
          );
          if (cells.length < 2) return;

          const byIcon = new Map();
          let pair = null;
          for (const el of cells) {
            const icon = el.querySelector(".pairs-card-back")?.innerHTML || "";
            if (!icon) continue;
            if (byIcon.has(icon)) {
              pair = [byIcon.get(icon), el];
              break;
            }
            byIcon.set(icon, el);
          }
          if (!pair) return;

          clickElement(pair[0]);
          ctx.setTimeout(() => {
            clickElement(pair[1]);
            ctx.setTimeout(step, randomRange(260, 420));
          }, randomRange(170, 280));
        };
        step();
      }, randomRange(280, 440));
    },
  },

  memoryColors: {
    containerId: "memory-colors-container",
    isActive: () => isContainerVisible("memory-colors-container"),
    run(ctx) {
      let counts = new Map();
      let answeredRound = "";

      ctx.setInterval(() => {
        if (!isContainerVisible("memory-colors-container")) return;
        const ansSection = document.getElementById("mc-answer-section");
        const roundTxt = document.getElementById("mc-round")?.textContent?.trim() || "";
        const inAnswer = ansSection && getComputedStyle(ansSection).display !== "none";

        if (!inAnswer) {
          answeredRound = "";
          const colored = document.querySelectorAll("#memory-colors-grid .mc-cell.mc-colored");
          if (colored.length > 0) {
            const nextCounts = new Map();
            for (const c of colored) {
              const rgb = parseColorRgb(getComputedStyle(c).backgroundColor);
              if (!rgb) continue;
              const key = `${rgb.r},${rgb.g},${rgb.b}`;
              nextCounts.set(key, (nextCounts.get(key) || 0) + 1);
            }
            counts = nextCounts;
          }
          return;
        }

        if (answeredRound === roundTxt) return;
        const swatch = document.querySelector("#mc-question .mc-color-swatch");
        const input = document.getElementById("mc-answer-input");
        const btn = document.getElementById("mc-submit-btn");
        if (!swatch || !input || !btn || btn.disabled) return;

        answeredRound = roundTxt;
        const askRgb = parseColorRgb(getComputedStyle(swatch).backgroundColor);
        let answer = 0;
        if (askRgb) {
          const exact = counts.get(`${askRgb.r},${askRgb.g},${askRgb.b}`);
          if (exact !== undefined) {
            answer = exact;
          } else {
            for (const [k, v] of counts) {
              const [r, g, b] = k.split(",").map(Number);
              if (sameColor({ r, g, b, a: 1 }, askRgb, 35)) {
                answer = v;
                break;
              }
            }
          }
        }

        ctx.setTimeout(() => {
          input.value = String(answer);
          input.dispatchEvent(new Event("input", { bubbles: true }));
          ctx.setTimeout(() => clickElement(btn), randomRange(150, 260));
        }, randomRange(420, 720));
      }, 90);
    },
  },

  untangle: {
    containerId: "untangle-container",
    isActive: () => isContainerVisible("untangle-container"),
    run(ctx) {
      ctx.setTimeout(() => {
        const cvs = document.getElementById("untangle-canvas");
        if (!cvs) return;
        const frame = getLatestCanvasFrame(cvs);
        const rawNodes = [];
        const rawEdges = [];

        for (const item of frame) {
          if (item.kind === "stroke" && item.path.length === 2 && item.path[0].op === "M" && item.path[1].op === "L") {
            rawEdges.push([item.path[0], item.path[1]]);
          } else if (item.kind === "fill" && item.path.length === 1 && item.path[0].op === "A" && item.path[0].r >= 10) {
            rawNodes.push({ x: item.path[0].x, y: item.path[0].y });
          }
        }
        if (rawNodes.length < 3 || rawEdges.length < 2) return;

        const nearestNode = (pt) => {
          let best = 0, bestD = Infinity;
          for (let i = 0; i < rawNodes.length; i++) {
            const d = Math.hypot(rawNodes[i].x - pt.x, rawNodes[i].y - pt.y);
            if (d < bestD) { bestD = d; best = i; }
          }
          return best;
        };

        const edges = rawEdges.map(([a, b]) => [nearestNode(a), nearestNode(b)])
          .filter(([u, v]) => u !== v);

        const dir = (a, b, c) => (c.x - a.x) * (b.y - a.y) - (b.x - a.x) * (c.y - a.y);
        const hit = (p1, p2, p3, p4) => {
          const d1 = dir(p3, p4, p1), d2 = dir(p3, p4, p2);
          const d3 = dir(p1, p2, p3), d4 = dir(p1, p2, p4);
          return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
        };
        const countCross = (pts) => {
          let cnt = 0;
          for (let i = 0; i < edges.length; i++) {
            for (let j = i + 1; j < edges.length; j++) {
              const [a, b] = edges[i], [c, d] = edges[j];
              if (a === c || a === d || b === c || b === d) continue;
              if (hit(pts[a], pts[b], pts[c], pts[d])) cnt++;
            }
          }
          return cnt;
        };

        // Planar layout search: keep trying circle permutations + greedy relocation
        const W = cvs.width || 450, H = cvs.height || 380;
        const cx = W / 2, cy = H / 2, rad = Math.min(W, H) * 0.39;
        let solvedPts = rawNodes.map((p) => ({ x: p.x, y: p.y }));
        let bestCross = countCross(solvedPts);

        for (let attempt = 0; attempt < 250 && bestCross > 0; attempt++) {
          const trial = solvedPts.map((p) => ({ x: p.x, y: p.y }));
          if (attempt % 40 === 0) {
            const idxList = trial.map((_, i) => i).sort(() => Math.random() - 0.5);
            idxList.forEach((nIdx, k) => {
              const a = (k / trial.length) * Math.PI * 2;
              trial[nIdx] = { x: cx + Math.cos(a) * rad, y: cy + Math.sin(a) * rad };
            });
          } else {
            const pick = randomRange(0, trial.length - 1);
            trial[pick] = {
              x: randomRange(30, W - 30),
              y: randomRange(30, H - 30),
            };
          }
          const c = countCross(trial);
          if (c < bestCross) {
            bestCross = c;
            solvedPts = trial;
          }
        }

        // Drag only nodes that moved significantly
        const moves = [];
        for (let i = 0; i < rawNodes.length; i++) {
          if (Math.hypot(solvedPts[i].x - rawNodes[i].x, solvedPts[i].y - rawNodes[i].y) > 4) {
            moves.push({ from: rawNodes[i], to: solvedPts[i] });
          }
        }

        let mIdx = 0;
        const nextDrag = () => {
          if (!ctx.isAlive() || mIdx >= moves.length || !isContainerVisible("untangle-container")) return;
          const m = moves[mIdx++];
          dragCanvas(ctx, cvs, m.from.x, m.from.y, m.to.x, m.to.y, randomRange(140, 230), () => {
            ctx.setTimeout(nextDrag, randomRange(70, 140));
          });
        };
        nextDrag();
      }, randomRange(320, 480));
    },
  },

  fingerprint: {
    containerId: "fingerprint-container",
    isActive: () => isContainerVisible("fingerprint-container"),
    run(ctx) {
      const readMatched = () => {
        const txt = document.getElementById("fingerprint-matched")?.textContent || "0/5";
        return parseInt(txt.split("/")[0], 10) || 0;
      };

      ctx.setTimeout(() => {
        let row = 0;
        let baseline = readMatched();
        let triesInRow = 0;

        const step = () => {
          if (!ctx.isAlive() || !isContainerVisible("fingerprint-container") || row >= 5) return;
          const btn = document.querySelector(`.fp-arrow-right[data-row="${row}"]`);
          if (!btn) return;
          clickElement(btn);
          triesInRow++;

          const nowMatched = readMatched();
          if (nowMatched >= 5) return;
          if (nowMatched > baseline) {
            baseline = nowMatched;
            row++;
            triesInRow = 0;
          } else if (triesInRow >= 8) {
            // Started aligned and returned full cycle
            baseline = nowMatched;
            row++;
            triesInRow = 0;
          }
          ctx.setTimeout(step, randomRange(130, 220));
        };
        step();
      }, randomRange(280, 420));
    },
  },

  codeCrack: {
    containerId: "code-crack-container",
    isActive: () => isContainerVisible("code-crack-container"),
    run(ctx) {
      let candidates = null;
      let busy = false;
      let submittedCount = 0;

      const typeAndSubmit = (guessArr) => {
        busy = true;
        let idx = 0;
        const typeNext = () => {
          if (!ctx.isAlive() || !isContainerVisible("code-crack-container")) return;
          if (idx >= guessArr.length) {
            ctx.setTimeout(() => {
              tapKey(ctx, "Enter", 35);
              submittedCount++;
              // CodeCrack waits 1000ms after wrong attempt before clearing input
              ctx.setTimeout(() => { busy = false; }, randomRange(1250, 1550));
            }, randomRange(170, 310));
            return;
          }
          tapKey(ctx, String(guessArr[idx]), 32);
          idx++;
          ctx.setTimeout(typeNext, randomRange(120, 225));
        };
        typeNext();
      };

      ctx.setInterval(() => {
        if (busy || !isContainerVisible("code-crack-container")) return;
        const digitsLen = document.querySelectorAll("#code-crack-container .code-crack-digit").length || 4;
        const filled = document.querySelectorAll("#code-crack-container .code-crack-digit.filled").length;
        if (filled > 0) return;

        if (!candidates) {
          if (digitsLen <= 4) {
            const total = Math.pow(10, digitsLen);
            candidates = Array.from({ length: total }, (_, n) =>
              String(n).padStart(digitsLen, "0").split("").map(Number),
            );
          } else {
            candidates = [];
          }
        }

        // Filter candidates using visible #crack-history-list DOM feedback
        const entries = document.querySelectorAll("#crack-history-list .code-crack-history-entry");
        if (entries.length > 0 && candidates.length > 0) {
          const latest = entries[0];
          const spans = Array.from(latest.querySelectorAll(".code-crack-history-digit"));
          const g = spans.map((s) => parseInt(s.textContent, 10));
          const fb = spans.map((s) =>
            s.classList.contains("correct")
              ? "correct"
              : s.classList.contains("wrong-position")
                ? "wrong-position"
                : "not",
          );
          candidates = candidates.filter((cand) => {
            const sim = evaluateMastermind(g, cand);
            return sim.every((v, idx) => v === fb[idx]);
          });
        }

        let nextGuess;
        if (submittedCount === 0) {
          const openers = [
            [1, 2, 3, 4],
            [0, 4, 7, 2],
            [2, 5, 8, 1],
            [1, 3, 5, 7],
            [3, 6, 9, 0],
          ];
          const chosen = openers[Math.floor(Math.random() * openers.length)];
          nextGuess = Array.from({ length: digitsLen }, (_, i) => chosen[i % chosen.length]);
        } else if (candidates.length > 0) {
          nextGuess = candidates[Math.floor(Math.random() * Math.min(candidates.length, 6))];
        } else {
          nextGuess = Array.from({ length: digitsLen }, () => randomRange(0, 9));
        }

        busy = true;
        ctx.setTimeout(() => typeAndSubmit(nextGuess), submittedCount === 0 ? randomRange(320, 520) : randomRange(360, 620));
      }, 150);
    },
  },

  wordCrack: {
    containerId: "word-crack-container",
    isActive: () => isContainerVisible("word-crack-container"),
    run(ctx) {
      let candidates = null;
      let busy = false;
      let submittedCount = 0;

      const typeWord = (word) => {
        busy = true;
        let idx = 0;
        const typeNext = () => {
          if (!ctx.isAlive() || !isContainerVisible("word-crack-container")) return;
          if (idx >= word.length) {
            ctx.setTimeout(() => {
              tapKey(ctx, "Enter", 35);
              submittedCount++;
              ctx.setTimeout(() => { busy = false; }, randomRange(1280, 1600));
            }, randomRange(160, 300));
            return;
          }
          tapKey(ctx, word[idx], 32);
          idx++;
          ctx.setTimeout(typeNext, randomRange(110, 215));
        };
        typeNext();
      };

      ctx.setInterval(() => {
        if (busy || !isContainerVisible("word-crack-container")) return;
        const wordLen = document.querySelectorAll("#word-crack-container .word-crack-letter").length || 5;
        const filled = document.querySelectorAll("#word-crack-container .word-crack-letter.filled").length;
        if (filled > 0) return;

        if (!candidates) {
          candidates = WORD_CRACK_LIST.filter((w) => w.length === wordLen);
        }

        const entries = document.querySelectorAll("#word-history-list .word-crack-history-entry");
        if (entries.length > 0) {
          const latest = entries[0];
          const spans = Array.from(latest.querySelectorAll(".word-crack-history-letter"));
          const g = spans.map((s) => s.textContent.trim().toUpperCase());
          const fb = spans.map((s) =>
            s.classList.contains("correct")
              ? "correct"
              : s.classList.contains("wrong-position")
                ? "wrong-position"
                : "not",
          );
          candidates = candidates.filter((w) => {
            const sim = evaluateMastermind(g, w.split(""));
            return sim.every((v, idx) => v === fb[idx]);
          });
        }

        const openers = ["SLATE", "CRANE", "TRACE", "AUDIO", "STARE", "ARISE", "LEAST"].filter((w) => candidates.includes(w));
        const pick = submittedCount === 0 && openers.length
          ? openers[Math.floor(Math.random() * openers.length)]
          : (candidates[Math.floor(Math.random() * Math.min(candidates.length, 3))] || "CRANE");
        busy = true;
        ctx.setTimeout(() => typeWord(pick), submittedCount === 0 ? randomRange(320, 560) : randomRange(420, 740));
      }, 150);
    },
  },

  balance: {
    containerId: "balance-container",
    isActive: () => isContainerVisible("balance-container"),
    run(ctx) {
      let startedTap = false;
      ctx.setInterval(() => {
        if (!window.balanceGame || !window.balanceGame.active) return;
        if (!window.balanceGame.started) {
          if (!startedTap) {
            startedTap = true;
            ctx.setTimeout(() => tapKey(ctx, "E", 45), randomRange(220, 380));
          }
          return;
        }
        const n = window.balanceGame.needle || 0;
        if (n > 6) {
          holdKey(ctx, "E", false);
          holdKey(ctx, "Q", true);
        } else if (n < -6) {
          holdKey(ctx, "Q", false);
          holdKey(ctx, "E", true);
        } else if (Math.abs(n) <= 2) {
          holdKey(ctx, "Q", false);
          holdKey(ctx, "E", false);
        }
      }, 32);
    },
  },

  aimTest: {
    containerId: "aim-test-container",
    isActive: () => isContainerVisible("aim-test-container"),
    run(ctx) {
      const seen = new WeakSet();
      ctx.setInterval(() => {
        const target = document.querySelector("#aim-test-container .aim-test-target");
        if (!target || seen.has(target)) return;
        seen.add(target);
        ctx.setTimeout(() => {
          if (target.isConnected) clickElement(target);
        }, randomRange(245, 430));
      }, 35);
    },
  },

  circleClick: {
    containerId: "circle-click-container",
    isActive: () => isContainerVisible("circle-click-container"),
    run(ctx) {
      let lastRound = -1;
      ctx.rafLoop(() => {
        const g = window.circleClickGame;
        if (!g || !g.active) return false;
        if (g.flashState || g.currentRound === lastRound) return;
        if (typeof g.isInTargetZone === "function" && g.isInTargetZone()) {
          lastRound = g.currentRound;
          tapKey(ctx, g.currentKey || "E", 35);
        }
      });
    },
  },

  lockpick: {
    containerId: "lockpick-container",
    isActive: () => isContainerVisible("lockpick-container"),
    run(ctx) {
      let trackedRound = -1;
      let phase = "react";
      let phaseUntil = 0;
      let dir = 1;
      let willOvershoot = false;
      let overshootPeak = 0;
      let aimOffset = 0;
      let sawShake = false;

      const norm180 = (deg) => ((deg + 540) % 360) - 180;
      const stopRot = () => {
        holdKey(ctx, "A", false);
        holdKey(ctx, "D", false);
      };
      const rotDir = (d) => {
        holdKey(ctx, "A", d < 0);
        holdKey(ctx, "D", d > 0);
      };

      ctx.rafLoop((now) => {
        const g = window.lockpickGame;
        if (!g || !g.active) return false;

        if (g.isTransitioning) {
          stopRot();
          holdKey(ctx, "Space", false);
          return;
        }

        if (g.currentRound !== trackedRound) {
          trackedRound = g.currentRound;
          stopRot();
          holdKey(ctx, "Space", false);
          phase = "react";
          phaseUntil = now + randomRange(260, 440);
          dir = Math.random() < 0.5 ? 1 : -1;
          willOvershoot = Math.random() < 0.42;
          overshootPeak = g.sweetSpotSize * 0.5 + randomRange(5, 13);
          aimOffset = (Math.random() - 0.5) * Math.min(12, g.sweetSpotSize * 0.45);
          sawShake = false;
          return;
        }

        const sweetCenter = (g.sweetSpotStart + g.sweetSpotSize / 2) % 360;
        const diffAim = norm180(sweetCenter + aimOffset - g.angle);
        const distCenter = Math.abs(norm180(sweetCenter - g.angle));
        const inSpot = typeof g.isInSweetSpot === "function" && g.isInSweetSpot();

        if (phase === "react") {
          if (now >= phaseUntil) phase = "sweep";
          return;
        }

        if (phase === "sweep") {
          if (distCenter <= (g.config?.shakeRange || 40)) {
            sawShake = true;
          }
          if (willOvershoot && sawShake) {
            const passed = norm180(g.angle - sweetCenter) * dir;
            if (passed >= overshootPeak) {
              stopRot();
              phase = "overshoot";
              phaseUntil = now + randomRange(115, 195);
              return;
            }
          } else if (inSpot && Math.abs(diffAim) <= 4.5) {
            stopRot();
            phase = "confirm";
            phaseUntil = now + randomRange(105, 190);
            return;
          }

          // Feather speed slightly once the pick starts shaking near the sweet spot
          if (sawShake && Math.random() < 0.18) {
            stopRot();
          } else {
            rotDir(dir);
          }
          return;
        }

        if (phase === "overshoot") {
          if (now >= phaseUntil) {
            dir = norm180(sweetCenter + aimOffset - g.angle) >= 0 ? 1 : -1;
            phase = "align";
          }
          return;
        }

        if (phase === "align") {
          if (inSpot && Math.abs(diffAim) <= 4.5) {
            stopRot();
            phase = "confirm";
            phaseUntil = now + randomRange(100, 185);
            return;
          }
          const fixDir = diffAim >= 0 ? 1 : -1;
          if (Math.abs(diffAim) < 12 && Math.random() < 0.25) {
            stopRot();
          } else {
            rotDir(fixDir);
          }
          return;
        }

        if (phase === "confirm") {
          stopRot();
          if (now >= phaseUntil) {
            if (inSpot) {
              phase = "hold";
              holdKey(ctx, "Space", true);
            } else {
              phase = "align";
            }
          }
          return;
        }

        if (phase === "hold") {
          stopRot();
          if (!inSpot) {
            holdKey(ctx, "Space", false);
            phase = "align";
          } else {
            holdKey(ctx, "Space", true);
          }
        }
      });
    },
  },

  barHit: {
    containerId: "bar-hit-container",
    isActive: () => isContainerVisible("bar-hit-container"),
    run(ctx) {
      let lastRound = -1;
      ctx.rafLoop(() => {
        const g = window.barHitGame;
        if (!g || !g.active) return false;
        if (g.locked || g.currentRound === lastRound) return;
        const zone = document.querySelector("#bar-hit-container .bar-hit-zone.active-zone");
        if (zone) {
          lastRound = g.currentRound;
          const k = document.getElementById("bar-hit-key")?.textContent?.trim() || "E";
          tapKey(ctx, k, 35);
        }
      });
    },
  },

  skillCheck: {
    containerId: "skill-check-container",
    isActive: () => isContainerVisible("skill-check-container"),
    run(ctx) {
      let lastRound = -1;
      ctx.rafLoop(() => {
        const g = window.skillCheckGame;
        if (!g || !g.active) return false;
        if (g.locked || g.currentRound === lastRound) return;
        const perf = document.querySelector("#skill-check-container .skill-check-perfect");
        const usePerfect = perf && getComputedStyle(perf).display !== "none";
        const inRange = usePerfect
          ? perf.classList.contains("in-range")
          : document.querySelector("#skill-check-container .skill-check-zone.in-range");
        if (inRange) {
          lastRound = g.currentRound;
          const k = document.getElementById("skill-check-key")?.textContent?.trim() || "E";
          tapKey(ctx, k, 35);
        }
      });
    },
  },

  numberUp: {
    containerId: "number-up-container",
    isActive: () => isContainerVisible("number-up-container"),
    run(ctx) {
      let busy = false;
      ctx.setInterval(() => {
        if (busy || !isContainerVisible("number-up-container")) return;
        const nextNum = parseInt(document.getElementById("number-up-next")?.textContent?.trim(), 10);
        if (!Number.isFinite(nextNum)) return;
        const cell = document.querySelector(
          `#number-up-container .number-up-cell[data-number="${nextNum}"]:not(.nu-clicked)`,
        );
        if (!cell) return;
        busy = true;
        ctx.setTimeout(() => {
          busy = false;
          if (cell.isConnected && !cell.classList.contains("nu-clicked")) {
            clickElement(cell);
          }
        }, randomRange(115, 200));
      }, 45);
    },
  },

  keys: {
    containerId: "keys-game-container",
    isActive: () => isContainerVisible("keys-game-container"),
    run(ctx) {
      let busy = false;
      ctx.setInterval(() => {
        if (busy || !isContainerVisible("keys-game-container")) return;
        const activeCell = document.querySelector("#keys-game-container .keys-game-cell.kg-active");
        const ch = activeCell?.textContent?.trim();
        if (!ch) return;
        busy = true;
        ctx.setTimeout(() => {
          busy = false;
          const cur = document.querySelector("#keys-game-container .keys-game-cell.kg-active")?.textContent?.trim();
          if (cur) tapKey(ctx, cur, 30);
        }, randomRange(90, 165));
      }, 40);
    },
  },

  comboInput: {
    containerId: "combo-input-container",
    isActive: () => isContainerVisible("combo-input-container"),
    run(ctx) {
      let busy = false;
      ctx.setInterval(() => {
        if (busy || !isContainerVisible("combo-input-container")) return;
        const cur = document.querySelector("#ci-arrows .ci-arrow.ci-active");
        const sym = cur?.textContent?.trim();
        if (!sym) return;
        busy = true;
        ctx.setTimeout(() => {
          busy = false;
          const latestSym = document.querySelector("#ci-arrows .ci-arrow.ci-active")?.textContent?.trim();
          if (latestSym) tapKey(ctx, latestSym, 30);
        }, randomRange(100, 175));
      }, 40);
    },
  },

  holdZone: {
    containerId: "hold-zone-container",
    isActive: () => isContainerVisible("hold-zone-container"),
    run(ctx) {
      let lastRoundText = "";
      let holding = false;
      let readyToHold = false;

      ctx.rafLoop(() => {
        if (!isContainerVisible("hold-zone-container")) return false;
        const roundText = document.getElementById("hz-round")?.textContent?.trim() || "";
        const keyBadge = document.querySelector("#hz-key-hint .hz-key-badge")?.textContent?.trim() || "E";
        const ring = document.getElementById("hz-ring");
        const zone = document.getElementById("hz-zone");
        if (!ring || !zone) return;

        if (roundText && roundText !== lastRoundText) {
          lastRoundText = roundText;
          holding = false;
          readyToHold = false;
          holdKey(ctx, keyBadge, false);
          ctx.setTimeout(() => {
            if (!isContainerVisible("hold-zone-container")) return;
            readyToHold = true;
            holding = true;
            holdKey(ctx, keyBadge, true);
          }, randomRange(220, 360));
          return;
        }

        if (!holding || !readyToHold) return;
        const ringW = parseFloat(ring.style.width) || 220;
        const zOuter = parseFloat(zone.style.width) || 0;
        const zBand = parseFloat(zone.style.borderWidth) || 0;
        const zInner = Math.max(0, zOuter - 2 * zBand);
        if (zOuter > 0 && ringW <= (zOuter + zInner) / 2 + 1) {
          holding = false;
          readyToHold = false;
          holdKey(ctx, keyBadge, false);
        }
      });
    },
  },

  wireConnect: {
    containerId: "wire-connect-container",
    isActive: () => isContainerVisible("wire-connect-container"),
    run(ctx) {
      ctx.setTimeout(() => {
        const step = () => {
          if (!ctx.isAlive() || !isContainerVisible("wire-connect-container")) return;
          const dots = Array.from(document.querySelectorAll("#wire-connect-container .wc-dot:not(.wc-connected)"));
          const leftDot = dots.find((d) => d.querySelector(".wc-label.right"));
          if (!leftDot) return;
          const label = leftDot.querySelector(".wc-label.right")?.textContent?.trim();
          const rightDot = dots.find(
            (d) => d.querySelector(".wc-label.left")?.textContent?.trim() === label,
          );
          if (!rightDot) return;
          clickElement(leftDot);
          ctx.setTimeout(() => {
            clickElement(rightDot);
            ctx.setTimeout(step, randomRange(170, 290));
          }, randomRange(140, 240));
        };
        step();
      }, randomRange(260, 400));
    },
  },

  simonSays: {
    containerId: "simon-says-container",
    isActive: () => isContainerVisible("simon-says-container"),
    run(ctx) {
      const seq = [];
      let prevActiveId = null;
      let replaying = false;
      let wasDisabled = false;

      ctx.setInterval(() => {
        if (!isContainerVisible("simon-says-container")) return;
        const btns = [0, 1, 2, 3].map((i) => document.getElementById(`ss-btn-${i}`)).filter(Boolean);
        if (btns.length < 4) return;
        const disabled = btns[0].classList.contains("ss-disabled");

        if (disabled) {
          if (!wasDisabled) {
            seq.length = 0;
            prevActiveId = null;
            replaying = false;
          }
          wasDisabled = true;
          let activeId = null;
          for (let i = 0; i < 4; i++) {
            if (btns[i].classList.contains(`ss-active-${i}`)) {
              activeId = i;
              break;
            }
          }
          if (activeId !== null && activeId !== prevActiveId) {
            seq.push(activeId);
          }
          prevActiveId = activeId;
          return;
        }

        wasDisabled = false;
        if (seq.length > 0 && !replaying) {
          replaying = true;
          const playList = seq.slice();
          let i = 0;
          const next = () => {
            if (!ctx.isAlive() || i >= playList.length) return;
            const b = document.getElementById(`ss-btn-${playList[i++]}`);
            if (b) clickElement(b);
            ctx.setTimeout(next, randomRange(220, 340));
          };
          ctx.setTimeout(next, randomRange(240, 380));
        }
      }, 35);
    },
  },
};

// ── MG Engine Bots (#board DOM + Canvas Frame Analysis) ───────────────────

function getBoardCanvas() {
  return document.querySelector("#board canvas");
}

function solveMgKeypad(ctx) {
  let busy = false;
  let candidates = null;
  let tries = 0;

  const clickDigitSequence = (digits, onSubmitted) => {
    busy = true;
    const buttons = Array.from(document.querySelectorAll("#board #pad button"));
    const findBtn = (lbl) => buttons.find((b) => b.textContent.trim() === String(lbl));
    let i = 0;
    const next = () => {
      if (!ctx.isAlive()) return;
      if (i >= digits.length) {
        ctx.setTimeout(() => {
          const okBtn = findBtn("✓");
          if (okBtn) clickElement(okBtn);
          tries++;
          ctx.setTimeout(() => {
            busy = false;
            if (onSubmitted) onSubmitted();
          }, 260);
        }, randomRange(150, 240));
        return;
      }
      const b = findBtn(digits[i++]);
      if (b) clickElement(b);
      ctx.setTimeout(next, randomRange(110, 190));
    };
    next();
  };

  ctx.setInterval(() => {
    if (busy) return;
    if (document.getElementById("hud-tag")?.textContent?.trim() === "UNLOCKED") return;
    const len = document.querySelectorAll("#board #entry > div").length;
    if (!len) return;
    const rows = Array.from(document.querySelectorAll("#board #hist > div"));

    if (!candidates) {
      const total = Math.pow(10, len);
      candidates = total <= 100000
        ? Array.from({ length: total }, (_, n) => String(n).padStart(len, "0").split("").map(Number))
        : [];
    }

    if (rows.length > 0 && candidates.length > 0) {
      const lastRow = rows[rows.length - 1];
      const spans = lastRow.querySelectorAll("span");
      const guessDigits = (spans[0]?.textContent || "").trim().split(/\s+/).map(Number);
      const feedbackTxt = spans[1]?.textContent || "";
      const exactCount = (feedbackTxt.match(/●/g) || []).length;
      const partialCount = (feedbackTxt.match(/○/g) || []).length;

      if (guessDigits.length === len) {
        candidates = candidates.filter((cand) => {
          const sim = evaluateMastermind(guessDigits, cand);
          const e = sim.filter((x) => x === "correct").length;
          const p = sim.filter((x) => x === "wrong-position").length;
          return e === exactCount && p === partialCount;
        });
      }
    }

    let pick;
    if (tries === 0) {
      const openers = [
        [1, 2, 3, 4],
        [0, 3, 6, 9],
        [2, 5, 8, 1],
        [1, 4, 7, 2],
      ];
      const chosen = openers[Math.floor(Math.random() * openers.length)];
      pick = Array.from({ length: len }, (_, i) => chosen[i % chosen.length]);
    } else if (candidates.length > 0) {
      pick = candidates[Math.floor(Math.random() * Math.min(candidates.length, 5))];
    } else {
      pick = Array.from({ length: len }, () => randomRange(0, 9));
    }
    busy = true;
    ctx.setTimeout(() => clickDigitSequence(pick), tries === 0 ? randomRange(320, 520) : randomRange(360, 620));
  }, 120);
}

const MG_BOTS = {
  quicktime(ctx) {
    let busy = false;
    ctx.setInterval(() => {
      if (busy) return;
      const boxes = Array.from(document.querySelectorAll("#board #keys > div"));
      const cur = boxes.find((d) => (d.style.transform || "").includes("1.12"));
      const ch = cur?.textContent?.trim();
      if (!ch) return;
      busy = true;
      ctx.setTimeout(() => {
        busy = false;
        const latest = Array.from(document.querySelectorAll("#board #keys > div"))
          .find((d) => (d.style.transform || "").includes("1.12"))?.textContent?.trim();
        if (latest) tapKey(ctx, latest, 30);
      }, randomRange(130, 230));
    }, 45);
  },

  cuttheright(ctx) {
    ctx.setTimeout(() => {
      const box = document.querySelector("#board");
      const text = (box?.textContent || "").toUpperCase();
      const rows = Array.from(document.querySelectorAll("#board #wires > div"));
      if (!rows.length) return;

      const posMatch = text.match(/POSITION\s*#(\d+)/);
      let targetRow = null;
      if (posMatch) {
        targetRow = rows[parseInt(posMatch[1], 10) - 1] || null;
      } else {
        for (const color of ["RED", "BLUE", "GREEN", "YELLOW", "WHITE", "PURPLE", "ORANGE"]) {
          if (text.includes(color)) {
            targetRow = rows.find((r) => r.textContent.toUpperCase().includes(color));
            if (targetRow) break;
          }
        }
      }
      if (targetRow) clickElement(targetRow);
    }, randomRange(450, 800));
  },

  keypad: solveMgKeypad,

  mash(ctx) {
    ctx.setTimeout(() => {
      const step = () => {
        if (!ctx.isAlive() || !getBoardCanvas()) return;
        tapKey(ctx, "Space", randomRange(28, 45));
        ctx.setTimeout(step, randomRange(85, 130));
      };
      step();
    }, randomRange(180, 300));
  },

  targets(ctx) {
    /* Giữ lại bản giả lập chơi người thật để bật lại khi cần
    const theme = getThemeColors();
    let clickCooldownUntil = 0;
    const pendingClicks = [];

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      if (now < clickCooldownUntil || pendingClicks.length) return;
      const frame = getLatestCanvasFrame(cvs);

      for (const item of frame) {
        if (item.kind !== "stroke" || item.path.length !== 1) continue;
        const op = item.path[0];
        if (op.op !== "A" || op.r < 7) continue;
        if (sameColor(item.strokeStyle, theme.danger, 35)) continue;
        if (!sameColor(item.strokeStyle, theme.accent, 45)) continue;

        const reactDelay = randomRange(150, 260);
        const glideDur = randomRange(95, 165);
        clickCooldownUntil = now + reactDelay + glideDur + randomRange(65, 140);
        const x = op.x, y = op.y;
        const t = ctx.setTimeout(() => {
          const curCvs = getBoardCanvas();
          if (!curCvs) {
            const i = pendingClicks.indexOf(t);
            if (i !== -1) pendingClicks.splice(i, 1);
            return;
          }
          glideClickCanvas(ctx, curCvs, x, y, glideDur, Math.min(3.5, op.r * 0.28), () => {
            const i = pendingClicks.indexOf(t);
            if (i !== -1) pendingClicks.splice(i, 1);
          });
        }, reactDelay);
        pendingClicks.push(t);
        break;
      }
    });
    */

    // Skip thắng sau ~1–2s tổng thời gian (cộng 850ms flash Success của engine.js)
    const skipDelayMs = randomRange(250, 1100);
    ctx.setTimeout(() => {
      if (typeof MG !== "undefined" && MG._internal?.end) {
        MG._internal.end(true);
      }
    }, skipDelayMs);
  },

  skillcheck(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2, cy = cvs.height / 2;

      let zoneArc = null;
      let markerDot = null;
      for (const item of frame) {
        if (item.kind === "stroke" && item.path.length === 1 && item.path[0].op === "A") {
          const a = item.path[0];
          if (Math.abs(a.endAngle - a.startAngle) < Math.PI && sameColor(item.strokeStyle, theme.success, 40)) {
            zoneArc = a;
          }
        } else if (item.kind === "fill" && item.path.length === 1 && item.path[0].op === "A") {
          const a = item.path[0];
          if (a.r <= 12 && sameColor(item.fillStyle, theme.white, 30)) {
            markerDot = a;
          }
        }
      }
      if (!zoneArc || !markerDot) return;
      const dotAng = Math.atan2(markerDot.y - cy, markerDot.x - cx);
      let d = dotAng - zoneArc.startAngle;
      d = ((d % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const size = zoneArc.endAngle - zoneArc.startAngle;
      if (d >= 0.03 && d <= size - 0.02) {
        cooldownUntil = now + 220;
        tapKey(ctx, "Space", 35);
      }
    });
  },

  reaction(ctx) {
    const theme = getThemeColors();
    let firedForCurrentGreen = false;

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const greenCircle = frame.find(
        (item) =>
          item.kind === "fill" &&
          item.path[0]?.op === "A" &&
          item.path[0].r >= 50 &&
          sameColor(item.fillStyle, theme.success, 40),
      );
      if (!greenCircle) {
        firedForCurrentGreen = false;
        return;
      }
      if (!firedForCurrentGreen) {
        firedForCurrentGreen = true;
        ctx.setTimeout(() => tapKey(ctx, "Space", 42), randomRange(185, 285));
      }
    });
  },

  parry(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2, cy = cvs.height / 2;

      for (const item of frame) {
        if (item.kind !== "fill" || item.path.length !== 3) continue;
        if (!sameColor(item.fillStyle, theme.success, 40)) continue;
        const p = item.path[0];
        const dx = p.x - cx, dy = p.y - cy;
        let key = null;
        if (dx < -12 && Math.abs(dy) < 25) key = "ArrowLeft";
        else if (dx > 12 && Math.abs(dy) < 25) key = "ArrowRight";
        else if (dy < -12 && Math.abs(dx) < 25) key = "ArrowUp";
        if (key) {
          cooldownUntil = now + 180;
          tapKey(ctx, key, 35);
          break;
        }
      }
    });
  },

  thermite(ctx) {
    const theme = getThemeColors();
    const targets = [];
    let clicked = false;

    ctx.setInterval(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      if (tag === "MEMORIZE") {
        const frame = getLatestCanvasFrame(cvs);
        const found = [];
        for (const item of frame) {
          if (item.kind === "fillRect" && sameColor(item.fillStyle, theme.orange, 40)) {
            found.push({ x: item.x + item.w / 2, y: item.y + item.h / 2 });
          }
        }
        if (found.length > targets.length) {
          targets.length = 0;
          targets.push(...found);
        }
        return;
      }

      if (tag === "REPRODUCE" && targets.length > 0 && !clicked) {
        clicked = true;
        const list = targets.slice();
        let i = 0;
        const next = () => {
          if (!ctx.isAlive() || i >= list.length) return;
          const pt = list[i++];
          const curCvs = getBoardCanvas();
          if (curCvs) clickCanvas(curCvs, pt.x, pt.y);
          ctx.setTimeout(next, randomRange(150, 250));
        };
        ctx.setTimeout(next, randomRange(220, 350));
      }
    }, 60);
  },

  cooking(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    let targetRatio = 0.22 + Math.random() * 0.54;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const zone = frame.find((i) => i.kind === "strokeRect" && i.w > 20 && i.h > 20 && sameColor(i.strokeStyle, theme.success, 40));
      const bar = frame.find((i) => i.kind === "stroke" && i.path.length === 2 && sameColor(i.strokeStyle, theme.white, 30));
      if (!zone || !bar) return;
      const pos = bar.path[0].x;
      const aimX = zone.x + zone.w * targetRatio;
      if (pos >= zone.x + 5 && pos <= zone.x + zone.w - 5 && Math.abs(pos - aimX) <= Math.max(14, zone.w * 0.28)) {
        cooldownUntil = now + 220;
        targetRatio = 0.22 + Math.random() * 0.54;
        tapKey(ctx, "Space", 40);
      }
    });
  },

  flatline(ctx) {
    return MG_BOTS.cooking(ctx);
  },

  stacker(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const rects = frame.filter((i) => i.kind === "fillRect" && i.w > 8);
      if (rects.length < 2) return;
      const moving = rects[rects.length - 1];
      const base = rects[rects.length - 2];
      if (!sameColor(moving.fillStyle, theme.success, 40)) return;
      if (Math.abs(moving.x - base.x) <= Math.max(3, moving.w * 0.08)) {
        cooldownUntil = now + 180;
        tapKey(ctx, "Space", 35);
      }
    });
  },

  mining(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const crack = frame.find(
        (i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r >= 8 && sameColor(i.fillStyle, theme.accent, 40),
      );
      if (!crack) return;
      cooldownUntil = now + randomRange(280, 440);
      const p = crack.path[0];
      ctx.setTimeout(() => {
        const curCvs = getBoardCanvas();
        if (curCvs) glideClickCanvas(ctx, curCvs, p.x, p.y, randomRange(85, 145), 2.5);
      }, randomRange(130, 230));
    });
  },

  fishing(ctx) {
    const theme = getThemeColors();
    let nextToggleAt = 0;
    let biasY = 0;
    let nextBiasAt = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      if (now >= nextBiasAt) {
        biasY = (Math.random() * 2 - 1) * 7;
        nextBiasAt = now + randomRange(420, 820);
      }
      if (now < nextToggleAt) return;
      const frame = getLatestCanvasFrame(cvs);
      const fish = frame.find(
        (i) => i.kind === "fill" && i.path[0]?.op === "A" && Math.abs(i.path[0].r - 9) <= 2 && sameColor(i.fillStyle, theme.white, 30),
      );
      const zone = frame.find(
        (i) => i.kind === "strokeRect" && Math.abs(i.w - 70) <= 5,
      );
      if (!fish || !zone) return;
      const fishY = fish.path[0].y;
      const zoneCenter = zone.y + zone.h / 2 + biasY;
      if (fishY < zoneCenter - 9) {
        holdKey(ctx, "Space", true);
        nextToggleAt = now + randomRange(65, 115);
      } else if (fishY > zoneCenter + 9) {
        holdKey(ctx, "Space", false);
        nextToggleAt = now + randomRange(65, 115);
      }
    });
  },

  locksmith(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const targetLine = frame.find(
        (i) => i.kind === "stroke" && i.path.length === 2 && sameColor(i.strokeStyle, theme.success, 40) && i.path[0].y === i.path[1].y,
      );
      if (!targetLine) return;
      const targetX = (targetLine.path[0].x + targetLine.path[1].x) / 2;
      const targetY = targetLine.path[0].y;
      const activeBar = frame.find(
        (i) => i.kind === "fillRect" && i.w === 18 && Math.abs(i.x + 9 - targetX) <= 8 && sameColor(i.fillStyle, theme.accent, 40),
      );
      if (!activeBar) return;
      if (Math.abs(activeBar.y - targetY) <= 4.5) {
        cooldownUntil = now + 200;
        tapKey(ctx, "Space", 35);
      }
    });
  },

  livewire(ctx) {
    let dragging = false;
    ctx.setInterval(() => {
      if (dragging) return;
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const ports = frame.filter((i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r >= 9 && i.path[0].r <= 12);
      const strokes = frame.filter((i) => i.kind === "stroke" && i.path[0]?.op === "A" && i.path[0].r >= 9 && i.path[0].r <= 12);
      if (!ports.length || !strokes.length) return;

      const leftPorts = [];
      const rightPorts = [];
      for (let idx = 0; idx < Math.min(ports.length, strokes.length); idx++) {
        const pt = ports[idx].path[0];
        const color = strokes[idx].strokeStyle;
        const filled = sameColor(ports[idx].fillStyle, color, 25);
        const item = { x: pt.x, y: pt.y, color, filled };
        if (pt.x < cvs.width / 2) leftPorts.push(item);
        else rightPorts.push(item);
      }

      const nextLeft = leftPorts.find((p) => !p.filled);
      if (!nextLeft) return;
      const matchRight = rightPorts.find((r) => sameColor(r.color, nextLeft.color, 25));
      if (!matchRight) return;

      dragging = true;
      dragCanvas(ctx, cvs, nextLeft.x, nextLeft.y, matchRight.x, matchRight.y, randomRange(220, 360), () => {
        ctx.setTimeout(() => { dragging = false; }, randomRange(100, 180));
      });
    }, 100);
  },

  hotwire(ctx) {
    const theme = getThemeColors();
    let busy = false;
    let igniteCooldown = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      if (tag === "IGNITION") {
        if (now < igniteCooldown) return;
        const frame = getLatestCanvasFrame(cvs);
        const zone = frame.find((i) => i.kind === "strokeRect" && i.w >= 35 && i.h === 24);
        const bar = frame.find((i) => i.kind === "stroke" && i.path.length === 2 && sameColor(i.strokeStyle, theme.white, 30));
        if (!zone || !bar) return;
        if (bar.path[0].x >= zone.x + 5 && bar.path[0].x <= zone.x + zone.w - 5) {
          igniteCooldown = now + 220;
          tapKey(ctx, "Space", 35);
        }
        return;
      }

      if (busy) return;
      const frame = getLatestCanvasFrame(cvs);
      const strokes = frame.filter((i) => i.kind === "stroke" && i.path[0]?.op === "A" && i.path[0].r === 10);
      const fills = frame.filter((i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r === 10);
      if (!strokes.length || !fills.length) return;

      const lefts = [], rights = [];
      for (let i = 0; i < Math.min(strokes.length, fills.length); i++) {
        const pt = fills[i].path[0];
        const col = strokes[i].strokeStyle;
        const done = sameColor(fills[i].fillStyle, col, 25);
        if (pt.x < cvs.width / 2) lefts.push({ x: pt.x, y: pt.y, col, done });
        else rights.push({ x: pt.x, y: pt.y, col });
      }
      const nextL = lefts.find((p) => !p.done);
      if (!nextL) return;
      const matchR = rights.find((p) => sameColor(p.col, nextL.col, 25));
      if (!matchR) return;

      busy = true;
      dragCanvas(ctx, cvs, nextL.x, nextL.y, matchR.x, matchR.y, randomRange(210, 320), () => {
        ctx.setTimeout(() => { busy = false; }, randomRange(90, 160));
      });
    });
  },

  welding(ctx) {
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const seam = frame.find((i) => i.kind === "stroke" && i.path.length >= 4 && i.lineWidth >= 14);
      if (!seam) return;
      const pts = seam.path.map((p) => ({ x: p.x, y: p.y }));
      if (pts.length < 2) return;

      dispatchCanvasMouse(cvs, "mousedown", pts[0].x, pts[0].y);
      let seg = 0, x = pts[0].x, wobble = 0;
      const step = () => {
        if (!ctx.isAlive() || !getBoardCanvas()) return;
        x += 1.6 + Math.random() * 0.9;
        wobble += 0.35;
        while (seg < pts.length - 2 && x > pts[seg + 1].x) seg++;
        const a = pts[seg], b = pts[Math.min(pts.length - 1, seg + 1)];
        const denom = b.x - a.x || 1;
        const t = Math.max(0, Math.min(1, (x - a.x) / denom));
        const y = a.y + (b.y - a.y) * t + Math.sin(wobble) * 1.6 + (Math.random() - 0.5) * 1.1;
        dispatchCanvasMouse(cvs, "mousemove", x, y);
        if (x < pts[pts.length - 1].x + 2) {
          ctx.setTimeout(step, randomRange(14, 21));
        } else {
          dispatchCanvasMouse(cvs, "mouseup", x, y, window);
        }
      };
      ctx.setTimeout(step, 20);
    }, randomRange(320, 490));
  },

  lockpick(ctx) {
    const theme = getThemeColors();
    let ang = Math.random() * Math.PI * 2;
    let dir = Math.random() < 0.5 ? 1 : -1;
    let wobblePhase = Math.random() * Math.PI * 2;
    let phase = "react";
    let phaseUntil = performance.now() + randomRange(210, 360);
    let willOvershoot = Math.random() < 0.35;

    const checkHot = (frame) =>
      frame.some((i) => i.kind === "text" && i.text.includes("NHẤP NGAY")) ||
      frame.some(
        (i) => i.kind === "stroke" && i.path.length === 2 && sameColor(i.strokeStyle, theme.success, 40),
      );
    const checkWarm = (frame) =>
      frame.some((i) => i.kind === "text" && i.text.includes("warm"));

    const getRadius = () => {
      wobblePhase += 0.055 + Math.random() * 0.03;
      return 74 + Math.sin(wobblePhase) * 13 + Math.cos(wobblePhase * 1.7) * 5;
    };

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2;
      const cy = cvs.height / 2;
      const isHot = checkHot(frame);
      const isWarm = !isHot && checkWarm(frame);

      if (phase === "react" || phase === "cooldown") {
        if (now >= phaseUntil) phase = "scan";
        return;
      }

      if (phase === "scan") {
        if (isHot) {
          if (willOvershoot) {
            phase = "overshoot";
            phaseUntil = now + randomRange(65, 115);
          } else {
            phase = "settle";
            phaseUntil = now + randomRange(95, 170);
          }
          return;
        }
        const speed = isWarm
          ? 0.014 + Math.random() * 0.011
          : 0.034 + Math.random() * 0.022;
        ang = (ang + dir * speed + Math.PI * 2) % (Math.PI * 2);
        const r = getRadius();
        dispatchCanvasMouse(cvs, "mousemove", cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        return;
      }

      if (phase === "overshoot") {
        const r = getRadius();
        ang = (ang + dir * (0.02 + Math.random() * 0.012) + Math.PI * 2) % (Math.PI * 2);
        dispatchCanvasMouse(cvs, "mousemove", cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        if (now >= phaseUntil) {
          dir = -dir;
          willOvershoot = false;
          phase = "pauseReverse";
          phaseUntil = now + randomRange(75, 130);
        }
        return;
      }

      if (phase === "pauseReverse") {
        if (now >= phaseUntil) phase = "reverse";
        return;
      }

      if (phase === "reverse") {
        if (isHot) {
          phase = "settle";
          phaseUntil = now + randomRange(85, 150);
          return;
        }
        const r = getRadius();
        ang = (ang + dir * (0.013 + Math.random() * 0.009) + Math.PI * 2) % (Math.PI * 2);
        dispatchCanvasMouse(cvs, "mousemove", cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        return;
      }

      if (phase === "settle") {
        if (now < phaseUntil) return;
        if (isHot) {
          const r = 74 + Math.sin(wobblePhase) * 12;
          clickCanvas(cvs, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
          willOvershoot = Math.random() < 0.35;
          if (Math.random() < 0.45) dir = -dir;
          phase = "cooldown";
          phaseUntil = now + randomRange(200, 340);
        } else {
          dir = -dir;
          willOvershoot = false;
          phase = "reverse";
        }
      }
    });
  },

  vaultspin(ctx) {
    const theme = getThemeColors();
    let dragging = false;
    let curAng = 0;
    let settledUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < settledUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2, cy = cvs.height / 2;

      const litTick = frame.find(
        (i) =>
          i.kind === "stroke" &&
          i.path.length === 2 &&
          sameColor(i.strokeStyle, theme.accent, 35) &&
          Math.hypot(i.path[0].x - cx, i.path[0].y - cy) > 85,
      );
      const centerText = frame.find(
        (i) => i.kind === "text" && Math.hypot(i.x - cx, i.y - cy) < 15 && /^\d+$/.test(i.text),
      );
      if (!litTick || !centerText) return;

      const mx = (litTick.path[0].x + litTick.path[1].x) / 2;
      const my = (litTick.path[0].y + litTick.path[1].y) / 2;
      let a = Math.atan2(my - cy, mx - cx) + Math.PI / 2;
      if (a < 0) a += Math.PI * 2;
      const targetNum = Math.round((a / (Math.PI * 2)) * 40) % 40;
      const curNum = parseInt(centerText.text, 10);

      if (!dragging) {
        dragging = true;
        curAng = 0;
        dispatchCanvasMouse(cvs, "mousedown", cx + Math.cos(curAng) * 70, cy + Math.sin(curAng) * 70);
        return;
      }

      if (curNum === targetNum) {
        dragging = false;
        dispatchCanvasMouse(cvs, "mouseup", cx + Math.cos(curAng) * 70, cy + Math.sin(curAng) * 70, window);
        settledUntil = now + 260;
        return;
      }

      let diff = (targetNum - curNum + 40) % 40;
      const dir = diff <= 20 ? 1 : -1;
      const stepAng = dir * Math.min(0.11, Math.max(0.028, Math.min(diff, 40 - diff) * 0.03));
      curAng += stepAng;
      dispatchCanvasMouse(cvs, "mousemove", cx + Math.cos(curAng) * 70, cy + Math.sin(curAng) * 70);
    });
  },

  deadcalm(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    let restingBreath = false;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const breathBar = frame.find(
        (i) => i.kind === "fillRect" && i.y > cvs.height - 25 && i.w < cvs.width - 30 && i.h === 6 && !sameColor(i.fillStyle, { r: 255, g: 255, b: 255, a: 0.1 }, 20),
      );
      const breathRatio = breathBar ? breathBar.w / (cvs.width - 40) : 1;
      if (breathRatio < 0.2) restingBreath = true;
      else if (breathRatio > 0.65) restingBreath = false;
      holdKey(ctx, "Space", !restingBreath);

      if (now < cooldownUntil) return;
      const targetRing = frame.find(
        (i) => i.kind === "stroke" && i.path.length === 1 && i.path[0].op === "A" && i.path[0].r >= 20 && sameColor(i.strokeStyle, theme.danger, 40),
      );
      const cross = frame.find(
        (i) => i.kind === "stroke" && i.path.length === 1 && i.path[0].op === "A" && i.path[0].r === 10 && sameColor(i.strokeStyle, theme.accent, 40),
      );
      if (!targetRing || !cross) return;
      const t = targetRing.path[0], c = cross.path[0];
      if (Math.hypot(c.x - t.x, c.y - t.y) < t.r * 0.42) {
        cooldownUntil = now + 260;
        clickCanvas(cvs, c.x, c.y);
      }
    });
  },

  ghostsignal(ctx) {
    const theme = getThemeColors();
    let prevErr = Infinity;
    let freqDir = "ArrowUp";
    let phaseDir = "ArrowRight";
    let mode = "freq";
    let busyUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < busyUntil) return;
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      if (tag.startsWith("LOCKING")) return;

      const frame = getLatestCanvasFrame(cvs);
      const waves = frame.filter((i) => i.kind === "stroke" && i.path.length > 40);
      if (waves.length < 2) return;
      const ghost = waves.find((w) => !sameColor(w.strokeStyle, theme.accent, 40)) || waves[0];
      const mine = waves.find((w) => sameColor(w.strokeStyle, theme.accent, 40)) || waves[1];
      if (!ghost || !mine || ghost === mine) return;

      const len = Math.min(ghost.path.length, mine.path.length);
      let err = 0;
      for (let i = 4; i < len - 4; i += 2) {
        let avgG = 0;
        for (let k = -3; k <= 3; k++) avgG += ghost.path[i + k].y;
        avgG /= 7;
        err += Math.abs(avgG - mine.path[i].y);
      }

      if (err > prevErr + 8) {
        if (mode === "freq") freqDir = freqDir === "ArrowUp" ? "ArrowDown" : "ArrowUp";
        else phaseDir = phaseDir === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      }
      prevErr = err;
      mode = Math.random() < 0.55 ? "freq" : "phase";
      tapKey(ctx, mode === "freq" ? freqDir : phaseDir, 28);
      busyUntil = now + 52;
    });
  },

  steadydose(ctx) {
    let curY = null;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const zone = frame.find((i) => i.kind === "strokeRect" && i.w === 60 && i.h >= 24);
      if (!zone) return;
      const wobble = Math.sin(now * 0.007) * Math.min(5, zone.h * 0.18) + (Math.random() - 0.5) * 2.2;
      const goalY = zone.y + zone.h / 2 + wobble;
      curY = curY === null ? goalY : curY + (goalY - curY) * 0.28;
      const curX = cvs.width / 2 + Math.sin(now * 0.004) * 6;
      dispatchCanvasMouse(cvs, "mousemove", curX, curY);
    });
  },

  bluff(ctx) {
    let handledTag = "";
    ctx.setInterval(() => {
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      const tell = (document.getElementById("tell")?.textContent || "").toLowerCase();
      if (!tag || tag === handledTag || !tell) return;
      handledTag = tag;
      const isBluff = tell.includes("forced grin") || tell.includes("sweat") || tell.includes("too still");
      ctx.setTimeout(() => {
        const btn = document.getElementById(isBluff ? "call" : "fold");
        if (btn) clickElement(btn);
      }, randomRange(480, 820));
    }, 90);
  },

  decrypt(ctx) {
    let busy = false;
    ctx.setInterval(() => {
      if (busy) return;
      const target = document.getElementById("target")?.textContent?.trim() || "";
      const typedRaw = document.getElementById("typed")?.textContent || "";
      const typed = typedRaw.replace(/\u00A0/g, "").trim();
      if (!target) return;

      busy = true;
      ctx.setTimeout(() => {
        busy = false;
        const curTarget = document.getElementById("target")?.textContent?.trim() || "";
        const curTyped = (document.getElementById("typed")?.textContent || "").replace(/\u00A0/g, "").trim();
        if (!curTarget) return;
        if (curTyped.length >= curTarget.length) {
          tapKey(ctx, "Enter", 34);
        } else {
          tapExactChar(ctx, curTarget[curTyped.length], 28);
        }
      }, randomRange(90, 165));
    }, 40);
  },

  gaslight(ctx) {
    let lastItems = [];
    let answeredPrompt = "";
    ctx.setInterval(() => {
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      const board = document.getElementById("board");
      if (!board) return;

      if (tag.startsWith("OBSERVE")) {
        answeredPrompt = "";
        const spans = Array.from(board.querySelectorAll("span")).map((s) => s.textContent.trim()).filter(Boolean);
        if (spans.length) lastItems = spans;
        return;
      }

      if (tag === "RECALL") {
        const btns = Array.from(board.querySelectorAll("#opts button"));
        if (!btns.length) return;
        const prompt = board.textContent || "";
        if (prompt === answeredPrompt) return;
        answeredPrompt = prompt;

        let pick = btns[0];
        if (prompt.includes("Was this item")) {
          const present = lastItems.some((ic) => prompt.includes(ic));
          pick = btns.find((b) => b.textContent.trim() === (present ? "YES" : "NO")) || btns[0];
        } else if (prompt.includes("How many")) {
          pick = btns.find((b) => b.textContent.trim() === String(lastItems.length)) || btns[0];
        } else {
          pick = btns.find((b) => lastItems.includes(b.textContent.trim())) || btns[0];
        }
        ctx.setTimeout(() => clickElement(pick), randomRange(420, 740));
      }
    }, 80);
  },

  overflow(ctx) {
    const theme = getThemeColors();
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const sucRects = frame.filter((i) => i.kind === "fillRect" && i.w === 8 && i.h === 8 && sameColor(i.fillStyle, theme.success, 40));
      const tiles = frame.filter((i) => i.kind === "strokeRect");
      if (!tiles.length) return;

      const N = Math.round(Math.sqrt(tiles.length));
      const cell = cvs.width / N;
      const srcRect = sucRects.find((r) => r.x < 10);
      const drnRect = sucRects.find((r) => r.x > cvs.width - 20);
      const sr = srcRect ? Math.floor(srcRect.y / cell) : Math.floor(N / 2);
      const dr = drnRect ? Math.floor(drnRect.y / cell) : Math.floor(N / 2);

      const grid = Array.from({ length: N }, () => Array.from({ length: N }, () => []));
      for (const item of frame) {
        if (item.kind !== "stroke" || item.path.length !== 2 || !sameColor(item.strokeStyle, theme.accent, 40)) continue;
        const p0 = item.path[0], p1 = item.path[1];
        const c = Math.floor(p0.x / cell), r = Math.floor(p0.y / cell);
        if (r < 0 || r >= N || c < 0 || c >= N) continue;
        const dx = p1.x - p0.x, dy = p1.y - p0.y;
        let dir = -1;
        if (dy < -5) dir = 0;
        else if (dx > 5) dir = 1;
        else if (dy > 5) dir = 2;
        else if (dx < -5) dir = 3;
        if (dir >= 0 && !grid[r][c].includes(dir)) grid[r][c].push(dir);
      }

      const opp = (d) => (d + 2) % 4;
      const step = [[-1, 0], [0, 1], [1, 0], [0, -1]];
      const best = new Map();
      const q = [];

      for (let rot = 0; rot < 4; rot++) {
        const dirs = grid[sr][0].map((d) => (d + rot) % 4);
        if (!dirs.includes(3)) continue;
        const k = `${sr},0,3|${rot}`;
        best.set(k, { cost: rot, prev: null, r: sr, c: 0, rot, dirs });
        q.push({ key: k, r: sr, c: 0, enter: 3, cost: rot, dirs });
      }

      let goalKey = null;
      while (q.length) {
        q.sort((a, b) => a.cost - b.cost);
        const cur = q.shift();
        if (cur.cost > best.get(cur.key).cost) continue;
        const out = cur.dirs.find((d) => d !== cur.enter);
        if (out === undefined) continue;
        if (cur.r === dr && cur.c === N - 1 && out === 1) {
          goalKey = cur.key;
          break;
        }
        const nr = cur.r + step[out][0], nc = cur.c + step[out][1];
        if (nr < 0 || nr >= N || nc < 0 || nc >= N) continue;
        const inDir = opp(out);
        for (let rot = 0; rot < 4; rot++) {
          const nDirs = grid[nr][nc].map((d) => (d + rot) % 4);
          if (!nDirs.includes(inDir)) continue;
          const nCost = cur.cost + rot;
          const nk = `${nr},${nc},${inDir}|${rot}`;
          const pb = best.get(nk);
          if (!pb || nCost < pb.cost) {
            best.set(nk, { cost: nCost, prev: cur.key, r: nr, c: nc, rot, dirs: nDirs });
            q.push({ key: nk, r: nr, c: nc, enter: inDir, cost: nCost, dirs: nDirs });
          }
        }
      }

      if (!goalKey) return;
      const clicks = [];
      let trace = goalKey;
      while (trace) {
        const node = best.get(trace);
        for (let k = 0; k < node.rot; k++) {
          clicks.push({ x: (node.c + 0.5) * cell, y: (node.r + 0.5) * cell });
        }
        trace = node.prev;
      }
      clicks.reverse();

      let idx = 0;
      const runNext = () => {
        if (!ctx.isAlive() || idx >= clicks.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const pt = clicks[idx++];
        glideClickCanvas(ctx, curCvs, pt.x, pt.y, randomRange(70, 125), 2.5, () => {
          const pause = idx % 4 === 0 ? randomRange(90, 175) : 0;
          ctx.setTimeout(runNext, randomRange(115, 210) + pause);
        });
      };
      runNext();
    }, randomRange(450, 720));
  },

  breachmatrix(ctx) {
    ctx.setTimeout(() => {
      const mxBtns = Array.from(document.querySelectorAll("#board #mx button"));
      const seq = Array.from(document.querySelectorAll("#board #seq .bm-chip")).map((s) => s.textContent.trim());
      const bufLen = document.querySelectorAll("#board #buf .bm-chip").length || (seq.length + 2);
      const N = Math.round(Math.sqrt(mxBtns.length));
      if (!N || !seq.length) return;

      const mat = Array.from({ length: N }, (_, r) =>
        Array.from({ length: N }, (_, c) => mxBtns[r * N + c].textContent.trim()),
      );

      const used = new Set();
      let solution = null;
      const containsSeq = (buf) => {
        for (let s = 0; s <= buf.length - seq.length; s++) {
          if (seq.every((v, k) => buf[s + k] === v)) return true;
        }
        return false;
      };

      function dfs(mode, fixed, path, vals) {
        if (solution) return;
        if (containsSeq(vals)) { solution = path.slice(); return; }
        if (path.length >= bufLen) return;
        for (let i = 0; i < N; i++) {
          const r = mode === "row" ? fixed : i;
          const c = mode === "row" ? i : fixed;
          const k = `${r},${c}`;
          if (used.has(k)) continue;
          used.add(k);
          path.push([r, c]);
          vals.push(mat[r][c]);
          dfs(mode === "row" ? "col" : "row", mode === "row" ? c : r, path, vals);
          vals.pop();
          path.pop();
          used.delete(k);
          if (solution) return;
        }
      }
      dfs("row", 0, [], []);
      if (!solution) return;

      let idx = 0;
      const step = () => {
        if (!ctx.isAlive() || idx >= solution.length) return;
        const [r, c] = solution[idx++];
        const btn = document.querySelectorAll("#board #mx button")[r * N + c];
        if (btn) clickElement(btn);
        const pause = idx % 2 === 0 ? randomRange(90, 170) : 0;
        ctx.setTimeout(step, randomRange(260, 430) + pause);
      };
      step();
    }, randomRange(480, 780));
  },

  daemonrun(ctx) {
    const theme = getThemeColors();
    const COLS = 11, ROWS = 9, S = 30;
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
      for (const i of frame) {
        if (i.kind === "fillRect" && i.w === S && i.h === S) {
          const c = Math.round(i.x / S), r = Math.round(i.y / S);
          if (r >= 0 && r < ROWS && c >= 0 && c < COLS) grid[r][c] = 1;
        }
      }
      let player = null, trace = null;
      const frags = [];
      for (const i of frame) {
        if (i.kind !== "fill" || i.path[0]?.op !== "A") continue;
        const p = i.path[0];
        const cell = { r: Math.floor(p.y / S), c: Math.floor(p.x / S) };
        if (p.r <= 6 && sameColor(i.fillStyle, theme.success, 40)) frags.push(cell);
        else if (p.r >= 9 && sameColor(i.fillStyle, theme.accent, 40)) player = cell;
        else if (p.r >= 9 && sameColor(i.fillStyle, theme.danger, 40)) trace = cell;
      }
      if (!player || !frags.length) return;

      const dirs = [[-1, 0, "ArrowUp"], [1, 0, "ArrowDown"], [0, -1, "ArrowLeft"], [0, 1, "ArrowRight"]];
      const q = [{ r: player.r, c: player.c, firstKey: null }];
      const seen = new Set([`${player.r},${player.c}`]);
      const fragKeys = new Set(frags.map((f) => `${f.r},${f.c}`));
      let chosenKey = null;

      while (q.length) {
        const cur = q.shift();
        if (fragKeys.has(`${cur.r},${cur.c}`) && cur.firstKey) {
          chosenKey = cur.firstKey;
          break;
        }
        for (const [dr, dc, keyName] of dirs) {
          const nr = cur.r + dr, nc = cur.c + dc;
          const k = `${nr},${nc}`;
          if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || grid[nr][nc] || seen.has(k)) continue;
          if (!cur.firstKey && trace && Math.abs(nr - trace.r) + Math.abs(nc - trace.c) <= 1) continue;
          seen.add(k);
          q.push({ r: nr, c: nc, firstKey: cur.firstKey || keyName });
        }
      }
      if (!chosenKey) {
        for (const [dr, dc, keyName] of dirs) {
          const nr = player.r + dr, nc = player.c + dc;
          if (grid[nr]?.[nc] === 0) { chosenKey = keyName; break; }
        }
      }
      if (chosenKey) {
        cooldownUntil = now + 115;
        tapKey(ctx, chosenKey, 28);
      }
    });
  },

  pulse(ctx) {
    const theme = getThemeColors();
    const LANES = ["D", "F", "J", "K"];
    const laneCooldown = [0, 0, 0, 0];

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const laneW = cvs.width / 4;
      const strikeY = cvs.height - 50;

      for (const item of frame) {
        if (item.kind !== "fill" || !sameColor(item.fillStyle, theme.accent, 40) || item.path.length < 3) continue;
        const ys = item.path.map((p) => p.y);
        const xs = item.path.map((p) => p.x);
        const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const lane = Math.floor(cx / laneW);
        if (lane < 0 || lane > 3 || now < laneCooldown[lane]) continue;
        if (Math.abs(cy - strikeY) <= 10) {
          laneCooldown[lane] = now + 190;
          tapKey(ctx, LANES[lane], 32);
        }
      }
    });
  },

  hottrace(ctx) {
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const corridor = frame.find((i) => i.kind === "stroke" && i.path.length >= 5 && i.lineWidth >= 18);
      if (!corridor) return;
      const pts = corridor.path.map((p) => ({ x: p.x, y: p.y }));
      let idx = 0;
      let cx = pts[0].x, cy = pts[0].y;
      dispatchCanvasMouse(cvs, "mousedown", cx, cy);

      ctx.rafLoop(() => {
        const curCvs = getBoardCanvas();
        if (!curCvs || idx >= pts.length - 1) return false;
        const nxt = pts[idx + 1];
        const dx = nxt.x - cx, dy = nxt.y - cy;
        const dist = Math.hypot(dx, dy);
        const spd = 2.6;
        if (dist <= spd) {
          cx = nxt.x; cy = nxt.y; idx++;
        } else {
          cx += (dx / dist) * spd;
          cy += (dy / dist) * spd;
        }
        dispatchCanvasMouse(curCvs, "mousemove", cx, cy);
        if (idx >= pts.length - 1) {
          dispatchCanvasMouse(curCvs, "mouseup", cx, cy, window);
          return false;
        }
      });
    }, randomRange(220, 350));
  },

  cascade(ctx) {
    const seq = [];
    let lastTag = "";
    let replaying = false;
    let lastLitPos = "";

    ctx.setInterval(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      const frame = getLatestCanvasFrame(cvs);

      if (tag.startsWith("WATCH")) {
        if (tag !== lastTag) {
          lastTag = tag;
          replaying = false;
          if (tag === "WATCH 1") seq.length = 0;
        }
        const lit = frame.find(
          (i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r === 22 && !i.fillStyle.includes("rgba(255,255,255"),
        );
        const key = lit ? `${Math.round(lit.path[0].x)},${Math.round(lit.path[0].y)}` : "";
        if (key && key !== lastLitPos) {
          seq.push({ x: lit.path[0].x, y: lit.path[0].y });
        }
        lastLitPos = key;
        return;
      }

      if (tag.startsWith("REPEAT") && seq.length > 0 && !replaying) {
        replaying = true;
        const list = seq.slice();
        let i = 0;
        const next = () => {
          if (!ctx.isAlive() || i >= list.length) return;
          const curCvs = getBoardCanvas();
          if (!curCvs) return;
          const pt = list[i++];
          clickCanvas(curCvs, pt.x, pt.y);
          ctx.setTimeout(next, randomRange(210, 330));
        };
        ctx.setTimeout(next, randomRange(240, 380));
      }
    }, 45);
  },

  resonance(ctx) {
    ctx.setTimeout(() => {
      const sliders = Array.from(document.querySelectorAll("#board #sliders input[type='range']"));
      if (!sliders.length) return;
      const readMatch = () => parseInt((document.getElementById("match")?.textContent || "0").replace(/\D/g, ""), 10) || 0;

      let sIdx = 0;
      const tuneSlider = (slider) => {
        if (!ctx.isAlive() || !slider.isConnected) return;
        let bestVal = Number(slider.value);
        let bestMatch = readMatch();
        let val = 0;

        const sweep = () => {
          if (!ctx.isAlive() || !slider.isConnected) return;
          slider.value = String(val);
          slider.dispatchEvent(new Event("input", { bubbles: true }));
          const m = readMatch();
          if (m > bestMatch) {
            bestMatch = m;
            bestVal = val;
          }
          if (val < 100) {
            val += 5;
            ctx.setTimeout(sweep, 22);
          } else {
            slider.value = String(bestVal);
            slider.dispatchEvent(new Event("input", { bubbles: true }));
            sIdx++;
            if (sIdx < sliders.length) {
              ctx.setTimeout(() => tuneSlider(sliders[sIdx]), 120);
            }
          }
        };
        sweep();
      };
      tuneSlider(sliders[0]);
    }, randomRange(240, 380));
  },

  intrusion(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const posRing = frame.find((i) => i.kind === "stroke" && i.path[0]?.op === "A" && i.path[0].r === 19);
      if (!posRing) return;
      const pos = posRing.path[0];

      const hops = frame.filter(
        (i) =>
          i.kind === "stroke" &&
          i.path[0]?.op === "A" &&
          i.path[0].r === 14 &&
          i.lineWidth === 3 &&
          i.path[0].x > pos.x + 20 &&
          !sameColor(i.strokeStyle, theme.danger, 40),
      );
      if (!hops.length) return;
      const srv = hops.find((h) => sameColor(h.strokeStyle, theme.success, 40));
      const pick = (srv || hops[0]).path[0];
      cooldownUntil = now + 260;
      clickCanvas(cvs, pick.x, pick.y);
    });
  },

  override(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2, cy = cvs.height / 2;
      const activeDot = frame.find(
        (i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r === 8 && sameColor(i.fillStyle, theme.white, 30),
      );
      if (!activeDot) return;
      const p = activeDot.path[0];
      if (p.y < cy && Math.abs(p.x - cx) <= 10) {
        cooldownUntil = now + 220;
        tapKey(ctx, "Space", 32);
      }
    });
  },

  animus(ctx) {
    const theme = getThemeColors();
    ctx.setInterval(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const cx = cvs.width / 2, cy = cvs.height / 2;
      const unaligned = frame.find(
        (i) => i.kind === "fill" && i.path.some((p) => p.op === "A") && sameColor(i.fillStyle, theme.accent, 35) && !sameColor(i.fillStyle, theme.success, 35),
      );
      if (!unaligned) return;
      const arcs = unaligned.path.filter((p) => p.op === "A");
      if (arcs.length < 2) return;
      const rMid = (arcs[0].r + arcs[1].r) / 2;
      clickCanvas(cvs, cx, cy - rMid);
    }, 180);
  },

  eaglevision(ctx) {
    let targetSig = null;
    const clickedSet = [];

    const classifyPath = (path) => {
      if (!path || !path.length) return "";
      if (path.some((p) => p.op === "R")) return "square";
      const moves = path.filter((p) => p.op === "M" || p.op === "L");
      if (moves.length === 3) return "triangle";
      if (moves.length === 4) return "diamond";
      if (moves.length >= 6) return "hex";
      return "";
    };

    const centerOfPath = (path) => {
      let sx = 0, sy = 0, cnt = 0;
      for (const p of path) {
        if (p.op === "R") return { x: p.x + p.w / 2, y: p.y + p.h / 2 };
        sx += p.x; sy += p.y; cnt++;
      }
      return cnt ? { x: sx / cnt, y: sy / cnt } : null;
    };

    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      const frame = getLatestCanvasFrame(cvs);

      if (tag === "SIGNATURE") {
        const sig = frame.find((i) => i.kind === "fill" && !i.fillStyle.includes("rgba(255,255,255"));
        if (sig) {
          targetSig = { shape: classifyPath(sig.path), color: sig.fillStyle };
        }
        return;
      }

      if (tag === "HUNT" && targetSig && now >= cooldownUntil) {
        const match = frame.find((i) => {
          if (i.kind !== "fill") return false;
          if (classifyPath(i.path) !== targetSig.shape) return false;
          if (!sameColor(i.fillStyle, targetSig.color, 25)) return false;
          const pt = centerOfPath(i.path);
          return pt && !clickedSet.some((c) => Math.hypot(c.x - pt.x, c.y - pt.y) < 12);
        });
        if (!match) return;
        const pt = centerOfPath(match.path);
        clickedSet.push(pt);
        const glideDur = randomRange(90, 160);
        cooldownUntil = now + glideDur + randomRange(160, 260);
        glideClickCanvas(ctx, cvs, pt.x, pt.y, glideDur, 2.5);
      }
    });
  },

  constellation(ctx) {
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const stars = frame
        .filter((i) => i.kind === "text" && /^\d+$/.test(i.text.trim()))
        .map((i) => ({ num: parseInt(i.text.trim(), 10), x: i.x, y: i.y + 10 }))
        .sort((a, b) => a.num - b.num);
      if (!stars.length) return;

      let idx = 0;
      const next = () => {
        if (!ctx.isAlive() || idx >= stars.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const st = stars[idx++];
        clickCanvas(curCvs, st.x, st.y);
        ctx.setTimeout(next, randomRange(170, 290));
      };
      next();
    }, randomRange(260, 400));
  },

  archery(ctx) {
    const theme = getThemeColors();
    let busy = false;

    ctx.setInterval(() => {
      if (busy) return;
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const tg = frame.find((i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r === 3 && sameColor(i.fillStyle, theme.success, 40));
      if (!tg) return;
      const tx = tg.path[0].x, ty = tg.path[0].y;
      const bowX = 56, bowY = cvs.height - 60;
      const g = 0.4, k = 0.17, maxPull = 150;

      // Choose flight duration T so initial pull vector stays inside maxPull
      let aimX = 60, aimY = -80;
      for (let T = 18; T <= 55; T++) {
        const vx = (tx - bowX) / T;
        const vy = (ty - bowY - 0.5 * g * T * T) / T;
        const ax = vx / k, ay = vy / k;
        if (Math.hypot(ax, ay) <= maxPull * 0.92) {
          aimX = ax; aimY = ay;
          break;
        }
      }

      busy = true;
      dispatchCanvasMouse(cvs, "mousedown", bowX + 20, bowY - 20);
      dragCanvas(ctx, cvs, bowX + 20, bowY - 20, bowX + aimX, bowY + aimY, randomRange(220, 340), () => {
        ctx.setTimeout(() => { busy = false; }, 950);
      });
    }, 180);
  },

  lightsout(ctx) {
    const theme = getThemeColors();
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const cells = frame.filter((i) => i.kind === "strokeRect");
      if (!cells.length) return;
      const n = Math.round(Math.sqrt(cells.length));
      const m = n * n;
      const gridCell = 250 / n;
      const bx = (cvs.width - n * gridCell) / 2;
      const by = (cvs.height - n * gridCell) / 2;

      const bVec = Array(m).fill(0);
      const fills = frame.filter((i) => i.kind === "fillRect");
      for (let i = 0; i < Math.min(m, fills.length); i++) {
        if (sameColor(fills[i].fillStyle, theme.accent, 40)) bVec[i] = 1;
      }

      // Solve GF(2) linear system A*x = b
      const A = Array.from({ length: m }, (_, r) => {
        const row = Array(m + 1).fill(0);
        row[m] = bVec[r];
        const rr = Math.floor(r / n), cc = r % n;
        for (const [dr, dc] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const nr = rr + dr, nc = cc + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n) row[nr * n + nc] = 1;
        }
        return row;
      });

      const piv = Array(m).fill(-1);
      let row = 0;
      for (let col = 0; col < m && row < m; col++) {
        let sel = -1;
        for (let i = row; i < m; i++) { if (A[i][col]) { sel = i; break; } }
        if (sel < 0) continue;
        [A[row], A[sel]] = [A[sel], A[row]];
        piv[col] = row;
        for (let i = 0; i < m; i++) {
          if (i !== row && A[i][col]) {
            for (let j = col; j <= m; j++) A[i][j] ^= A[row][j];
          }
        }
        row++;
      }

      const clicks = [];
      for (let col = 0; col < m; col++) {
        if (piv[col] !== -1 && A[piv[col]][m]) {
          const r = Math.floor(col / n), c = col % n;
          clicks.push({ x: bx + (c + 0.5) * gridCell, y: by + (r + 0.5) * gridCell });
        }
      }

      let idx = 0;
      const next = () => {
        if (!ctx.isAlive() || idx >= clicks.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const pt = clicks[idx++];
        glideClickCanvas(ctx, curCvs, pt.x, pt.y, randomRange(75, 130), 3.0, () => {
          const think = idx % 4 === 0 ? randomRange(90, 190) : 0;
          ctx.setTimeout(next, randomRange(130, 230) + think);
        });
      };
      next();
    }, randomRange(460, 760));
  },

  slidepuzzle(ctx) {
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const texts = frame.filter((i) => i.kind === "text" && /^\d+$/.test(i.text.trim()));
      if (!texts.length) return;

      const total = texts.length + 1;
      const n = Math.round(Math.sqrt(total));
      const cell = Math.floor(250 / n);
      const bx = (cvs.width - n * cell) / 2, by = (cvs.height - n * cell) / 2;

      const board = Array(total).fill(0);
      for (const t of texts) {
        const c = Math.floor((t.x - bx) / cell);
        const r = Math.floor((t.y - by) / cell);
        if (r >= 0 && r < n && c >= 0 && c < n) {
          board[r * n + c] = parseInt(t.text.trim(), 10);
        }
      }
      let blank = board.indexOf(0);
      if (blank < 0) return;

      const manhattan = (b) => {
        let d = 0;
        for (let i = 0; i < total; i++) {
          const v = b[i];
          if (!v) continue;
          const tr = Math.floor((v - 1) / n), tc = (v - 1) % n;
          const r = Math.floor(i / n), c = i % n;
          d += Math.abs(r - tr) + Math.abs(c - tc);
        }
        return d;
      };

      const neighbors = (idx) => {
        const r = Math.floor(idx / n), c = idx % n, out = [];
        if (r > 0) out.push(idx - n);
        if (r < n - 1) out.push(idx + n);
        if (c > 0) out.push(idx - 1);
        if (c < n - 1) out.push(idx + 1);
        return out;
      };

      // IDA* optimal solver for 3x3; weighted IDA* for 4x4
      const weight = n === 3 ? 1 : 1.35;
      let bound = Math.ceil(manhattan(board) * weight);
      const path = [];
      let nodesVisited = 0;

      function search(b, z, g, prevZ, maxNodes) {
        nodesVisited++;
        const h = manhattan(b);
        if (h === 0) return -1;
        const f = g + h * weight;
        if (f > bound || nodesVisited > maxNodes) return f;
        let minNext = Infinity;
        for (const nxt of neighbors(z)) {
          if (nxt === prevZ) continue;
          b[z] = b[nxt]; b[nxt] = 0;
          path.push(nxt);
          const t = search(b, nxt, g + 1, z, maxNodes);
          if (t === -1) return -1;
          if (t < minNext) minNext = t;
          path.pop();
          b[nxt] = b[z]; b[z] = 0;
        }
        return minNext;
      }

      const work = board.slice();
      for (let iter = 0; iter < 40; iter++) {
        nodesVisited = 0;
        const t = search(work, blank, 0, -1, 60000);
        if (t === -1) break;
        if (!Number.isFinite(t)) break;
        bound = t;
      }

      let idx = 0;
      const nextMove = () => {
        if (!ctx.isAlive() || idx >= path.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const tileIdx = path[idx++];
        const r = Math.floor(tileIdx / n), c = tileIdx % n;
        clickCanvas(curCvs, bx + (c + 0.5) * cell, by + (r + 0.5) * cell, false, 4.0);
        const burstPause = idx % 5 === 0 ? randomRange(110, 210) : 0;
        ctx.setTimeout(nextMove, randomRange(125, 210) + burstPause);
      };
      nextMove();
    }, randomRange(480, 760));
  },

  harvest(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const cutY = cvs.height - 60;
      for (const item of frame) {
        if (item.kind !== "fill" || item.path.length !== 4 || !sameColor(item.fillStyle, theme.success, 40)) continue;
        const yCenter = item.path[0].y + 11;
        if (Math.abs(yCenter - cutY) <= 10) {
          cooldownUntil = now + 170;
          tapKey(ctx, "Space", 30);
          break;
        }
      }
    });
  },

  drilling(ctx) {
    const theme = getThemeColors();
    let nextToggleAt = 0;
    let biasRatio = 0.5;
    let nextBiasAt = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      if (now >= nextBiasAt) {
        biasRatio = 0.43 + Math.random() * 0.14;
        nextBiasAt = now + randomRange(450, 850);
      }
      if (now < nextToggleAt) return;
      const frame = getLatestCanvasFrame(cvs);
      const band = frame.find((i) => i.kind === "strokeRect" && Math.abs(i.w - 50) <= 4 && i.h > 20);
      const bar = frame.find((i) => i.kind === "fillRect" && i.w >= 58 && i.h <= 6 && sameColor(i.fillStyle, theme.white, 30));
      if (!band || !bar) return;
      if (bar.y > band.y + band.h * (biasRatio + 0.12)) {
        holdKey(ctx, "Space", true);
        nextToggleAt = now + randomRange(65, 115);
      } else if (bar.y < band.y + band.h * (biasRatio - 0.12)) {
        holdKey(ctx, "Space", false);
        nextToggleAt = now + randomRange(65, 115);
      }
    });
  },

  crafting(ctx) {
    let memorized = [];
    let clicking = false;
    let step = 0;

    ctx.setInterval(() => {
      const tag = document.getElementById("hud-tag")?.textContent?.trim() || "";
      if (tag === "MEMORIZE") {
        const items = Array.from(document.querySelectorAll("#board #recipe > div")).map((d) => d.textContent.trim()).filter((t) => t && t !== "?");
        if (items.length) memorized = items;
        return;
      }

      if (tag === "CRAFT" && memorized.length > 0 && !clicking && step < memorized.length) {
        clicking = true;
        const buttons = Array.from(document.querySelectorAll("#board #station button"));
        const targetEmoji = memorized[step];
        const btn = buttons.find((b) => b.textContent.trim() === targetEmoji);
        ctx.setTimeout(() => {
          clicking = false;
          if (btn) {
            clickElement(btn);
            step++;
          }
        }, randomRange(170, 290));
      }
    }, 70);
  },

  forge(ctx) {
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const greenBand = frame.find((i) => i.kind === "fillRect" && i.w === 26 && i.h >= 20 && i.fillStyle.includes("57,217,138"));
      const heatLine = frame.find((i) => i.kind === "fillRect" && i.w === 34 && i.h === 4);
      if (!greenBand || !heatLine) return;
      if (heatLine.y >= greenBand.y + 3 && heatLine.y <= greenBand.y + greenBand.h - 3) {
        cooldownUntil = now + 260;
        tapKey(ctx, "Space", 32);
      }
    });
  },

  diving(ctx) {
    const theme = getThemeColors();
    let refilling = false;
    let curX = null, curY = null;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const airBar = frame.find((i) => i.kind === "fillRect" && i.y === cvs.height - 18 && i.x === 12 && !i.fillStyle.includes("255,255,255"));
      const diver = frame.find((i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r === 9 && sameColor(i.fillStyle, theme.accent, 40));
      const loot = frame.filter((i) => i.kind === "fillRect" && i.w === 14 && i.h === 14);
      if (!diver) return;
      if (curX === null) { curX = diver.path[0].x; curY = diver.path[0].y; }

      const airRatio = airBar ? airBar.w / (cvs.width - 24) : 1;
      if (airRatio < 0.42) refilling = true;
      else if (airRatio > 0.9) refilling = false;

      let tx = diver.path[0].x, ty = 34;
      if (!refilling) {
        if (!loot.length) return;
        let nearest = loot[0], bestD = Infinity;
        for (const it of loot) {
          const d = Math.hypot((it.x + 7) - diver.path[0].x, (it.y + 7) - diver.path[0].y);
          if (d < bestD) { bestD = d; nearest = it; }
        }
        tx = nearest.x + 7;
        ty = nearest.y + 7;
      }

      curX += (tx - curX) * 0.24 + Math.sin(now * 0.008) * 1.2;
      curY += (ty - curY) * 0.24 + Math.cos(now * 0.009) * 1.2;
      dispatchCanvasMouse(cvs, "mousemove", curX, curY);
    });
  },

  tripwire(ctx) {
    const theme = getThemeColors();
    let curX = 26, curY = 150;

    const segDist = (px, py, ax, ay, bx, by) => {
      const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
      const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
      return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    };

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const lasers = frame.filter(
        (i) => i.kind === "stroke" && i.path.length === 2 && i.lineWidth === 2 && sameColor(i.strokeStyle, theme.danger, 40),
      );
      const minDist = (px, py) => {
        let md = 999;
        for (const l of lasers) {
          md = Math.min(md, segDist(px, py, l.path[0].x, l.path[0].y, l.path[1].x, l.path[1].y));
        }
        return md;
      };

      const candidates = [
        [curX + 4, curY],
        [curX + 3, curY - 4],
        [curX + 3, curY + 4],
        [curX, curY - 5],
        [curX, curY + 5],
        [curX - 2, curY],
        [curX, curY],
      ].filter(([x, y]) => x >= 12 && x <= cvs.width - 10 && y >= 18 && y <= cvs.height - 18);

      let best = [curX, curY], bestScore = -1e9;
      for (const [nx, ny] of candidates) {
        const d = minDist(nx, ny);
        if (d < 16) continue;
        const score = nx * 2.2 + Math.min(d, 45);
        if (score > bestScore) { bestScore = score; best = [nx, ny]; }
      }
      curX = best[0]; curY = best[1];
      dispatchCanvasMouse(cvs, "mousemove", curX, curY);
    });
  },

  pickpocket(ctx) {
    const theme = getThemeColors();
    let coolingHeat = false;
    let reactDelayUntil = 0;
    let wasDanger = false;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const eye = frame.find((i) => i.kind === "fill" && i.path[0]?.op === "E");
      const bars = frame.filter((i) => i.kind === "fillRect" && i.x === 40 && i.w < cvs.width - 80 && !i.fillStyle.includes("255,255,255"));
      const heatBar = bars.find((b) => b.h === 8);
      const heatRatio = heatBar ? heatBar.w / (cvs.width - 80) : 0;

      if (heatRatio >= 0.68 + Math.random() * 0.08) coolingHeat = true;
      else if (heatRatio <= 0.22 + Math.random() * 0.08) coolingHeat = false;

      const eyeDanger = eye && (sameColor(eye.fillStyle, theme.danger, 40) || eye.path[0].ry > 4.2);
      const shouldStop = Boolean(eyeDanger || coolingHeat);
      if (shouldStop !== wasDanger) {
        wasDanger = shouldStop;
        if (!shouldStop) {
          reactDelayUntil = now + randomRange(110, 210);
        }
      }
      if (shouldStop) {
        holdKey(ctx, "Space", false);
      } else if (now >= reactDelayUntil) {
        holdKey(ctx, "Space", true);
      }
    });
  },

  getaway(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const laneW = cvs.width / 3;
      const carY = cvs.height - 70;

      const player = frame.find((i) => i.kind === "fill" && sameColor(i.fillStyle, theme.accent, 40));
      if (!player) return;
      const pxs = player.path.map((p) => p.x);
      const playerLane = Math.floor(((Math.min(...pxs) + Math.max(...pxs)) / 2) / laneW);

      const traffic = frame.filter((i) => i.kind === "fill" && sameColor(i.fillStyle, theme.danger, 40));
      const laneClearance = [999, 999, 999];
      const laneBlockedNow = [false, false, false];

      for (const tr of traffic) {
        const xs = tr.path.map((p) => p.x);
        const ys = tr.path.map((p) => p.y);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const ty = Math.min(...ys), by = Math.max(...ys);
        const lane = Math.floor(cx / laneW);
        if (lane < 0 || lane > 2) continue;
        if (by > carY - 75 && ty < carY + 58) laneBlockedNow[lane] = true;
        if (by < carY + 50) laneClearance[lane] = Math.min(laneClearance[lane], carY - by);
      }

      if (!laneBlockedNow[playerLane]) return;
      const adj = [playerLane - 1, playerLane + 1].filter((l) => l >= 0 && l <= 2);
      adj.sort((a, b) => (laneBlockedNow[b] ? -999 : laneClearance[b]) - (laneBlockedNow[a] ? -999 : laneClearance[a]));
      const bestLane = adj[0];
      if (bestLane !== undefined) {
        cooldownUntil = now + 170;
        tapKey(ctx, bestLane < playerLane ? "ArrowLeft" : "ArrowRight", 32);
      }
    });
  },

  cashcount(ctx) {
    let busy = false;
    ctx.setInterval(() => {
      if (busy) return;
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const targetTxt = frame.find((i) => i.kind === "text" && i.y >= 65 && i.y <= 90 && i.text.startsWith("$"));
      const curTxt = frame.find((i) => i.kind === "text" && i.y >= 110 && i.y <= 140 && i.text.startsWith("$"));
      if (!targetTxt || !curTxt) return;

      const parseAmt = (s) => parseInt(s.replace(/[^\d]/g, ""), 10) || 0;
      const target = parseAmt(targetTxt.text);
      const total = parseAmt(curTxt.text);
      const rem = target - total;
      if (rem === 0) return;

      const btnTexts = frame.filter((i) => i.kind === "text" && i.y > cvs.height - 80);
      let clickPt = null;
      if (rem < 0) {
        clickPt = btnTexts.find((t) => t.text === "UNDO");
      } else {
        const denoms = btnTexts
          .filter((t) => t.text.startsWith("$"))
          .map((t) => ({ val: parseAmt(t.text), x: t.x, y: t.y - 5 }))
          .filter((d) => d.val <= rem)
          .sort((a, b) => b.val - a.val);
        clickPt = denoms[0];
      }
      if (!clickPt) return;

      busy = true;
      ctx.setTimeout(() => {
        busy = false;
        const curCvs = getBoardCanvas();
        if (curCvs) clickCanvas(curCvs, clickPt.x, clickPt.y);
      }, randomRange(115, 195));
    }, 60);
  },

  counterfeit(ctx) {
    const theme = getThemeColors();
    let dragging = false;
    let curPx = 0, curPy = 0;

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const tx = cvs.width / 2, ty = 120;
      const plates = frame.filter(
        (i) => i.kind === "strokeRect" && i.w === 150 && i.h === 70 &&
          (sameColor(i.strokeStyle, theme.accent, 35) || sameColor(i.strokeStyle, theme.success, 35)),
      );
      const plate = plates.find((p) => Math.abs((p.x + p.w / 2) - tx) > 2 || Math.abs((p.y + p.h / 2) - ty) > 2) || plates[0];
      if (!plate) return;

      const px = plate.x + plate.w / 2, py = plate.y + plate.h / 2;
      const dist = Math.hypot(px - tx, py - ty);
      if (dist < 4) {
        if (dragging) {
          dragging = false;
          dispatchCanvasMouse(cvs, "mouseup", tx, ty);
        }
        return;
      }

      if (!dragging || Math.hypot(px - curPx, py - curPy) > 35) {
        dragging = true;
        curPx = px; curPy = py;
        dispatchCanvasMouse(cvs, "mousedown", px, py);
        return;
      }

      curPx += (tx - curPx) * 0.35;
      curPy += (ty - curPy) * 0.35;
      dispatchCanvasMouse(cvs, "mousemove", curPx, curPy);
    });
  },

  chopshop(ctx) {
    const theme = getThemeColors();
    let holdingPart = null;
    ctx.onCleanup(() => {
      const cvs = getBoardCanvas();
      if (cvs && holdingPart) dispatchCanvasMouse(cvs, "mouseup", holdingPart.x, holdingPart.y);
    });

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const unstripped = frame.filter(
        (i) => i.kind === "stroke" && i.path[0]?.op === "A" && i.path[0].r === 15 && sameColor(i.strokeStyle, theme.accent, 40),
      );
      if (!unstripped.length) {
        if (holdingPart) {
          dispatchCanvasMouse(cvs, "mouseup", holdingPart.x, holdingPart.y);
          holdingPart = null;
        }
        return;
      }

      const stillSame = holdingPart && unstripped.find((u) => Math.hypot(u.path[0].x - holdingPart.x, u.path[0].y - holdingPart.y) < 10);
      if (!stillSame) {
        if (holdingPart) dispatchCanvasMouse(cvs, "mouseup", holdingPart.x, holdingPart.y);
        const p = unstripped[0].path[0];
        holdingPart = { x: p.x, y: p.y };
        dispatchCanvasMouse(cvs, "mousedown", p.x, p.y);
      }
    });
  },

  lugnuts(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    let targetRatio = 0.24 + Math.random() * 0.5;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const band = frame.find((i) => i.kind === "fillRect" && i.y === cvs.height - 24 && i.h === 12 && i.fillStyle.includes("57,217,138"));
      const needle = frame.find((i) => i.kind === "fillRect" && i.w === 4 && i.h === 18);
      if (!band || !needle) return;
      const nx = needle.x + 2;
      const aimX = band.x + band.w * targetRatio;
      if (nx >= band.x + 3 && nx <= band.x + band.w - 3 && Math.abs(nx - aimX) <= Math.max(12, band.w * 0.28) && sameColor(needle.fillStyle, theme.success, 40)) {
        cooldownUntil = now + 220;
        targetRatio = 0.24 + Math.random() * 0.5;
        tapKey(ctx, "Space", 38);
      }
    });
  },

  paintspray(ctx) {
    ctx.onCleanup(() => {
      const cvs = getBoardCanvas();
      if (cvs) dispatchCanvasMouse(cvs, "mouseup", 0, 0);
    });
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const baseRows = [44, 84, 124, 164, 202].map((y) => y + randomRange(-5, 5));
      const yRows = Math.random() < 0.35 ? baseRows.slice().reverse() : baseRows;
      let dir = Math.random() < 0.5 ? 1 : -1;
      let x = dir > 0 ? randomRange(52, 68) : randomRange(352, 368);
      let rowIdx = 0;
      dispatchCanvasMouse(cvs, "mousemove", x, yRows[0]);
      dispatchCanvasMouse(cvs, "mousedown", x, yRows[0]);

      ctx.rafLoop((now) => {
        const curCvs = getBoardCanvas();
        if (!curCvs || rowIdx >= yRows.length) return false;
        x += dir * (12 + Math.random() * 6);
        if ((dir > 0 && x >= 365) || (dir < 0 && x <= 55)) {
          rowIdx++;
          dir *= -1;
          if (rowIdx >= yRows.length) {
            rowIdx = 0; // second light pass if <88%
          }
        }
        const waveY = yRows[rowIdx] + Math.sin(now * 0.015) * 4;
        dispatchCanvasMouse(curCvs, "mousemove", Math.max(52, Math.min(368, x)), waveY);
      });
    }, randomRange(260, 420));
  },

  crane(ctx) {
    const theme = getThemeColors();
    let prevHx = null;
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const crate = frame.find((i) => i.kind === "fillRect" && i.w === 28 && i.h === 24 && sameColor(i.fillStyle, theme.accent, 40));
      const target = frame.find((i) => i.kind === "strokeRect" && i.h === 8 && sameColor(i.strokeStyle, theme.success, 40));
      if (!crate || !target) { prevHx = null; return; }

      const hx = crate.x + 14, hy = crate.y + 12;
      if (prevHx === null) { prevHx = hx; return; }
      const vx = hx - prevHx;
      prevHx = hx;

      if (now < cooldownUntil) return;
      const floorDropY = cvs.height - 40;
      if (hy >= floorDropY) return;
      const tFall = Math.sqrt(Math.max(0, (2 * (floorDropY - hy)) / 0.5));
      const predX = hx + vx * tFall;
      const targetCx = target.x + target.w / 2;

      if (Math.abs(predX - targetCx) <= Math.max(8, target.w * 0.22)) {
        cooldownUntil = now + 700;
        tapKey(ctx, "Space", 32);
      }
    });
  },

  suture(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const curRing = frame.find(
        (i) => i.kind === "stroke" && i.path[0]?.op === "A" && i.lineWidth === 2 && sameColor(i.strokeStyle, theme.success, 40),
      );
      if (!curRing) return;
      const p = curRing.path[0];
      cooldownUntil = now + 260;
      clickCanvas(cvs, p.x, p.y);
    });
  },

  bonepin(ctx) {
    const theme = getThemeColors();
    let activeDrag = null;

    ctx.setInterval(() => {
      if (activeDrag) return;
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const slots = frame.filter((i) => i.kind === "strokeRect");
      const capsules = frame.filter((i) => i.kind === "fill" && i.path.length >= 4 && sameColor(i.fillStyle, theme.accent, 35));
      if (!slots.length || !capsules.length) return;

      const cap = capsules[0];
      const xs = cap.path.map((p) => p.x), ys = cap.path.map((p) => p.y);
      const startX = (Math.min(...xs) + Math.max(...xs)) / 2;
      const startY = (Math.min(...ys) + Math.max(...ys)) / 2;

      activeDrag = true;
      dispatchCanvasMouse(cvs, "mousedown", startX, startY);
      let sIdx = 0;
      let curX = startX, curY = startY;

      const step = () => {
        if (!ctx.isAlive() || !getBoardCanvas() || sIdx >= slots.length) {
          activeDrag = false;
          dispatchCanvasMouse(cvs, "mouseup", curX, curY);
          return;
        }
        const curCvs = getBoardCanvas();
        const curFrame = getLatestCanvasFrame(curCvs);
        const greenTurned = curFrame.find(
          (i) =>
            i.kind === "fill" &&
            i.path.length >= 4 &&
            sameColor(i.fillStyle, theme.success, 35) &&
            i.path.some((p) => Math.abs(p.x - curX) < 30 && Math.abs(p.y - curY) < 25),
        );
        if (greenTurned && curY < 160) {
          dispatchCanvasMouse(curCvs, "mouseup", curX, curY);
          ctx.setTimeout(() => { activeDrag = false; }, 160);
          return;
        }

        const slot = slots[sIdx];
        const tx = slot.x + slot.w / 2, ty = slot.y + slot.h / 2;
        const dx = tx - curX, dy = ty - curY;
        const d = Math.hypot(dx, dy);
        if (d < 8) {
          sIdx++;
          ctx.setTimeout(step, 50);
        } else {
          curX += (dx / d) * Math.min(d, 5.5);
          curY += (dy / d) * Math.min(d, 5.5);
          dispatchCanvasMouse(curCvs, "mousemove", curX, curY);
          ctx.setTimeout(step, 18);
        }
      };
      ctx.setTimeout(step, 30);
    }, 120);
  },

  vitals(ctx) {
    const lastTap = [0, 0, 0];
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const bands = frame.filter((i) => i.kind === "fillRect" && i.w === 70 && i.fillStyle.includes("57,217,138"))
        .sort((a, b) => a.x - b.x);
      const needles = frame.filter((i) => i.kind === "fillRect" && i.w === 76 && i.h === 6)
        .sort((a, b) => a.x - b.x);
      if (bands.length < 3 || needles.length < 3) return;

      for (let i = 0; i < 3; i++) {
        if (now - lastTap[i] < 160) continue;
        const ny = needles[i].y + 3;
        const bandMid = bands[i].y + bands[i].h * 0.52;
        if (ny > bandMid) {
          lastTap[i] = now;
          tapKey(ctx, String(i + 1), 28);
        }
      }
    });
  },

  lasergrid(ctx) {
    const theme = getThemeColors();
    let px = 24, py = 140;

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const exitC = frame.find((i) => i.kind === "fill" && i.path[0]?.op === "A" && i.path[0].r >= 18 && sameColor(i.fillStyle, theme.success, 40));
      const ex = exitC ? exitC.path[0].x : cvs.width - 30;
      const ey = exitC ? exitC.path[0].y : cvs.height / 2;

      const lasers = frame.filter(
        (i) => i.kind === "stroke" && i.path.length === 2 && sameColor(i.strokeStyle, theme.danger, 40),
      );
      const hLasers = [], vLasers = [];
      for (const l of lasers) {
        if (Math.abs(l.path[0].y - l.path[1].y) < 2) hLasers.push(l.path[0].y);
        else vLasers.push(l.path[0].x);
      }

      const isSafe = (x, y) => {
        if (x < 12 || x > cvs.width - 12 || y < 14 || y > cvs.height - 14) return false;
        for (const ly of hLasers) if (Math.abs(y - ly) < 15) return false;
        for (const lx of vLasers) if (Math.abs(x - lx) < 15) return false;
        return true;
      };

      const moves = [
        [px + 5, py],
        [px + 4, py + Math.sign(ey - py || 1) * 4],
        [px, py - 5],
        [px, py + 5],
        [px - 4, py],
        [px, py],
      ];
      let best = [px, py], bestScore = -1e9;
      for (const [nx, ny] of moves) {
        if (!isSafe(nx, ny)) continue;
        const score = -Math.hypot(nx - ex, ny - ey);
        if (score > bestScore) { bestScore = score; best = [nx, ny]; }
      }
      px = best[0]; py = best[1];
      dispatchCanvasMouse(cvs, "mousemove", px, py);
    });
  },

  vaultdrill(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    let targetRatio = 0.24 + Math.random() * 0.5;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const zone = frame.find((i) => i.kind === "strokeRect" && i.h === 14 && sameColor(i.strokeStyle, theme.success, 40));
      const needle = frame.find((i) => i.kind === "fillRect" && i.w === 3 && i.h === 20 && sameColor(i.fillStyle, theme.white, 30));
      if (!zone || !needle) return;
      const nx = needle.x + 1.5;
      const aimX = zone.x + zone.w * targetRatio;
      if (nx >= zone.x + 3 && nx <= zone.x + zone.w - 3 && Math.abs(nx - aimX) <= Math.max(12, zone.w * 0.28)) {
        cooldownUntil = now + 260;
        targetRatio = 0.24 + Math.random() * 0.5;
        tapKey(ctx, "Space", 38);
      }
    });
  },

  jammer(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const peakBar = frame.find(
        (i) => i.kind === "fillRect" && i.w >= 30 && i.h >= 20 && sameColor(i.fillStyle, theme.accent, 40),
      );
      if (!peakBar) return;
      cooldownUntil = now + 220;
      clickCanvas(cvs, peakBar.x + peakBar.w / 2, peakBar.y + peakBar.h / 2);
    });
  },

  dataheist(ctx) {
    const theme = getThemeColors();
    let px = 210;

    ctx.rafLoop(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const padY = cvs.height - 28;
      const good = [], bad = [];
      for (const i of frame) {
        if (i.kind !== "fillRect" || i.w !== 14 || i.h !== 14) continue;
        const cx = i.x + 7, cy = i.y + 7;
        if (sameColor(i.fillStyle, theme.success, 40)) good.push({ x: cx, y: cy });
        else if (sameColor(i.fillStyle, theme.danger, 40)) bad.push({ x: cx, y: cy });
      }

      let targetX = px;
      if (good.length) {
        good.sort((a, b) => b.y - a.y);
        targetX = good[0].x;
      }
      for (const b of bad) {
        if (b.y > padY - 55 && Math.abs(b.x - targetX) < 38) {
          targetX = b.x < cvs.width / 2 ? b.x + 52 : b.x - 52;
        }
      }
      targetX = Math.max(30, Math.min(cvs.width - 30, targetX));
      px += (targetX - px) * 0.45;
      dispatchCanvasMouse(cvs, "mousemove", px, padY);
    });
  },

  partsort(ctx) {
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const bins = frame.filter((i) => i.kind === "stroke" && i.path.length >= 4 && i.lineWidth === 2 && i.path.some((p) => p.y > cvs.height - 95));
      const topPart = frame.find((i) => i.kind === "stroke" && i.lineWidth === 2 && i.path.every((p) => p.y < 140) && !i.strokeStyle.includes("255,255,255"));
      if (!topPart || !bins.length) return;

      const binTexts = frame.filter((i) => i.kind === "text" && i.y > cvs.height - 45 && ["NUTS", "BOLTS", "GEARS"].includes(i.text));
      const binXs = binTexts.sort((a, b) => a.x - b.x);
      let matchedSlot = -1;
      for (let i = 0; i < binXs.length; i++) {
        if (sameColor(topPart.strokeStyle, binXs[i].fillStyle, 30)) {
          matchedSlot = i;
          break;
        }
      }
      if (matchedSlot >= 0) {
        cooldownUntil = now + 220;
        tapKey(ctx, String(matchedSlot + 1), 28);
      }
    });
  },

  toolbox(ctx) {
    const theme = getThemeColors();
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);

      const groupNear = (items) => {
        const groups = [];
        for (const it of items) {
          const pts = it.path;
          const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
          const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
          let g = groups.find((gr) => Math.hypot(gr.x - cx, gr.y - cy) < 28);
          if (!g) { g = { x: cx, y: cy, strokes: [] }; groups.push(g); }
          g.strokes.push(it);
        }
        return groups;
      };

      const classify = (strokes) => {
        let arcs = 0, lw7 = false, lw6 = false, lw5 = false, len3 = 0;
        for (const s of strokes) {
          if (s.path.some((p) => p.op === "A")) arcs++;
          if (s.lineWidth >= 7) lw7 = true;
          else if (s.lineWidth >= 6) lw6 = true;
          else if (s.lineWidth >= 5) lw5 = true;
          if (s.path.filter((p) => p.op === "M" || p.op === "L").length >= 3) len3++;
        }
        if (lw7) return "hammer";
        if (lw6) return "driver";
        if (lw5 || arcs >= 2) return "spanner";
        if (arcs === 1) return "wrench";
        if (len3 >= 2) return "pliers";
        return "unknown";
      };

      const slotStrokes = frame.filter((i) => i.kind === "stroke" && i.lineWidth >= 3 && i.path.every((p) => p.y < 145));
      const toolStrokes = frame.filter((i) => i.kind === "stroke" && i.lineWidth >= 3 && sameColor(i.strokeStyle, theme.accent, 35) && i.path.every((p) => p.y > 160));
      const slots = groupNear(slotStrokes).map((g) => ({ ...g, type: classify(g.strokes) }));
      const tools = groupNear(toolStrokes).map((g) => ({ ...g, type: classify(g.strokes) }));

      const pairs = [];
      for (const t of tools) {
        const s = slots.find((sl) => !sl._used && sl.type === t.type);
        if (s) { s._used = true; pairs.push([t, s]); }
      }

      let idx = 0;
      const next = () => {
        if (!ctx.isAlive() || idx >= pairs.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const [from, to] = pairs[idx++];
        dragCanvas(ctx, curCvs, from.x, from.y, to.x, to.y, randomRange(190, 290), () => {
          ctx.setTimeout(next, randomRange(90, 160));
        });
      };
      next();
    }, randomRange(260, 420));
  },

  packing(ctx) {
    ctx.setTimeout(() => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      const frame = getLatestCanvasFrame(cvs);
      const cell = 34, cols = 5, rows = 3;
      const gx = (cvs.width - cols * cell) / 2, gy = 26;

      const byCol = new Map();
      for (const i of frame) {
        if (i.kind !== "fillRect" || i.w !== 32 || i.h !== 32 || i.y < gy + rows * cell) continue;
        if (!byCol.has(i.fillStyle)) byCol.set(i.fillStyle, []);
        byCol.get(i.fillStyle).push(i);
      }

      const pieces = [];
      for (const [, rects] of byCol) {
        const minX = Math.min(...rects.map((r) => r.x - 1));
        const maxX = Math.max(...rects.map((r) => r.x - 1 + cell));
        const minY = Math.min(...rects.map((r) => r.y - 1));
        const maxY = Math.max(...rects.map((r) => r.y - 1 + cell));
        pieces.push({
          px: minX,
          py: minY,
          w: Math.round((maxX - minX) / cell),
          h: Math.round((maxY - minY) / cell),
        });
      }
      if (!pieces.length) return;

      const occ = Array.from({ length: rows }, () => Array(cols).fill(false));
      const placedPos = Array(pieces.length);

      function solve(idx) {
        if (idx >= pieces.length) return true;
        const p = pieces[idx];
        for (let r = 0; r <= rows - p.h; r++) {
          for (let c = 0; c <= cols - p.w; c++) {
            let ok = true;
            for (let dr = 0; dr < p.h && ok; dr++) {
              for (let dc = 0; dc < p.w && ok; dc++) {
                if (occ[r + dr][c + dc]) ok = false;
              }
            }
            if (!ok) continue;
            for (let dr = 0; dr < p.h; dr++) for (let dc = 0; dc < p.w; dc++) occ[r + dr][c + dc] = true;
            placedPos[idx] = { r, c };
            if (solve(idx + 1)) return true;
            for (let dr = 0; dr < p.h; dr++) for (let dc = 0; dc < p.w; dc++) occ[r + dr][c + dc] = false;
          }
        }
        return false;
      }
      if (!solve(0)) return;

      let idx = 0;
      const nextDrag = () => {
        if (!ctx.isAlive() || idx >= pieces.length) return;
        const curCvs = getBoardCanvas();
        if (!curCvs) return;
        const p = pieces[idx], sol = placedPos[idx++];
        const sx = p.px + (p.w * cell) / 2, sy = p.py + (p.h * cell) / 2;
        const ex = gx + sol.c * cell + (p.w * cell) / 2, ey = gy + sol.r * cell + (p.h * cell) / 2;
        dragCanvas(ctx, curCvs, sx, sy, ex, ey, randomRange(200, 310), () => {
          ctx.setTimeout(nextDrag, randomRange(90, 160));
        });
      };
      nextDrag();
    }, randomRange(260, 420));
  },

  beltsort(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const redGear = frame.find(
        (i) =>
          i.kind === "stroke" &&
          i.path[0]?.op === "A" &&
          i.lineWidth === 3 &&
          sameColor(i.strokeStyle, theme.danger, 40) &&
          i.path[0].x >= 18 &&
          i.path[0].x <= cvs.width - 18,
      );
      if (!redGear) return;
      cooldownUntil = now + 220;
      clickCanvas(cvs, redGear.path[0].x, redGear.path[0].y);
    });
  },

  fingerprint(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;

    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);

      const refLine = frame.find(
        (i) =>
          i.kind === "stroke" &&
          i.lineWidth === 2 &&
          i.path.length === 2 &&
          sameColor(i.strokeStyle, theme.accent, 35) &&
          i.path[0].y < 120 &&
          Math.hypot(i.path[1].x - i.path[0].x, i.path[1].y - i.path[0].y) >= 18,
      );
      if (!refLine) return;
      const refAng = Math.atan2(refLine.path[1].y - refLine.path[0].y, refLine.path[1].x - refLine.path[0].x);

      const candLines = frame.filter(
        (i) =>
          i.kind === "stroke" &&
          i.lineWidth === 2 &&
          i.path.length === 2 &&
          !sameColor(i.strokeStyle, theme.accent, 35) &&
          i.path[0].y > 125 &&
          Math.hypot(i.path[1].x - i.path[0].x, i.path[1].y - i.path[0].y) >= 14,
      );

      for (const cl of candLines) {
        const ang = Math.atan2(cl.path[1].y - cl.path[0].y, cl.path[1].x - cl.path[0].x);
        let d = Math.abs(ang - refAng) % (Math.PI * 2);
        d = Math.min(d, Math.PI * 2 - d);
        if (d < 0.12) {
          cooldownUntil = now + 500;
          clickCanvas(cvs, cl.path[0].x, cl.path[0].y);
          return;
        }
      }
    });
  },

  breathalyzer(ctx) {
    const theme = getThemeColors();
    let nextToggleAt = 0;
    let biasRatio = 0.49;
    let nextBiasAt = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      if (now >= nextBiasAt) {
        biasRatio = 0.43 + Math.random() * 0.12;
        nextBiasAt = now + randomRange(400, 800);
      }
      if (now < nextToggleAt) return;
      const frame = getLatestCanvasFrame(cvs);
      const band = frame.find((i) => i.kind === "strokeRect" && i.w === 54 && i.h >= 20);
      const needle = frame.find((i) => i.kind === "fillRect" && i.w === 62 && i.h === 6);
      if (!band || !needle) return;
      const ny = needle.y + 3;
      if (ny > band.y + band.h * (biasRatio + 0.08)) {
        holdKey(ctx, "Space", true);
        nextToggleAt = now + randomRange(65, 110);
      } else if (ny < band.y + band.h * (biasRatio - 0.08) || !sameColor(needle.fillStyle, theme.success, 40) && ny < band.y) {
        holdKey(ctx, "Space", false);
        nextToggleAt = now + randomRange(65, 110);
      }
    });
  },

  titration(ctx) {
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs) return;
      if (now < cooldownUntil) { holdKey(ctx, "Space", false); return; }
      const frame = getLatestCanvasFrame(cvs);
      const target = frame.find((i) => i.kind === "strokeRect" && i.w === 140 && i.h >= 6);
      const liquid = frame.find((i) => i.kind === "fillRect" && i.w === 140 && !i.fillStyle.includes("57,217,138,0.18"));
      if (!target) return;
      const liqTop = liquid ? liquid.y : target.y + 200;
      const desiredTop = target.y + target.h * 0.55;
      if (liqTop > desiredTop) {
        holdKey(ctx, "Space", true);
      } else {
        holdKey(ctx, "Space", false);
        cooldownUntil = now + 450;
      }
    });
  },

  pillpress(ctx) {
    const theme = getThemeColors();
    let cooldownUntil = 0;
    ctx.rafLoop((now) => {
      const cvs = getBoardCanvas();
      if (!cvs || now < cooldownUntil) return;
      const frame = getLatestCanvasFrame(cvs);
      const die = frame.find((i) => i.kind === "strokeRect" && i.w === 92 && i.h === 14 && sameColor(i.strokeStyle, theme.success, 40));
      if (!die) return;
      cooldownUntil = now + 260;
      tapKey(ctx, "Space", 32);
    });
  },
};

function startMgSession(gameName) {
  const rootEl = document.getElementById("root");
  if (!rootEl || rootEl.classList.contains("hidden") || isFlashVisible()) return;

  const ctx = createBotContext("mg:" + gameName);
  const dedicated = MG_BOTS[gameName];
  if (dedicated) {
    dedicated(ctx);
  }

  // Emergency low-timer safety guard only when clock hits <= 0.7s
  ctx.setInterval(() => {
    const root = document.getElementById("root");
    if (!root || root.classList.contains("hidden") || isFlashVisible()) {
      stopActiveBot();
      return;
    }
    const remainSec = parseFloat(document.getElementById("timer-text")?.textContent || "99");
    if (Number.isFinite(remainSec) && remainSec > 0 && remainSec <= 0.7) {
      stopActiveBot();
      if (typeof MG !== "undefined" && MG._internal?.end) {
        MG._internal.end(true);
      }
    }
  }, 150);
}

// ── Unified Trigger & Message Listener ────────────────────────────────────

function checkAndLaunchEyeBot() {
  if (!isActiveCheat || isFlashVisible()) return;
  if (activeBot && activeBot.name.startsWith("mg:")) {
    const root = document.getElementById("root");
    if (root && !root.classList.contains("hidden")) return;
  }

  for (const [name, spec] of Object.entries(EYE_BOTS)) {
    if (spec.isActive()) {
      if (activeBot && activeBot.name === "eye:" + name) return;
      const ctx = createBotContext("eye:" + name);
      spec.run(ctx);
      return;
    }
  }
}

let observerTimer = null;
function scheduleCheck() {
  if (!isActiveCheat || observerTimer) return;
  observerTimer = setTimeout(() => {
    observerTimer = null;
    if (isActiveCheat) checkAndLaunchEyeBot();
  }, 90);
}

if (document.body) {
  new MutationObserver(scheduleCheck).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class", "hidden"],
  });
}

window.addEventListener("message", function (event) {
  const data = event.data;
  if (!data) return;

  const msgKey = data.action || data.type;

  if (msgKey === "open") {
    lastOpenedMgGame = String(data.payload?.game || "").toLowerCase();
    setTimeout(() => {
      startMgSession(lastOpenedMgGame);
    }, 60);
    return;
  }

  if (msgKey === "close" || msgKey === "forceClose" || msgKey === "closeAll") {
    lastOpenedMgGame = "";
    stopActiveBot();
    return;
  }

  setTimeout(() => {
    checkAndLaunchEyeBot();
  }, 80);
});
})();
