// Bundled from edu-matthew-pham/waypoints-tools app-builder/src/core/sheet-text.js @ f4f2e41 (App Builder 2.29.0)
// src/core/behaviours.js
var DRAG_KINDS = ["shape", "image", "text", "button", "container"];
var BEHAVIOURS = {
  draggable: {
    id: "draggable",
    name: "Draggable",
    title: "Draggable",
    hint: "People can pick it up and drop it somewhere.",
    suits: DRAG_KINDS,
    settings: [
      { name: "dropOn", label: "Drop on", type: "target", default: "", empty: ["anywhere", "Anywhere"], missing: "to drop it on" },
      {
        name: "missed",
        label: "If it misses",
        type: "choice",
        default: "back",
        options: [["back", "Goes back to where it was"], ["stay", "Stays where it\u2019s dropped"]],
        when: (b) => !!b.dropOn
      },
      { name: "lineUp", label: "Line up neatly where it lands", type: "yesno", default: true, when: (b) => !!b.dropOn }
    ],
    gives: ["enabled"],
    blocks: { cond: ["onDragged", "onDropped", "onDroppedOn"], act: ["setDraggable"] },
    reads: ["Pointer.x", "Pointer.y"],
    help: "People can drag it, or tap it and then tap where it goes. With a keyboard: Tab to it, Enter to pick it up, Tab to a place, Enter to drop, Escape to put it back.",
    forAi: "It moves the object itself, by mouse, touch and keyboard, so events only say what a drop means. A container takes what is dropped on it inside, and lines it up."
  },
  countsDown: {
    id: "countsDown",
    name: "CountsDown",
    title: "Counts down",
    hint: "Counts seconds down to 0, then tells your events.",
    suits: ["text", "shape", "button"],
    settings: [
      { name: "from", label: "Seconds to count down from", type: "number", default: 30, min: 1, max: 3600 },
      { name: "autoStart", label: "Start when the screen opens", type: "yesno", default: true },
      { name: "show", label: "Show the number in its text", type: "yesno", default: true }
    ],
    gives: ["enabled", "secondsRemaining"],
    starts: (b) => ({ enabled: b.autoStart, secondsRemaining: b.from }),
    blocks: { cond: ["onCountedDown"], act: ["setSecondsRemaining", "setCountsDown"] },
    reads: [],
    help: "When it reaches 0, the event \u201Cfinishes counting down\u201D runs.",
    forAi: "It does the counting and shows the number, so don\u2019t also write Every 1 seconds. Use `## Card.CountsDown finished` for when the time is up, and `Card.CountsDown.secondsRemaining = 30` to start again. Switching it off stops the time, and on lets it go on. For words round the number, use show: no and set another Text on every tick."
  },
  oneChosen: {
    id: "oneChosen",
    name: "OneChosen",
    title: "One chosen",
    hint: "People choose one at a time, like the answers in a quiz.",
    suits: ["button", "shape", "text", "image"],
    settings: [
      { name: "among", label: "Choose one from", type: "target", default: "", takes: "group", empty: ["copies", "Its own copies"], missing: "to choose from" },
      { name: "firstChosen", label: "Start with the first one chosen", type: "yesno", default: false }
    ],
    gives: ["enabled", "chosen"],
    starts: () => ({ chosen: false }),
    blocks: { cond: ["isChosen"], act: ["setChosen", "setOneChosen"] },
    reads: [],
    help: "The chosen one gets an outline and a tick. Buttons are drawn as choices, so they look different from a button that does something. With a keyboard: Tab to one, then Enter.",
    forAi: "It marks the chosen one itself, and draws a Button as a choice. For quiz answers use one object with a copy for each answer. To check it: `### Card.OneChosen.chosen == true`, which picks the chosen one, then `#### Card.text == Answer`. Before the next question: `Card.OneChosen.chosen = false`. Separate objects need a group, with among naming it on every one."
  },
  movesWithKeys: {
    id: "movesWithKeys",
    name: "MovesWithKeys",
    title: "Moves with keys",
    hint: "The arrow keys move it, such as a table on a room plan.",
    suits: DRAG_KINDS,
    settings: [
      { name: "keys", label: "Keys", type: "choice", default: "both", options: [["both", "Arrows, or W A S D"], ["arrows", "Arrows"], ["wasd", "W A S D"]] },
      { name: "directions", label: "It can go", type: "choice", default: "all", options: [["all", "Every way"], ["across", "Left and right"], ["upDown", "Up and down"]] },
      { name: "speed", label: "Speed, in pixels a second", type: "number", default: 200, min: 10, max: 2e3 },
      { name: "showArrows", label: "Show arrows on the screen to press", type: "yesno", default: true }
    ],
    gives: ["enabled"],
    uses: () => true,
    blocks: { cond: [], act: ["setMovesWithKeys"] },
    reads: [],
    help: "Hold a key down to move it. It can leave the screen unless you add Stays inside. The arrows on the screen do the same job, and cover the bottom left corner.",
    forAi: "It moves the object itself, and shows arrows on the screen to press, so don\u2019t also write Key held events. Not for an object in a row or column container. Leave the bottom left 190 by 190 pixels free for the arrows, or use showArrows: no. When there are several to move, use OneChosen too: switch it off for every copy in a function, then on for the chosen one. Add StaysInside as well to keep it on the screen."
  },
  staysInside: {
    id: "staysInside",
    name: "StaysInside",
    title: "Stays inside",
    hint: "It can\u2019t go past the edges of the screen, or of a box you choose.",
    suits: DRAG_KINDS,
    settings: [
      { name: "within", label: "Stay inside", type: "target", default: "", takes: "object", empty: ["screen", "The screen"], missing: "to stay inside" }
    ],
    gives: ["enabled"],
    blocks: { cond: [], act: ["setStaysInside"] },
    reads: [],
    help: "It works however the object moves: keys, dragging or your events.",
    forAi: "It works with the other behaviours and with events that set x or y."
  },
  snapsToGrid: {
    id: "snapsToGrid",
    name: "SnapsToGrid",
    title: "Snaps to grid",
    hint: "It lands on the squares of a grid, such as a day on a planner.",
    suits: DRAG_KINDS,
    settings: [
      { name: "within", label: "The grid is on", type: "target", default: "", takes: "object", empty: ["screen", "The screen"], missing: "to put the grid on" },
      { name: "width", label: "How wide each square is", type: "number", default: 40, min: 8, max: 1e3 },
      { name: "height", label: "How high each square is", type: "number", default: 40, min: 8, max: 1e3 }
    ],
    gives: ["enabled", "column", "row"],
    starts: () => ({ column: 0, row: 0 }),
    blocks: { cond: [], act: ["setSnapsToGrid"] },
    reads: [],
    help: "Add Draggable, Moves with keys or both. A drop lands on the nearest square, and one press of a key moves one square. Select it to see the squares here.",
    forAi: "It only decides where the object lands, so add Draggable, MovesWithKeys or both to move it. The squares start at the top left of within, and an object smaller than a square sits in its middle. `Card.SnapsToGrid.column` and `Card.SnapsToGrid.row` say which square it is on: the first is 0, and both are -1 when it is off the grid. So a list can name them: `Days[Card.SnapsToGrid.row]`. Check `Card.SnapsToGrid.column >= 0` first."
  }
};
var BEHAVIOUR_LIST = Object.values(BEHAVIOURS);
var BEHAVIOUR_VALUES = Object.fromEntries(BEHAVIOUR_LIST.map((b) => [b.name, b.gives]));
function behaviourText(b) {
  const def = BEHAVIOURS[b.id];
  const words = def.settings.filter((s) => !s.when || s.when(b)).map((s) => {
    const v = b[s.name];
    return `${s.name}: ${s.type === "target" ? v || s.empty[0] : s.type === "yesno" ? v ? "yes" : "no" : JSON.stringify(v)}`;
  });
  return [`behaviour ${def.name}`, ...words].join("; ");
}

// ../shared/app-messages.js
var MAX_TEXT = 1e3;
var NAME = /^[A-Za-z][A-Za-z0-9_]{0,31}$/;
var RESERVED = /* @__PURE__ */ new Set(["text", "x", "y", "w", "h", "visible", "page", "sends", "listens"]);
function messageNames(s) {
  return [...new Set(String(s ?? "").split(/[\s,;]+/).filter((n) => NAME.test(n) && !RESERVED.has(n)))];
}
function plainValue(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : void 0;
  if (typeof v === "boolean") return v;
  if (typeof v === "string" && v.length <= MAX_TEXT) return v;
}

// src/core/components.js
var PLACE = { width: "w", height: "h" };
var READABLE_PROPS = {
  button: { ...PLACE, colour: "color" },
  text: { ...PLACE, colour: "color" },
  shape: { ...PLACE, colour: "color" },
  image: { ...PLACE, picture: "image" },
  sound: { ...PLACE, sound: "sound" },
  video: { ...PLACE, link: "link" },
  drawing: { ...PLACE, penColour: "color", penSize: "pen", background: "background" },
  list: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex" },
  table: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex" },
  dropdown: { ...PLACE, value: "value", options: "options", shows: "source" },
  tabs: { ...PLACE, value: "value", index: "index", tabs: "tabs" },
  container: { ...PLACE, colour: "color" },
  repeater: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex", shows: "source" },
  grid: { ...PLACE, clickedItem: "clickedItem", clickedRow: "clickedRow", clickedCol: "clickedCol", shows: "source", colour: "color" },
  chart: { ...PLACE, shows: "source" }
};
var COMPONENTS = {
  button: { id: "button", label: "Button", category: "Basics", hint: "Something to tap or click.", base: "Button", props: { text: "Button", w: 150, h: 46 }, extra: { color: "" }, exposes: ["enabled"] },
  text: { id: "text", label: "Text", category: "Basics", hint: "Words on the screen. Events can change them.", base: "Text", props: { text: "Text", w: 220, h: 32 }, extra: { color: "" } },
  input: { id: "input", label: "Text input", category: "Basics", hint: "A box where the user types.", base: "Input", props: { text: "", w: 220, h: 42 }, exposes: ["enabled"] },
  shape: { id: "shape", label: "Box", category: "Basics", hint: "A coloured rectangle: bars, backgrounds, dividers.", base: "Box", props: { text: "", w: 200, h: 24 }, extra: { color: "#2f6fdd" } },
  image: { id: "image", label: "Image", category: "Media", hint: "A picture: upload one or pick a built-in.", base: "Image", props: { text: "", w: 120, h: 120 }, extra: { image: "star" } },
  sound: { id: "sound", label: "Sound", category: "Media", hint: "Music or a sound effect, with a play button.", base: "Sound", props: { text: "", w: 260, h: 52 }, extra: { sound: "calm", player: true }, exposes: ["playing"] },
  video: { id: "video", label: "Video", category: "Media", hint: "Plays a video from a link, e.g. Wikimedia Commons.", base: "Video", props: { text: "", w: 320, h: 200 }, extra: { link: "" }, exposes: ["playing"] },
  // made while the app runs: picture is a media reference (core/media.js), '' until there is one
  drawing: { id: "drawing", label: "Drawing", category: "Media", hint: "A space to draw on with a finger or the mouse.", base: "Drawing", props: { text: "", w: 300, h: 300 }, extra: { color: "#222222", pen: 4, background: "" }, exposes: ["picture", "lines"] },
  photo: { id: "photo", label: "Photo", category: "Media", hint: "The camera: take a photo of something (camera on for this app only).", base: "Photo", props: { text: "", w: 300, h: 225 }, extra: { shutter: true }, exposes: ["picture", "ready"] },
  recorder: { id: "recorder", label: "Recorder", category: "Media", hint: "Record a short sound with the microphone (mic on for this app only).", base: "Recorder", props: { text: "", w: 300, h: 104 }, exposes: ["sound", "length", "recording"] },
  // a web page (a simulation someone made, as one .html file) or a website, sandboxed; page: a name in project.pages or a link
  embed: { id: "embed", label: "Embed", category: "Media", hint: "A simulation or web page: paste its HTML, upload it, or link a site like PhET.", base: "Embed", props: { text: "", w: 480, h: 320 }, extra: { page: "", sends: "", listens: "", showBox: true } },
  list: { id: "list", label: "List", category: "Data", hint: "Shows the items of a list, one per row.", base: "List", props: { text: "", w: 342, h: 220 }, extra: { source: "" } },
  table: { id: "table", label: "Table", category: "Data", hint: "Shows a table: a row for each record, a column for each field.", base: "Table", props: { text: "", w: 460, h: 240 }, extra: { source: "", columns: "", colourField: "" } },
  repeater: { id: "repeater", label: "Cards", category: "Data", hint: "Shows each row of a table as a card in a scrollable grid or stack.", base: "Cards", props: { text: "", w: 460, h: 300 }, extra: { source: "", titleField: "", bodyField: "", pictureField: "", colourField: "", layout: "grid", cols: 2 } },
  grid: { id: "grid", label: "Grid", category: "Data", hint: "Shows a 2D list as a clickable grid of cells (sequencers, keypads, board games).", base: "Grid", props: { text: "", w: 360, h: 240 }, extra: { source: "", gridStyle: "text", color: "" } },
  lineargraph: { id: "lineargraph", label: "Linear graph", category: "Data", hint: "Explore a line y = mx + c (Interactive Graphs extension).", base: "Graph", props: { text: "", w: 360, h: 300 }, extra: { value: 1, intercept: 1 }, exposes: ["value", "intercept"] },
  chart: { id: "chart", label: "Chart", category: "Data", hint: "A live bar, line or pie chart from a table (Charts extension).", base: "Chart", props: { text: "", w: 460, h: 260 }, extra: { source: "", chartType: "bar", xField: "", yField: "" } },
  toggle: { id: "toggle", label: "Toggle", category: "Choices", hint: "An on/off switch with a label.", base: "Toggle", props: { text: "Switch", w: 180, h: 32 }, extra: { on: false, look: "switch" }, exposes: ["on", "enabled"] },
  // look: 'switch' or 'tick' (a tick box), the same on/off
  slider: { id: "slider", label: "Slider", category: "Choices", hint: "Drag to pick a number.", base: "Slider", props: { text: "", w: 240, h: 32 }, extra: { min: 0, max: 100, value: 50 }, exposes: ["value", "min", "max", "enabled"] },
  dropdown: { id: "dropdown", label: "Dropdown", category: "Choices", hint: "Pick one option from a list.", base: "Dropdown", props: { text: "", w: 220, h: 42 }, extra: { options: "Option 1, Option 2, Option 3", value: "Option 1", source: "", field: "" }, exposes: ["value", "enabled"] },
  container: { id: "container", label: "Container", category: "Layout", hint: "Arranges objects in a column, row, or scrollable box.", base: "Container", props: { text: "", w: 360, h: 180 }, extra: { layout: "column", gap: 10, padding: 12, align: "stretch", justify: "start", wrap: false, scroll: false, color: "", border: true } },
  tabs: { id: "tabs", label: "Tabs", category: "Layout", hint: "Switch between views without resetting the screen.", base: "Tabs", props: { text: "", w: 380, h: 44 }, extra: { tabs: "Overview, Details, Settings", value: "Overview", index: 0, layout: "free", gap: 10, padding: 12, align: "stretch", scroll: false }, exposes: ["value", "index"] }
};

// ../event-core/expr.js
var ExprError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ExprError";
  }
};
var besideBlank = (v, other) => v !== null ? v : typeof other === "number" ? 0 : "";
function compare(a, op, b) {
  if (a === null || b === null) [a, b] = [besideBlank(a, b), besideBlank(b, a)];
  if (op === "=" || op === "\u2260") {
    const eq = typeof a === typeof b ? a === b : String(a) === String(b);
    return op === "=" ? eq : !eq;
  }
  if (typeof a !== typeof b) {
    throw new ExprError(`Can't compare ${typeof a === "number" ? "a number" : "text"} with ${typeof b === "number" ? "a number" : "text"} using ${op}. Use int(...) on text first.`);
  }
  switch (op) {
    case "<":
      return a < b;
    case "\u2264":
      return a <= b;
    case ">":
      return a > b;
    case "\u2265":
      return a >= b;
  }
  throw new ExprError(`Unknown comparison "${op}"`);
}
var isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function fmt(v) {
  if (v === null) return "";
  if (Array.isArray(v)) return v.map(fmt).join(", ");
  if (isRecord(v)) return Object.values(v).map(fmt).join(", ");
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
  return String(v);
}
function needNum(v, joining = false) {
  if (v === null) return 0;
  if (typeof v !== "number") {
    const words = joining && typeof v === "string" && v.trim() !== "" && Number.isNaN(Number(v));
    throw new ExprError(`Maths needs numbers, but this is ${typeof v === "string" ? `text: "${v}"` : "not a number"}. ${words ? 'To put a value into words, use { } inside the quotes, like "Total: {total}".' : "Turn text into a number first: int(...) for whole numbers, float(...) for decimals like 2.50."}`);
  }
  return v;
}
var FUNCS = {
  int: { n: 1, f: (v) => {
    if (typeof v === "number") return Math.trunc(v);
    const n = parseInt(String(v).trim(), 10);
    return Number.isNaN(n) ? 0 : n;
  } },
  float: { n: 1, f: (v) => {
    if (typeof v === "number") return v;
    const n = parseFloat(String(v).trim());
    return Number.isNaN(n) ? 0 : n;
  } },
  floor: { n: 1, f: (v) => Math.floor(needNum(v)) },
  ceil: { n: 1, f: (v) => Math.ceil(needNum(v)) },
  abs: { n: 1, f: (v) => Math.abs(needNum(v)) },
  len: { n: 1, f: (v) => fmt(v).length },
  upper: { n: 1, f: (v) => fmt(v).toUpperCase() },
  lower: { n: 1, f: (v) => fmt(v).toLowerCase() },
  str: { n: 1, f: (v) => fmt(v) }
};
var needList = (v, fn) => {
  if (!Array.isArray(v)) throw new ExprError(`${fn}() needs a list, like ${fn}(myList${fn === "item" ? ", 0" : ""})`);
  return v;
};
FUNCS.count = { n: 1, f: (l) => needList(l, "count").length };
FUNCS.item = { n: 2, f: (l, i) => {
  needList(l, "item");
  needNum(i);
  if (i < 0 || i >= l.length || !Number.isInteger(i)) {
    throw new ExprError(l.length ? `The list has ${l.length} item${l.length === 1 ? "" : "s"}, so there is no item ${fmt(i)}. Positions start at 0: the first is item 0, the last is item ${l.length - 1}.` : `The list is empty, so there is no item ${fmt(i)}`);
  }
  return l[i];
} };
FUNCS.contains = { n: 2, f: (t, part) => fmt(t).includes(fmt(part)) };
FUNCS.join = { n: 2, f: (l, sep) => needList(l, "join").map(fmt).join(fmt(sep)) };
FUNCS.split = { n: 2, f: (t, sep) => {
  const s = fmt(t);
  return s === "" ? [] : s.split(fmt(sep)).map((x) => x.trim());
} };
FUNCS.indexOf = { n: 2, f: (l, v) => needList(l, "indexOf").findIndex((x) => x === v || !isRecord(x) && !isRecord(v) && compare(x, "=", v)) };
FUNCS.find = { n: 3, f: (rows, field, val) => {
  needList(rows, "find");
  const key = fmt(field);
  const hit = rows.find((r) => isRecord(r) && key in r && compare(r[key], "=", val));
  if (!hit) throw new ExprError(`No row has ${key} = "${fmt(val)}"`);
  return hit;
} };
FUNCS.filter = { n: 3, f: (rows, field, val) => {
  needList(rows, "filter");
  const key = fmt(field).trim();
  const targets = Array.isArray(val) ? val : val === "" || val == null ? [] : [val];
  if (!key || !targets.length) return [...rows];
  const any = key.toLowerCase() === "any";
  return rows.filter((r) => {
    if (!isRecord(r)) return targets.some((t) => compare(r, "=", t));
    if (any) return Object.values(r).some((v) => targets.some((t) => compare(v, "=", t)));
    return key in r && targets.some((t) => compare(r[key], "=", t));
  });
} };
FUNCS.uppercase = FUNCS.upper;
FUNCS.lowercase = FUNCS.lower;
var LOOP_WORDS = ["item", "row", "index"];
var LOOP_NAMES = [...LOOP_WORDS, "LoopIndex", "LoopItem", "ClickedIndex", "ClickedItem"];

// src/core/instruments.js
var INSTRUMENT_PRESETS = {
  "Soft bells": { wave: "sine", attack: 0.01, release: 1.2, volume: 0.55 },
  Pluck: { wave: "triangle", attack: 5e-3, release: 0.35, volume: 0.6 },
  Organ: { wave: "square", attack: 0.03, release: 0.15, volume: 0.22 },
  Pad: { wave: "sawtooth", attack: 0.6, release: 1.6, volume: 0.18 },
  Chip: { wave: "square", attack: 5e-3, release: 0.08, volume: 0.25 }
};
var INSTRUMENT_PROGRAMS = {
  Piano: 0,
  "Electric piano": 4,
  Marimba: 12,
  "MIDI organ": 16,
  "Acoustic guitar": 24,
  "Electric guitar": 27,
  "Acoustic bass": 32,
  "Electric bass": 33,
  Violin: 40,
  Viola: 41,
  Cello: 42,
  "Double bass": 43,
  Harp: 46,
  Strings: 48,
  Flute: 73,
  "Synth lead": 80,
  "Synth pad": 88
};
function instrumentVoice(instrument) {
  if (typeof instrument === "string" && Object.hasOwn(INSTRUMENT_PRESETS, instrument)) return { preset: instrument };
  const program = typeof instrument === "string" ? INSTRUMENT_PROGRAMS[instrument] : instrument;
  if (Number.isInteger(program) && program >= 0 && program <= 127) {
    const preset = [0, 4, 73].includes(program) ? "Soft bells" : [40, 41, 42, 48, 88].includes(program) ? "Pad" : program === 16 ? "Organ" : program === 80 ? "Chip" : "Pluck";
    return { program, preset };
  }
  return null;
}

// src/core/colour.js
var NAMES = "black white red green blue yellow orange purple pink brown grey gray silver gold navy teal aqua cyan lime olive maroon magenta fuchsia violet indigo coral salmon tomato crimson khaki beige ivory lavender plum orchid tan chocolate turquoise skyblue lightblue darkblue lightgreen darkgreen lightgrey lightgray darkgrey darkgray dimgray dimgrey slategray slategrey whitesmoke gainsboro midnightblue royalblue steelblue dodgerblue deepskyblue seagreen forestgreen limegreen darkorange orangered hotpink deeppink lightpink lightyellow lemonchiffon mintcream honeydew aliceblue azure snow linen wheat peru sienna firebrick darkred darkviolet rebeccapurple transparent";
var KNOWN = new Set(NAMES.split(" "));
function colourValue(v) {
  const s = String(v ?? "").trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) return s.toLowerCase();
  const name = s.toLowerCase().replace(/\s+/g, "");
  if (KNOWN.has(name)) return name;
  throw new ExprError(`"${s}" isn\u2019t a colour App Builder knows: try a name like "black" or "light blue", or a code like "#1c2333"`);
}

// ../event-core/dictionary.js
var DICTIONARY = {
  clicked: { trigger: true, slots: { target: "target" }, text: "{target} clicked", label: "{target} clicked" },
  sends: { trigger: true, slots: { target: "name", param: "name" }, text: "{target} sends param {param}", label: "{target} sends param {param}", was: ["{target} sends {param}"] },
  send: { slots: { target: "name", param: "name", value: "value" }, text: "Send to {target}: param {param} = {value}", label: "Send to {target} param {param} value {value}", was: ["Send {param} = {value} to {target}"] },
  // Only Site Builder has these today. App Builder uses the same words if it ever gets classes
  addClass: { slots: { classes: "classes", target: "target" }, text: "Add class {classes} to {target}", label: "Add class {classes} to {target}" },
  removeClass: { slots: { classes: "classes", target: "target" }, text: "Remove class {classes} from {target}", label: "Remove class {classes} from {target}" },
  toggleClass: { slots: { classes: "classes", target: "target" }, text: "Toggle class {classes} on {target}", label: "Toggle class {classes} on {target}" },
  clearClasses: { slots: { target: "target" }, text: "Clear classes from {target}", label: "Clear classes from {target}" },
  match: { slots: { target: "target", value: "value", choices: "choices" }, text: "Match {target} to {value}: {choices}", label: "Match {target} to the value" },
  setStyle: { slots: { target: "target", value: "value" }, text: "{target} = {value}", label: "Set {target}" },
  toggle: { slots: { target: "name", open: "yes/no?" }, text: "Toggle {target}", label: "Show or hide {target}" }
};
function wordsFor(id, names = {}) {
  const { text, label, was } = DICTIONARY[id];
  const mine = (s) => s.replace(/\{(\w+)\}/g, (m, slot) => `{${names[slot] ?? slot}}`);
  return { means: id, text: mine(text), label: mine(label), ...was ? { was: was.map(mine) } : {} };
}

// ../event-core/events.js
var entryIn = (catalog, kind, type) => (kind === "cond" ? catalog.conditions : catalog.actions)[type];

// ../event-core/shared.js
var allScreensEvents = (project) => project?.allScreens?.events || [];

// ../event-core/functions.js
var functionsOf = (project) => project?.functions || [];

// ../event-core/runtime.js
var NOT_SYSTEM = Symbol("not a system name");

// src/core/catalog.js
var KEYS = [
  ["any", "Any key"],
  ["Enter", "Enter"],
  ["Backspace", "Backspace"],
  ["Space", "Space"],
  ["Escape", "Escape"],
  ["ArrowUp", "Up arrow"],
  ["ArrowDown", "Down arrow"],
  ["ArrowLeft", "Left arrow"],
  ["ArrowRight", "Right arrow"],
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("").map((c) => [c, c])
];
var CONTROLS = Object.values(COMPONENTS).filter((c) => c.exposes?.includes("enabled")).map((c) => c.id);
var obj = (extra = {}) => ({ name: "target", type: "object", ...extra });
var expr = (name = "value", def = "") => ({ name, type: "expr", default: def });
var clickedDefault = (name, field, fallback) => ({ ...expr(name, `LIST.clickedItem.${field}`), fallback });
var switchFor = (id, label, off) => ({
  category: "Object",
  label: `{enabled} ${label}`,
  text: `{target}.${BEHAVIOURS[id].name}.enabled = {enabled}`,
  params: [{ name: "enabled", type: "enable" }, obj({ kinds: BEHAVIOURS[id].suits, behaviour: id })],
  help: `Disable switches its ${BEHAVIOURS[id].name} behaviour off: ${off} Enable switches it on again.`,
  run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.switchBehaviour(inst, id, p.enabled !== "disable"))
});
var CHOSEN = { name: "state", type: "onoff", words: { on: "chosen", off: "not chosen" } };
var CONDITIONS = {
  onStart: {
    category: "Screen",
    label: "On start of screen",
    text: "Screen starts",
    trigger: "start",
    params: []
  },
  onClicked: {
    category: "Object",
    ...wordsFor("clicked"),
    label: "{target} is clicked",
    trigger: "clicked",
    object: "target",
    params: [obj()]
  },
  onChanged: {
    category: "Object",
    label: "{target} text changes",
    text: "{target}.text changed",
    was: ["{target}.text changes"],
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["input"] })]
  },
  onPressed: {
    category: "Object",
    label: "{target} is pressed",
    text: "{target} pressed",
    trigger: "pressed",
    object: "target",
    params: [obj()]
  },
  onReleased: {
    category: "Object",
    label: "{target} is released",
    text: "{target} released",
    trigger: "released",
    object: "target",
    params: [obj()]
  },
  onDragged: {
    category: "Object",
    label: "{target} is dragged",
    text: "{target} dragged",
    trigger: "dragged",
    object: "target",
    params: [obj({ kinds: DRAG_KINDS })],
    help: "Runs again and again while someone drags it. Pointer.x and Pointer.y are where the finger or mouse is. The Draggable behaviour moves it for you; without one, move it here."
  },
  onDropped: {
    category: "Object",
    label: "{target} is dropped",
    text: "{target} dropped",
    trigger: "dropped",
    object: "target",
    params: [obj({ kinds: DRAG_KINDS })],
    help: "Runs when someone lets go after dragging it, wherever it lands, even if it goes back."
  },
  onDroppedOn: {
    category: "Object",
    label: "{target} is dropped on {onto}",
    text: "{target} dropped on {onto}",
    trigger: "dropped",
    object: "target",
    onto: "onto",
    params: [obj({ kinds: DRAG_KINDS }), { name: "onto", type: "object", not: "target" }],
    help: "Runs when it is dropped on the other object. Only the two that met are picked, so Card.group == Bin.group compares that card with that bin."
  },
  onCountedDown: {
    category: "Object",
    label: "{target} finishes counting down",
    text: "{target}.CountsDown finished",
    trigger: "countedDown",
    object: "target",
    params: [obj({ kinds: BEHAVIOURS.countsDown.suits, behaviour: "countsDown" })],
    help: "Runs once when its CountsDown behaviour reaches 0. Set its seconds remaining to count again."
  },
  isChosen: {
    category: "Object",
    label: "{target} is {state}",
    text: "{target}.OneChosen.chosen == {state}",
    params: [obj({ kinds: BEHAVIOURS.oneChosen.suits, behaviour: "oneChosen" }), CHOSEN],
    help: "Picks the one that\u2019s chosen, so Answer.text is the words on that one, or picks the ones that aren\u2019t.",
    // Picking: keeps only the chosen one, or only the others.
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => rt.behaviourValue(inst, "oneChosen", "chosen") === (p.state !== "off"));
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  onToggled: {
    category: "Object",
    label: "{target} is switched",
    text: "{target} switched",
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["toggle"] })]
  },
  onSlid: {
    category: "Object",
    label: "{target} is moved",
    text: "{target} moved",
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["slider", "lineargraph"] })]
  },
  onChosen: {
    category: "Object",
    label: "{target} choice changes",
    text: "{target} changed",
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["dropdown"] })]
  },
  onTabChanged: {
    category: "Object",
    label: "{target} tab changes",
    text: "{target}.tab changed",
    was: ["{target} tab changed"],
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["tabs"] })]
  },
  onSubmitted: {
    category: "Object",
    label: "Enter is pressed in {target}",
    text: "{target} submitted",
    was: ["Enter in {target}"],
    trigger: "submitted",
    object: "target",
    params: [obj({ kinds: ["input"] })]
  },
  onDrawn: {
    category: "Object",
    label: "{target} is drawn on",
    text: "{target} drawn",
    was: ["{target} drawn on"],
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["drawing"] })],
    help: "Runs each time the user finishes a line. Drawing.lines is how many lines there are."
  },
  onPhotoTaken: {
    category: "Object",
    label: "A photo is taken with {target}",
    text: "{target}.photo taken",
    was: ["{target} photo taken"],
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["photo"] })],
    help: `Runs when the user taps the Photo's own take-photo button. Photo.picture is the photo. (A photo taken by the "Take a photo with" action doesn't run this: put what comes next in that same event.)`
  },
  onRecorded: {
    category: "Object",
    label: "{target} finishes a recording",
    text: "{target}.recording finished",
    was: ["{target} recording finished"],
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["recorder"] })],
    help: "Runs when the user stops recording (or it reaches 20 seconds). Recorder.sound is the recording, ready for a Sound or a table; Recorder.length is how long it is, in seconds."
  },
  onEmbedSends: {
    category: "Object",
    ...wordsFor("sends", { param: "message" }),
    says: "{target} sends param {message}",
    label: "{target} sends {message}",
    trigger: "embedSent",
    object: "target",
    message: "message",
    params: [obj({ kinds: ["embed"] }), { name: "message", type: "message", list: "sends" }],
    help: "Runs when the Embed's page sends this value (list the names it sends in its Properties). Sim.period is the latest value it sent."
  },
  onMidiNote: {
    category: "MIDI",
    label: "MIDI note is pressed",
    text: "MIDI.note pressed",
    was: ["MIDI note pressed"],
    trigger: "midiNoteOn",
    params: [],
    help: "Runs when a key or pad on a connected MIDI instrument or Pico is pressed. Read MIDI.note, MIDI.velocity and MIDI.channel."
  },
  onMidiNoteOff: {
    category: "MIDI",
    label: "MIDI note is released",
    text: "MIDI.note released",
    was: ["MIDI note released"],
    trigger: "midiNoteOff",
    params: [],
    help: "Runs when a key or pad on a connected MIDI instrument or Pico is let go. Read MIDI.note and MIDI.channel."
  },
  onMidiCC: {
    category: "MIDI",
    label: "MIDI control changes",
    text: "MIDI.control changed",
    was: ["MIDI control changed"],
    trigger: "midiCC",
    params: [],
    help: "Runs when a knob, slider, pedal or joystick sends a MIDI control change. Read MIDI.cc and MIDI.value."
  },
  onKey: {
    category: "Keyboard",
    label: "Key {key} is pressed",
    text: "Key {key} pressed",
    trigger: "keyDown",
    keyed: true,
    params: [{ name: "key", type: "key" }]
  },
  onKeyUp: {
    category: "Keyboard",
    label: "Key {key} is released",
    text: "Key {key} released",
    trigger: "keyUp",
    keyed: true,
    params: [{ name: "key", type: "key" }]
  },
  keyHeld: {
    category: "Keyboard",
    label: "Key {key} is held down",
    text: "Key {key} held",
    params: [{ name: "key", type: "key" }],
    test: (rt, ctx, p) => p.key === "any" ? rt.keysDown.size > 0 : rt.keysDown.has(p.key)
  },
  compareText: {
    category: "Object",
    label: "{target} text {op} {value}",
    text: "{target}.text {op} {value}",
    params: [obj(), { name: "op", type: "operator" }, expr()],
    // Picking: keeps only the copies whose text matches.
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => compare(inst.props.text, p.op, rt.evalExpr(p.value, rt.ctxWith(ctx, p.target, inst))));
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  isOn: {
    category: "Object",
    label: "{target} is {state}",
    text: "{target}.on == {state}",
    params: [obj({ kinds: ["toggle"] }), { name: "state", type: "onoff" }],
    // Picking: keeps only the toggles in that state.
    test: (rt, ctx, p) => {
      const want = p.state !== "off";
      const keep = rt.pickList(ctx, p.target).filter((inst) => !!inst.props.on === want);
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  isPlaying: {
    category: "Object",
    label: "{target} is playing",
    text: "{target}.playing == true",
    params: [obj({ kinds: ["sound", "video"] })],
    // Picking: keeps only the sounds (or videos) that are playing.
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => !!inst.props.playing);
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  onEnded: {
    category: "Object",
    label: "{target} finishes playing",
    text: "{target} finished",
    trigger: "ended",
    object: "target",
    params: [obj({ kinds: ["sound", "video"] })]
  },
  onEvery: {
    category: "System",
    label: "Every {seconds} seconds",
    text: "Every {seconds} seconds",
    trigger: "timer",
    timer: "every",
    params: [expr("seconds", "1")]
  },
  onAfter: {
    category: "System",
    label: "After {seconds} seconds",
    text: "After {seconds} seconds",
    trigger: "timer",
    timer: "after",
    params: [expr("seconds", "3")],
    help: "On its own, it counts from when the screen starts. In a sub-event (\u21B3) of a \u26A1 event, such as a click, it counts from that event, and only what\u2019s under it waits."
  },
  triggerOnce: {
    category: "System",
    label: "Trigger once while true",
    text: "Once while true",
    params: [],
    once: true,
    help: "Runs the event once when the conditions above become true, then waits until they are false again. Once for the whole event, not once per copy. Keep it last."
    // the runtime handles this one itself (it needs to remember the event between ticks)
  },
  onItemClicked: {
    category: "Object",
    label: "An item in {target} is clicked",
    text: "{target}.item clicked",
    was: ["{target} item clicked"],
    trigger: "itemClicked",
    object: "target",
    params: [obj({ kinds: ["list", "table", "repeater", "grid"] })],
    help: "Inside it, Results.clickedItem is the item (or row/cell) that was clicked, and Results.clickedIndex is its position (for Grid: clickedRow and clickedCol). For a table or Cards, View.clickedItem.title is one field of that row."
  },
  forEachRow: {
    category: "Tables",
    label: "For each row in table {table}",
    text: "For each row in {table}",
    loop: "each",
    gives: "row",
    params: [{ name: "table", type: "table" }],
    help: "Runs the event once for every row. Inside it, row is the row (row.title is one field) and index is its position (the first is 0)."
  },
  onTableLoaded: {
    category: "Tables",
    label: "{table} has loaded",
    text: "{table} loaded",
    was: ["{table} has loaded"],
    trigger: "tableLoaded",
    table: "table",
    params: [{ name: "table", type: "table", online: true }],
    help: 'Runs each time the rows arrive from the Google Sheet. "Screen starts" runs before they do, so put anything that needs them here.'
  },
  forEach: {
    category: "Lists",
    label: "For each item in list {list}",
    text: "For each item in {list}",
    loop: "each",
    params: [{ name: "list", type: "list" }],
    help: "Runs the event once for every item. Inside it, item is the item and index is its position (the first is 0)."
  },
  repeat: {
    category: "System",
    label: "Repeat {count} times",
    text: "Repeat {count} times",
    loop: "repeat",
    params: [expr("count", "3")],
    help: "Runs the event that many times. Inside it, index counts 0, 1, 2 ... (3 times is 0, 1, 2)."
  },
  listHas: {
    category: "Lists",
    label: "List {list} contains {value}",
    text: "{list} contains {value}",
    params: [{ name: "list", type: "list" }, expr()],
    test: (rt, ctx, p) => rt.listOf(p.list).some((x) => compare(x, "=", rt.evalExpr(p.value, ctx)))
  },
  everyTick: {
    category: "System",
    label: "Every tick",
    text: "Every tick",
    params: [],
    always: true,
    test: () => true
  },
  compareVar: {
    category: "Variables",
    label: "Variable {var} {op} {value}",
    text: "{var} {op} {value}",
    params: [{ name: "var", type: "variable" }, { name: "op", type: "operator" }, expr()],
    test: (rt, ctx, p) => compare(rt.getVar(p.var), p.op, rt.evalExpr(p.value, ctx))
  },
  compareValues: {
    category: "Variables",
    label: "Compare {left} {op} {right}",
    text: "{left} {op} {right}",
    params: [expr("left"), { name: "op", type: "operator" }, expr("right")],
    test: (rt, ctx, p) => compare(rt.evalExpr(p.left, ctx), p.op, rt.evalExpr(p.right, ctx))
  },
  compareInst: {
    category: "Object",
    label: "{target}: {var} {op} {value}",
    text: "{target}.{var} {op} {value}",
    params: [obj(), { name: "var", type: "instVar" }, { name: "op", type: "operator" }, expr()],
    // Picking: keeps only the copies that pass, so later actions affect just those.
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => compare(rt.instVar(inst, p.var), p.op, rt.evalExpr(p.value, rt.ctxWith(ctx, p.target, inst))));
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  onModelReady: {
    category: "System",
    label: "Model finishes predicting",
    text: "Model predicts",
    trigger: "modelResult",
    params: [],
    help: "Runs when the Pattern Trainer model finishes classifying a picture. Read Model.label, Model.confidence and Model.scores."
  },
  onConfirmed: {
    category: "System",
    label: "Dialog {tag} is confirmed",
    text: "Dialog {tag} confirmed",
    was: ["Confirmed {tag}"],
    trigger: "confirmed",
    tag: "tag",
    params: [expr("tag", '"ok"')],
    help: "Runs when the user clicks OK on a Confirm or Prompt dialog with this tag. For Prompt, Dialog.value holds what they typed."
  },
  onBackupRestored: {
    category: "Export",
    label: "Backup is restored",
    text: "Backup restored",
    trigger: "backupRestored",
    params: [],
    help: "Runs right after the user restores a JSON backup file so the app can refresh counts and views."
  }
};
var ACTIONS = {
  setText: {
    category: "Object",
    label: "Set {target} text to {value}",
    text: "{target}.text = {value}",
    params: [obj(), expr()],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "text", fmt(rt.evalExpr(p.value, c))))
  },
  setImage: {
    category: "Object",
    label: "Set {target} picture to {image}",
    text: "{target}.picture = {image}",
    params: [obj({ kinds: ["image"] }), { name: "image", type: "picture" }],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.setProp(inst, "image", p.image))
  },
  setImageFrom: {
    category: "Object",
    label: "Set {target} picture to the one in {value}",
    text: "{target}.picture = {value}",
    params: [obj({ kinds: ["image"] }), clickedDefault("value", "picture", "Pictures.star")],
    help: "Worked out when the app runs: a picture someone made (Drawing.picture, Photo.picture), a table field that holds one (View.clickedItem.picture), or a picture by name (Pictures.heart).",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "image", rt.pictureValue(rt.evalExpr(p.value, c))))
  },
  clearDrawing: {
    category: "Object",
    label: "Clear {target}",
    text: "Clear {target}",
    params: [obj({ kinds: ["drawing"] })],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.drawing(inst, "clear"))
  },
  undoDrawing: {
    category: "Object",
    label: "Undo the last line on {target}",
    text: "Undo {target}",
    params: [obj({ kinds: ["drawing"] })],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.drawing(inst, "undo"))
  },
  // Colours while the app runs (1.11): a Box's fill, a Text's letters, a Button's fill (its label stays readable).
  setColour: {
    category: "Object",
    label: "Set {target} colour to {value}",
    text: "{target}.colour = {value}",
    params: [obj({ kinds: ["shape", "text", "button", "container"] }), expr("value", '"black"')],
    help: 'A colour name in quotes, like "black" or "light blue", or a code like "#1c2333". For a Text it is the colour of the words; for a Box or a Button, its fill.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "color", colourValue(fmt(rt.evalExpr(p.value, c)))))
  },
  setBackground: {
    category: "Screen",
    label: "Set screen background to {value}",
    text: "Screen.background = {value}",
    params: [expr("value", '"black"')],
    help: 'A colour name in quotes, like "black" or "white", or a code like "#1c2333". It stays until it is set again, on every screen.',
    run: (rt, ctx, p) => rt.setBackground(colourValue(fmt(rt.evalExpr(p.value, ctx))))
  },
  setPenColour: {
    category: "Object",
    label: "Set {target} pen colour to {value}",
    text: "{target}.penColour = {value}",
    params: [obj({ kinds: ["drawing"] }), expr("value", '"red"')],
    help: 'A colour name in quotes, like "red" or "blue", or a code like "#2f6fdd". Lines already drawn keep their colour.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "color", fmt(rt.evalExpr(p.value, c)).trim()))
  },
  setPenSize: {
    category: "Object",
    label: "Set {target} pen size to {value}",
    text: "{target}.penSize = {value}",
    params: [obj({ kinds: ["drawing"] }), expr("value", "8")],
    help: "How thick the next lines are, in pixels: 1 to 40.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const n = Number(rt.evalExpr(p.value, c));
      if (!Number.isFinite(n)) throw new ExprError("The pen size must be a number, like 8");
      rt.setProp(inst, "pen", Math.max(1, Math.min(40, n)));
    })
  },
  setDrawingBackground: {
    category: "Object",
    label: "Set {target} background to the picture in {value}",
    text: "{target}.background = {value}",
    params: [obj({ kinds: ["drawing"] }), expr("value", "Photo.picture")],
    help: 'A picture to draw on top of, such as a photo to label. Drawing.picture then includes it. Use "" for none.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const v = rt.evalExpr(p.value, c);
      rt.setProp(inst, "background", v === "" ? "" : rt.pictureValue(v));
      rt.drawing(inst, "changed");
    })
  },
  takePhoto: {
    category: "Object",
    label: "Take a photo with {target}",
    text: "Take photo with {target}",
    params: [obj({ kinds: ["photo"] })],
    help: "Photo.picture is then the photo, ready to show in an Image or keep in a table. The camera must be on first: the user taps the Photo to start it.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.takePhoto(inst))
  },
  playSound: {
    category: "Object",
    label: "Play {target}",
    text: "Play {target}",
    params: [obj({ kinds: ["sound", "video"] })],
    help: "Plays from the start. A browser only plays sound after the user has clicked or pressed something in the app.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.media(inst, "play"))
  },
  stopSound: {
    category: "Object",
    label: "Stop {target}",
    text: "Stop {target}",
    params: [obj({ kinds: ["sound", "video"] })],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.media(inst, "stop"))
  },
  playNote: {
    category: "Synth",
    label: "Play note {note} for {seconds} s",
    text: "Play note {note} for {seconds}",
    params: [expr("note", "60"), expr("seconds", "0.4")],
    help: "Plays a musical note by MIDI note number (60 is middle C). Use 0 seconds to hold the note until Stop note.",
    run: (rt, ctx, p) => rt.synth("playNote", { note: num(rt.evalExpr(p.note, ctx)), dur: num(rt.evalExpr(p.seconds, ctx)) })
  },
  playInstrument: {
    category: "Synth",
    label: "Play {instrument} note {note} for {seconds} seconds",
    text: "Play note {note} for {seconds}: instrument = {instrument}",
    was: ["Play instrument {instrument} note {note} for {seconds}"],
    params: [expr("instrument", '"Piano"'), expr("note", "60"), expr("seconds", "0.4")],
    help: 'Plays a MIDI note with its own sound. Use "Pluck", "Soft bells", an instrument name like "Piano", or a General MIDI program number (0\u2013127).',
    run: (rt, ctx, p) => {
      const instrument = rt.evalExpr(p.instrument, ctx);
      const voice = instrumentVoice(instrument);
      if (!voice) throw new ExprError(`Unknown instrument "${fmt(instrument)}". Use an instrument name or a General MIDI program from 0 to 127.`);
      const note = rt.evalExpr(p.note, ctx);
      if (!Number.isInteger(note) || note < 0 || note > 127) throw new ExprError("A MIDI note must be a whole number from 0 to 127.");
      const dur = rt.evalExpr(p.seconds, ctx);
      if (!Number.isFinite(dur) || dur <= 0) throw new ExprError("An instrument note needs a positive number of seconds.");
      rt.synth("playInstrument", { ...voice, note, dur: Math.min(dur, 8) });
    }
  },
  playMidiDrum: {
    category: "Synth",
    label: "Hit MIDI drum {note} with kit {kit} at velocity {velocity}",
    text: "Hit MIDI.drum: note = {note}, kit = {kit}, velocity = {velocity}",
    was: ["Hit MIDI drum {note} with kit {kit} at velocity {velocity}"],
    params: [expr("note", "36"), expr("kit", '"Acoustic"'), expr("velocity", "100")],
    help: 'Play a percussion note such as 36 (kick) or 42 (closed hi-hat). Choose "Acoustic" or "Electronic".',
    run: (rt, ctx, p) => {
      const note = rt.evalExpr(p.note, ctx);
      const kit = fmt(rt.evalExpr(p.kit, ctx)).trim().toLowerCase();
      const velocity = rt.evalExpr(p.velocity, ctx);
      if (!Number.isInteger(note) || note < 0 || note > 127) throw new ExprError("A MIDI drum note must be a whole number from 0 to 127.");
      if (kit !== "acoustic" && kit !== "electronic") throw new ExprError('Choose the "Acoustic" or "Electronic" drum kit.');
      if (!Number.isInteger(velocity) || velocity < 1 || velocity > 127) throw new ExprError("Drum velocity must be a whole number from 1 to 127.");
      rt.synth("playMidiDrum", { note, kit, velocity });
    }
  },
  stopNote: {
    category: "Synth",
    label: "Stop note {note}",
    text: "Stop note {note}",
    params: [expr("note", "60")],
    help: "Stops a held synth note (use 0 to stop every held note).",
    run: (rt, ctx, p) => rt.synth("stopNote", { note: num(rt.evalExpr(p.note, ctx)) })
  },
  playDrum: {
    category: "Synth",
    label: "Play drum {drum}",
    text: "Play drum {drum}",
    params: [expr("drum", '"kick"')],
    help: 'Hits an electronic drum: "kick", "snare", "hat" or "clap".',
    run: (rt, ctx, p) => rt.synth("playDrum", { drum: fmt(rt.evalExpr(p.drum, ctx)) })
  },
  setSynthWave: {
    category: "Synth",
    label: "Set synth wave to {wave}",
    text: "Synth.wave = {wave}",
    params: [expr("wave", '"triangle"')],
    help: 'Changes the synth sound: "sine", "triangle", "square" or "sawtooth".',
    run: (rt, ctx, p) => rt.synth("setWave", { wave: fmt(rt.evalExpr(p.wave, ctx)) })
  },
  setSound: {
    category: "Object",
    label: "Set {target} sound to {sound}",
    text: "{target}.sound = {sound}",
    params: [obj({ kinds: ["sound"] }), { name: "sound", type: "sound" }],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => {
      rt.media(inst, "stop");
      rt.setProp(inst, "sound", p.sound);
    })
  },
  setSoundNamed: {
    category: "Object",
    label: "Set {target} sound to the one named {name}",
    text: "{target}.sound = {name}",
    params: [obj({ kinds: ["sound"] }), clickedDefault("name", "sound", "Sounds.chime")],
    help: "Worked out when the app runs: a recording (Recorder.sound), a table field that holds one or names a sound (View.clickedItem.sound), or a sound by name (Sounds.win, Sounds[Choice]).",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const name = fmt(rt.evalExpr(p.name, c));
      if (!rt.hasSound(name)) throw new ExprError(`There is no sound called "${name}"`);
      rt.media(inst, "stop");
      rt.setProp(inst, "sound", name);
    })
  },
  setVideo: {
    category: "Object",
    label: "Set {target} video to {link}",
    text: "{target}.link = {link}",
    params: [obj({ kinds: ["video"] }), clickedDefault("link", "link", '""')],
    help: "A link to a video file, such as one on Wikimedia Commons. The name is worked out when the app runs, so a table field can hold each row's link.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      rt.media(inst, "stop");
      rt.setProp(inst, "link", fmt(rt.evalExpr(p.link, c)).trim());
    })
  },
  sendToEmbed: {
    category: "Object",
    ...wordsFor("send", { param: "message" }),
    says: "Send to {target} param {message} value {value}",
    label: "Send {message} = {value} to {target}",
    params: [obj({ kinds: ["embed"] }), { name: "message", type: "message", list: "listens" }, expr("value", "1")],
    help: "Sends one value (a number, text, true or false) to the Embed's page (list the names it listens for in its Properties). The page decides what to do with it.",
    run: (rt, ctx, p) => {
      if (!p.message) throw new ExprError("Choose what to send (list the names the Embed listens for in its Properties)");
      rt.each(ctx, p.target, (inst, c) => {
        const v = plainValue(rt.evalExpr(p.value, c) ?? 0);
        if (v === void 0) throw new ExprError("Send one value: a number, some text (up to 1000 letters), true or false");
        rt.sendToEmbed(inst, p.message, v);
      });
    }
  },
  openLink: {
    category: "System",
    label: "Open link {link} in a new tab",
    text: "Open {link}",
    params: [expr("link", '"https://commons.wikimedia.org"')],
    help: "Opens a web page in a new browser tab (the app keeps running). Only http and https links open.",
    run: (rt, ctx, p) => {
      const link = fmt(rt.evalExpr(p.link, ctx)).trim();
      if (!/^https?:\/\//i.test(link)) throw new ExprError(`"${link}" isn't a web link (it should start with https://)`);
      rt.openLink(link);
    }
  },
  classifyPicture: {
    category: "System",
    label: "Classify picture {picture} with model",
    text: "Classify {picture}",
    params: [expr("picture", "Camera.picture")],
    help: 'Runs the loaded Pattern Trainer model on a picture (Camera.picture, Pad.picture, or Pictures.cat). Fires "Model predicts" when done.',
    run: (rt, ctx, p) => rt.classifyPicture(rt.pictureValue(rt.evalExpr(p.picture, ctx)))
  },
  setSize: {
    category: "Object",
    label: "Set {target} {prop} to {value}",
    text: "{target}.{prop} = {value}",
    params: [obj(), { name: "prop", type: "posSize" }, expr()],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const v = num(rt.evalExpr(p.value, c));
      rt.setProp(inst, p.prop, p.prop === "w" || p.prop === "h" ? Math.max(0, v) : v);
    })
  },
  setOn: {
    category: "Object",
    label: "Turn {target} {state}",
    text: "{target}.on = {state}",
    params: [obj({ kinds: ["toggle"] }), { name: "state", type: "onoff" }],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.setProp(inst, "on", p.state !== "off"))
  },
  setSlider: {
    category: "Object",
    label: "Set {target} value to {value}",
    text: "{target}.value = {value}",
    params: [obj({ kinds: ["slider", "lineargraph"] }), expr()],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "value", clampTo(inst, num(rt.evalExpr(p.value, c)))))
  },
  highlightGridCell: {
    category: "Object",
    label: "Highlight {target} cell {row}, {col} for {seconds} seconds",
    text: "Highlight {target}[{row}][{col}] for {seconds}",
    was: ["Highlight {target} cell {row}, {col} for {seconds} seconds"],
    params: [obj({ kinds: ["grid"] }), expr("row", "0"), expr("col", "0"), expr("seconds", "0.25")],
    help: "Highlights a Grid cell for a short time. Row and column positions start at 0.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.highlightGridCell(
      inst,
      rt.evalExpr(p.row, c),
      rt.evalExpr(p.col, c),
      rt.evalExpr(p.seconds, c)
    ))
  },
  setGridRows: {
    category: "Object",
    label: "Show {rows} in Grid {target}",
    text: "{target}.rows = {rows}",
    was: ["Show rows {rows} in Grid {target}"],
    params: [expr("rows", "[[1, 2], [3, 4]]"), obj({ kinds: ["grid"] })],
    help: "Gives this Grid its own rows while the app runs. Each row is a list of cells.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setGridRows(inst, rt.evalExpr(p.rows, c)))
  },
  setChoice: {
    category: "Object",
    label: "Set {target} choice to {value}",
    text: "{target}.value = {value}",
    params: [obj({ kinds: ["dropdown"] }), expr("value", '"Option 1"')],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setProp(inst, "value", fmt(rt.evalExpr(p.value, c))))
  },
  setTab: {
    category: "Object",
    label: "Switch {target} to tab {value}",
    text: "{target}.value = {value}",
    params: [obj({ kinds: ["tabs"] }), expr("value", '"Overview"')],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const v = fmt(rt.evalExpr(p.value, c));
      const names = String(inst.props.tabs || "").split(",").map((s) => s.trim()).filter(Boolean);
      const idx = names.indexOf(v);
      rt.setProp(inst, "value", v);
      if (idx >= 0) rt.setProp(inst, "index", idx);
    })
  },
  setVisible: {
    category: "Object",
    label: "{visible} {target}",
    text: "{visible} {target}",
    params: [{ name: "visible", type: "showhide" }, obj()],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.setProp(inst, "visible", p.visible !== "hide"))
  },
  // For quizzes and forms: no second answer until the next question
  setEnabled: {
    category: "Object",
    label: "{enabled} {target}",
    text: "{target}.enabled = {enabled}",
    params: [{ name: "enabled", type: "enable" }, obj({ kinds: CONTROLS })],
    help: "Disable stops people using it: it stays on the screen, faded. Enable lets them again. Events can still change it. In an event where one of a group or its copies was clicked, this is only that one: to change them all, do it in a function.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.setProp(inst, "disabled", p.enabled === "disable"))
  },
  setDraggable: switchFor("draggable", "dragging {target}", "it stays where it is, looks the same, and can\u2019t be dragged."),
  setSecondsRemaining: {
    category: "Object",
    label: "Set {target} seconds remaining to {value}",
    text: "{target}.CountsDown.secondsRemaining = {value}",
    params: [obj({ kinds: BEHAVIOURS.countsDown.suits, behaviour: "countsDown" }), expr("value", "30")],
    help: "Changes how long its CountsDown behaviour has to go. At 0 it finishes. Above 0 it counts again, if it\u2019s switched on.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setSecondsRemaining(inst, num(rt.evalExpr(p.value, c))))
  },
  setCountsDown: switchFor("countsDown", "counting down {target}", "the time stops where it is."),
  setChosen: {
    category: "Object",
    label: "Make {target} {state}",
    text: "{target}.OneChosen.chosen = {state}",
    params: [obj({ kinds: BEHAVIOURS.oneChosen.suits, behaviour: "oneChosen" }), CHOSEN],
    help: "Chooses one for the person, or clears their choice, such as for the next question. Its clicked event doesn\u2019t run.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.choose(inst, p.state !== "off"))
  },
  setOneChosen: switchFor("oneChosen", "choosing {target}", "what\u2019s chosen stays chosen, and people can\u2019t change it."),
  setMovesWithKeys: switchFor("movesWithKeys", "moving {target} with keys", "the keys don\u2019t move it."),
  setStaysInside: switchFor("staysInside", "keeping {target} inside", "it can go past the edges."),
  setSnapsToGrid: switchFor("snapsToGrid", "snapping {target}", "it can land anywhere, and keys move it smoothly."),
  createCopy: {
    category: "Object",
    label: "Create copy of {target} at {x}, {y}",
    text: "Create {target} at {x}, {y}",
    params: [obj(), expr("x", "0"), expr("y", "0")],
    help: "Makes a new copy (instance) of this object at (x, y) and picks it, so the next actions set its text, colour or variables.",
    run: (rt, ctx, p) => rt.createCopy(ctx, p.target, num(rt.evalExpr(p.x, ctx)), num(rt.evalExpr(p.y, ctx)))
  },
  createCopyWithContents: {
    category: "Object",
    label: "Copy {target} with contents at {x}, {y}",
    text: "Create {target} at {x}, {y}: contents = true",
    was: ["Create {target} with contents at {x}, {y}"],
    params: [obj({ kinds: ["container", "tabs"] }), expr("x", "0"), expr("y", "0")],
    help: "Copies a Container or Tabs and its designed contents. Subsequent actions can configure the new copies.",
    run: (rt, ctx, p) => rt.createCopy(ctx, p.target, num(rt.evalExpr(p.x, ctx)), num(rt.evalExpr(p.y, ctx)), true)
  },
  destroy: {
    category: "Object",
    label: "Destroy {target}",
    text: "Destroy {target}",
    params: [obj()],
    help: "Removes the picked copy (or copies) from the screen while the app runs.",
    run: (rt, ctx, p) => rt.destroy(ctx, p.target)
  },
  filterView: {
    category: "Object",
    label: "Filter {target} where {field} {op} {value}",
    text: "Filter {target} by {field} {op} {value}",
    was: ["Filter {target}: {field} {op} {value}"],
    params: [
      obj({ kinds: ["table", "repeater", "list", "chart"] }),
      expr("field", '"any"'),
      { name: "op", type: "filterOp" },
      expr("value", '""')
    ],
    help: 'Shows only matching rows without changing the table. Filters stack across fields (AND); pass a list of values to match any (OR), or "" to clear.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setFilter(inst, rt.evalExpr(p.field, c), p.op, rt.evalExpr(p.value, c)))
  },
  setInst: {
    category: "Object",
    label: "Set {target} {var} to {value}",
    text: "{target}.{var} = {value}",
    params: [obj(), { name: "var", type: "instVar" }, expr()],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setInstVar(inst, p.var, rt.evalExpr(p.value, c)))
  },
  addToInst: {
    category: "Object",
    label: "Add {value} to {target} {var}",
    text: "{target}.{var} += {value}",
    params: [expr(), obj(), { name: "var", type: "instVar" }],
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setInstVar(inst, p.var, num(rt.instVar(inst, p.var)) + num(rt.evalExpr(p.value, c))))
  },
  setVar: {
    category: "Variables",
    label: "Set variable {var} to {value}",
    text: "{var} = {value}",
    params: [{ name: "var", type: "variable" }, expr()],
    run: (rt, ctx, p) => rt.setVar(p.var, rt.evalExpr(p.value, ctx))
  },
  addTo: {
    category: "Variables",
    label: "Add {value} to variable {var}",
    text: "{var} += {value}",
    params: [expr(), { name: "var", type: "variable" }],
    run: (rt, ctx, p) => rt.setVar(p.var, num(rt.getVar(p.var)) + num(rt.evalExpr(p.value, ctx)))
  },
  subtractFrom: {
    category: "Variables",
    label: "Subtract {value} from variable {var}",
    text: "{var} -= {value}",
    params: [expr(), { name: "var", type: "variable" }],
    run: (rt, ctx, p) => rt.setVar(p.var, num(rt.getVar(p.var)) - num(rt.evalExpr(p.value, ctx)))
  },
  resetVars: {
    category: "Variables",
    label: "Reset variables",
    text: "Reset variables",
    params: [],
    help: "Puts every variable and list back to how it started, such as for a New game button. Tables stay as they are, and so does anything remembered between visits.",
    run: (rt) => rt.resetVariables()
  },
  listAdd: {
    category: "Lists",
    label: "Add {value} to the end of list {list}",
    text: "Add {value} to {list}",
    params: [expr(), { name: "list", type: "list" }],
    run: (rt, ctx, p) => rt.listChange(p.list, (l) => l.push(rt.evalExpr(p.value, ctx)))
  },
  listRemoveAt: {
    category: "Lists",
    label: "Remove item {index} from list {list}",
    text: "Remove {list}[{index}]",
    params: [expr("index", "0"), { name: "list", type: "list" }],
    run: (rt, ctx, p) => {
      const i = num(rt.evalExpr(p.index, ctx));
      rt.listChange(p.list, (l) => {
        rt.checkIndex(l, i, p.list);
        l.splice(i, 1);
      });
    }
  },
  listRemoveValue: {
    category: "Lists",
    label: "Remove {value} from list {list}",
    text: "Remove {value} from {list}",
    params: [expr(), { name: "list", type: "list" }],
    run: (rt, ctx, p) => {
      const v = rt.evalExpr(p.value, ctx);
      rt.listChange(p.list, (l) => {
        const i = l.findIndex((x) => compare(x, "=", v));
        if (i >= 0) l.splice(i, 1);
      });
    }
  },
  listSet: {
    category: "Lists",
    label: "Set item {index} of list {list} to {value}",
    text: "{list}[{index}] = {value}",
    params: [expr("index", "0"), { name: "list", type: "list" }, expr()],
    run: (rt, ctx, p) => {
      const i = num(rt.evalExpr(p.index, ctx));
      const v = rt.evalExpr(p.value, ctx);
      rt.listChange(p.list, (l) => {
        rt.checkIndex(l, i, p.list);
        l[i] = v;
      });
    }
  },
  listSet2D: {
    category: "Lists",
    label: "Set cell {row}, {col} of list {list} to {value}",
    text: "{list}[{row}][{col}] = {value}",
    params: [expr("row", "0"), expr("col", "0"), { name: "list", type: "list" }, expr("value", "1")],
    help: "Sets one cell in a 2D list (list of lists), like Grid[0][2] = 1.",
    run: (rt, ctx, p) => {
      const r = num(rt.evalExpr(p.row, ctx));
      const c = num(rt.evalExpr(p.col, ctx));
      const v = rt.evalExpr(p.value, ctx);
      rt.listChange(p.list, (l) => {
        rt.checkIndex(l, r, p.list);
        if (!Array.isArray(l[r])) throw new ExprError(`${p.list}[${r}] is not a list (make ${p.list} a 2D list first)`);
        rt.checkIndex(l[r], c, `${p.list}[${r}]`);
        l[r][c] = v;
      });
    }
  },
  listClear: {
    category: "Lists",
    label: "Clear list {list}",
    text: "Clear {list}",
    params: [{ name: "list", type: "list" }],
    run: (rt, ctx, p) => rt.listChange(p.list, (l) => {
      l.length = 0;
    })
  },
  listSort: {
    category: "Lists",
    label: "Sort list {list} {dir}",
    text: "Sort {list}{dir}",
    params: [{ name: "list", type: "list" }, { name: "dir", type: "sortdir" }],
    help: "Puts the items in order: numbers by size, text A to Z (capitals make no difference).",
    run: (rt, ctx, p) => rt.sortList(p.list, p.dir)
  },
  listShuffle: {
    category: "Lists",
    label: "Shuffle list {list}",
    text: "Shuffle {list}",
    params: [{ name: "list", type: "list" }],
    help: "Puts the items in a new random order. Nothing is added, lost or repeated.",
    run: (rt, ctx, p) => rt.listChange(p.list, (l) => rt.shuffle(l))
  },
  listSetAll: {
    category: "Lists",
    label: "Set list {list} to {value}",
    text: "{list} = {value}",
    params: [{ name: "list", type: "list" }, expr("value", '["a", "b"]')],
    help: 'Replaces every item in the list at once, e.g. [0, 0, 4, 4] or split("a, b, c", ",").',
    run: (rt, ctx, p) => {
      const v = rt.evalExpr(p.value, ctx);
      if (!Array.isArray(v)) throw new ExprError('Set list needs a list, like [1, 2, 3] or split("a,b", ",")');
      rt.listChange(p.list, (l) => {
        l.splice(0, l.length, ...v);
      });
    }
  },
  tableAdd: {
    category: "Tables",
    label: "Add a row to table {table}: {values}",
    text: "Add row to {table}: {values}",
    params: [{ name: "table", type: "table" }, { name: "values", type: "fields" }],
    run: (rt, ctx, p) => {
      const row = {};
      for (const f of rt.fieldsOf(p.table)) {
        const src = p.values?.[f.name];
        row[f.name] = rt.toField(p.table, f.name, src == null || String(src).trim() === "" ? f.type === "number" ? 0 : f.type === "list" ? [] : "" : rt.evalExpr(src, ctx));
      }
      rt.tableChange(p.table, (t) => t.push(row));
    }
  },
  tableSet: {
    category: "Tables",
    label: "Set {field} of row {index} in table {table} to {value}",
    text: "{table}[{index}].{field} = {value}",
    params: [{ name: "field", type: "field" }, expr("index", "0"), { name: "table", type: "table" }, expr()],
    run: (rt, ctx, p) => {
      const i = num(rt.evalExpr(p.index, ctx));
      const v = rt.toField(p.table, p.field, rt.evalExpr(p.value, ctx));
      rt.tableChange(p.table, (t) => {
        rt.checkRow(t, i, p.table);
        t[i] = { ...t[i], [p.field]: v };
      });
    }
  },
  tableAddTo: {
    category: "Tables",
    label: "Add {value} to {field} of row {index} in table {table}",
    text: "{table}[{index}].{field} += {value}",
    params: [expr(), { name: "field", type: "field" }, expr("index", "0"), { name: "table", type: "table" }],
    run: (rt, ctx, p) => {
      const i = num(rt.evalExpr(p.index, ctx));
      const delta = num(rt.evalExpr(p.value, ctx));
      rt.tableChange(p.table, (t) => {
        rt.checkRow(t, i, p.table);
        const cur = num(t[i][p.field]);
        t[i] = { ...t[i], [p.field]: rt.toField(p.table, p.field, cur + delta) };
      });
    }
  },
  tableRemove: {
    category: "Tables",
    label: "Remove row {index} from table {table}",
    text: "Remove {table}[{index}]",
    params: [expr("index", "0"), { name: "table", type: "table" }],
    run: (rt, ctx, p) => {
      const i = num(rt.evalExpr(p.index, ctx));
      rt.tableChange(p.table, (t) => {
        rt.checkRow(t, i, p.table);
        t.splice(i, 1);
      });
    }
  },
  tableClear: {
    category: "Tables",
    label: "Clear table {table}",
    text: "Clear {table}",
    params: [{ name: "table", type: "table" }],
    run: (rt, ctx, p) => rt.tableChange(p.table, (t) => {
      t.length = 0;
    })
  },
  tableSort: {
    category: "Tables",
    label: "Sort table {table} by {field} {dir}",
    text: "Sort {table} by {field}{dir}",
    was: ["Sort {table} by {field}{dir}"],
    params: [{ name: "table", type: "table" }, { name: "field", type: "field" }, { name: "dir", type: "sortdir" }],
    run: (rt, ctx, p) => rt.sortTable(p.table, p.field, p.dir)
  },
  tableShuffle: {
    category: "Tables",
    label: "Shuffle table {table}",
    text: "Shuffle {table}",
    params: [{ name: "table", type: "table" }],
    help: "Puts the rows in a new random order. Nothing is added, lost or repeated.",
    run: (rt, ctx, p) => rt.shuffleTable(p.table)
  },
  refreshTable: {
    category: "Tables",
    label: "Refresh {table}",
    text: "Refresh {table}",
    params: [{ name: "table", type: "table", online: true }],
    help: 'Gets the rows from the Google Sheet again. When they arrive, "has loaded" runs. A search and a sort stay on.',
    run: (rt, ctx, p) => rt.refreshTable(p.table)
  },
  openForm: {
    category: "Tables",
    label: "Open the form for {table}",
    text: "Open form for {table}",
    was: ["Open the form for {table}"],
    params: [{ name: "table", type: "table", online: true }],
    help: "Opens the Google Form people send new rows in with, in a new browser tab.",
    run: (rt, ctx, p) => rt.openForm(p.table)
  },
  callFunction: {
    category: "Functions",
    label: "Call {fn} {args}",
    text: "{fn}({args})",
    params: [{ name: "fn", type: "function" }, { name: "args", type: "args" }],
    help: "Runs the function's actions now, then carries on with this event. Each value you give is a parameter: a plain name inside the function.",
    run: (rt, ctx, p) => rt.callFunction(p.fn, rt.argValues(p.fn, p.args, ctx), ctx)
  },
  setReturn: {
    category: "Functions",
    label: "Set return value to {value}",
    text: "Return {value}",
    params: [expr()],
    help: "Only inside a function. Gives back the value and ends the function there, as return does in code: nothing after it runs. The value is what the function gives back when it is used in a value box, like Total(price, qty).",
    run: (rt, ctx, p) => rt.setReturn(ctx, rt.evalExpr(p.value, ctx))
  },
  goToScreen: {
    category: "Screen",
    label: "Go to screen {screen}",
    text: "Go to {screen}",
    params: [{ name: "screen", type: "screen" }],
    run: (rt, ctx, p) => rt.goTo(p.screen)
  },
  showToast: {
    category: "System",
    label: "Show toast {message}",
    text: "Toast {message}",
    params: [expr("message", '"Saved"')],
    help: "Shows a brief status banner at the bottom of the app for a few seconds.",
    run: (rt, ctx, p) => rt.toast(fmt(rt.evalExpr(p.message, ctx)))
  },
  askConfirm: {
    category: "System",
    label: "Ask confirm {message} as {tag}",
    text: "Confirm {tag}: message = {message}",
    was: ["Confirm {tag}: {message}"],
    params: [expr("tag", '"ok"'), expr("message", '"Are you sure?"')],
    help: 'Shows an OK / Cancel dialog. If the user clicks OK, "Dialog ... is confirmed" runs.',
    run: (rt, ctx, p) => rt.askConfirm(fmt(rt.evalExpr(p.tag, ctx)), fmt(rt.evalExpr(p.message, ctx)))
  },
  askInput: {
    category: "System",
    label: "Ask input {message} as {tag}",
    text: "Prompt {tag}: message = {message}",
    was: ["Prompt {tag}: {message}"],
    params: [expr("tag", '"note"'), expr("message", '"Enter details:"')],
    help: 'Shows a dialog with a text box. If the user clicks OK, "Dialog ... is confirmed" runs and Dialog.value holds what they typed.',
    run: (rt, ctx, p) => rt.askInput(fmt(rt.evalExpr(p.tag, ctx)), fmt(rt.evalExpr(p.message, ctx)))
  },
  exportCsv: {
    category: "Export",
    label: "Download table {table} as CSV",
    text: "Export CSV {table}",
    params: [{ name: "table", type: "table" }],
    help: "Downloads the table as a .csv spreadsheet file.",
    run: (rt, ctx, p) => rt.exportCsv(p.table)
  },
  exportXlsx: {
    category: "Export",
    label: "Download tables {tables} as Excel",
    text: "Export Excel {tables}",
    params: [expr("tables", '"Table1"')],
    help: "One table name or a comma-separated list of table names (each becomes a sheet in the .xlsx workbook).",
    run: (rt, ctx, p) => rt.exportXlsx(fmt(rt.evalExpr(p.tables, ctx)))
  },
  exportBackup: {
    category: "Export",
    label: "Download backup (.json)",
    text: "Export backup",
    params: [],
    help: "Downloads a JSON backup of all remembered tables and variables.",
    run: (rt) => rt.exportBackup()
  },
  importBackup: {
    category: "Export",
    label: "Restore backup (.json)",
    text: "Import backup",
    params: [],
    help: 'Opens a file picker to restore a JSON backup (replaces remembered tables and variables after confirmation, then runs "Backup is restored").',
    run: (rt) => rt.importBackup()
  },
  printTable: {
    category: "Export",
    label: "Print table {table}",
    text: "Print {table}",
    params: [{ name: "table", type: "table" }],
    help: "Opens a clean printable view of the table.",
    run: (rt, ctx, p) => rt.printTable(p.table)
  }
};
var clampTo = (inst, n) => inst.kind === "lineargraph" ? Number.isFinite(n) ? Math.max(-5, Math.min(5, n)) : inst.props.value : Math.max(inst.props.min, Math.min(inst.props.max, n));
function num(v) {
  if (v === null) return 0;
  if (typeof v !== "number") throw new ExprError(`Adding needs numbers, but this is ${typeof v === "string" ? `text: "${v}"` : "not a number"}. Turn text into a number first: int(...) for whole numbers, float(...) for decimals like 2.50.`);
  return v;
}
var CATALOG = { conditions: CONDITIONS, actions: ACTIONS };
var entryFor = (kind, type) => entryIn(CATALOG, kind, type);
var CHANGES_ROWS = new Set(["tableAdd", "tableSet", "tableAddTo", "tableRemove", "tableClear"].map((id) => ACTIONS[id]));
var SORT_DIRS = [["up", "A to Z, smallest first"], ["down", "Z to A, biggest first"]];
var NUM_OR_CALC = "A number, a variable, or a calculation like score + 1.";
var PARAM_HELP = {
  "onEvery.seconds": "How many seconds between each time. A number like 2 or 0.5, or a variable.",
  "onAfter.seconds": "How many seconds to wait. A number like 3, or a variable.",
  "compareVar.value": 'What to compare the variable with: a number, "text in quotes", or another variable.',
  "compareValues.left": 'The first value: a variable, a number, "text in quotes", or Object.property.',
  "compareValues.right": "The value to compare it with.",
  "compareInst.value": 'What to compare with: a number, "text in quotes", or a variable.',
  "compareText.value": 'The text to compare with, in "quotes", e.g. "\u2B1C".',
  "listHas.value": 'The item to look for, e.g. "Milk" or a variable.',
  "listAdd.value": 'The item to add: "text in quotes", a number, or something like Name.text.',
  "listRemoveAt.index": "Which item: 0 is the first, count(list) - 1 is the last.",
  "listRemoveValue.value": "The item to remove (the first one that matches).",
  "listSet.index": "Which item: 0 is the first.",
  "listSet.value": "The new value for that item.",
  "tableSet.index": "Which row: 0 is the first, index inside For each row, View.clickedIndex when a row of View is clicked.",
  "tableSet.value": 'The new value for that field: a number, "text in quotes", or something like Name.text.',
  "tableAddTo.index": "Which row: 0 is the first, index inside For each row, View.clickedIndex when a row of View is clicked.",
  "tableAddTo.value": "How much to add to that number field. " + NUM_OR_CALC,
  "tableRemove.index": "Which row: 0 is the first, count(table) - 1 is the last, View.clickedIndex is the row clicked in View.",
  "repeat.count": "How many times: a number or a variable.",
  "setSize.value": "A number of pixels, or a calculation like (water / goal) * 300.",
  "setText.value": 'The text to show. Put words in "quotes", with a value in curly brackets, e.g. "Total: {minutes} min"',
  "setSlider.value": "A number between the slider's smallest and largest (or \u22125 to 5 for a linear graph's slope). " + NUM_OR_CALC,
  "highlightGridCell.row": "Which row to highlight. The top row is 0.",
  "highlightGridCell.col": "Which column to highlight. The leftmost column is 0.",
  "highlightGridCell.seconds": "How long to highlight the cell. Use a positive number, such as 0.25.",
  "setChoice.value": `One of the dropdown's options, in "quotes", or a variable.`,
  "setTab.value": 'The name of the tab to switch to, in "quotes", or a variable.',
  "setInst.value": 'The new value: a number, "text in quotes", or a calculation like done + 1.',
  "addToInst.value": "How much to add. " + NUM_OR_CALC,
  "setVar.value": 'The new value: a number, "text in quotes", or a calculation like score + 1.',
  "addTo.value": "How much to add. " + NUM_OR_CALC,
  "subtractFrom.value": "How much to take away. " + NUM_OR_CALC,
  "setReturn.value": 'What the function gives back: a number, "text in quotes", or a calculation like price * qty.',
  "onConfirmed.tag": 'The tag name used in Ask confirm / Ask input, e.g. "clear".',
  "showToast.message": "The short message to flash at the bottom of the app.",
  "askConfirm.tag": 'A short name for this dialog, e.g. "clear" (matched by Dialog ... is confirmed).',
  "askConfirm.message": "The question shown in the dialog.",
  "askInput.tag": 'A short name for this dialog, e.g. "other" (matched by Dialog ... is confirmed).',
  "askInput.message": "The prompt shown above the text box.",
  "exportXlsx.tables": 'One table name or comma-separated names, e.g. "loans, faults".'
};
for (const table of [CONDITIONS, ACTIONS]) {
  for (const [id, e] of Object.entries(table)) {
    for (const p of e.params) if (p.type === "args") p.help = 'One value for each parameter of the function: a number, "text in quotes", a variable, or something like Entry.text.';
    for (const p of e.params) if (p.type === "fields") p.help = 'One value for each field: "text in quotes", a number, or something like Title.text. An empty box gives empty text (or 0 for a number field).';
    for (const p of e.params) if (p.type === "expr") p.help = PARAM_HELP[`${id}.${p.name}`] || 'A value: a number, "text in quotes", a variable, or a calculation.';
  }
}

// src/core/sheet-text.js
var SHOW = { showhide: { show: "Show", hide: "Hide" }, onoff: { on: "on", off: "off" }, enable: { enable: "Enable", disable: "Disable" }, posSize: { w: "width", h: "height", x: "x position", y: "y position" }, sortdir: Object.fromEntries(SORT_DIRS) };
var KEY_NAMES = Object.fromEntries(KEYS);
function itemText(kind, item, screens) {
  return labelParts(kind, item, screens).map((x) => x.text).join("").trim();
}
function labelParts(kind, item, screens) {
  const entry = entryFor(kind, item.type);
  if (!entry) return [{ text: `(unknown ${item.type})` }];
  const out = kind === "cond" && item.not ? [{ text: "not " }] : [];
  let at = 0;
  for (const m of entry.label.matchAll(/\{(\w+)\}/g)) {
    if (m.index > at) out.push({ text: entry.label.slice(at, m.index) });
    at = m.index + m[0].length;
    const name = m[1];
    const prm = entry.params.find((p) => p.name === name);
    if (!prm) {
      out.push({ text: m[0] });
      continue;
    }
    out.push({ text: paramWords(prm, item[name] ?? "", screens), value: name });
  }
  if (at < entry.label.length) out.push({ text: entry.label.slice(at) });
  return out;
}
function paramWords(prm, v, screens) {
  if (prm.type === "screen") return screens.find((s) => s.id === v)?.name ?? v;
  if (prm.type === "key") return KEY_NAMES[v] ?? v;
  if (prm.type === "fields") return Object.entries(v || {}).filter(([, x]) => String(x).trim() !== "").map(([f, x]) => `${f} = ${x}`).join(", ");
  if (prm.type === "args") {
    const set = Object.entries(v || {}).filter(([, x]) => String(x).trim() !== "");
    return set.length ? "with " + set.map(([a, x]) => `${a} = ${x}`).join(", ") : "";
  }
  if (prm.words) return prm.words[v] ?? v;
  if (SHOW[prm.type]) return SHOW[prm.type][v] ?? v;
  return String(v);
}
function joinWhens(ev, whens) {
  if (!ev.or) return whens.join(" and ");
  const lead = entryFor("cond", ev.conds[0]?.type);
  if ((lead?.loop || lead?.trigger) && whens.length > 1) return `${whens[0]} where ${whens.slice(1).join(" or ")}`;
  return whens.join(" or ");
}
function sheetText(project) {
  const out = [];
  const val = (v) => JSON.stringify(v);
  if (project.theme && project.theme !== "light") out.push(`theme ${project.theme}`);
  for (const ext of project.extensions || []) out.push(`extension ${ext}`);
  for (const g of project.groups || []) out.push(`group ${g.name} = [${(g.members || []).join(", ")}]`);
  for (const v of project.variables || []) {
    const line = v.table ? `table ${v.name} = [${(v.table.fields || []).map((f) => f.type === "link" ? `${f.name} (links to ${f.to})` : f.name).join(", ")}] ${v.value.length} row${v.value.length === 1 ? "" : "s"}` : Array.isArray(v.value) ? `list ${v.name} = ${val(v.value)}` : `variable ${v.name} = ${val(v.value)}`;
    out.push(line + (v.table && v.source?.kind ? " (from a Google Sheet)" : "") + (v.remember ? " (remembered)" : ""));
  }
  const walk = (events, path) => {
    for (const ev of events || []) {
      if (ev.comment != null) continue;
      const conds = (ev.conds || []).map((c) => "when " + itemText("cond", c, project.screens));
      const condPart = joinWhens(ev, conds);
      const here = [...ev.else ? ["else"] : [], ...condPart ? [condPart] : []].join(" and ") || "always";
      const full = [...path, here];
      const acts = (ev.actions || []).map((a) => itemText("act", a, project.screens)).join("; ");
      out.push(`event: ${full.join(" > ")} | do: ${acts}`);
      walk(ev.children, full);
    }
  };
  if (allScreensEvents(project).some((ev) => ev.comment == null)) {
    out.push("all screens");
    walk(allScreensEvents(project), []);
  }
  for (const f of functionsOf(project)) {
    out.push(`function ${f.name}(${f.params.join(", ")})${f.copyPicked ? " (only the picked ones)" : ""}`);
    walk(f.events, []);
  }
  for (const s of project.screens || []) {
    out.push(`screen ${s.name}`);
    for (const o of s.objects || []) {
      const i = o.instances[0] || {};
      const parentObj = i.parent ? (s.objects || []).find((x) => x.instances.some((inst) => inst.id === i.parent)) : null;
      const inNote = parentObj ? ` in ${parentObj.name}${i.tab ? ` tab ${val(i.tab)}` : ""}` : "";
      out.push(`object ${o.name} (${COMPONENTS[o.kind]?.label.toLowerCase() ?? o.kind}) text ${val(i.text ?? "")}${(o.kind === "list" || o.kind === "table" || o.kind === "dropdown" || o.kind === "repeater" || o.kind === "grid" || o.kind === "chart") && i.source ? ` shows ${i.source}` : ""}${o.kind === "container" && i.layout ? ` layout ${i.layout}` : ""}${o.kind === "tabs" && i.tabs ? ` tabs ${val(i.tabs)}` : ""}${o.kind === "chart" && i.chartType ? ` chart ${i.chartType}` : ""}${o.kind === "sound" ? ` sound ${i.sound ?? ""}${i.player === false ? " (no player)" : ""}` : ""}${o.kind === "toggle" && i.look === "tick" ? " (tick box)" : ""}${o.kind === "video" && i.link ? ` link ${val(i.link)}` : ""}${o.kind === "embed" && i.page ? ` page ${val(i.page)}` : ""}${o.kind === "embed" && i.showBox === false ? " (no box)" : ""}${o.kind === "embed" && messageNames(i.sends).length ? ` sends ${messageNames(i.sends).join(", ")}` : ""}${o.kind === "embed" && messageNames(i.listens).length ? ` listens ${messageNames(i.listens).join(", ")}` : ""}${inNote}${o.instances.length > 1 ? ` copies ${o.instances.length}` : ""}`);
      for (const b of o.behaviours || []) out.push(`object ${o.name} ${behaviourText(b)}`);
      for (const iv of o.instanceVars || []) out.push(`object variable ${o.name}.${iv.name} = ${val(iv.value)}`);
    }
    walk(s.events, []);
  }
  return out.join("\n");
}
export {
  itemText,
  joinWhens,
  labelParts,
  sheetText
};
