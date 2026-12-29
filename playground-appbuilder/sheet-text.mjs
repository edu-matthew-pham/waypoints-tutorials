// Bundled from edu-matthew-pham/waypoints-tools app-builder/src/core/sheet-text.js @ 7ba1ade (App Builder 2.70.0)
// src/core/input-kinds.js
var INPUT_SETTINGS = ["label", "takes", "from", "to"];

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
  },
  flips: {
    id: "flips",
    name: "Flips",
    title: "Flips",
    hint: "It has a front and a back, like a flashcard.",
    suits: ["button", "text", "container"],
    settings: [
      { name: "onTap", label: "Turn over when tapped", type: "yesno", default: true }
    ],
    gives: ["enabled", "flipped", "back"],
    ofCopy: [{ name: "back", label: "Words on the back", suits: ["button", "text"] }],
    starts: () => ({ flipped: false, back: "" }),
    blocks: { cond: ["isFlipped"], act: ["setFlipped", "setBack", "setFlips"] },
    reads: [],
    help: "Your events can turn it over too, such as when an answer is right. With a keyboard: Tab to it, then Enter.",
    helpFor: { container: "Put anything inside it. Select each thing to choose the side it shows on. Tapping a control inside, such as a button, uses it and doesn\u2019t turn the card.", button: "Its text is the front.", text: "Its text is the front." },
    forAi: 'Write each copy\u2019s back on its own line: `copy "Cat"; Flips.back: "Chat"; x: 24; y: 200`. It turns itself over when tapped, so don\u2019t also write a clicked event for that. `Card.text` is always the front, and `Card.Flips.back` the back, whichever is showing. For one card that shows many, set both and turn it to the front: `Card.Flips.flipped = false`, `Card.text = Words[n].front`, `Card.Flips.back = Words[n].back`. It has turned before its clicked event runs. A container can have it too, for a card with pictures, choices or a text input: what is inside shows on the front unless its line says `in: Card; side: back` or `in: Card; side: both`. When each card has its own events, make each a container of its own, not a copy, as an event about a name acts on every copy. For a card that turns only when the answer is right, use onTap: no, and `Card.Flips.flipped = true` in your event. Leave the bottom right corner of a container that turns when tapped free: its turn button is there.'
  },
  reorders: {
    id: "reorders",
    name: "Reorders",
    title: "Can be reordered",
    hint: "People can drag its rows into a different order.",
    suits: ["list", "table", "repeater"],
    settings: [],
    gives: ["enabled"],
    blocks: { cond: ["onReordered"], act: ["setReorders"] },
    reads: [],
    help: "Each row gets a grip to drag. With a keyboard: Tab to a grip, then use the arrow keys. It changes the order in the list or table itself. When some rows are filtered out, the row goes beside the ones you can see.",
    forAi: "It moves the row in the list or table it shows, so don\u2019t write events that swap rows. To keep a number for each place, use `## Tasks reordered`, then `### For each row in tasks` and `tasks[index].place = index + 1`. Not for a table whose rows come from outside the app: sort by a column instead."
  },
  // Forms (what they check, and what they say: form-check.js)
  mustBeFilledIn: {
    id: "mustBeFilledIn",
    name: "MustBeFilledIn",
    title: "Must be filled in",
    hint: "A form can\u2019t go on while this is empty.",
    suits: ["input", "dropdown", "ticklist", "toggle"],
    settings: [
      { name: "message", label: "What to say if it\u2019s empty", type: "words", default: "", empty: "Fill this in." }
    ],
    gives: ["enabled"],
    blocks: { cond: [], act: ["setMustBeFilledIn"] },
    reads: [],
    help: "Give a button Checks form, and it looks for this when it\u2019s pressed.",
    helpFor: { dropdown: "It starts on \u201CChoose one\u201D, so a choice is one somebody made.", ticklist: "At least one has to be ticked.", toggle: "It has to be switched on, or ticked." },
    forAi: "It does nothing until a Button with ChecksForm is pressed. A Dropdown with it starts empty, on \u201CChoose one\u201D. A Tick list needs at least one ticked, and a Toggle has to be on, such as \u201CI agree\u201D. Leave message out unless other words are better than \u201CFill this in.\u201D, \u201CChoose one.\u201D, \u201CTick at least one.\u201D or \u201CTick this to go on.\u201D."
  },
  checksForm: {
    id: "checksForm",
    name: "ChecksForm",
    title: "Checks form",
    hint: "Pressing it checks the boxes, and says what to fix beside each one.",
    suits: ["button"],
    settings: [
      { name: "within", label: "Check the boxes in", type: "target", default: "", takes: "container", empty: ["screen", "The whole screen"], missing: "to check" }
    ],
    gives: ["enabled", "passed"],
    starts: () => ({ passed: false }),
    blocks: { cond: ["formPassed"], act: ["setChecksForm"] },
    reads: [],
    help: "It checks what must be filled in, and that numbers, dates and times are within their limits. Its clicked event still runs, so ask whether the form passed before you save anything. Things that are hidden aren\u2019t checked.",
    forAi: "Use it with MustBeFilledIn on each box that\u2019s needed. It checks those, and the from and to of each Text input, then shows a message under each box to fix and goes to the first. So don\u2019t write events that look for empty boxes or numbers out of range, or a Text for the messages. `clicked` runs either way: put the saving under `### SendButton.ChecksForm.passed == true`. Labels of boxes that can be left empty get \u201C(optional)\u201D by themselves. Only what\u2019s showing is checked, so a form in steps can have a button for each step. For a rule of your own, such as two boxes that must match, add a check under passed and use a Toast."
  }
};
var BEHAVIOUR_LIST = Object.values(BEHAVIOURS);
var COPY_KEYS = BEHAVIOUR_LIST.flatMap((b) => (b.ofCopy || []).map((v) => `${b.name}.${v.name}`));
var BEHAVIOUR_VALUES = Object.fromEntries(BEHAVIOUR_LIST.map((b) => [b.name, b.gives]));
function behaviourText(b) {
  const def = BEHAVIOURS[b.id];
  const words2 = def.settings.filter((s) => (!s.when || s.when(b)) && !(s.type === "words" && !b[s.name])).map((s) => {
    const v = b[s.name];
    return `${s.name}: ${s.type === "target" ? v || s.empty[0] : s.type === "yesno" ? v ? "yes" : "no" : JSON.stringify(v)}`;
  });
  return [`behaviour ${def.name}`, ...words2].join("; ");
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

// src/core/sensors.js
var ICONS = ["heart", "yes", "no", "happy", "sad", "surprised", "asleep", "up", "down", "left", "right"];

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
  ticklist: { ...PLACE, options: "options", shows: "source" },
  tabs: { ...PLACE, value: "value", index: "index", tabs: "tabs" },
  container: { ...PLACE, colour: "color" },
  repeater: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex", shows: "source" },
  gallery: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex", shows: "source" },
  map: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex", shows: "source" },
  calendar: { ...PLACE, clickedItem: "clickedItem", clickedIndex: "clickedIndex", shows: "source" },
  codebox: { ...PLACE, starter: "starter", shows: "source" },
  progress: { ...PLACE, colour: "color" },
  grid: { ...PLACE, clickedItem: "clickedItem", clickedRow: "clickedRow", clickedCol: "clickedCol", shows: "source", colour: "color" },
  chart: { ...PLACE, shows: "source" },
  piano: { ...PLACE, instrument: "instrument" }
};
var tabNames = (tabs) => String(tabs ?? "").split(",").map((s) => s.trim()).filter(Boolean);
var COMPONENTS = {
  button: { id: "button", label: "Button", category: "Basics", hint: "Something to tap or click.", base: "Button", props: { text: "Button", w: 150, h: 46 }, extra: { color: "" }, exposes: ["enabled"] },
  text: { id: "text", label: "Text", category: "Basics", hint: "Words on the screen. Events can change them.", base: "Text", props: { text: "Text", w: 220, h: 32 }, extra: { color: "" } },
  // text: words with Markdown's marks (core/formatted.js)
  formatted: { id: "formatted", label: "Formatted text", category: "Basics", hint: "A page of words with headings, bold, lists and links.", base: "Words", props: { text: "# A heading\nSome words, with **bold** ones.\n\n- One thing\n- Another", w: 342, h: 220 } },
  input: { id: "input", label: "Text input", category: "Basics", hint: "A box where the user types: words, a long answer, a number, a date or a time.", base: "Input", props: { text: "", w: 220, h: 42 }, exposes: ["enabled"] },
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
  repeater: { id: "repeater", label: "Cards", category: "Data", hint: "Shows each row of a table as a card. Use the plain one, or design your own.", base: "Cards", props: { text: "", w: 460, h: 300 }, extra: { source: "", titleField: "", bodyField: "", pictureField: "", colourField: "", layout: "grid", cols: 2 } },
  grid: { id: "grid", label: "Grid", category: "Data", hint: "Shows a 2D list as a clickable grid of cells (sequencers, keypads, board games).", base: "Grid", props: { text: "", w: 360, h: 240 }, extra: { source: "", gridStyle: "text", color: "" } },
  lineargraph: { id: "lineargraph", label: "Linear graph", category: "Data", hint: "Explore a line y = mx + c (Interactive Graphs extension).", base: "Graph", props: { text: "", w: 360, h: 300 }, extra: { value: 1, intercept: 1 }, exposes: ["value", "intercept"] },
  // titleField: the words under a photo. opens: a tap shows it big, with the ones before and after
  gallery: { id: "gallery", label: "Photo gallery", category: "Media", hint: "Pictures from a table or list. Tap one to see it big.", base: "Gallery", props: { text: "", w: 460, h: 300 }, extra: { source: "", pictureField: "", titleField: "", cols: 3, opens: true } },
  // latField, lonField: the columns that say where, or '' for ones called lat and lon. zoom 0: wide enough for every pin
  map: { id: "map", label: "Map", category: "Data", hint: "A street map with a pin for each row of a table (Maps & location extension).", base: "Map", props: { text: "", w: 460, h: 320 }, extra: { source: "", titleField: "", latField: "", lonField: "", lat: 0, lon: 0, zoom: 0 }, exposes: ["lat", "lon", "zoom", "clickedLat", "clickedLon"] },
  // text: the code in it. source: the table of checks (core/code-box.js). look: 'full' (with Run and what happened) or 'plain'
  // dateField, titleField: '' for a column with a usual name (core/calendar.js). date: the day it opens at, '' for today.
  // rowField: a week has a row for each thing in that column. rows: the ones to show even when they have nothing on
  calendar: { id: "calendar", label: "Calendar", category: "Data", hint: "A table\u2019s rows on a month, a week, or a roster with a row for each person.", base: "Calendar", props: { text: "", w: 460, h: 380 }, extra: { source: "", dateField: "", endField: "", timeField: "", titleField: "", colourField: "", rowField: "", rows: "", view: "month", date: "", weekStarts: "Monday", viewButtons: true }, exposes: ["date", "view", "clickedDate", "clickedRow"] },
  qrcode: { id: "qrcode", label: "QR code", category: "Media", hint: "A square code a phone can scan: a link, or any words (QR codes & barcodes extension).", base: "QrCode", props: { text: "https://example.com", w: 160, h: 160 } },
  // code: the last one scanned or typed
  scanner: { id: "scanner", label: "Scanner", category: "Media", hint: "Reads QR codes and barcodes with the camera (QR codes & barcodes extension).", base: "Scanner", props: { text: "", w: 342, h: 300 }, exposes: ["code", "ready"] },
  // temperature to tiltY: the latest readings (core/sensors.js). text, icon: what its lights show. pretend: offer a pretend one
  microbit: { id: "microbit", label: "micro:bit", category: "Media", hint: "A micro:bit V2 on a USB cable: temperature, light, sound, tilt and its buttons (Sensors extension).", base: "Microbit", props: { text: "", w: 342, h: 300 }, extra: { pretend: true }, exposes: ["temperature", "light", "sound", "tiltX", "tiltY", "button", "sentName", "sentValue", "icon", "ready"] },
  phonesensors: { id: "phonesensors", label: "Phone sensors", category: "Media", hint: "How a phone or tablet is tilted, which way it points, shaking, and how loud it is (Sensors extension).", base: "PhoneSensors", props: { text: "", w: 342, h: 260 }, extra: { pretend: true }, exposes: ["tiltX", "tiltY", "heading", "sound", "ready"] },
  codebox: { id: "codebox", label: "Code box", category: "Data", hint: "People write and run Python, JavaScript or a web page in it, and it can be checked (Code extension).", base: "CodeBox", props: { text: 'print("Hello!")', w: 460, h: 340 }, extra: { language: "python", source: "", look: "full" }, exposes: ["enabled", "printed", "passed", "total", "wrong", "problem", "running", "results"] },
  chart: { id: "chart", label: "Chart", category: "Data", hint: "A live bar, line or pie chart from a table (Charts extension).", base: "Chart", props: { text: "", w: 460, h: 260 }, extra: { source: "", chartType: "bar", xField: "", yField: "" } },
  // note, noteName: the last key played. runtime.js also keeps keysDown and marked (the highlighted keys), for drawing it
  piano: { id: "piano", label: "Piano", category: "Music", hint: "Two octaves of keys people can play. It makes its own sound (Music extension).", base: "Piano", props: { text: "", w: 342, h: 150 }, extra: { instrument: "Piano", noteNames: true, midiKeyboard: false }, exposes: ["note", "noteName"] },
  // value of max. says: percent, count ("3 of 8") or nothing. steps: names with commas make it a row of steps, and value is the one people are on
  progress: { id: "progress", label: "Progress bar", category: "Basics", hint: "How far along something is, as a bar or as steps.", base: "Progress", props: { text: "", w: 300, h: 44 }, extra: { value: 0, max: 100, says: "percent", steps: "", color: "" }, exposes: ["value", "max"] },
  toggle: { id: "toggle", label: "Toggle", category: "Choices", hint: "An on/off switch with a label.", base: "Toggle", props: { text: "Switch", w: 180, h: 32 }, extra: { on: false, look: "switch" }, exposes: ["on", "enabled"] },
  // look: 'switch' or 'tick' (a tick box), the same on/off
  slider: { id: "slider", label: "Slider", category: "Choices", hint: "Drag to pick a number.", base: "Slider", props: { text: "", w: 240, h: 32 }, extra: { min: 0, max: 100, value: 50 }, exposes: ["value", "min", "max", "enabled"] },
  dropdown: { id: "dropdown", label: "Dropdown", category: "Choices", hint: "Pick one option from a list.", base: "Dropdown", props: { text: "", w: 220, h: 42 }, extra: { options: "Option 1, Option 2, Option 3", value: "Option 1", source: "", field: "" }, exposes: ["value", "enabled"] },
  // label: the question above them
  ticklist: { id: "ticklist", label: "Tick list", category: "Choices", hint: "Tick as many as you like from a list.", base: "TickList", props: { text: "", w: 240, h: 102 }, extra: { label: "", options: "Option 1, Option 2, Option 3", chosen: [], source: "", field: "" }, exposes: ["chosen", "enabled"] },
  container: { id: "container", label: "Container", category: "Layout", hint: "Arranges objects in a column, row, or scrollable box.", base: "Container", props: { text: "", w: 360, h: 180 }, extra: { layout: "column", gap: 10, padding: 12, align: "stretch", justify: "start", wrap: false, scroll: false, color: "", border: true } },
  // screens: their names with commas, or '' for all of them. look: 'bar' or 'button' (core/every-screen.js)
  menu: { id: "menu", label: "Menu", category: "Layout", hint: "Takes people to your screens, and shows which one they\u2019re on.", base: "Menu", props: { text: "", w: 380, h: 48 }, extra: { screens: "", look: "bar" } },
  tabs: { id: "tabs", label: "Tabs", category: "Layout", hint: "Switch between views without resetting the screen.", base: "Tabs", props: { text: "", w: 380, h: 44 }, extra: { tabs: "Overview, Details, Settings", value: "Overview", index: 0, layout: "free", gap: 10, padding: 12, align: "stretch", scroll: false }, exposes: ["value", "index"] }
};

// src/core/web-data.js
var two = (n) => String(n).padStart(2, "0");
var near2 = (n) => Number(n).toFixed(2);
var query = (o) => new URLSearchParams(o).toString();
var SKY = [[0, "Clear"], [1, "Mostly clear"], [2, "Partly cloudy"], [3, "Cloudy"], [48, "Fog"], [57, "Drizzle"], [67, "Rain"], [77, "Snow"], [82, "Showers"], [86, "Snow showers"], [99, "Thunderstorm"]];
var skyWords = (code) => typeof code === "number" ? SKY.find(([last]) => code <= last)?.[1] || "" : "";
var whole = (v, low, high, usual) => {
  const n = Math.round(Number(v));
  return v === "" || v == null || !Number.isFinite(n) ? usual : Math.max(low, Math.min(high, n));
};
var SERVICES = {
  weather: {
    what: "the forecast for a place",
    by: "Weather data by Open-Meteo.com (CC BY 4.0)",
    near: true,
    options: ["place", "lat", "lon", "days"],
    columns: ["date", "low", "high", "rain", "chance", "wind", "sky", "place"],
    ask: (o) => "https://api.open-meteo.com/v1/forecast?" + query({ latitude: near2(o.lat), longitude: near2(o.lon), timezone: "auto", forecast_days: whole(o.days, 1, 16, 7), daily: "temperature_2m_min,temperature_2m_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,weather_code" }),
    read: ({ daily: d }, o) => d.time.map((date, i) => ({ date, low: d.temperature_2m_min?.[i], high: d.temperature_2m_max?.[i], rain: d.precipitation_sum?.[i], chance: d.precipitation_probability_max?.[i], wind: d.wind_speed_10m_max?.[i], sky: skyWords(d.weather_code?.[i]), place: o.placeName || "" }))
  },
  places: {
    what: "places with a name, and where they are",
    by: "Places by Open-Meteo.com and GeoNames (CC BY 4.0)",
    needs: ["place"],
    options: ["place"],
    columns: ["name", "region", "country", "lat", "lon", "people"],
    ask: (o) => "https://geocoding-api.open-meteo.com/v1/search?" + query({ name: o.place, count: 10, language: "en", format: "json" }),
    read: ({ results }) => (results || []).map((r) => ({ name: r.name, region: r.admin1, country: r.country, lat: r.latitude, lon: r.longitude, people: r.population }))
  },
  earthquakes: {
    what: "recent earthquakes around the world",
    by: "Earthquakes by the U.S. Geological Survey",
    options: ["size", "days"],
    columns: ["place", "size", "depth", "date", "time", "lat", "lon"],
    ask: (o) => `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/${Number(o.size) && Number(o.size) < 4.5 ? "2.5" : "4.5"}_${whole(o.days, 1, 30, 7) === 1 ? "day" : whole(o.days, 1, 30, 7) <= 7 ? "week" : "month"}.geojson`,
    read: ({ features }, o) => features.map((f) => {
      const [lon, lat, depth] = f.geometry.coordinates, t = new Date(f.properties.time);
      return { place: f.properties.place, size: f.properties.mag, depth, date: `${t.getFullYear()}-${two(t.getMonth() + 1)}-${two(t.getDate())}`, time: `${two(t.getHours())}:${two(t.getMinutes())}`, lat, lon };
    }).filter((r) => r.size >= (Number(o.size) || 0))
  },
  holidays: {
    what: "a country\u2019s public holidays",
    by: "Public holidays by Nager.Date",
    options: ["country", "year"],
    columns: ["date", "name", "where"],
    ask: (o) => `https://nagerholidays.com/api/v4/Holidays/${encodeURIComponent(String(o.country || "AU").toUpperCase())}/${whole(o.year, 1975, 2075, (/* @__PURE__ */ new Date()).getFullYear())}`,
    read: (list) => list.map((d) => ({ date: d.date, name: d.name, where: (d.subdivisionCodes || []).map((c) => c.replace(/^[A-Z]{2}-/, "")).join(", ") || "Everywhere" }))
  },
  money: {
    what: "what one unit of a currency is worth in others",
    by: "Exchange rates by Frankfurter, from central banks",
    options: ["currency"],
    columns: ["currency", "rate", "date"],
    ask: (o) => "https://api.frankfurter.dev/v1/latest?" + query({ base: String(o.currency || "AUD").toUpperCase() }),
    read: ({ rates, date }) => Object.entries(rates).map(([currency, rate]) => ({ currency, rate, date }))
  },
  wildlife: {
    what: "plants and animals people have seen near a place",
    by: "Sightings by people on iNaturalist",
    near: true,
    options: ["place", "lat", "lon", "km", "name"],
    columns: ["name", "latin", "kind", "date", "lat", "lon", "link"],
    ask: (o) => "https://api.inaturalist.org/v1/observations?" + query({ lat: near2(o.lat), lng: near2(o.lon), radius: whole(o.km, 1, 50, 10), quality_grade: "research", order_by: "observed_on", per_page: 50, ...o.name ? { taxon_name: o.name } : {} }),
    read: ({ results }) => results.map((r) => {
      const [lat, lon] = String(r.location || "").split(",").map(Number), kinds = { Aves: "Bird", Mammalia: "Mammal", Reptilia: "Reptile", Amphibia: "Amphibian", Actinopterygii: "Fish", Insecta: "Insect", Arachnida: "Spider", Plantae: "Plant", Fungi: "Fungus", Mollusca: "Mollusc" };
      return { name: r.taxon?.preferred_common_name || r.taxon?.name || r.species_guess, latin: r.taxon?.name, kind: kinds[r.taxon?.iconic_taxon_name] || "Other", date: r.observed_on, lat, lon, link: r.uri };
    })
  }
};
var SERVICE_NAMES = Object.keys(SERVICES);
var WEB_OPTIONS = {
  from: `Which website\u2019s data: ${SERVICE_NAMES.map((n) => `"${n}"`).join(", ")}.`,
  place: 'A town or city, like "Ballarat" or "Paris, France", for the weather, places and wildlife.',
  lat: "Or where it is, with lon: a number, or Location.lat.",
  lon: "With lat: a number, or Location.lon.",
  days: "How many days of weather (up to 16), or of earthquakes (1, 7 or 30).",
  country: 'A country\u2019s two letters, for holidays, like "AU" or "NZ".',
  year: "Which year\u2019s holidays. Empty: this year.",
  size: "The smallest earthquake to show, from 2.5. Empty: 4.5.",
  currency: 'Three letters, for money, like "AUD" or "USD".',
  km: "How far from the place to look for wildlife, up to 50. Empty: 10.",
  name: 'One kind of wildlife, like "kookaburra".'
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
    const words2 = joining && typeof v === "string" && v.trim() !== "" && Number.isNaN(Number(v));
    throw new ExprError(`Maths needs numbers, but this is ${typeof v === "string" ? `text: "${v}"` : "not a number"}. ${words2 ? 'To put a value into words, use { } inside the quotes, like "Total: {total}".' : "Turn text into a number first: int(...) for whole numbers, float(...) for decimals like 2.50."}`);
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
FUNCS.distance = { n: 4, f: (...at) => {
  if (at.some((v) => v === null || v === "")) return null;
  const [a, b, c, d] = at.map((v) => needNum(v) * Math.PI / 180), h = Math.sin((c - a) / 2) ** 2 + Math.cos(a) * Math.cos(c) * Math.sin((d - b) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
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

// src/core/contact-links.js
var words = (text) => encodeURIComponent(text.replace(/\\n/g, "\n").replace(/\r?\n/g, "\r\n"));
function emailLink(to, { subject = "", message = "" } = {}) {
  const addresses = to.split(/[,;]/).map((a) => a.trim()).filter(Boolean);
  const wrong = addresses.find((a) => !/^[^\s@<>]+@[^\s@<>]+$/.test(a));
  if (wrong) throw new ExprError(`"${wrong}" isn't an email address (it should look like name@example.com)`);
  const parts = [subject && `subject=${encodeURIComponent(subject)}`, message && `body=${words(message)}`].filter(Boolean);
  return `mailto:${addresses.map((a) => encodeURIComponent(a).replace("%40", "@")).join(",")}${parts.length ? "?" + parts.join("&") : ""}`;
}
function phone(number) {
  const plain = number.replace(/[\s().-]/g, "");
  if (!plain) throw new ExprError("There\u2019s no phone number here yet");
  if (!/^\+?\d{3,15}$/.test(plain)) throw new ExprError(`"${number.trim()}" isn't a phone number (use digits, like 0400 000 000 or +61 400 000 000)`);
  return plain;
}
var callLink = (number) => `tel:${phone(number)}`;
var textLink = (number, message = "") => `sms:${phone(number)}${message ? `?body=${words(message)}` : ""}`;

// src/core/print-page.js
var PRINT_SETTINGS = {
  title: 'The big words, like "Tax invoice 1042". Empty: the app\u2019s name.',
  from: "Who it\u2019s from. The first line is bold. \\n starts a new line.",
  to: "Who it\u2019s for: a name, then an address. \\n starts a new line.",
  date: 'What goes under the title, like "{asDate(today())}".',
  logo: "A picture for the top, like Pictures.logo.",
  columns: 'The columns to print, in order, like "what, cost". Empty: all of them.',
  money: 'The columns that are money, like "each, cost".',
  totals: 'Lines under the table, like "GST: {asMoney(gst)}\\nTotal: {asMoney(total)}". The last is big.',
  note: "Words at the end, such as how to pay. \\n starts a new line."
};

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
var INSTRUMENT_NAMES = [...Object.keys(INSTRUMENT_PRESETS), ...Object.keys(INSTRUMENT_PROGRAMS)];
var DRUM_NOTES = { kick: 36, snare: 38, clap: 39, hat: 42, "open hat": 46 };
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
function wordsFor(id2, names = {}) {
  const { text, label, was } = DICTIONARY[id2];
  const mine = (s) => s.replace(/\{(\w+)\}/g, (m, slot) => `{${names[slot] ?? slot}}`);
  return { means: id2, text: mine(text), label: mine(label), ...was ? { was: was.map(mine) } : {} };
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
var options = (help, pick = {}) => ({ name: "options", type: "fields", names: Object.keys(help), helps: help, pick });
var given = (v) => String(v ?? "").trim() === "" ? "" : v;
var printSettings = (rt, ctx, p) => Object.fromEntries(Object.entries(p.options || {}).filter(([, v]) => given(v)).map(([k, v]) => [k, k === "logo" ? rt.evalExpr(v, ctx) : fmt(rt.evalExpr(v, ctx))]));
var clickedDefault = (name, field, fallback) => ({ ...expr(name, `LIST.clickedItem.${field}`), fallback });
var switchFor = (id2, label, off) => ({
  category: "Object",
  label: `{enabled} ${label}`,
  text: `{target}.${BEHAVIOURS[id2].name}.enabled = {enabled}`,
  params: [{ name: "enabled", type: "enable" }, obj({ kinds: BEHAVIOURS[id2].suits, behaviour: id2 })],
  help: `Disable switches its ${BEHAVIOURS[id2].name} behaviour off: ${off} Enable switches it on again.`,
  run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.switchBehaviour(inst, id2, p.enabled !== "disable"))
});
var FLIPPED = { name: "state", type: "onoff", words: { on: "flipped", off: "not flipped" } };
var PASSED = { name: "state", type: "onoff", words: { on: "passed", off: "didn\u2019t pass" } };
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
    params: [obj({ kinds: ["input", "codebox"] })]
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
  onReordered: {
    category: "Object",
    label: "{target} is put in a new order",
    text: "{target} reordered",
    trigger: "reordered",
    object: "target",
    params: [obj({ kinds: BEHAVIOURS.reorders.suits, behaviour: "reorders" })],
    help: "Runs after someone moves a row, once the list or table is in its new order."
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
  isFlipped: {
    category: "Object",
    label: "{target} is {state}",
    text: "{target}.Flips.flipped == {state}",
    params: [obj({ kinds: BEHAVIOURS.flips.suits, behaviour: "flips" }), FLIPPED],
    help: "Picks the ones showing the back, or the ones showing the front.",
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => rt.behaviourValue(inst, "flips", "flipped") === (p.state !== "off"));
      ctx.picked.set(p.target, keep);
      return keep.length > 0;
    }
  },
  formPassed: {
    category: "Object",
    label: "{target}\u2019s form {state}",
    text: "{target}.ChecksForm.passed == {state}",
    params: [obj({ kinds: BEHAVIOURS.checksForm.suits, behaviour: "checksForm" }), PASSED],
    help: "After its Checks form behaviour has looked at the boxes: was everything filled in, and within its limits? Put it under the button\u2019s clicked event, with what to do next, such as saving, under it.",
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => rt.behaviourValue(inst, "checksForm", "passed") === (p.state !== "off"));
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
    params: [obj({ kinds: ["dropdown", "ticklist"] })]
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
  onPianoPlayed: {
    category: "Object",
    label: "{target} is played",
    text: "{target} played",
    trigger: "changed",
    object: "target",
    params: [obj({ kinds: ["piano"] })],
    help: 'Runs each time a key on the Piano is pressed. Piano.note is its MIDI number (60 is middle C) and Piano.noteName is its name, such as "C" or "F#". The Piano makes the sound itself.'
  },
  onMidiNote: {
    category: "Music",
    label: "MIDI note is pressed",
    text: "MIDI.note pressed",
    was: ["MIDI note pressed"],
    trigger: "midiNoteOn",
    params: [],
    help: "Runs when a key or pad on a connected MIDI instrument or Pico is pressed. Read MIDI.note, MIDI.velocity and MIDI.channel."
  },
  onMidiNoteOff: {
    category: "Music",
    label: "MIDI note is released",
    text: "MIDI.note released",
    was: ["MIDI note released"],
    trigger: "midiNoteOff",
    params: [],
    help: "Runs when a key or pad on a connected MIDI instrument or Pico is let go. Read MIDI.note and MIDI.channel."
  },
  onMidiCC: {
    category: "Music",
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
  hasTicked: {
    category: "Object",
    label: "{target} has {value} ticked",
    text: "{target}.chosen contains {value}",
    params: [obj({ kinds: ["ticklist"] }), expr("value", '"Option 1"')],
    help: "Checks whether that option is one of the ones ticked. For how many are ticked, use count(TickList.chosen).",
    // Picking: keeps only the copies that have it ticked.
    test: (rt, ctx, p) => {
      const keep = rt.pickList(ctx, p.target).filter((inst) => {
        const v = fmt(rt.evalExpr(p.value, rt.ctxWith(ctx, p.target, inst)));
        return inst.props.chosen.includes(v);
      });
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
    params: [obj({ kinds: ["list", "table", "repeater", "gallery", "map", "calendar", "grid"] })],
    help: "Inside it, Results.clickedItem is the item (or row/cell) that was clicked, and Results.clickedIndex is its position (for Grid: clickedRow and clickedCol). For a table or Cards, View.clickedItem.title is one field of that row."
  },
  onDayClicked: {
    category: "Object",
    label: "A day in {target} is clicked",
    text: "{target}.day clicked",
    trigger: "dayClicked",
    object: "target",
    params: [obj({ kinds: ["calendar"] })],
    help: "Runs when someone taps a day, not something on it. Calendar.clickedDate is that day, written like today(). In a week with a row for each person, Calendar.clickedRow is whose row it was."
  },
  onScanned: {
    category: "Object",
    label: "{target} scans a code",
    text: "{target} scanned",
    trigger: "scanned",
    object: "target",
    params: [obj({ kinds: ["scanner"] })],
    help: "Runs when the camera reads a QR code or barcode, or someone types one in. Scanner.code is what it says. The same code runs it again once it has been taken away and shown again."
  },
  onShaken: {
    category: "Object",
    label: "{target} is shaken",
    text: "{target} shaken",
    trigger: "shaken",
    object: "target",
    params: [obj({ kinds: ["microbit", "phonesensors"] })],
    help: "Runs when the micro:bit, or the phone the app is on, is shaken."
  },
  onSent: {
    category: "Object",
    label: "{target} sends something",
    text: "{target} sent",
    trigger: "sent",
    object: "target",
    params: [obj({ kinds: ["microbit"] })],
    help: 'For a micro:bit with a program of your own. In MakeCode, serial write value "moisture" = 512 runs this, with sentName "moisture" and sentValue 512.'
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
  forEachResult: {
    category: "Functions",
    label: "For each row in {code}\u2019s result",
    text: "For each row in {code}.result",
    loop: "each",
    gives: "row",
    params: [{ name: "code", type: "code" }],
    help: "Runs the event once for each thing the code gave back. Inside it, row is one of them (row.item is one of its values) and index is its position (the first is 0).",
    items: (rt, p) => rt.codeRows(p.code)
  },
  onCodeFinished: {
    category: "Functions",
    label: "{code} finishes",
    text: "{code} finished",
    trigger: "codeFinished",
    message: "code",
    params: [{ name: "code", type: "code" }],
    help: "Runs when the code has an answer, a moment after an event runs it. The answer is OrderList.result, with your code\u2019s own name."
  },
  onCodeFailed: {
    category: "Functions",
    label: "{code} fails",
    text: "{code} failed",
    trigger: "codeFailed",
    message: "code",
    params: [{ name: "code", type: "code" }],
    help: "Runs when the code stops with a mistake, or takes more than 5 seconds. OrderList.problem says what went wrong, with your code\u2019s own name."
  },
  onBoxFinished: {
    category: "Object",
    label: "The code in {target} finishes",
    text: "{target} finished",
    trigger: "boxFinished",
    object: "target",
    params: [obj({ kinds: ["codebox"] })],
    help: "Runs when the code someone wrote has run and been checked. AnswerBox.passed and AnswerBox.total count the checks, AnswerBox.wrong is about the first one that isn\u2019t right, and AnswerBox.printed is what it printed."
  },
  onBoxFailed: {
    category: "Object",
    label: "The code in {target} fails",
    text: "{target} failed",
    trigger: "boxFailed",
    object: "target",
    params: [obj({ kinds: ["codebox"] })],
    help: "Runs when the code someone wrote stops with a mistake, or takes more than 5 seconds. AnswerBox.problem says what went wrong."
  },
  onTableLoaded: {
    category: "Tables",
    label: "{table} has loaded",
    text: "{table} loaded",
    was: ["{table} has loaded"],
    trigger: "tableLoaded",
    table: "table",
    params: [{ name: "table", type: "table", online: true }],
    help: 'Runs each time the rows arrive from the Google Sheet or Supabase. "Screen starts" runs before they do, so put anything that needs them here.'
  },
  onTableFailed: {
    category: "Tables",
    label: "{table} has failed",
    text: "{table} failed",
    trigger: "tableFailed",
    table: "table",
    params: [{ name: "table", type: "table", own: true }],
    help: "Runs when rows in Supabase couldn't be loaded or saved. The app already says so beside the table, so this is for anything else you want to happen."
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
  onAnswerPasted: {
    category: "Tables",
    label: "An answer is pasted to {table}",
    text: "{table} pasted",
    trigger: "answerPasted",
    table: "table",
    params: [{ name: "table", type: "table" }],
    help: "Runs once an AI\u2019s answer has been checked and is in the table."
  },
  onImported: {
    category: "Tables",
    label: "Rows are imported to {table}",
    text: "{table} imported",
    trigger: "imported",
    table: "table",
    params: [{ name: "table", type: "table" }],
    help: "Runs once new rows are in the table: from a CSV file, pictures someone chose, or a website."
  },
  onLocationFound: {
    category: "System",
    label: "Location is found",
    text: "Location found",
    trigger: "locationFound",
    params: [],
    help: "Runs once Find location has an answer. Location.lat and Location.lon say where, and Location.accuracy is how far out that could be, in metres."
  },
  onSpeechFinished: {
    category: "System",
    label: "Reading aloud finishes",
    text: "Speech finished",
    trigger: "speechFinished",
    params: [],
    help: "Runs when everything Say was asked to read has been read. Not when Stop speech stops it."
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
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      rt.setProp(inst, "text", fmt(rt.evalExpr(p.value, c)));
      if (inst.kind === "microbit") inst.props.icon = "";
      if (inst.kind === "codebox") {
        inst.props.starter = inst.props.text;
        rt.clearBox(inst);
      }
    })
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
    params: [obj({ kinds: ["shape", "text", "button", "container", "progress"] }), expr("value", '"black"')],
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
    category: "Music",
    label: "Play note {note} for {seconds} s {options}",
    text: "Play note {note} for {seconds}: {options}",
    was: ["Play note {note} for {seconds} s"],
    params: [expr("note", "60"), expr("seconds", "0.4"), options({ instrument: 'Which instrument, like "Piano", "Violin" or "Soft bells", or a General MIDI program number from 0 to 127. Empty: the synth.' }, { instrument: () => INSTRUMENT_NAMES })],
    help: "Plays a musical note by MIDI note number (60 is middle C), on the synth or an instrument. Use 0 seconds to hold the note until Stop note.",
    run: (rt, ctx, p) => {
      const chosen = given(p.options?.instrument);
      if (!chosen) {
        rt.synth("playNote", { note: num(rt.evalExpr(p.note, ctx)), dur: num(rt.evalExpr(p.seconds, ctx)) });
        return;
      }
      const instrument = rt.evalExpr(chosen, ctx);
      const voice = instrumentVoice(instrument);
      if (!voice) throw new ExprError(`Unknown instrument "${fmt(instrument)}". Use an instrument name or a General MIDI program from 0 to 127.`);
      const note = rt.evalExpr(p.note, ctx);
      if (!Number.isInteger(note) || note < 0 || note > 127) throw new ExprError("A MIDI note must be a whole number from 0 to 127.");
      const dur = rt.evalExpr(p.seconds, ctx);
      if (!Number.isFinite(dur) || dur < 0) throw new ExprError("An instrument note needs a number of seconds, or 0 to hold it until Stop note.");
      rt.synth("playInstrument", { ...voice, note, dur: Math.min(dur, 8) });
    }
  },
  stopNote: {
    category: "Music",
    label: "Stop note {note}",
    text: "Stop note {note}",
    params: [expr("note", "60")],
    help: "Stops a note that is being held (use 0 to stop every held note).",
    run: (rt, ctx, p) => rt.synth("stopNote", { note: num(rt.evalExpr(p.note, ctx)) })
  },
  playDrum: {
    category: "Music",
    label: "Play drum {drum} {options}",
    text: "Play drum {drum}: {options}",
    params: [expr("drum", '"kick"'), options({
      kit: '"Acoustic" for a recorded kit or "Electronic". Empty: Electronic.',
      velocity: "How hard the hit is, from 1 to 127. Empty: 127, the hardest."
    }, { kit: () => ["Acoustic", "Electronic"] })],
    help: 'Hits a drum: "kick", "snare", "hat", "open hat" or "clap", or a General MIDI drum number such as 36 (kick) or 42 (closed hi-hat).',
    run: (rt, ctx, p) => {
      const drum = rt.evalExpr(p.drum, ctx), kitGiven = given(p.options?.kit), hard = given(p.options?.velocity);
      if (typeof drum !== "number" && !kitGiven && !hard) {
        rt.synth("playDrum", { drum: fmt(drum) });
        return;
      }
      const note = typeof drum === "number" ? drum : DRUM_NOTES[fmt(drum).trim().toLowerCase()];
      if (note === void 0) throw new ExprError(`Unknown drum "${fmt(drum)}". Use "kick", "snare", "hat", "open hat" or "clap", or a MIDI drum number.`);
      const kit = kitGiven ? fmt(rt.evalExpr(kitGiven, ctx)).trim().toLowerCase() : "electronic";
      const velocity = hard ? rt.evalExpr(hard, ctx) : 127;
      if (!Number.isInteger(note) || note < 0 || note > 127) throw new ExprError("A MIDI drum note must be a whole number from 0 to 127.");
      if (kit !== "acoustic" && kit !== "electronic") throw new ExprError('Choose the "Acoustic" or "Electronic" drum kit.');
      if (!Number.isInteger(velocity) || velocity < 1 || velocity > 127) throw new ExprError("Drum velocity must be a whole number from 1 to 127.");
      rt.synth("playMidiDrum", { note, kit, velocity });
    }
  },
  setSynthWave: {
    category: "Music",
    label: "Set synth wave to {wave}",
    text: "Synth.wave = {wave}",
    params: [expr("wave", '"triangle"')],
    help: 'Changes the synth sound: "sine", "triangle", "square" or "sawtooth". It doesn\u2019t change instruments.',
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
      if (/^(mailto|tel|sms):/i.test(link)) throw new ExprError("For this, use Open email to, Open call to or Open text to, with just the address or number");
      if (!/^https?:\/\//i.test(link)) throw new ExprError(`"${link}" isn't a web link (it should start with https://)`);
      rt.openLink(link);
    }
  },
  openEmail: {
    category: "System",
    label: "Open an email to {to} {options}",
    text: "Open email to {to}: {options}",
    params: [expr("to", '"hello@example.com"'), options({ subject: "The email\u2019s subject.", message: "What it says. \\n starts a new line." })],
    help: "Opens a new email in the person\u2019s own email app, filled in and ready. Nothing is sent until they press send.",
    run: (rt, ctx, p) => {
      const of = (n) => given(p.options?.[n]) ? fmt(rt.evalExpr(p.options[n], ctx)) : "";
      rt.openLink(emailLink(fmt(rt.evalExpr(p.to, ctx)), { subject: of("subject"), message: of("message") }));
    }
  },
  openCall: {
    category: "System",
    label: "Open a phone call to {to}",
    text: "Open call to {to}",
    params: [expr("to", '"0400 000 000"')],
    help: "Opens the phone app with the number in it, on a device that can make calls. The person presses call.",
    run: (rt, ctx, p) => rt.openLink(callLink(fmt(rt.evalExpr(p.to, ctx))))
  },
  openText: {
    category: "System",
    label: "Open a text message to {to} {options}",
    text: "Open text to {to}: {options}",
    params: [expr("to", '"0400 000 000"'), options({ message: "What it says. \\n starts a new line." })],
    help: "Opens the messages app with the number and the words in it. Nothing is sent until the person presses send.",
    run: (rt, ctx, p) => rt.openLink(textLink(fmt(rt.evalExpr(p.to, ctx)), given(p.options?.message) ? fmt(rt.evalExpr(p.options.message, ctx)) : ""))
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
    params: [obj({ kinds: ["slider", "lineargraph", "progress"] }), expr()],
    help: "A Progress bar goes from 0 to its largest number. When it shows steps, 0 is the first one, and one past the last means all done.",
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
  highlightNote: {
    category: "Object",
    label: "Highlight {target} note {note}",
    text: "Highlight {target}: note = {note}",
    params: [obj({ kinds: ["piano"] }), expr("note", "60")],
    help: "Marks one key on a Piano with a colour, a dot and its name, until you clear it. Use its MIDI number: 60 is middle C, 61 is C#. The keys go from 60 to 83.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.highlightNote(inst, rt.evalExpr(p.note, c)))
  },
  clearHighlights: {
    category: "Object",
    label: "Clear highlights on {target}",
    text: "Clear {target}",
    params: [obj({ kinds: ["piano"] })],
    help: "Takes the highlights off every key of a Piano.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.clearHighlights(inst))
  },
  setPianoInstrument: {
    category: "Object",
    label: "Set {target} instrument to {value}",
    text: "{target}.instrument = {value}",
    params: [obj({ kinds: ["piano"] }), expr("value", '"Organ"')],
    help: 'Changes the sound a Piano makes. Use an instrument name, such as "Piano" or "Organ", or a General MIDI program number from 0 to 127.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const instrument = rt.evalExpr(p.value, c);
      if (!instrumentVoice(instrument)) throw new ExprError(`Unknown instrument "${fmt(instrument)}". Use an instrument name or a General MIDI program from 0 to 127.`);
      rt.setProp(inst, "instrument", instrument);
    })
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
  setTicked: {
    category: "Object",
    label: "Set what\u2019s ticked in {target} to {value}",
    text: "{target}.chosen = {value}",
    params: [obj({ kinds: ["ticklist"] }), expr("value", "[]")],
    help: "Ticks these, and clears the rest. [] clears them all, such as after a form is sent. Words with commas between them work too, such as a cell that kept the last answer.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setTicked(inst, rt.evalExpr(p.value, c)))
  },
  setIcon: {
    category: "Object",
    label: "Show {value} on {target}\u2019s lights",
    text: "{target}.icon = {value}",
    params: [expr("value", '"heart"'), obj({ kinds: ["microbit"] })],
    help: `Shows a picture on the micro:bit: ${ICONS.join(", ")}. "" clears it. For words or a number, set its text.`,
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.showIcon(inst, fmt(rt.evalExpr(p.value, c))))
  },
  setCalendarDate: {
    category: "Object",
    label: "Show {value} in {target}",
    text: "{target}.date = {value}",
    params: [expr("value", "today()"), obj({ kinds: ["calendar"] })],
    help: 'Moves a Calendar to the month or week with this day in it. Write it like "2027-02-13", as today() and a date box do.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.showDay(inst, rt.evalExpr(p.value, c)))
  },
  setCalendarView: {
    category: "Object",
    label: "Show {target} as a {value}",
    text: "{target}.view = {value}",
    params: [obj({ kinds: ["calendar"] }), expr("value", '"week"')],
    help: '"month", "week", or "list" for one day under another.',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.showAs(inst, fmt(rt.evalExpr(p.value, c))))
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
  setFlipped: {
    category: "Object",
    label: "Make {target} {state}",
    text: "{target}.Flips.flipped = {state}",
    params: [obj({ kinds: BEHAVIOURS.flips.suits, behaviour: "flips" }), FLIPPED],
    help: "Turns it to the back, or to the front again, such as for the next card. Its clicked event doesn\u2019t run.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.flip(inst, p.state !== "off"))
  },
  setBack: {
    category: "Object",
    label: "Set {target} back to {value}",
    text: "{target}.Flips.back = {value}",
    params: [obj({ kinds: ["button", "text"], behaviour: "flips" }), expr("value", '"Answer"')],
    help: "Changes the words on its back. Set its text to change the front.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.setBack(inst, fmt(rt.evalExpr(p.value, c))))
  },
  setFlips: switchFor("flips", "flipping {target}", "it stays on the side it\u2019s showing."),
  setMustBeFilledIn: switchFor("mustBeFilledIn", "needing {target}", "it can be left empty."),
  setReorders: switchFor("reorders", "reordering {target}", "the rows stay in the order they\u2019re in."),
  setChecksForm: switchFor("checksForm", "checking {target}\u2019s form", "the boxes aren\u2019t checked, and its form always passes."),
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
      obj({ kinds: ["table", "repeater", "gallery", "map", "calendar", "list", "chart", "codebox"] }),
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
      rt.removedHere(ctx, p.list, p.index, i);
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
      rt.removedHere(ctx, p.table, p.index, i);
    }
  },
  tableRemoveWhere: {
    category: "Tables",
    label: "Remove rows from table {table} where {field} {op} {value}",
    text: "Remove rows from {table} where row.{field} {op} {value}",
    params: [{ name: "table", type: "table" }, { name: "field", type: "field" }, { name: "op", type: "operator" }, expr("value", '""')],
    help: "Removes every row that matches, all at once. In the value, row is the row being looked at. A blank is never less or more than anything, so rows with no date stay.",
    run: (rt, ctx, p) => {
      const goes = (row, index) => {
        const value = rt.evalExpr(p.value, { ...ctx, loop: [...ctx.loop, { kind: "row", item: row, index }] });
        const blank = (v) => v === null || v === "";
        if (p.op !== "=" && p.op !== "\u2260" && (blank(row[p.field]) || blank(value))) return false;
        return compare(row[p.field] ?? null, p.op, value);
      };
      const out = new Set(rt.tableOf(p.table).filter(goes));
      if (out.size) rt.tableChange(p.table, (t) => {
        t.splice(0, t.length, ...t.filter((r) => !out.has(r)));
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
    help: 'Gets the rows from the Google Sheet or Supabase again. When they arrive, "has loaded" runs. A search and a sort stay on.',
    run: (rt, ctx, p) => rt.refreshTable(p.table)
  },
  openForm: {
    category: "Tables",
    label: "Open the form for {table}",
    text: "Open form for {table}",
    was: ["Open the form for {table}"],
    params: [{ name: "table", type: "table", sheet: true }],
    help: "Opens the Google Form people send new rows in with, in a new browser tab.",
    run: (rt, ctx, p) => rt.openForm(p.table)
  },
  openSheet: {
    category: "Tables",
    label: "Open the sheet for {table}",
    text: "Open sheet for {table}",
    was: ["Open the sheet for {table}"],
    params: [{ name: "table", type: "table", sheet: true }],
    help: "Opens the Google Sheet its rows come from, in a new browser tab. People you\u2019ve made editors can change it there.",
    run: (rt, ctx, p) => rt.openSheet(p.table)
  },
  callFunction: {
    category: "Functions",
    label: "Call {fn} {args}",
    text: "{fn}({args})",
    params: [{ name: "fn", type: "function" }, { name: "args", type: "args" }],
    help: `Runs the function's actions now, then carries on with this event. Each value you give is a parameter: a plain name inside the function. Code in Python or JavaScript takes a moment, so use its answer under "finished".`,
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
  goBack: {
    category: "Screen",
    label: "Go back",
    text: "Go back",
    params: [],
    help: "Goes to the screen the person was on before this one. On the first screen there is nowhere to go back to, so nothing happens.",
    run: (rt) => rt.goBack()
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
  copyPrompt: {
    category: "Tables",
    label: "Copy a prompt for table {table} {options}",
    text: "Copy prompt for {table}: {options}",
    params: [{ name: "table", type: "table" }, options({
      ask: "What you want the AI to do, in your own words.",
      using: 'The tables to send with it, like "questions, pages". Leave out anything private.',
      columns: 'The columns the AI fills in, like "code, mark". Empty: all of them, except pictures and sounds.'
    })],
    help: "Copies a prompt for the person to paste into their own AI chat. It has what you ask, the rows of the tables you name, and how to answer so Paste answer can read it. The app itself sends nothing.",
    run: (rt, ctx, p) => {
      const of = (n) => given(p.options?.[n]) ? fmt(rt.evalExpr(p.options[n], ctx)) : "";
      rt.copyPrompt(p.table, { ask: of("ask"), using: of("using"), columns: of("columns") });
    }
  },
  pasteAnswer: {
    category: "Tables",
    label: "Paste an answer to table {table} {options}",
    text: "Paste answer to {table}: {options}",
    params: [{ name: "table", type: "table" }, options({ match: 'The columns that say which row an answer is for, like "code". A row that\u2019s already there is filled in, not added again. Empty: every row is added.' })],
    help: "Opens a box to paste the AI\u2019s answer into. It shows the rows it found, or what\u2019s wrong and what to tell the AI. Nothing goes in the table until the person says so.",
    run: (rt, ctx, p) => rt.pasteAnswer(p.table, { match: given(p.options?.match) ? fmt(rt.evalExpr(p.options.match, ctx)) : "" })
  },
  importCsv: {
    category: "Export",
    label: "Open a CSV file into table {table} {options}",
    text: "Import CSV to {table}: {options}",
    params: [{ name: "table", type: "table" }, options({ match: 'The columns that say which row is which, like "code". A row that\u2019s already there is filled in, not added again. Empty: every row is added.' })],
    help: "The person chooses a CSV file, such as one saved from a spreadsheet. Its first line is the column names. They see the rows, or what\u2019s wrong, before anything goes in the table.",
    run: (rt, ctx, p) => rt.importCsv(p.table, { match: given(p.options?.match) ? fmt(rt.evalExpr(p.options.match, ctx)) : "" })
  },
  importAnswers: {
    category: "Tables",
    label: "Get new form answers for table {table} {options}",
    text: "Import form answers to {table}: {options}",
    params: [{ name: "table", type: "table" }, options({ extra: 'The column for answers to any question the table has no column for, like "notes".' })],
    help: 'Adds the answers people have sent with a Google Form, once each. Whoever uses the app signs in to Google and picks the sheet the form fills in. Name a text column timestamp, and the rest after the form\u2019s questions: howManyPeople for "How many people?"',
    run: (rt, ctx, p) => rt.importAnswers(p.table, { extra: given(p.options?.extra) ? fmt(rt.evalExpr(p.options.extra, ctx)).trim() : "" })
  },
  importText: {
    category: "Export",
    label: "Open a text file into {target}",
    text: "Import text to {target}",
    params: [obj({ kinds: ["input"] })],
    help: "The person chooses a text file, and its words go in the box. Use a box that takes a long answer.",
    run: (rt, ctx, p) => {
      const boxes = [];
      rt.each(ctx, p.target, (inst) => boxes.push(inst));
      if (boxes.length) rt.importText(boxes[0]);
    }
  },
  importData: {
    category: "Tables",
    label: "Get website data for table {table} {options}",
    text: "Import data to {table}: {options}",
    params: [{ name: "table", type: "table" }, options(WEB_OPTIONS, { from: () => SERVICE_NAMES })],
    help: "Asks a free website, and puts its rows in the table in place of the ones there. A column is filled in when its name is one the website gives.",
    run: (rt, ctx, p) => rt.importData(p.table, Object.fromEntries(Object.entries(p.options || {}).filter(([, v]) => given(v)).map(([k, v]) => [k, rt.evalExpr(v, ctx)])))
  },
  findLocation: {
    category: "System",
    label: "Find where this device is",
    text: "Find location",
    params: [],
    help: 'The browser asks the person first. "Location found" runs if they say yes. If not, the app tells them why, so give another way too, such as tapping the map.',
    run: (rt) => rt.findLocation()
  },
  runBox: {
    category: "Object",
    label: "Run the code in {target}",
    text: "Run {target}",
    params: [obj({ kinds: ["codebox"] })],
    help: 'The same as pressing Run in the Code box. What happened comes a moment later, under "finished" or "failed".',
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst) => rt.runBox(inst))
  },
  centreMap: {
    category: "Object",
    label: "Centre {target} {options}",
    text: "Centre {target}: {options}",
    params: [obj({ kinds: ["map"] }), options({ lat: "The middle of the map, with lon.", lon: "The middle of the map, with lat.", zoom: "How close: 1 is the world, 12 a town, 17 a street." })],
    help: "Moves the map. With nothing filled in, it shows every pin.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => {
      const of = (n) => given(p.options?.[n]) ? rt.evalExpr(p.options[n], c) : null;
      rt.centreMap(inst, { lat: of("lat"), lon: of("lon"), zoom: of("zoom") });
    })
  },
  sayAloud: {
    category: "System",
    label: "Say {words} {options}",
    text: "Say {words}: {options}",
    params: [expr("words", '"Hello!"'), options({ language: 'A language code, like "fr" or "en-AU". Empty: the device\u2019s own.', speed: "From 0.5 (slow) to 2 (fast). Empty: 1.", controls: "true shows Pause and Stop while it reads." })],
    help: "Reads the words aloud with one of the device\u2019s own voices. Two in a row are read one after the other.",
    run: (rt, ctx, p) => {
      const of = (n) => given(p.options?.[n]) ? rt.evalExpr(p.options[n], ctx) : null;
      rt.sayAloud(fmt(rt.evalExpr(p.words, ctx)), { language: of("language") == null ? "" : fmt(of("language")), speed: of("speed") == null ? 1 : num(of("speed")), controls: of("controls") === true });
    }
  },
  stopSpeech: {
    category: "System",
    label: "Stop reading aloud",
    text: "Stop speech",
    params: [],
    help: "Stops what Say is reading, and anything waiting after it.",
    run: (rt) => rt.stopSpeech()
  },
  pauseSpeech: {
    category: "System",
    label: "Pause reading aloud",
    text: "Pause speech",
    params: [],
    help: "Pauses what Say is reading. Resume speech carries on. For buttons that do this by themselves, give Say controls = true.",
    run: (rt) => rt.pauseSpeech()
  },
  resumeSpeech: {
    category: "System",
    label: "Carry on reading aloud",
    text: "Resume speech",
    params: [],
    help: "Carries on after Pause speech, from the start of the sentence it was in.",
    run: (rt) => rt.resumeSpeech()
  },
  listenFor: {
    category: "Object",
    label: "Type what\u2019s said into {target} {options}",
    text: "Listen for {target}: {options}",
    params: [obj({ kinds: ["input"] }), options({ language: 'The language they\u2019ll speak, like "fr" or "en-AU". Empty: the device\u2019s own.' })],
    help: "Types what the person says into the box, until they stop. Not every browser can, and many send the sound to the browser\u2019s maker, so the app says so first. People can always type instead.",
    run: (rt, ctx, p) => {
      const boxes = [];
      rt.each(ctx, p.target, (inst) => boxes.push(inst));
      if (boxes.length) rt.listenFor(boxes[0], given(p.options?.language) ? fmt(rt.evalExpr(p.options.language, ctx)) : "");
    }
  },
  importPictures: {
    category: "Export",
    label: "Add chosen pictures to table {table}: {values}",
    text: "Import pictures to {table}: {values}",
    params: [{ name: "table", type: "table" }, { name: "values", type: "fields" }],
    help: "The person chooses any number of pictures, and each gets a row, in order of file name. They go in the table\u2019s first picture column. In the other values, index is the row\u2019s place, from 0.",
    run: (rt, ctx, p) => rt.importPictures(p.table, p.values)
  },
  exportPictures: {
    category: "Export",
    label: "Download the pictures from table {table} {options}",
    text: "Export pictures from {table}: {options}",
    params: [{ name: "table", type: "table" }, options({ as: '"PDF" for one file with a page for each picture, or "zip" for separate files. Empty: "zip".' }, { as: () => ["PDF", "zip"] })],
    help: "Downloads every picture in the table\u2019s first picture column. Each is named by its row\u2019s first column, or numbered if two are the same.",
    run: (rt, ctx, p) => rt.exportPictures(p.table, given(p.options?.as) ? fmt(rt.evalExpr(p.options.as, ctx)) : "")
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
    label: "Print table {table} {options}",
    text: "Print {table}: {options}",
    params: [{ name: "table", type: "table" }, options(PRINT_SETTINGS)],
    help: "Opens the table ready to print or save as a PDF. With a title, from, to and totals it\u2019s an invoice, a quote or a receipt.",
    run: (rt, ctx, p) => rt.printTable(p.table, printSettings(rt, ctx, p))
  },
  printShown: {
    category: "Object",
    label: "Print the rows {target} shows {options}",
    text: "Print {target}: {options}",
    params: [obj({ kinds: ["table", "repeater", "list"] }), options(PRINT_SETTINGS)],
    help: "Prints only the rows a Table, Cards or List is showing, so a filtered one prints one customer\u2019s lines. The settings are the same as printing a table.",
    run: (rt, ctx, p) => rt.each(ctx, p.target, (inst, c) => rt.printShown(inst, printSettings(rt, c, p)))
  }
};
var clampTo = (inst, n) => inst.kind === "progress" ? Math.max(0, Math.min(tabNames(inst.props.steps).length || inst.props.max, n || 0)) : inst.kind === "lineargraph" ? Number.isFinite(n) ? Math.max(-5, Math.min(5, n)) : inst.props.value : Math.max(inst.props.min, Math.min(inst.props.max, n));
function num(v) {
  if (v === null) return 0;
  if (typeof v !== "number") throw new ExprError(`Adding needs numbers, but this is ${typeof v === "string" ? `text: "${v}"` : "not a number"}. Turn text into a number first: int(...) for whole numbers, float(...) for decimals like 2.50.`);
  return v;
}
var JOINED = {
  playInstrument: {
    // into Play note, 2.31.0
    params: [expr("instrument"), expr("note"), expr("seconds")],
    was: ["Play instrument {instrument} note {note} for {seconds}", "Play {instrument} note {note} for {seconds} seconds"],
    now: "playNote",
    change: ({ instrument, note, seconds }) => ({ note, seconds, options: { instrument } })
  },
  playMidiDrum: {
    // into Play drum, 2.31.0
    params: [expr("note"), expr("kit"), expr("velocity")],
    was: ["Hit MIDI.drum: note = {note}, kit = {kit}, velocity = {velocity}", "Hit MIDI drum {note} with kit {kit} at velocity {velocity}"],
    now: "playDrum",
    change: ({ note, kit, velocity }) => ({ drum: note, options: { kit, velocity } })
  }
};
var CATALOG = { conditions: CONDITIONS, actions: ACTIONS };
var entryFor = (kind, type) => entryIn(CATALOG, kind, type);
var CHANGES_ROWS = new Set(["tableAdd", "tableSet", "tableAddTo", "tableRemove", "tableRemoveWhere", "tableClear", "pasteAnswer", "importPictures", "importCsv", "importData", "importAnswers"].map((id2) => ACTIONS[id2]));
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
  "tableRemoveWhere.value": 'What to compare that field with: "text in quotes", a number, a variable, or another field of the same row, like row.due.',
  "repeat.count": "How many times: a number or a variable.",
  "setSize.value": "A number of pixels, or a calculation like (water / goal) * 300.",
  "setText.value": 'The text to show. Put words in "quotes", with a value in curly brackets, e.g. "Total: {minutes} min"',
  "setSlider.value": "A number between the slider's smallest and largest (or \u22125 to 5 for a linear graph's slope). " + NUM_OR_CALC,
  "setPianoInstrument.value": 'An instrument name in quotes, such as "Organ", or a dropdown\u2019s value, like SoundPicker.value.',
  "highlightNote.note": "Which key to mark, by its MIDI number. 60 is middle C, and 61 is C#. The keys go from 60 to 83.",
  "highlightGridCell.row": "Which row to highlight. The top row is 0.",
  "highlightGridCell.col": "Which column to highlight. The leftmost column is 0.",
  "highlightGridCell.seconds": "How long to highlight the cell. Use a positive number, such as 0.25.",
  "setChoice.value": `One of the dropdown's options, in "quotes", or a variable.`,
  "setTicked.value": 'A list of options, such as ["Chess", "Art"], or [] to clear them all.',
  "hasTicked.value": 'One of the options, in "quotes", or a variable.',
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
  for (const [id2, e] of Object.entries(table)) {
    for (const p of e.params) if (p.type === "args") p.help = 'One value for each parameter of the function: a number, "text in quotes", a variable, or something like Entry.text.';
    for (const p of e.params) if (p.type === "fields" && !p.names) p.help = 'One value for each field: "text in quotes", a number, or something like Title.text. An empty box gives empty text (or 0 for a number field).';
    for (const p of e.params) if (p.type === "expr") p.help = PARAM_HELP[`${id2}.${p.name}`] || 'A value: a number, "text in quotes", a variable, or a calculation.';
  }
}

// src/core/supabase.js
var isOwn = (v) => !!v?.table && v.source?.kind === "supabase";
var HIDDEN = { id: "_row_id", owner: "_row_owner", added: "_row_added" };
var shareOf = (table) => isOwn(table) && table.source.share || "";
var id = (name) => `"${String(name).replace(/"/g, '""')}"`;
var MINE = `(select auth.uid()) = ${id(HIDDEN.owner)}`;
var ROW = Symbol("row in Supabase");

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
  if (prm.type === "fields" && !prm.names) return Object.entries(v || {}).filter(([, x]) => String(x).trim() !== "").map(([f, x]) => `${f} = ${x}`).join(", ");
  if (prm.type === "args" || prm.names) {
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
    out.push(line + (isOwn(v) ? ` (${shareOf(v) ? "shared" : "own"} rows, from Supabase)` : v.table && v.source?.kind ? " (from a Google Sheet)" : "") + (v.remember ? " (remembered)" : ""));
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
  for (const c of project.codes || []) out.push(`code ${c.name} (${c.lang}): ${val(c.code)}`);
  for (const s of project.screens || []) {
    out.push(`screen ${s.name}`);
    for (const o of s.objects || []) {
      const i = o.instances[0] || {};
      const parentObj = i.parent ? (s.objects || []).find((x) => x.instances.some((inst) => inst.id === i.parent)) : null;
      const inNote = parentObj ? ` in ${parentObj.name}${i.tab ? ` tab ${val(i.tab)}` : ""}${i.side ? ` side ${i.side}` : ""}` : "";
      out.push(`object ${o.name} (${COMPONENTS[o.kind]?.label.toLowerCase() ?? o.kind}) text ${val(i.text ?? "")}${(o.kind === "list" || o.kind === "table" || o.kind === "dropdown" || o.kind === "ticklist" || o.kind === "repeater" || o.kind === "gallery" || o.kind === "map" || o.kind === "calendar" || o.kind === "grid" || o.kind === "chart") && i.source ? ` shows ${i.source}` : ""}${o.everyScreen ? " on every screen" : ""}${o.kind === "progress" ? i.steps ? ` steps ${val(i.steps)}` : ` out of ${val(i.max)}` : ""}${o.kind === "menu" && i.screens ? ` screens ${val(i.screens)}` : ""}${o.kind === "container" && i.layout ? ` layout ${i.layout}` : ""}${o.kind === "tabs" && i.tabs ? ` tabs ${val(i.tabs)}` : ""}${o.kind === "chart" && i.chartType ? ` chart ${i.chartType}` : ""}${o.kind === "sound" ? ` sound ${i.sound ?? ""}${i.player === false ? " (no player)" : ""}` : ""}${o.kind === "input" ? INPUT_SETTINGS.filter((k) => i[k] !== void 0).map((k) => ` ${k} ${val(i[k])}`).join("") : ""}${o.kind === "toggle" && i.look === "tick" ? " (tick box)" : ""}${o.kind === "video" && i.link ? ` link ${val(i.link)}` : ""}${o.kind === "embed" && i.page ? ` page ${val(i.page)}` : ""}${o.kind === "embed" && i.showBox === false ? " (no box)" : ""}${o.kind === "embed" && messageNames(i.sends).length ? ` sends ${messageNames(i.sends).join(", ")}` : ""}${o.kind === "embed" && messageNames(i.listens).length ? ` listens ${messageNames(i.listens).join(", ")}` : ""}${inNote}${o.instances.length > 1 ? ` copies ${o.instances.length}` : ""}`);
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
