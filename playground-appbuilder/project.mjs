// Bundled from edu-matthew-pham/waypoints-tools app-builder/src/core/project.js @ 7ba1ade (App Builder 2.70.0): checkProject, what App Builder does to a saved app as it opens it, used by tools/check-appbuilder.mjs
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

// src/core/input-kinds.js
var INPUT_KINDS = [
  { id: "", label: "Words" },
  { id: "long", label: "A long answer" },
  { id: "number", label: "A number", from: "Smallest", to: "Biggest" },
  { id: "date", label: "A date", from: "Earliest", to: "Latest" },
  { id: "time", label: "A time", from: "Earliest", to: "Latest" }
];
var inputKind = (takes) => INPUT_KINDS.find((k) => k.id === (takes || "")) || INPUT_KINDS[0];
function isDate(s) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}
function heldText(takes, text) {
  const s = String(text ?? "");
  const t = s.trim();
  switch (takes) {
    case "number":
      return t !== "" && Number.isFinite(Number(t)) ? t : "";
    case "date":
      return isDate(t) ? t : "";
    case "time": {
      const m = /^(\d{1,2}):([0-5]\d)$/.exec(t);
      return m && +m[1] < 24 ? t.padStart(5, "0") : "";
    }
    default:
      return s;
  }
}
var inputValue = (props) => {
  const t = heldText("number", props.text);
  return t === "" ? null : Number(t);
};
function limitOf(takes, v) {
  if (!inputKind(takes).from) return void 0;
  const t = heldText(takes, v);
  return t === "" ? void 0 : takes === "number" ? Number(t) : t;
}
function cleanInput(inst) {
  if ("takes" in inst && (!inst.takes || inputKind(inst.takes).id !== inst.takes)) delete inst.takes;
  if (inst.takes) inst.text = heldText(inst.takes, inst.text);
  if ("label" in inst) {
    inst.label = String(inst.label ?? "").trim();
    if (!inst.label) delete inst.label;
  }
  for (const k of ["from", "to"]) if (k in inst) {
    const v = limitOf(inst.takes, inst[k]);
    if (v === void 0) delete inst[k];
    else inst[k] = v;
  }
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
var storedProp = (kind, name) => (READABLE_PROPS[kind] || PLACE)[name] ?? name;
var readableProps = (kind) => Object.keys(READABLE_PROPS[kind] || PLACE);
var isContainerKind = (kind) => kind === "container" || kind === "tabs" || kind === "repeater";
var insideLayout = (kind, props) => kind === "repeater" ? "free" : props?.layout || (kind === "tabs" ? "free" : "column");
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
var CMP = { "=": "=", "==": "=", "!=": "\u2260", "\u2260": "\u2260", "<": "<", "<=": "\u2264", "\u2264": "\u2264", ">": ">", ">=": "\u2265", "\u2265": "\u2265" };
var QUOTES = /* @__PURE__ */ new Set(['"', "\u201C", "\u201D"]);
function afterBrace(src, i) {
  let k = i + 1, depth = 1;
  while (k < src.length && depth) {
    if (QUOTES.has(src[k])) {
      k++;
      while (k < src.length && !QUOTES.has(src[k])) k++;
    } else if (src[k] === "{") depth++;
    else if (src[k] === "}") depth--;
    k++;
  }
  return depth ? -1 : k;
}
function tokenize(src) {
  const toks = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9]/.test(c) || c === "." && /[0-9]/.test(src[i + 1] || "")) {
      let j = i;
      while (/[0-9]/.test(src[j] || "")) j++;
      if (src[j] === "." && /[0-9]/.test(src[j + 1] || "")) {
        j++;
        while (/[0-9]/.test(src[j] || "")) j++;
      }
      toks.push({ t: "num", v: Number(src.slice(i, j)) });
      i = j;
      continue;
    }
    if (QUOTES.has(c)) {
      const parts = [];
      let buf = "", j = i + 1;
      while (j < src.length && !QUOTES.has(src[j])) {
        const ch = src[j];
        if ((ch === "{" || ch === "}") && src[j + 1] === ch) {
          buf += ch;
          j += 2;
          continue;
        }
        if (ch === "}") throw new ExprError("A } in text needs a { before it (type }} for a } in the text)");
        if (ch === "{") {
          const k = afterBrace(src, j);
          if (k < 0) throw new ExprError("A { in text needs a } to close it (type {{ for a { in the text)");
          const inner = src.slice(j + 1, k - 1);
          if (!inner.trim()) throw new ExprError("Put a name or a sum inside { }, like {minutes}");
          if (buf) parts.push(buf);
          parts.push({ src: inner });
          buf = "";
          j = k;
          continue;
        }
        if (ch === "\\" && src[j + 1] === "n") {
          buf += "\n";
          j += 2;
          continue;
        }
        buf += ch;
        j++;
      }
      if (j >= src.length) throw new ExprError('Text needs a closing quote (") at the end');
      if (parts.some((x) => typeof x !== "string")) {
        if (buf) parts.push(buf);
        toks.push({ t: "tpl", parts });
      } else toks.push({ t: "str", v: buf });
      i = j + 1;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (/[A-Za-z0-9_]/.test(src[j] || "")) j++;
      toks.push({ t: "id", v: src.slice(i, j) });
      i = j;
      continue;
    }
    const two2 = src.slice(i, i + 2);
    if (["==", "!=", "<=", ">="].includes(two2)) {
      toks.push({ t: "cmp", v: two2 });
      i += 2;
      continue;
    }
    if ("=<>\u2260\u2264\u2265".includes(c)) {
      toks.push({ t: "cmp", v: c });
      i++;
      continue;
    }
    if ("+-*/%&(),.[]".includes(c)) {
      toks.push({ t: "op", v: c });
      i++;
      continue;
    }
    throw new ExprError(`Unexpected "${c}"`);
  }
  return toks;
}
var cache = /* @__PURE__ */ new Map();
function parse(src) {
  if (cache.has(src)) return cache.get(src);
  const toks = tokenize(src);
  if (!toks.length) throw new ExprError("Nothing to work out yet \u2014 type a value");
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v) => peek() && peek().t === "op" && peek().v === v;
  const expect = (v) => {
    if (!isOp(v)) throw new ExprError(`Expected "${v}"`);
    p++;
  };
  const isWord = (w) => peek()?.t === "id" && peek().v.toLowerCase() === w;
  function test() {
    let l = testAnd();
    while (isWord("or")) {
      p++;
      l = { k: "logic", op: "or", l, r: testAnd() };
    }
    return l;
  }
  function testAnd() {
    let l = testAtom();
    while (isWord("and")) {
      p++;
      l = { k: "logic", op: "and", l, r: testAtom() };
    }
    return l;
  }
  function testAtom() {
    if (isOp("(")) {
      const saved = p;
      p++;
      try {
        const inner = test();
        if (isOp(")")) {
          p++;
          return inner;
        }
      } catch {
      }
      p = saved;
    }
    if (isWord("not") && ["id", "str", "num"].includes(toks[p + 1]?.t)) throw new ExprError('not doesn\u2019t work inside if(). Write == false, like if(done == false, "To do", "Done"), or swap the two answers');
    const l = concat();
    if (peek()?.t !== "cmp") {
      const never = ["num", "str", "neg", "bin", "list"].includes(l.k) || l.k === "call" && Object.hasOwn(FUNCS, l.name) && l.name !== "contains" && l.name !== "item";
      if (never) throw new ExprError('if() needs a test first, like  if(score \u2265 10, "Win", "Keep going")');
      return { k: "truth", e: l };
    }
    const op = CMP[toks[p++].v];
    return { k: "cmp", op, l, r: concat() };
  }
  function concat() {
    let l = add();
    while (isOp("&")) {
      p++;
      l = { k: "bin", op: "&", l, r: add() };
    }
    return l;
  }
  function add() {
    let l = mul();
    while (isOp("+") || isOp("-")) {
      const op = toks[p++].v;
      l = { k: "bin", op, l, r: mul() };
    }
    return l;
  }
  function mul() {
    let l = unary();
    while (isOp("*") || isOp("/") || isOp("%")) {
      const op = toks[p++].v;
      l = { k: "bin", op, l, r: unary() };
    }
    return l;
  }
  function unary() {
    if (isOp("-")) {
      p++;
      return { k: "neg", e: unary() };
    }
    return primary();
  }
  function primary() {
    const t = toks[p++];
    if (!t) throw new ExprError("The value stops too early");
    if (t.t === "num") return { k: "num", v: t.v };
    if (t.t === "str") return { k: "str", v: t.v };
    if (t.t === "tpl") {
      let node = { k: "str", v: "" };
      for (const x of t.parts) node = { k: "bin", op: "&", l: node, r: typeof x === "string" ? { k: "str", v: x } : parse(x.src) };
      return node;
    }
    if (t.t === "id") {
      if (t.v === "true" || t.v === "false") return { k: "bool", v: t.v === "true" };
      if (t.v === "if" && isOp("(")) {
        p++;
        const cond = test();
        if (!isOp(",")) throw new ExprError("if() needs a value for when the test is true, then one for when it is not");
        p++;
        const yes = concat();
        if (!isOp(",")) throw new ExprError("if() also needs a value for when the test is not true (three parts in all)");
        p++;
        const no = concat();
        expect(")");
        return { k: "if", cond, yes, no };
      }
      if (isOp("(")) {
        p++;
        const args = [];
        if (!isOp(")")) {
          do {
            args.push(concat());
          } while (isOp(",") && ++p);
        }
        if (peek()?.t === "cmp" && peek().v === "=" && args.at(-1).k === "var") throw new ExprError(`Inside a formula, give ${t.v} its values in order, without their names: ${t.v}(value) in place of ${t.v}(${args.at(-1).name} = value)`);
        expect(")");
        return field({ k: "call", name: t.v, args });
      }
      if (isOp(".")) {
        p++;
        const pr = toks[p++];
        if (!pr || pr.t !== "id") throw new ExprError(`Expected a property name after "${t.v}."`);
        return field({ k: "prop", obj: t.v, prop: pr.v });
      }
      return field({ k: "var", name: t.v });
    }
    if (t.t === "op" && t.v === "(") {
      const e = concat();
      expect(")");
      return field(e);
    }
    if (t.t === "op" && t.v === "[") {
      const items = [];
      if (!isOp("]")) {
        do {
          items.push(concat());
        } while (isOp(",") && ++p);
      }
      expect("]");
      return field({ k: "list", items });
    }
    throw new ExprError(`Unexpected "${t.v}"`);
  }
  function field(e) {
    for (; ; ) {
      if (isOp(".")) {
        p++;
        const pr = toks[p++];
        if (!pr || pr.t !== "id") throw new ExprError('Expected a field name after "."');
        e = { k: "field", e, name: pr.v };
      } else if (isOp("[")) {
        p++;
        if (isOp("]")) throw new ExprError("Put a position inside [ ], like songs[0] (0 is the first)");
        const i = concat();
        if (peek()?.t === "cmp") throw new ExprError("Put a position inside [ ], like songs[0], not a comparison");
        if (!isOp("]")) throw new ExprError("A [ needs a ] to close it, like songs[0]");
        p++;
        e = { k: "index", e, i };
      } else return e;
    }
  }
  const ast = concat();
  if (p < toks.length && isOp("]")) throw new ExprError("A ] needs a [ before it, like songs[0]");
  if (p < toks.length) throw new ExprError(toks[p].t === "cmp" ? "Comparisons like " + toks[p].v + " only work inside if(...)" : `Unexpected "${toks[p].v}"`);
  cache.set(src, ast);
  return ast;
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
var FUNCTION_NAMES = () => [...Object.keys(FUNCS), "round", "min", "max", "random", "sum", "average", "today", "time", "minutesBetween", "daysBetween", "daysAgo", "addDays", "weekday", "asMoney", "asDate", "if"];
function strPieces(t) {
  if (!/[{}]/.test(t)) return [["str", t]];
  const out = [];
  let buf = "", i = 0;
  while (i < t.length) {
    const ch = t[i];
    if ((ch === "{" || ch === "}") && t[i + 1] === ch) {
      buf += ch + ch;
      i += 2;
      continue;
    }
    if (ch === "{") {
      const after = afterBrace(t, i), end = after < 0 ? t.indexOf("}", i + 1) : after - 1;
      if (end < 0) {
        buf += t.slice(i);
        break;
      }
      if (buf) out.push(["str", buf]);
      buf = "";
      out.push(["op", "{"], ...highlight(t.slice(i + 1, end)), ["op", "}"]);
      i = end + 1;
      continue;
    }
    buf += ch;
    i++;
  }
  if (buf) out.push(["str", buf]);
  return out;
}
function textEnd(src, i) {
  let j = i + 1;
  while (j < src.length && !QUOTES.has(src[j])) {
    if ((src[j] === "{" || src[j] === "}") && src[j + 1] === src[j]) j += 2;
    else if (src[j] === "{") {
      j = afterBrace(src, j);
      if (j < 0) return -1;
    } else j++;
  }
  return j < src.length ? j + 1 : -1;
}
function highlight(src) {
  const out = [];
  const re = /("[^"“”]*["“”]?|[“”][^"“”]*["“”]?)|(\d+(?:\.\d+)?)|([A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?)|(==|!=|<=|>=|[&+\-*/%=<>≠≤≥(),[\]])|(\s+|.)/gu;
  let m;
  while (m = re.exec(src)) {
    if (m[1] !== void 0) {
      const end = textEnd(src, m.index);
      out.push(...strPieces(end < 0 ? m[1] : src.slice(m.index, end)));
      if (end > 0) re.lastIndex = end;
    } else if (m[2] !== void 0) out.push(["num", m[2]]);
    else if (m[3] !== void 0) out.push([/^\s*\(/.test(src.slice(re.lastIndex)) ? "fn" : m[3] === "true" || m[3] === "false" ? "num" : m[3] === "and" || m[3] === "or" ? "op" : "name", m[3]]);
    else if (m[4] !== void 0) out.push(["op", m[4]]);
    else out.push(["plain", m[5]]);
  }
  return out;
}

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
var behaviourOf = (obj2, id2) => (obj2?.behaviours || []).find((b) => b.id === id2) || null;
var hasSides = (obj2) => obj2?.kind === "container" && !!behaviourOf(obj2, "flips");
var copyValues = (obj2) => (obj2?.behaviours || []).flatMap((b) => (BEHAVIOURS[b.id]?.ofCopy || []).filter((v) => v.suits.includes(obj2.kind)).map((v) => ({ ...v, key: `${BEHAVIOURS[b.id].name}.${v.name}` })));
var COPY_KEYS = BEHAVIOUR_LIST.flatMap((b) => (b.ofCopy || []).map((v) => `${b.name}.${v.name}`));
var behaviourNames = (obj2) => (obj2?.behaviours || []).map((b) => BEHAVIOURS[b.id]?.name).filter(Boolean);
var BEHAVIOUR_VALUES = Object.fromEntries(BEHAVIOUR_LIST.map((b) => [b.name, b.gives]));
var startValues = (b) => ({ enabled: true, ...BEHAVIOURS[b.id]?.starts?.(b) });
var isWhole = (s, v) => Number.isInteger(v) && v >= s.min && v <= s.max;
function cleanBehaviours(obj2) {
  cleanList(obj2);
  const own = copyValues(obj2).map((v) => v.key);
  for (const i of obj2.instances || []) for (const k of COPY_KEYS) if (k in i && (!own.includes(k) || typeof i[k] !== "string")) delete i[k];
}
function cleanList(obj2) {
  if (obj2.behaviours === void 0) return;
  const out = [];
  for (const b of Array.isArray(obj2.behaviours) ? obj2.behaviours : []) {
    const def = Object.hasOwn(BEHAVIOURS, b?.id) ? BEHAVIOURS[b.id] : null;
    if (!def || !def.suits.includes(obj2.kind) || out.some((x) => x.id === b.id)) continue;
    const good = (s, v) => s.type === "yesno" ? typeof v === "boolean" : s.type === "choice" ? s.options.some(([o]) => o === v) : s.type === "number" ? isWhole(s, v) : typeof v === "string";
    out.push({ id: b.id, ...Object.fromEntries(def.settings.map((s) => [s.name, good(s, b[s.name]) ? b[s.name] : s.default])) });
  }
  if (out.length) obj2.behaviours = out;
  else delete obj2.behaviours;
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
function cleanChoices(values) {
  return [...new Set((Array.isArray(values) ? values : []).filter((v) => typeof v === "string" && v.length && v.length <= MAX_TEXT))].slice(0, 30);
}
function cleanMessages(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const names = (v) => messageNames(Array.isArray(v) ? v.join(",") : typeof v === "string" ? v : "");
  const sends = names(raw.sends), listens = names(raw.listens);
  const choices = Object.fromEntries([.../* @__PURE__ */ new Set([...sends, ...listens])].flatMap((n) => {
    const list = cleanChoices(Object.hasOwn(raw.choices || {}, n) ? raw.choices[n] : []);
    return list.length ? [[n, list]] : [];
  }));
  return { sends, listens, choices };
}
function hasWebPageConflict(project) {
  return project.groups?.some((g) => g.name === "WebPage") || project.screens?.some((s) => s.objects?.some((o) => o.name === "WebPage"));
}
function messageFacts(project) {
  const messages = !hasWebPageConflict(project) && cleanMessages(project.webPage);
  return messages ? { messages } : {};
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
var RETURN = "setReturn";
var uid = (prefix = "") => prefix + Math.random().toString(36).slice(2, 8);
function newEvent(extra = {}) {
  return { id: uid("e"), else: false, conds: [], actions: [], children: [], ...extra };
}
function* allEvents(events) {
  for (const ev of events || []) {
    yield ev;
    yield* allEvents(ev.children);
  }
}

// ../event-core/shared.js
var allScreensEvents = (project) => project?.allScreens?.events || [];
function objectNames(project) {
  return /* @__PURE__ */ new Set([
    ...(project.screens || []).flatMap((s) => (s.objects || []).map((o) => o.name)),
    ...(project.groups || []).map((g) => g.name)
  ]);
}

// ../event-core/functions.js
var functionsOf = (project) => project?.functions || [];
var findFunction = (project, name) => functionsOf(project).find((f) => f.name === name);
var givesValue = (fn) => [...allEvents(fn?.events)].some((ev) => (ev.actions || []).some((a) => a.type === RETURN));

// ../event-core/values.js
function parseValue(s) {
  const t = String(s).trim();
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : String(s);
}
function fieldValue(type, v) {
  if (type === "list") {
    if (Array.isArray(v)) return { value: [...v] };
    const t2 = String(v ?? "").trim();
    if (t2 === "") return { value: [] };
    if (t2.startsWith("[") && t2.endsWith("]")) {
      try {
        const arr = JSON.parse(t2);
        if (Array.isArray(arr)) return { value: arr };
      } catch {
      }
    }
    return { value: t2.split(",").map((s) => s.trim()).filter(Boolean).map(parseValue) };
  }
  if (type !== "number") return { value: typeof v === "string" ? v : v == null ? "" : String(v) };
  if (typeof v === "number") return { value: v };
  const t = String(v ?? "").trim();
  if (t === "") return { value: null };
  const n = Number(t);
  return Number.isFinite(n) ? { value: n } : { error: `"${v}" isn't a number` };
}

// ../event-core/runtime.js
var NOT_SYSTEM = Symbol("not a system name");

// src/core/catalog.js
var OBJECT_KINDS = COMPONENTS;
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
var joinedOne = (type) => Object.hasOwn(JOINED, type) ? JOINED[type] : null;
function itemNow(item) {
  const old = joinedOne(item?.type);
  if (!old) return item;
  const { type, ...rest } = item, extra = Object.fromEntries(Object.entries(rest).filter(([k]) => !old.params.some((p) => p.name === k)));
  return { type: old.now, ...old.change(rest), ...extra };
}
function joinActions(project) {
  const walk = (events) => {
    for (const ev of events || []) {
      if (Array.isArray(ev.actions)) ev.actions = ev.actions.map(itemNow);
      walk(ev.children);
    }
  };
  for (const s of [...project.screens || [], project.allScreens, ...project.functions || []]) walk(s?.events);
}
var CHANGES_ROWS = new Set(["tableAdd", "tableSet", "tableAddTo", "tableRemove", "tableRemoveWhere", "tableClear", "pasteAnswer", "importPictures", "importCsv", "importData", "importAnswers"].map((id2) => ACTIONS[id2]));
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

// ../shared/app-size.js
var SIZES = { web: { w: 800, h: 600 }, wide: { w: 1200, h: 720 }, phone: { w: 390, h: 700 } };
var MOST_SPACE = 400;
var fitOf = (value) => Number.isInteger(value) && value >= 0 ? Math.min(MOST_SPACE, value) : void 0;

// src/core/cards.js
var FROM_ROW = { picture: "image", colour: "color", on: "on", value: "value", max: "max", hidden: "visible" };
var HAS = { picture: ["image"], colour: ["text", "button", "shape", "container", "progress"], on: ["toggle"], value: ["progress", "slider", "dropdown"], max: ["progress"] };
var rowProps = (kind) => Object.keys(FROM_ROW).filter((k) => k === "hidden" || HAS[k].includes(kind));
function eachBrace(text, plain, formula) {
  const t = String(text);
  let out = "";
  for (let i = 0; i < t.length; ) {
    if ((t[i] === "{" || t[i] === "}") && t[i + 1] === t[i]) {
      out += plain(t[i] + t[i]);
      i += 2;
      continue;
    }
    const end = t[i] === "{" ? afterBrace(t, i) : -1;
    if (end < 0) {
      out += t[i++];
      continue;
    }
    out += formula(t.slice(i + 1, end - 1));
    i = end;
  }
  return out;
}
var rewriteWords = (text, fn) => eachBrace(text, (two2) => two2, (src) => `{${fn(src)}}`);
var all = (screen) => (screen?.objects || []).flatMap((o) => (o.instances || []).map((inst) => ({ o, inst })));
function cardsOf(screen, inst) {
  const byId = new Map(all(screen).map((x) => [x.inst.id, x]));
  for (let at = byId.get(inst?.parent), n = 0; at && n < 50; at = byId.get(at.inst.parent), n++) if (at.o.kind === "repeater") return at;
  return null;
}
var onCard = (screen, o) => !!o?.instances?.some((i) => i.parent) && o.instances.some((i) => cardsOf(screen, i));
var FOOT = 12;
function cardWidth(p) {
  const cols = p.layout === "stack" ? 1 : Math.max(1, Math.min(4, Number(p.cols) || 2));
  return Math.floor(((Number(p.w) || 0) - 18 - (cols - 1) * 10) / cols) - 2;
}
function placeOnCard(screen, cards, inst, { x = true, y = true } = {}) {
  const others = all(screen).map((a) => a.inst).filter((i) => i !== inst && i.parent === cards.id);
  if (x) inst.x = FOOT;
  if (y) inst.y = others.reduce((m, i) => Math.max(m, (Number(i.y) || 0) + (Number(i.h) || 0)), 4) + 8;
  inst.w = Math.max(24, Math.min(inst.w, cardWidth(cards) - inst.x - FOOT));
}
var hasWords = (kind) => typeof COMPONENTS[kind]?.props.text === "string" && ["text", "button", "shape", "input", "toggle"].includes(kind);
function eachCardFormula(screen, fn, only = () => true) {
  for (const { o, inst } of all(screen)) {
    if (!inst.parent) continue;
    const cards = cardsOf(screen, inst);
    if (!cards || !only(cards.inst)) continue;
    if (hasWords(o.kind) && inst.text) inst.text = rewriteWords(inst.text, (src) => fn(src, o));
    for (const k of Object.keys(inst.fromRow || {})) inst.fromRow[k] = fn(inst.fromRow[k], o);
  }
}
function cleanCards(screen) {
  for (const { o, inst } of all(screen)) {
    if (inst.fromRow === void 0) continue;
    const keep = isRecord(inst.fromRow) ? Object.entries(inst.fromRow).filter(([k, v]) => rowProps(o.kind).includes(k) && typeof v === "string" && v.trim()) : [];
    if (keep.length) inst.fromRow = Object.fromEntries(keep);
    else delete inst.fromRow;
  }
}

// src/core/code-parts.js
var LANGS = {
  python: { name: "Python", start: (n) => `def ${n}(number):
    return number * 2
`, first: (n, p) => `def ${n}(${p}):` },
  javascript: { name: "JavaScript", start: (n) => `function ${n}(number) {
  return number * 2;
}
`, first: (n, p) => `function ${n}(${p}) {` }
};
var CODE_VALUES = ["result", "problem", "printed"];
var MAX_CODE = 1e5;
var codesOf = (project) => project?.codes || [];
function pieces(src, from) {
  const out = [];
  let depth = 0, quote = "", start = from;
  for (let i = from; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) {
      if (!depth) {
        out.push(src.slice(start, i));
        return out.map((x) => x.trim()).filter(Boolean);
      }
      depth--;
    } else if (c === "," && !depth) {
      out.push(src.slice(start, i));
      start = i + 1;
    }
  }
  return null;
}
var heads = (name, lang) => lang === "python" ? [new RegExp(`^(?:async[ \\t]+)?def[ \\t]+${name}[ \\t]*\\(`, "m")] : [new RegExp(`^(?:async\\s+)?function\\s+${name}\\s*\\(`, "m"), new RegExp(`^(?:const|let|var)\\s+${name}\\s*=\\s*(?:async\\s*)?(?:function\\s*\\w*\\s*)?\\(`, "m")];
function signature({ name, lang, code }) {
  const src = String(code ?? ""), none = (problem) => ({ params: [], optional: [], problem });
  const m = heads(name, lang).map((re) => re.exec(src)).find(Boolean);
  if (!m) return none(`The code needs a function called ${name}, starting ${LANGS[lang].first(name, "")}`);
  const list = pieces(src, m.index + m[0].length);
  if (!list) return none(`The brackets after ${name} never close`);
  const params = [], optional = [];
  for (const p of list) {
    const x = p.replace(/\s*(?:#|\/\/).*$/gm, "").trim(), at = x.match(/^([A-Za-z_]\w*)\s*(?::[^=]*)?(=.*)?$/s);
    if (!x) continue;
    if (!at) return none(`${name} can only be given plain names, like ${LANGS[lang].first(name, "stock, weeks")}`);
    if (params.includes(at[1])) return none(`${name} is given ${at[1]} twice`);
    params.push(at[1]);
    if (at[2]) optional.push(at[1]);
  }
  return { params, optional };
}
var codeWords = (project) => codesOf(project).flatMap((c) => c.code.match(/[A-Za-z_]\w*/g) || []);
function cleanCodes(p) {
  if (p.codes === void 0) return;
  const seen = new Set((p.functions || []).map((f) => f?.name));
  p.codes = (Array.isArray(p.codes) ? p.codes : []).filter((c) => c && typeof c === "object" && /^[A-Za-z_]\w*$/.test(c.name) && Object.hasOwn(LANGS, c.lang) && !seen.has(c.name) && seen.add(c.name)).map((c) => ({ id: String(c.id || uid("c")), name: c.name, lang: c.lang, code: String(c.code ?? "").replace(/\r\n?/g, "\n").slice(0, MAX_CODE) }));
  if (!p.codes.length) delete p.codes;
}

// src/core/rename.js
var wholeAppSheets = (project) => [allScreensEvents(project), ...functionsOf(project).map((f) => f.events)];
var sheets = (project) => {
  const all2 = objectNames(project);
  return [
    ...project.screens.map((s) => ({ events: s.events, objects: new Set(s.objects.map((o) => o.name)) })),
    ...wholeAppSheets(project).map((events) => ({ events, objects: all2 }))
  ];
};
var RESERVED2 = /* @__PURE__ */ new Set([...FUNCTION_NAMES(), ...LOOP_WORDS, "Pictures", "Sounds", "Screen", "true", "false", "and", "or", "not"]);
function rewrite(src, fn) {
  return highlight(String(src ?? "")).map(([k, t]) => k === "name" ? fn(t) : t).join("");
}
function eachItem(events, cb) {
  for (const ev of events || []) {
    for (const c of ev.conds || []) cb(c, CONDITIONS[c.type]);
    for (const a of ev.actions || []) cb(a, ACTIONS[a.type]);
    eachItem(ev.children, cb);
  }
}
var exprParams = (entry) => (entry?.params || []).filter((p) => p.type === "expr");
function eachExpr(item, entry, fn) {
  for (const p of exprParams(entry)) item[p.name] = fn(item[p.name]);
  for (const p of (entry?.params || []).filter((x) => ["fields", "args"].includes(x.type))) {
    const vals = item[p.name] || {};
    for (const k of Object.keys(vals)) vals[k] = fn(vals[k]);
  }
}
var eachCard = (screens, fix, only) => {
  for (const s of screens) {
    const names = new Set(s.objects.map((o) => o.name));
    eachCardFormula(s, (src) => fix(src, names), only);
  }
};
function renameVariable(project, from, to) {
  const v = project.variables.find((x) => x.name === from);
  if (!v) return;
  v.name = to;
  eachCard(project.screens, (src, objects) => rewrite(src, (t) => t === from ? to : t.startsWith(from + ".") && !objects.has(from) ? to + t.slice(from.length) : t));
  for (const t of project.variables) for (const f of t.table?.fields || []) if (f.type === "link" && f.to === from) f.to = to;
  for (const s of project.screens) for (const o of s.objects) for (const i of o.instances) if (i.source === from) i.source = to;
  for (const { events, objects } of sheets(project)) {
    eachItem(events, (item, entry) => {
      for (const p of entry?.params || []) if (["variable", "list", "table"].includes(p.type) && item[p.name] === from) item[p.name] = to;
      if (item.type === "exportXlsx" && /^"[^"{}]*"$/.test(item.tables)) item.tables = `"${item.tables.slice(1, -1).split(",").map((n) => n.trim() === from ? n.replace(from, to) : n).join(",")}"`;
      eachExpr(item, entry, (src) => rewrite(src, (t) => t === from ? to : t.startsWith(from + ".") && !objects.has(from) ? to + t.slice(from.length) : t));
    });
  }
}
function renameTarget(screens, from, to) {
  for (const s of screens) for (const o of s.objects) for (const b of o.behaviours || []) for (const set of BEHAVIOURS[b.id]?.settings || []) if (set.type === "target" && b[set.name] === from) b[set.name] = to;
}
function renameObject(screen, from, to, project) {
  const o = screen.objects.find((x) => x.name === from);
  if (!o) return;
  o.name = to;
  eachCard([screen], (src) => rewrite(src, (t) => t.startsWith(from + ".") ? to + t.slice(from.length) : t));
  renameTarget([screen], from, to);
  const fix = (events) => eachItem(events, (item, entry) => {
    for (const p of entry?.params || []) if (p.type === "object" && item[p.name] === from) item[p.name] = to;
    eachExpr(item, entry, (src) => rewrite(src, (t) => t.startsWith(from + ".") ? to + t.slice(from.length) : t));
  });
  fix(screen.events);
  if (project && !project.screens.some((s) => s !== screen && s.objects.some((x) => x.name === from))) {
    wholeAppSheets(project).forEach(fix);
    for (const g of project.groups || []) g.members = g.members.map((m) => m === from ? to : m);
  }
}
function renameParam(project, fnName, from, to) {
  const f = findFunction(project, fnName);
  const i = f ? f.params.indexOf(from) : -1;
  if (i < 0) return;
  f.params[i] = to;
  eachItem(f.events, (item, entry) => eachExpr(item, entry, (src) => rewrite(src, (t) => t === from ? to : t.startsWith(from + ".") ? to + t.slice(from.length) : t)));
  for (const { events } of sheets(project)) {
    eachItem(events, (item) => {
      if (item.type !== "callFunction" || item.fn !== fnName || !item.args || !(from in item.args)) return;
      item.args = Object.fromEntries(Object.entries(item.args).map(([k, v]) => [k === from ? to : k, v]));
    });
  }
}

// src/core/count-from-0.js
var POSITIONS_FROM = 2;
var POSITION_PARAMS = { listRemoveAt: "index", listSet: "index", tableSet: "index", tableRemove: "index" };
var QUOTES2 = /* @__PURE__ */ new Set(['"', "\u201C", "\u201D"]);
var INDEX_NAMES = /* @__PURE__ */ new Set(["LoopIndex", "ClickedIndex"]);
function kindOf(n) {
  switch (n.k) {
    case "num":
      return "const";
    case "neg":
      return kindOf(n.e) === "const" ? "const" : "unknown";
    case "call":
      return n.name === "count" ? "one" : "unknown";
    case "var":
      return INDEX_NAMES.has(n.name) ? "auto" : "unknown";
    case "prop":
      return n.prop === "clickedIndex" ? "auto" : "unknown";
    case "bin": {
      const a = kindOf(n.l), b = kindOf(n.r);
      if (n.op === "+" || n.op === "-") {
        if (b === "const") return a;
        if (n.op === "+" && a === "const") return b;
        return "unknown";
      }
      return a === "const" && b === "const" && n.op !== "&" ? "const" : "unknown";
    }
  }
  return "unknown";
}
function positionKind(src) {
  if (!String(src).trim()) return "empty";
  try {
    return kindOf(parse(String(src)));
  } catch (e) {
    if (e instanceof ExprError) return "unknown";
    throw e;
  }
}
function oneLess(src) {
  const lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0], body = src.trim();
  if (/^\d+$/.test(body)) return lead + String(Number(body) - 1) + trail;
  const m = body.match(/^(.*\S)\s*([+-])\s*(\d+)$/s);
  if (m && positionKind(m[1]) !== "unknown") {
    const v = (m[2] === "+" ? 1 : -1) * Number(m[3]) - 1;
    return lead + (v === 0 ? m[1] : `${m[1]} ${v > 0 ? "+" : "-"} ${Math.abs(v)}`) + trail;
  }
  return `${lead}${body} - 1${trail}`;
}
function convertPosition(src, found) {
  const kind = positionKind(src);
  if (kind === "empty") return src;
  if (kind === "auto") return convertExpr(src, found, true);
  if (kind === "const" || kind === "one") return oneLess(src);
  found.check = true;
  return convertExpr(src, found);
}
function stringEnd(src, i) {
  let j = i + 1;
  while (j < src.length && !QUOTES2.has(src[j])) j++;
  return j;
}
function splitArgs(s) {
  const out = [];
  let depth = 0, start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (QUOTES2.has(c)) {
      i = stringEnd(s, i);
      continue;
    }
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (c === "," && depth === 0) {
      out.push(s.slice(start, i));
      start = i + 1;
    }
  }
  out.push(s.slice(start));
  return out;
}
function closing(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (QUOTES2.has(c)) {
      i = stringEnd(src, i);
      continue;
    }
    if (c === "(") depth++;
    else if (c === ")" && --depth === 0) return i;
  }
  return -1;
}
function convertExpr(src, found = {}, asPosition = false) {
  src = String(src ?? "");
  let out = "", i = 0;
  while (i < src.length) {
    const c = src[i];
    if (QUOTES2.has(c)) {
      const end = stringEnd(src, i);
      out += c + convertText(src.slice(i + 1, end), found) + (src[end] ?? "");
      i = end + 1;
      continue;
    }
    if (/[A-Za-z_]/.test(c) && !/[A-Za-z0-9_.]/.test(src[i - 1] || "")) {
      let j = i;
      while (/[A-Za-z0-9_]/.test(src[j] || "")) j++;
      const name = src.slice(i, j);
      let k = j;
      while (/\s/.test(src[k] || "")) k++;
      if (name === "item" && src[k] === "(") {
        const end = closing(src, k);
        if (end > 0) {
          const args = splitArgs(src.slice(k + 1, end));
          if (args.length === 2) {
            const list = convertExpr(args[0], found), at = convertPosition(args[1], found);
            out += /^\s*[A-Za-z_][A-Za-z0-9_]*\s*$/.test(list) ? `${list.trim()}[${at.trim()}]` : src.slice(i, k + 1) + list + "," + at + ")";
            i = end + 1;
            continue;
          }
        }
      }
      if (INDEX_NAMES.has(name) && !asPosition) found.check = true;
      if (name === "LoopItem") found.loopItem = true;
      const inner = found.loops?.[found.loops.length - 1];
      out += found.target && (name === "ClickedItem" || name === "ClickedIndex") ? `${found.target}.clicked${name.slice(7)}` : inner && name === "LoopItem" ? inner : inner && name === "LoopIndex" ? "index" : name;
      i = j;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}
function convertText(t, found) {
  let out = "", i = 0;
  while (i < t.length) {
    const ch = t[i];
    if ((ch === "{" || ch === "}") && t[i + 1] === ch) {
      out += ch + ch;
      i += 2;
      continue;
    }
    if (ch === "{") {
      const end = t.indexOf("}", i + 1);
      if (end < 0) {
        out += t.slice(i);
        break;
      }
      out += "{" + convertExpr(t.slice(i + 1, end), found) + "}";
      i = end + 1;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}
function convertItem(item, entry, loops, target) {
  const loop = loops[loops.length - 1] === "index" ? "repeat" : loops.length ? "each" : null;
  const found = { target, loops };
  for (const p of entry?.params || []) {
    if (p.type === "expr" && typeof item[p.name] === "string") {
      item[p.name] = POSITION_PARAMS[item.type] === p.name ? convertPosition(item[p.name], found) : convertExpr(item[p.name], found);
    } else if ((p.type === "fields" || p.type === "args") && item[p.name]) {
      for (const k of Object.keys(item[p.name])) item[p.name][k] = convertExpr(item[p.name][k], found);
    }
  }
  if (found.check || found.loopItem && loop === "repeat") item.positionCheck = true;
}
var loopWord = (c) => c.type === "forEachRow" ? "row" : CONDITIONS[c.type]?.loop === "each" ? "item" : "index";
function convertEvents(events, loops = [], target = null) {
  for (const ev of events || []) {
    let here = loops, clicked = target;
    for (const c of ev.conds || []) {
      if (CONDITIONS[c.type]?.loop) here = [...loops, loopWord(c)];
      if (c.type === "onItemClicked" && c.target) clicked = c.target;
    }
    for (const c of ev.conds || []) convertItem(c, CONDITIONS[c.type], here, clicked);
    for (const a of ev.actions || []) convertItem(a, ACTIONS[a.type], here, clicked);
    convertEvents(ev.children, here, clicked);
  }
}
function countFromZero(p) {
  if ((Number(p.version) || 1) >= POSITIONS_FROM) return p;
  freeLoopWords(p);
  for (const s of p.screens || []) convertEvents(s.events);
  convertEvents(p.allScreens?.events);
  for (const f of p.functions || []) convertEvents(f.events);
  p.version = POSITIONS_FROM;
  return p;
}
function freeLoopWords(p) {
  const taken = () => /* @__PURE__ */ new Set([
    ...(p.variables || []).map((v) => v.name),
    ...(p.screens || []).flatMap((s) => (s.objects || []).map((o) => o.name)),
    ...(p.functions || []).flatMap((f) => [f.name, ...f.params || []])
  ]);
  const fresh = (w) => {
    const t = taken();
    let n = 2;
    while (t.has(w + n)) n++;
    return w + n;
  };
  for (const w of LOOP_WORDS) {
    if ((p.variables || []).some((v) => v.name === w)) renameVariable(p, w, fresh(w));
    for (const s of p.screens || []) if ((s.objects || []).some((o) => o.name === w)) renameObject(s, w, fresh(w), p);
    for (const f of p.functions || []) if ((f.params || []).includes(w)) renameParam(p, f.name, w, fresh(w));
  }
}

// src/core/ready-made-files.js
var READY_MADE_FILES = typeof __AB_OWN_PARTS__ !== "undefined" && __AB_OWN_PARTS__ ? globalThis.__AB_READY_MADE__ || {} : {
  "number-line": {
    "0.10.0": {
      "title": "Number line",
      "description": "Move a point along a line you set up.",
      "face": {
        "version": "0.10.0",
        "label": "Number line",
        "hint": "Move a point along a line you set up.",
        "file": "dist/number-line.html",
        "marker": "__WP_NUMBER_LINE_CONFIG__",
        "objectName": "Line",
        "size": {
          "width": 366,
          "height": 240
        },
        "settings": [
          {
            "name": "min",
            "label": "Smallest number",
            "type": "number",
            "default": -10,
            "min": -1e6,
            "max": 1e6
          },
          {
            "name": "max",
            "label": "Largest number",
            "type": "number",
            "default": 10,
            "min": -1e6,
            "max": 1e6,
            "moreThan": "min"
          },
          {
            "name": "step",
            "label": "Step",
            "type": "number",
            "default": 1,
            "above": 0,
            "max": 1e6
          },
          {
            "name": "value",
            "label": "Starts at",
            "type": "number",
            "default": 0,
            "min": -1e6,
            "max": 1e6
          },
          {
            "name": "label",
            "label": "Name of the moving point",
            "type": "text",
            "maxLength": 80,
            "default": "P"
          },
          {
            "name": "points",
            "label": "Fixed points",
            "type": "list",
            "itemLabel": "point",
            "min": 0,
            "max": 8,
            "default": [],
            "fields": [
              {
                "name": "label",
                "label": "Name",
                "type": "text",
                "maxLength": 80,
                "default": "A"
              },
              {
                "name": "value",
                "label": "At",
                "type": "number",
                "default": 0,
                "min": -1e6,
                "max": 1e6
              }
            ]
          }
        ],
        "sends": [
          {
            "name": "value",
            "type": "number",
            "atStart": true,
            "when": "The point moves",
            "help": "Where the moving point is."
          }
        ],
        "actions": [
          {
            "name": "set_value",
            "type": "number",
            "example": 1,
            "does": "Move the point",
            "help": "Goes to the nearest step on the line."
          }
        ],
        "example": {
          "min": -6,
          "max": 4,
          "step": 1,
          "value": 1,
          "label": "P",
          "points": [
            {
              "label": "A",
              "value": -4
            },
            {
              "label": "B",
              "value": -1
            }
          ]
        }
      },
      "html": '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Number line</title><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'none\'; base-uri \'none\'; form-action \'none\'"><style>body{margin:8px;font:16px system-ui}main{max-width:100%}</style></head><body><main></main><script type="application/json" id="number-line-config">__WP_NUMBER_LINE_CONFIG__<\/script><script>(()=>{function y(){if(customElements.get("wp-number-line"))return;let t=(a,e)=>a==null||a===""||!Number.isFinite(Number(a))?e:Number(a),o=a=>Number(a.toPrecision(12));class u extends HTMLElement{static observedAttributes=["min","max","step","value","label"];#n=[];#e;#t;#i;#a;#o;constructor(){super();let e=this.attachShadow({mode:"open"});e.innerHTML=`<style>\n        :host{display:block;color:#172235;font:16px system-ui;min-width:0}\n        .panel{box-sizing:border-box;background:#fff;border:1px solid #cad2df;border-radius:8px;padding:12px 18px}\n        .axis{position:relative;height:84px;margin:10px 8px 0}\n        .line{position:absolute;top:37px;height:2px;background:#64748b;left:0;right:0}\n        .tick{position:absolute;top:32px;width:1px;height:12px;background:#64748b}\n        .tick span{position:absolute;top:15px;transform:translateX(-50%);font-size:12px;font-variant-numeric:tabular-nums}\n        .point{position:absolute;top:30px;transform:translateX(-50%);width:14px;height:14px;border-radius:50%;background:#475569;border:2px solid white;box-sizing:border-box}\n        .point span{position:absolute;bottom:16px;left:50%;transform:translateX(-50%);font-size:11px;white-space:nowrap;color:#475569}\n        .moving{position:absolute;top:24px;transform:translateX(-50%);width:13px;height:13px;border:2px solid #fff;outline:1px solid #2563eb;background:#2563eb;box-sizing:border-box;rotate:45deg}\n        .control{display:grid;gap:6px}.control label{font-size:14px;font-weight:600}.control input{width:100%;margin:0;accent-color:#2563eb;min-height:30px}\n        output{font-size:14px;font-variant-numeric:tabular-nums}.fixed{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:13px;margin:8px 0 0}.fixed span{overflow-wrap:anywhere}\n      </style><div class="panel"><div class="axis" aria-hidden="true"></div><div class="control"><label for="value"></label><input id="value" type="range"><output for="value"></output></div><div class="fixed" aria-label="Fixed points"></div></div>`,this.#t=e.querySelector(".axis"),this.#i=e.querySelector(".fixed"),this.#e=e.querySelector("input"),this.#a=e.querySelector("output"),this.#o=e.querySelector("label"),this.#e.addEventListener("input",()=>{let n=this.snap(Number(this.#e.value));this.value=n,this.dispatchEvent(new CustomEvent("value-change",{detail:{value:n},bubbles:!0,composed:!0}))})}get min(){return t(this.getAttribute("min"),-10)}set min(e){this.setAttribute("min",String(e))}get max(){let e=t(this.getAttribute("max"),10);return e>this.min?e:this.min+20}set max(e){this.setAttribute("max",String(e))}get step(){let e=t(this.getAttribute("step"),1);return e>0&&e<=this.max-this.min?e:Math.min(1,this.max-this.min)}set step(e){this.setAttribute("step",String(e))}snap(e){let n=Math.floor((this.max-this.min)/this.step+1e-9);return o(this.min+Math.max(0,Math.min(n,Math.round((t(e,0)-this.min)/this.step)))*this.step)}get value(){return this.snap(t(this.getAttribute("value"),0))}set value(e){this.setAttribute("value",String(this.snap(e)))}get points(){return this.#n.map(e=>({...e}))}set points(e){this.#n=Array.isArray(e)?e.filter(n=>n&&typeof n.label=="string"&&typeof n.value=="number"&&Number.isFinite(n.value)).slice(0,8).map(n=>({label:n.label.slice(0,80),value:n.value})):[],this.render()}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}render(){let e=this.min,n=this.max,s=this.step,c=this.value,r=this.getAttribute("label")||"Movable point";this.#o.textContent=r,this.#e.min=e,this.#e.max=n,this.#e.step=s,this.#e.value=c,this.#a.textContent=`${r}: ${c}`;let b=i=>`${100*(i-e)/(n-e)}%`,p=(i,l,f)=>{let d=document.createElement("div");if(d.className=i,l!=null&&(d.style.left=b(l)),f!=null){let w=document.createElement("span");w.textContent=f,d.append(w)}return d};this.#t.replaceChildren(p("line"));let m=Math.floor((n-e)/s+1e-9),A=Math.max(1,Math.ceil(m/4));for(let i=0;i<m;i+=A){let l=o(e+i*s);i&&(n-l)/(n-e)<.15||this.#t.append(p("tick",l,l))}this.#t.append(p("tick",n,n)),this.#i.replaceChildren();let v=this.#n.filter(i=>i.value>=e&&i.value<=n);for(let i of v){let l=i.label.length<=4&&v.every(d=>d===i||Math.abs(d.value-i.value)/(n-e)>.12);this.#t.append(p("point",i.value,l?i.label:null));let f=document.createElement("span");f.textContent=`${i.label}: ${i.value}`,this.#i.append(f)}this.#t.append(p("moving",c))}}customElements.define("wp-number-line",u)}function g(t){if(typeof t=="number")return Number.isFinite(t)?t:void 0;if(typeof t=="boolean")return t;if(typeof t=="string")return t.length<=1e3?t:void 0}function M(t,{properties:o={},actions:u={},events:a={}},e){let n=new AbortController;for(let[s,c]of Object.entries(a))t.addEventListener(s,r=>{for(let[b,p]of Object.entries(c(r.detail)||{})){let m=g(p);m!==void 0&&e(b,m)}},{signal:n.signal});return{receive(s,c){let r=g(c);r!==void 0&&(Object.hasOwn(o,s)&&o[s](t,r),Object.hasOwn(u,s)&&u[s](t,r))},disconnect(){n.abort()}}}function E(t,o){let u=M(t,o,(e,n)=>{parent!==window&&parent.postMessage({name:e,value:n},"*")}),a=e=>{e.source===parent&&parent!==window&&e.data&&typeof e.data=="object"&&u.receive(e.data.name,e.data.value)};return window.addEventListener("message",a),()=>{u.disconnect(),window.removeEventListener("message",a)}}y();var x=JSON.parse(document.getElementById("number-line-config").textContent),h=document.createElement("wp-number-line");for(let t of["min","max","step","value","label"])x[t]!=null&&h.setAttribute(t,String(x[t]));h.points=x.points;E(h,{actions:{set_value(t,o){typeof o=="number"&&(t.value=o,t.dispatchEvent(new CustomEvent("value-reported",{detail:{value:t.value}})))}},events:{"value-change":t=>({value:t.value}),"value-reported":t=>({value:t.value})}});document.querySelector("main").append(h);h.dispatchEvent(new CustomEvent("value-reported",{detail:{value:h.value}}));})();\n<\/script></body></html>'
    }
  },
  "probability-trials": {
    "0.10.0": {
      "title": "Probability trials",
      "description": "Run many trials and compare the results.",
      "face": {
        "version": "0.10.0",
        "label": "Probability trials",
        "hint": "Run many trials and compare the results.",
        "file": "dist/probability-trials.html",
        "marker": "__WP_PROBABILITY_CONFIG__",
        "objectName": "Trials",
        "size": {
          "width": 480,
          "height": 650
        },
        "settings": [
          {
            "name": "outcomes",
            "label": "Outcomes",
            "type": "list",
            "itemLabel": "outcome",
            "min": 2,
            "max": 12,
            "default": [
              {
                "label": "Heads",
                "counts": true
              },
              {
                "label": "Tails",
                "counts": false
              }
            ],
            "help": "All equally likely. Tick the ones that count as event A.",
            "fields": [
              {
                "name": "label",
                "label": "Outcome",
                "type": "text",
                "maxLength": 40,
                "unique": true,
                "default": "New"
              },
              {
                "name": "counts",
                "label": "In event A",
                "type": "yesno",
                "default": false
              }
            ]
          },
          {
            "name": "locked",
            "label": "Keep event A fixed",
            "type": "yesno",
            "default": false,
            "help": "People can run trials but not change which outcomes count."
          }
        ],
        "sends": [
          {
            "name": "trials",
            "type": "number",
            "atStart": true,
            "when": "Trials run or reset",
            "help": "How many trials so far."
          },
          {
            "name": "successes",
            "type": "number",
            "atStart": true,
            "when": "Trials run or reset",
            "help": "How many times event A happened."
          },
          {
            "name": "probability",
            "type": "number",
            "atStart": true,
            "when": "Trials run or reset",
            "help": "The theoretical probability of event A, from 0 to 1."
          },
          {
            "name": "frequency",
            "type": "number",
            "atStart": true,
            "when": "Trials run or reset, after the other three",
            "help": "The relative frequency so far, from 0 to 1. It is -1 before any trials."
          }
        ],
        "actions": [
          {
            "name": "run",
            "type": "number",
            "whole": true,
            "min": 1,
            "max": 1e3,
            "example": 10,
            "does": "Run some trials",
            "help": "From 1 to 1,000 at a time."
          },
          {
            "name": "reset",
            "type": "true",
            "example": true,
            "does": "Start again",
            "help": "Send true."
          }
        ],
        "example": {
          "outcomes": [
            {
              "label": "1",
              "counts": false
            },
            {
              "label": "2",
              "counts": true
            },
            {
              "label": "3",
              "counts": false
            },
            {
              "label": "4",
              "counts": true
            },
            {
              "label": "5",
              "counts": false
            },
            {
              "label": "6",
              "counts": true
            }
          ],
          "locked": false
        }
      },
      "html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Probability trials</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><style>body{margin:8px;font:16px system-ui}main{max-width:100%}</style></head><body><main></main><script type="application/json" id="probability-config">__WP_PROBABILITY_CONFIG__<\/script><script>(()=>{function w(e){return function(){e|=0,e=e+1831565813|0;let s=Math.imul(e^e>>>15,1|e);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function g({outcomes:e=["1","2","3","4","5","6"],target:s=["6"],seed:r=null}={}){if(!Array.isArray(e)||e.length<2||e.length>12||e.some(n=>typeof n!="string"||!n.trim()||n.length>40)||new Set(e).size!==e.length)throw new Error("Use 2\\u201312 distinct outcome labels.");if(!Array.isArray(s)||s.some(n=>!e.includes(n)))throw new Error("Choose target outcomes from the sample space.");if(r!==null&&!Number.isSafeInteger(r))throw new Error("Seed must be an integer.");let t=e.slice(),i=new Set(s),o,c,a,l;function d(){o=Array(t.length).fill(0),c=r===null?Math.random:w(r),a=0,l=0}function p(){return{outcomes:t.slice(),target:t.filter(n=>i.has(n)),counts:o.slice(),trials:a,successes:l,probability:i.size/t.length,relativeFrequency:a?l/a:null}}return d(),{state:p,reset:d,setTarget(n){if(!Array.isArray(n)||n.some(h=>!t.includes(h)))throw new Error("Unknown outcome.");let u=new Set(n);u.size===i.size&&[...u].every(h=>i.has(h))||(i=u,d())},run(n){if(!Number.isSafeInteger(n)||n<1||n>1e3||a+n>1e6)throw new Error("Run 1\\u20131000 trials at a time; reset after one million.");for(let u=0;u<n;u++){let h=Math.floor(c()*t.length);o[h]++,i.has(t[h])&&l++}return a+=n,p()}}}function x(){if(customElements.get("wp-probability-trials"))return;class e extends HTMLElement{#t=g();#e;#n;#i;#o;#s;#l=!1;constructor(){super(),this.#e=this.attachShadow({mode:"open"}),this.#e.innerHTML=\`<style>
      :host{display:block;min-width:0;color:#172235;font:15px system-ui}.panel{box-sizing:border-box;background:#fff;border:1px solid #cad2df;border-radius:10px;padding:16px;display:grid;gap:14px}fieldset{border:0;margin:0;padding:0}legend{font-weight:600;margin-bottom:8px} .choices,.buttons{display:flex;flex-wrap:wrap;gap:8px}.choices label{display:flex;gap:6px;align-items:center;padding:7px 12px;border:1px solid #cbd5e1;border-radius:7px;min-height:24px;cursor:pointer}.choices input{accent-color:#2563eb;width:17px;height:17px}button{font:inherit;padding:9px 13px;min-height:40px;border:1px solid #94a3b8;border-radius:7px;background:#f8fafc;color:#172235;cursor:pointer}button:hover{background:#e2e8f0}button:focus-visible,input:focus-visible{outline:3px solid #2563eb;outline-offset:2px}dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:0}dl div{background:#f1f5f9;padding:10px;border-radius:6px}dt{font-size:13px;color:#475569}dd{margin:3px 0 0;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}table{border-collapse:collapse;width:100%;font-size:13px;text-align:left}th,td{padding:5px;border-bottom:1px solid #e2e8f0}td:last-child,th:last-child{text-align:right;font-variant-numeric:tabular-nums}.meter{width:100%;height:10px;border-radius:3px;background:#e2e8f0;overflow:hidden}.bar{height:100%;background:#64748b}.selected .bar{background:#2563eb}.status{font-size:12px;color:#475569;margin:0}
      </style><div class="panel"><fieldset><legend>Choose outcomes for event A</legend><div class="choices"></div></fieldset><dl></dl><div class="buttons"><button data-run="1">Run 1</button><button data-run="10">Run 10</button><button data-run="100">Run 100</button><button data-run="1000">Run 1,000</button><button data-reset>Reset trials</button></div><p class="status" role="status">Trials start at zero.</p><table><thead><tr><th>Outcome</th><th>Observed frequency</th><th>Count</th></tr></thead><tbody></tbody></table></div>\`,this.#n=this.#e.querySelector(".choices"),this.#i=this.#e.querySelector("dl"),this.#o=this.#e.querySelector("tbody"),this.#s=this.#e.querySelector(".status"),this.#e.querySelector(".buttons").addEventListener("click",r=>{let t=r.target.closest("button");t&&(t.hasAttribute("data-reset")?this.reset():this.runTrials(Number(t.dataset.run)))}),this.#n.addEventListener("change",()=>{this.#t.setTarget([...this.#n.querySelectorAll("input:checked")].map(r=>r.value)),this.#r("Event changed. Trials reset."),this.#a()})}connectedCallback(){this.#c(),this.#r("Trials start at zero.")}configure({outcomes:r,target:t,seed:i=null,locked:o=!1}){this.#t=g({outcomes:r,target:t,seed:i}),this.#l=!!o,this.#c(),this.#r("Trials start at zero.")}get state(){return this.#t.state()}runTrials(r){try{this.#t.run(r)}catch(t){return this.#s.textContent=t.message,!1}return this.#r("Added "+r+" trials."),this.#a(),!0}reset(){this.#t.reset(),this.#r("Trials reset."),this.#a()}#a(){this.dispatchEvent(new CustomEvent("trial-change",{bubbles:!0,composed:!0,detail:this.state}))}#c(){this.#n.replaceChildren();let r=this.state;for(let t of r.outcomes){let i=document.createElement("label"),o=document.createElement("input");o.type="checkbox",o.value=t,o.checked=r.target.includes(t),o.disabled=this.#l,i.append(o,document.createTextNode(t)),this.#n.append(i)}}#r(r){let t=this.state;this.#s.textContent=r,this.#i.replaceChildren();let i=o=>\`\${(o*100).toFixed(1)}%\`;for(let[o,c]of[["Theoretical P(A)",\`\${t.target.length}/\${t.outcomes.length} (\${i(t.probability)})\`],["Trials",t.trials.toLocaleString("en")],["Event A occurred",t.successes.toLocaleString("en")],["Relative frequency",t.relativeFrequency===null?"Not yet measured":i(t.relativeFrequency)]]){let a=document.createElement("div"),l=document.createElement("dt"),d=document.createElement("dd");l.textContent=o,d.textContent=c,a.append(l,d),this.#i.append(a)}this.#o.replaceChildren(),t.outcomes.forEach((o,c)=>{let a=document.createElement("tr"),l=document.createElement("th"),d=document.createElement("td"),p=document.createElement("td"),n=document.createElement("div"),u=document.createElement("div");l.scope="row",l.textContent=o+(t.target.includes(o)?" (A)":""),p.textContent=t.counts[c],n.className="meter",n.setAttribute("aria-hidden","true"),u.className="bar",u.style.width=(t.trials?t.counts[c]/t.trials*100:0)+"%",n.append(u),d.append(n),t.target.includes(o)&&(a.className="selected"),a.append(l,d,p),this.#o.append(a)})}}customElements.define("wp-probability-trials",e)}function b(e){if(typeof e=="number")return Number.isFinite(e)?e:void 0;if(typeof e=="boolean")return e;if(typeof e=="string")return e.length<=1e3?e:void 0}function v(e,{properties:s={},actions:r={},events:t={}},i){let o=new AbortController;for(let[c,a]of Object.entries(t))e.addEventListener(c,l=>{for(let[d,p]of Object.entries(a(l.detail)||{})){let n=b(p);n!==void 0&&i(d,n)}},{signal:o.signal});return{receive(c,a){let l=b(a);l!==void 0&&(Object.hasOwn(s,c)&&s[c](e,l),Object.hasOwn(r,c)&&r[c](e,l))},disconnect(){o.abort()}}}function y(e,s){let r=v(e,s,(i,o)=>{parent!==window&&parent.postMessage({name:i,value:o},"*")}),t=i=>{i.source===parent&&parent!==window&&i.data&&typeof i.data=="object"&&r.receive(i.data.name,i.data.value)};return window.addEventListener("message",t),()=>{r.disconnect(),window.removeEventListener("message",t)}}x();var m=JSON.parse(document.getElementById("probability-config").textContent),f=document.createElement("wp-probability-trials"),E=Array.isArray(m.outcomes)&&m.outcomes.every(e=>e&&typeof e=="object");f.configure(E?{...m,outcomes:m.outcomes.map(e=>e.label),target:m.outcomes.filter(e=>e.counts===!0).map(e=>e.label)}:m);y(f,{actions:{reset(e,s){s===!0&&e.reset()},run(e,s){typeof s=="number"&&e.runTrials(s)}},events:{"trial-change":e=>({trials:e.trials,successes:e.successes,probability:e.probability,frequency:e.relativeFrequency??-1})}});document.querySelector("main").append(f);f.dispatchEvent(new CustomEvent("trial-change",{detail:f.state}));})();
<\/script></body></html>`
    }
  },
  "timeline": {
    "0.10.0": {
      "title": "Timeline",
      "description": "Step through events in date order.",
      "face": {
        "version": "0.10.0",
        "label": "Timeline",
        "hint": "Step through events in date order.",
        "file": "dist/timeline.html",
        "marker": "__WP_TIMELINE_CONFIG__",
        "objectName": "Timeline",
        "size": {
          "width": 480,
          "height": 440
        },
        "settings": [
          {
            "name": "events",
            "label": "Events",
            "type": "list",
            "itemLabel": "event",
            "min": 2,
            "max": 12,
            "default": [
              {
                "date": "First date",
                "heading": "First event",
                "detail": "What happened."
              },
              {
                "date": "Second date",
                "heading": "Second event",
                "detail": "What happened next."
              }
            ],
            "help": "Put them in date order. The dates are words, so 300 BCE works.",
            "fields": [
              {
                "name": "date",
                "label": "Date",
                "type": "text",
                "maxLength": 60,
                "default": "Date"
              },
              {
                "name": "heading",
                "label": "Heading",
                "type": "text",
                "maxLength": 120,
                "default": "New event"
              },
              {
                "name": "detail",
                "label": "Detail",
                "type": "text",
                "maxLength": 1200,
                "long": true,
                "default": "What happened."
              }
            ]
          }
        ],
        "sends": [
          {
            "name": "event_index",
            "type": "number",
            "atStart": true,
            "when": "An event is chosen",
            "help": "Which event is showing, counting from 0."
          },
          {
            "name": "event_count",
            "type": "number",
            "atStart": true,
            "when": "An event is chosen, just after event_index",
            "help": "How many events there are."
          }
        ],
        "actions": [
          {
            "name": "set_index",
            "type": "number",
            "whole": true,
            "example": 0,
            "does": "Show an event",
            "help": "Counts from 0. A number with no event is ignored."
          }
        ],
        "example": {
          "events": [
            {
              "date": "300 BCE",
              "heading": "Well built",
              "detail": "A record describes the first public well."
            },
            {
              "date": "120 BCE",
              "heading": "Market opened",
              "detail": "Traders begin selling goods in the town square."
            },
            {
              "date": "80 CE",
              "heading": "Bridge opened",
              "detail": "A bridge connects the town to its neighbours."
            }
          ]
        }
      },
      "html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Timeline</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><style>body{margin:8px;font:16px system-ui}main{max-width:100%}</style></head><body><main></main><script type="application/json" id="timeline-config">__WP_TIMELINE_CONFIG__<\/script><script>(()=>{function g(e={}){if(!Array.isArray(e.events)||e.events.length<2||e.events.length>12)throw new RangeError("Supply 2\\u201312 ordered events");let o=(t,a)=>{if(typeof t!="string"||!t.trim()||t.length>a)throw new TypeError("Invalid timeline text");return t.trim()},i=e.events.map(t=>({date:o(t?.date,60),heading:o(t?.heading,120),detail:o(t?.detail,1200)})),r=0,n=t=>!Number.isInteger(t)||t<0||t>=i.length?!1:(r=t,!0);if(e.index!==void 0&&!n(e.index))throw new RangeError("Invalid initial index");return{select:n,get state(){return{index:r,count:i.length,events:i.map(t=>({...t}))}}}}function p(){customElements.get("wp-timeline")||customElements.define("wp-timeline",class extends HTMLElement{#e;#t=[];constructor(){super(),this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=\`<style>
        :host{display:block;color:#182334;font:inherit;box-sizing:border-box;min-width:0}
        *{box-sizing:border-box} .wrap{border:1px solid #c7d0da;border-radius:12px;padding:14px;background:#fff}
        p{margin:.5em 0;line-height:1.5;overflow-wrap:anywhere}
        .note{font-size:.875em;color:#4b5563;margin-top:0}
        ol{list-style:none;padding:0;margin:12px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:6px}
        button{font:inherit;cursor:pointer;color:inherit;background:#fff;border:1px solid #9baabd;border-radius:7px;min-height:44px;padding:8px;overflow-wrap:anywhere}
        button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
        li button{width:100%;height:100%;text-align:left} li button span{display:block;font-size:.85em}
        button[aria-current=step]{background:#eaf2ff;color:#153e79;border:2px solid #2563eb}
        button:disabled{cursor:default;opacity:.5}
        section{padding:12px;background:#f4f7fa;border-radius:8px;min-height:100px}
        h3{margin:4px 0;font-size:1.15em;overflow-wrap:anywhere}
        .controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-top:12px}
        .controls span{font-size:.85em}
      </style><div class="wrap"><p class="note">Events in chronological order, not to scale.</p><ol aria-label="Timeline events"></ol><section aria-live="polite" aria-atomic="true"><p id="date"></p><h3></h3><p id="detail"></p></section><div class="controls"><button type="button" id="previous">Previous</button><span id="position"></span><button type="button" id="next">Next</button></div></div>\`,this.shadowRoot.querySelector("#previous").addEventListener("click",()=>this.select(this.state.index-1)),this.shadowRoot.querySelector("#next").addEventListener("click",()=>this.select(this.state.index+1))}configure(e){this.#e=g(e);let o=this.shadowRoot.querySelector("ol");this.#t=this.state.events.map((i,r)=>{let n=document.createElement("li"),t=document.createElement("button"),a=document.createElement("span");return t.type="button",a.textContent=i.date,t.append(a,document.createTextNode(i.heading)),t.addEventListener("click",()=>this.select(r)),n.append(t),t}),o.replaceChildren(...this.#t.map(i=>i.parentElement)),this.#n()}get state(){return this.#e?.state}select(e){return this.#e?.select(e)?(this.#n(),this.dispatchEvent(new CustomEvent("timeline-change",{detail:this.state,bubbles:!0,composed:!0})),!0):!1}#n(){let{index:e,count:o,events:i}=this.state,r=i[e],n=this.shadowRoot;this.#t.forEach((t,a)=>a===e?t.setAttribute("aria-current","step"):t.removeAttribute("aria-current")),n.querySelector("#date").textContent=r.date,n.querySelector("h3").textContent=r.heading,n.querySelector("#detail").textContent=r.detail,n.querySelector("#position").textContent=\`Event \${e+1} of \${o}\`,n.querySelector("#previous").disabled=e===0,n.querySelector("#next").disabled=e===o-1}})}function c(e){if(typeof e=="number")return Number.isFinite(e)?e:void 0;if(typeof e=="boolean")return e;if(typeof e=="string")return e.length<=1e3?e:void 0}function x(e,{properties:o={},actions:i={},events:r={}},n){let t=new AbortController;for(let[a,l]of Object.entries(r))e.addEventListener(a,s=>{for(let[h,f]of Object.entries(l(s.detail)||{})){let u=c(f);u!==void 0&&n(h,u)}},{signal:t.signal});return{receive(a,l){let s=c(l);s!==void 0&&(Object.hasOwn(o,a)&&o[a](e,s),Object.hasOwn(i,a)&&i[a](e,s))},disconnect(){t.abort()}}}function m(e,o){let i=x(e,o,(n,t)=>{parent!==window&&parent.postMessage({name:n,value:t},"*")}),r=n=>{n.source===parent&&parent!==window&&n.data&&typeof n.data=="object"&&i.receive(n.data.name,n.data.value)};return window.addEventListener("message",r),()=>{i.disconnect(),window.removeEventListener("message",r)}}p();var d=document.createElement("wp-timeline");d.configure(JSON.parse(document.getElementById("timeline-config").textContent));m(d,{actions:{set_index(e,o){e.select(o)}},events:{"timeline-change":e=>({event_index:e.index,event_count:e.count})}});document.querySelector("main").append(d);d.select(d.state.index);})();
<\/script></body></html>`
    }
  },
  "linear-graph": {
    "0.11.0": {
      "title": "Slope explorer",
      "description": "Change the slope of a straight line, y = mx + c.",
      "face": {
        "version": "0.11.0",
        "label": "Slope explorer",
        "hint": "Change the slope of a straight line, y = mx + c.",
        "file": "dist/linear-graph.html",
        "marker": "__WP_LINEAR_GRAPH_CONFIG__",
        "objectName": "Slope",
        "size": {
          "width": 366,
          "height": 340
        },
        "settings": [
          {
            "name": "slope",
            "label": "Slope",
            "type": "number",
            "default": 1,
            "min": -5,
            "max": 5
          },
          {
            "name": "intercept",
            "label": "Crosses the y-axis at",
            "type": "number",
            "default": 1,
            "min": -1e3,
            "max": 1e3
          }
        ],
        "sends": [
          {
            "name": "slope",
            "type": "number",
            "atStart": true,
            "when": "The line changes",
            "help": "The slope, m."
          },
          {
            "name": "intercept",
            "type": "number",
            "atStart": true,
            "when": "The line changes, just after slope",
            "help": "Where the line crosses the y-axis, c."
          }
        ],
        "actions": [
          {
            "name": "set_slope",
            "type": "number",
            "example": 2,
            "does": "Change the slope",
            "help": "From -5 to 5.",
            "min": -5,
            "max": 5
          },
          {
            "name": "set_intercept",
            "type": "number",
            "example": -2,
            "does": "Move the line up or down",
            "help": "Where it crosses the y-axis."
          }
        ],
        "example": {
          "slope": 1,
          "intercept": -2
        }
      },
      "html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Slope explorer</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><style>body{margin:8px;font:16px system-ui}main{height:calc(100vh - 16px);min-height:200px}wp-linear-graph{height:100%}</style></head><body><main></main><script type="application/json" id="linear-graph-config">__WP_LINEAR_GRAPH_CONFIG__<\/script><script>(()=>{function y(t){if(customElements.get("wp-linear-graph"))return;let o=(i,n)=>i==null||!Number.isFinite(Number(i))?n:Number(i),s=i=>Math.max(-5,Math.min(5,o(i,1)));class a extends HTMLElement{static observedAttributes=["slope","intercept"];get slope(){return s(this.getAttribute("slope"))}set slope(n){this.setAttribute("slope",String(s(n)))}get intercept(){return o(this.getAttribute("intercept"),1)}set intercept(n){this.setAttribute("intercept",String(o(n,1)))}evaluate(n){return this.slope*n+this.intercept}connectedCallback(){if(this.observer)return;Object.assign(this.style,{display:"flex",flexDirection:"column",boxSizing:"border-box",padding:"6px",gap:"4px",background:"white",color:"#172235",border:"1px solid #cad2df",borderRadius:"8px",overflow:"hidden",font:"13px system-ui"});let n=document.createElement("div");n.style.cssText="position:relative;overflow:hidden;flex:1;min-height:0;width:100%;touch-action:auto",n.setAttribute("role","img");let r=document.createElement("label");r.style.cssText="display:flex;align-items:center;gap:8px;min-height:24px;flex-shrink:0";let l=document.createElement("input");l.type="range",l.min="-5",l.max="5",l.step="any",l.setAttribute("aria-label","Slope"),l.style.cssText="flex:1;min-width:0;accent-color:#2563eb";let c=document.createElement("output");c.style.cssText="white-space:nowrap;font-variant-numeric:tabular-nums",r.append("Slope",l,c),this.replaceChildren(n,r),this.plot=n,this.range=l,this.equation=c,l.addEventListener("input",d=>{d.stopPropagation(),this.slope=Number(l.value),this.dispatchEvent(new CustomEvent("slope-change",{detail:{slope:this.slope},bubbles:!0,composed:!0}))}),this.observer=new ResizeObserver(()=>{let d=n.clientWidth,e=n.clientHeight;!d||!e||(this.board?(d!==this.lastWidth||e!==this.lastHeight)&&this.board.resizeContainer(d,e,!0):(this.board=t.JSXGraph.initBoard(n,{boundingbox:[-5,5,5,-5],axis:!0,keepaspectratio:!0,showCopyright:!1,showNavigation:!1,pan:{enabled:!1},zoom:{enabled:!1},resize:{enabled:!1},keyboard:{enabled:!1}}),this.board.create("functiongraph",[u=>this.evaluate(u)],{strokeColor:"#2563eb",strokeWidth:2.5,highlight:!1})),this.lastWidth=d,this.lastHeight=e)}),this.observer.observe(n),this.attributeChangedCallback()}attributeChangedCallback(){if(!this.range)return;this.range.value=this.slope;let n=this.intercept,r="y = "+this.slope+"x"+(n<0?" \\u2212 ":" + ")+Math.abs(n);this.equation.textContent=r,this.plot.setAttribute("aria-label","Line graph: "+r),this.board?.update()}disconnectedCallback(){this.observer?.disconnect(),this.observer=null,this.board&&t.JSXGraph.freeBoard(this.board),this.board=null,this.range=null,this.plot=null,this.equation=null,this.replaceChildren()}}customElements.define("wp-linear-graph",a)}var k="http://www.w3.org/2000/svg",b=(t,o)=>{let s=document.createElementNS(k,t);for(let[a,i]of Object.entries(o))s.setAttribute(a,i);return s},x=class{constructor(o,{boundingbox:[s,a,i,n]}){Object.assign(this,{host:o,left:s,top:a,right:i,bottom:n,lines:[]}),this.svg=b("svg",{width:"100%",height:"100%","aria-hidden":"true",style:"display:block"}),o.append(this.svg),this.draw()}create(o,[s],{strokeColor:a="#2563eb",strokeWidth:i=2}={}){if(o!=="functiongraph")throw new Error("Only function graphs can be drawn");this.lines.push({fn:s,strokeColor:a,strokeWidth:i}),this.draw()}update(){this.draw()}resizeContainer(){this.draw()}draw(){let o=this.host.clientWidth,s=this.host.clientHeight;if(!o||!s)return;let a=Math.min(o/(this.right-this.left),s/(this.top-this.bottom)),i=e=>o/2+e*a,n=e=>s/2-e*a,r=o/2/a,l=s/2/a;this.svg.setAttribute("viewBox",\`0 0 \${o} \${s}\`),this.svg.replaceChildren();let c=(e,u,g,f,h,m)=>this.svg.append(b("line",{x1:e,y1:u,x2:g,y2:f,stroke:h,"stroke-width":m})),d=(e,u,g,f)=>{let h=b("text",{x:u,y:g,"text-anchor":f,"font-size":12,fill:"#475569"});h.textContent=e,this.svg.append(h)};for(let e=-Math.floor(r);e<=r;e++)c(i(e),0,i(e),s,e?"#e2e8f0":"#64748b",e?1:1.5),e&&e%2===0&&d(String(e).replace("-","\\u2212"),i(e),n(0)+14,"middle");for(let e=-Math.floor(l);e<=l;e++)c(0,n(e),o,n(e),e?"#e2e8f0":"#64748b",e?1:1.5),e&&e%2===0&&d(String(e).replace("-","\\u2212"),i(0)-6,n(e)+4,"end");for(let{fn:e,strokeColor:u,strokeWidth:g}of this.lines){let f=[];for(let h=0;h<=60;h++){let m=-r+h/60*r*2;f.push(\`\${i(m).toFixed(1)},\${n(e(m)).toFixed(1)}\`)}this.svg.append(b("polyline",{points:f.join(" "),fill:"none",stroke:u,"stroke-width":g}))}}},E={JSXGraph:{initBoard:(t,o)=>new x(t,o),freeBoard:t=>t.svg.remove()}};function w(t){if(typeof t=="number")return Number.isFinite(t)?t:void 0;if(typeof t=="boolean")return t;if(typeof t=="string")return t.length<=1e3?t:void 0}function M(t,{properties:o={},actions:s={},events:a={}},i){let n=new AbortController;for(let[r,l]of Object.entries(a))t.addEventListener(r,c=>{for(let[d,e]of Object.entries(l(c.detail)||{})){let u=w(e);u!==void 0&&i(d,u)}},{signal:n.signal});return{receive(r,l){let c=w(l);c!==void 0&&(Object.hasOwn(o,r)&&o[r](t,c),Object.hasOwn(s,r)&&s[r](t,c))},disconnect(){n.abort()}}}function C(t,o){let s=M(t,o,(i,n)=>{parent!==window&&parent.postMessage({name:i,value:n},"*")}),a=i=>{i.source===parent&&parent!==window&&i.data&&typeof i.data=="object"&&s.receive(i.data.name,i.data.value)};return window.addEventListener("message",a),()=>{s.disconnect(),window.removeEventListener("message",a)}}y(E);var S=JSON.parse(document.getElementById("linear-graph-config").textContent),p=document.createElement("wp-linear-graph");p.slope=S.slope;p.intercept=S.intercept;var v=()=>p.dispatchEvent(new CustomEvent("line-change",{detail:{slope:p.slope,intercept:p.intercept}})),A=t=>(o,s)=>{typeof s=="number"&&Number.isFinite(s)&&(t(s),v())};C(p,{actions:{set_slope:A(t=>{p.slope=t}),set_intercept:A(t=>{p.intercept=Math.max(-1e3,Math.min(1e3,t))})},events:{"line-change":t=>t}});p.addEventListener("slope-change",v);document.querySelector("main").append(p);p.querySelector("input").step="0.1";v();})();
<\/script></body></html>`
    }
  },
  "sheet-grid": {
    "0.11.0": {
      "title": "Spreadsheet",
      "description": "A small sheet with formulas people can change.",
      "face": {
        "version": "0.11.0",
        "label": "Spreadsheet",
        "hint": "A small sheet with formulas people can change.",
        "file": "dist/sheet-grid.html",
        "marker": "__WP_SHEET_CONFIG__",
        "objectName": "Sheet",
        "size": {
          "width": 480,
          "height": 400
        },
        "settings": [
          {
            "name": "lines",
            "label": "Rows",
            "type": "list",
            "itemLabel": "row",
            "min": 1,
            "max": 30,
            "default": [
              {
                "cells": "Item | Number | Cost each | Total"
              },
              {
                "cells": "Paint | 3 | 24 | =B2*C2"
              },
              {
                "cells": "Brushes | 4 | 6.5 | =B3*C3"
              },
              {
                "cells": "Total | | | =SUM(D2:D3)"
              }
            ],
            "help": "Put | between cells, or paste cells from a spreadsheet. A formula starts with =.",
            "fields": [
              {
                "name": "cells",
                "label": "Cells",
                "type": "text",
                "maxLength": 1500,
                "default": "New | 1"
              }
            ]
          },
          {
            "name": "change",
            "label": "Cells people can change",
            "type": "text",
            "maxLength": 200,
            "default": "B2:C3",
            "optional": true,
            "help": "Such as B2, or B2:C3. Leave it empty to lock them all."
          },
          {
            "name": "answer",
            "label": "Answer cell",
            "type": "text",
            "maxLength": 3,
            "default": "D4",
            "help": "The cell your app gets as answer."
          }
        ],
        "sends": [
          {
            "name": "answer",
            "type": "number",
            "atStart": true,
            "when": "A cell changes",
            "help": "The answer cell as a number. It is 0 if that cell has words, an error or nothing."
          },
          {
            "name": "answer_text",
            "type": "string",
            "atStart": true,
            "when": "A cell changes, just after answer",
            "help": "The answer cell as it looks on the sheet."
          },
          {
            "name": "errors",
            "type": "number",
            "atStart": true,
            "when": "A cell changes, after the other two",
            "help": "How many cells have a formula that does not work."
          }
        ],
        "actions": [
          {
            "name": "set_cell",
            "type": "string",
            "example": "B2 = 6",
            "does": "Change a cell",
            "help": "Only cells people can change. Write the cell, = and what to put in it."
          },
          {
            "name": "reset",
            "type": "true",
            "example": true,
            "does": "Put the sheet back as it was",
            "help": "Send true."
          }
        ],
        "example": {
          "lines": [
            {
              "cells": "Item | Number | Cost each | Total"
            },
            {
              "cells": "Paint | 3 | 24 | =B2*C2"
            },
            {
              "cells": "Brushes | 4 | 6.5 | =B3*C3"
            },
            {
              "cells": "Total | | | =SUM(D2:D3)"
            }
          ],
          "change": "B2:C3",
          "answer": "D4"
        }
      },
      "html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spreadsheet grid</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><style>body{margin:8px;font:16px system-ui}main{max-width:100%}</style></head><body><main></main><script type="application/json" id="sheet-config">__WP_SHEET_CONFIG__<\/script><script>(()=>{var k=Object.freeze({"#DIV/0!":"A formula divides by zero (or by an empty cell).","#NAME?":"A word in a formula is not recognised. Check the spelling of the function or cell name.","#REF!":"A formula refers to a cell that is not on this sheet.","#VALUE!":"A formula uses a value it cannot calculate, such as text in a sum or a number too large.","#CIRC!":"A formula refers to itself, directly or through other cells.","#ERROR!":"A formula is not written correctly. Check the brackets and commas."});function O(e){return String.fromCharCode(65+e)}function g(e){var r=new Error(e);return r.code=e,r}function j(e){for(var r=[],o=String(e),i=0,a;i<o.length;){var u=o.slice(i);if(a=/^\\s+/.exec(u)){i+=a[0].length;continue}if(a=/^(\\d+(?:\\.\\d*)?|\\.\\d+)(%?)/.exec(u)){r.push({t:"num",v:Number(a[1])/(a[2]?100:1)}),i+=a[0].length;continue}if(a=/^"([^"]*)"/.exec(u)){r.push({t:"str",v:a[1]}),i+=a[0].length;continue}if(a=/^(TRUE|FALSE)\\b(?!\\()/i.exec(u)){r.push({t:"bool",v:/^t/i.test(a[1])}),i+=a[0].length;continue}if(a=/^([A-Za-z][A-Za-z0-9.]*)\\s*(?=\\()/.exec(u)){r.push({t:"fn",v:a[1].toUpperCase()}),i+=a[0].length;continue}if(a=/^\\$?([A-Za-z])\\$?(\\d+)(?::\\$?([A-Za-z])\\$?(\\d+))?(?![A-Za-z0-9_])/.exec(u)){var d=a[1].toUpperCase().charCodeAt(0)-65,s=Number(a[2]);a[3]?r.push({t:"range",c1:d,r1:s,c2:a[3].toUpperCase().charCodeAt(0)-65,r2:Number(a[4])}):r.push({t:"ref",c:d,r:s}),i+=a[0].length;continue}if(a=/^(<>|<=|>=|[-+*\\/^&=<>(),])/.exec(u)){r.push({t:"op",v:a[1]}),i+=a[0].length;continue}throw/^[A-Za-z_]/.test(u)?g("#NAME?"):g("#ERROR!")}return r}function z(e){var r=j(e),o=0,i=function(t){var c=r[o];return c&&c.t==="op"&&c.v===t},a=function(t){if(!i(t))throw g("#ERROR!");o++};function u(){for(var t=d();r[o]&&r[o].t==="op"&&/^(=|<>|<=|>=|<|>)$/.test(r[o].v);){var c=r[o++].v;t={n:"bin",op:c,l:t,r:d()}}return t}function d(){for(var t=s();i("&");)o++,t={n:"bin",op:"&",l:t,r:s()};return t}function s(){for(var t=l();i("+")||i("-");){var c=r[o++].v;t={n:"bin",op:c,l:t,r:l()}}return t}function l(){for(var t=f();i("*")||i("/");){var c=r[o++].v;t={n:"bin",op:c,l:t,r:f()}}return t}function f(){for(var t=p();i("^");)o++,t={n:"bin",op:"^",l:t,r:p()};return t}function p(){return i("-")?(o++,{n:"neg",e:p()}):i("+")?(o++,p()):m()}function m(){var t=r[o++];if(!t)throw g("#ERROR!");if(t.t==="num"||t.t==="str"||t.t==="bool")return{n:"lit",v:t.v};if(t.t==="ref")return{n:"ref",c:t.c,r:t.r};if(t.t==="range")return{n:"range",c1:t.c1,r1:t.r1,c2:t.c2,r2:t.r2};if(t.t==="fn"){a("(");var c=[];if(!i(")"))for(c.push(u());i(",");)o++,c.push(u());return a(")"),{n:"fn",name:t.v,args:c}}if(t.t==="op"&&t.v==="("){var h=u();return a(")"),h}throw g("#ERROR!")}var n=u();if(o<r.length)throw g("#ERROR!");return n}var C=/^\\s*-?(\\d+(\\.\\d*)?|\\.\\d+)\\s*$/;function v(e){if(e==null)return 0;if(typeof e=="number")return e;if(typeof e=="boolean")return e?1:0;if(C.test(e))return Number(e);throw g("#VALUE!")}function E(e){return e==null?"":typeof e=="boolean"?e?"TRUE":"FALSE":String(typeof e=="number"&&Math.abs(e)<1e15?Math.round(e*1e10)/1e10:e)}function M(e,r){e===null&&(e=typeof r=="string"?"":0),r===null&&(r=typeof e=="string"?"":0);var o=typeof e,i=typeof r;return o==="boolean"&&(e=e?1:0,o="number"),i==="boolean"&&(r=r?1:0,i="number"),o==="number"&&i==="number"?e<r?-1:e>r?1:0:o!==i?o==="number"?-1:1:(e=e.toLowerCase(),r=r.toLowerCase(),e<r?-1:e>r?1:0)}function q(e){if(typeof e=="boolean")return e;if(e===null)return!1;if(typeof e=="number")return e!==0;throw g("#VALUE!")}function V(e,r){var o={},i={},a={};function u(n){return n===void 0||n===""?null:C.test(n)?Number(n):n}function d(n,t){if(n<0||n>=r.c||t<1||t>r.r)throw g("#REF!");var c=O(n)+t;if(o[c]){if(o[c].err)throw g(o[c].err);return o[c].v}if(i[c])throw g("#CIRC!");i[c]=!0;try{var h=e[c],b;if(typeof h=="string"&&h.charAt(0)==="="?(a[c]||(a[c]=z(h.slice(1))),b=m(a[c])):b=u(h),typeof b=="number"&&!Number.isFinite(b)||typeof b=="string"&&b.length>1024)throw g("#VALUE!");return o[c]={v:b},b}catch(x){throw x.code&&(o[c]={err:x.code}),x}finally{delete i[c]}}function s(n){for(var t=[],c=Math.min(n.c1,n.c2),h=Math.max(n.c1,n.c2),b=Math.min(n.r1,n.r2),x=Math.max(n.r1,n.r2),y=b;y<=x;y++)for(var w=c;w<=h;w++)t.push(d(w,y));return t}function l(n){var t=[];return n.forEach(function(c){if(c.n==="range")s(c).forEach(function(b){typeof b=="number"&&t.push(b)});else{var h=m(c);h!==null&&t.push(v(h))}}),t}function f(n,t){var c=/^(<>|<=|>=|<|>|=)?(.*)$/.exec(typeof t=="string"?t:String(t)),h=c[1]||"=",b=c[2],x=C.test(b)?Number(b):b;if(typeof t=="number"&&(h="=",x=t),n===null)return h==="="&&x==="";var y=M(n,x);return h==="="?y===0:h==="<>"?y!==0:h==="<"?y<0:h===">"?y>0:h==="<="?y<=0:y>=0}var p={SUM:function(n){return l(n).reduce(function(t,c){return t+c},0)},AVERAGE:function(n){var t=l(n);if(!t.length)throw g("#DIV/0!");return t.reduce(function(c,h){return c+h},0)/t.length},MIN:function(n){var t=l(n);return t.length?Math.min.apply(null,t):0},MAX:function(n){var t=l(n);return t.length?Math.max.apply(null,t):0},COUNT:function(n){return l(n).length},ROUND:function(n){if(n.length<1||n.length>2)throw g("#ERROR!");var t=n.length===2?v(m(n[1])):0,c=Math.pow(10,t),h=v(m(n[0]));return Math.round(h*c+(h<0?-1e-9:1e-9))/c},ABS:function(n){if(n.length!==1)throw g("#ERROR!");return Math.abs(v(m(n[0])))},IF:function(n){if(n.length<2||n.length>3)throw g("#ERROR!");return q(m(n[0]))?m(n[1]):n.length===3?m(n[2]):!1},COUNTIF:function(n){if(n.length!==2||n[0].n!=="range")throw g("#ERROR!");var t=m(n[1]),c=0;return s(n[0]).forEach(function(h){f(h,t)&&c++}),c}};function m(n){if(n.n==="lit")return n.v;if(n.n==="ref")return d(n.c,n.r);if(n.n==="range")throw g("#VALUE!");if(n.n==="neg")return-v(m(n.e));if(n.n==="fn"){if(!Object.hasOwn(p,n.name))throw g("#NAME?");return p[n.name](n.args)}var t=m(n.l),c=m(n.r),h=n.op;if(h==="&"){var b=E(t)+E(c);if(b.length>1024)throw g("#VALUE!");return b}if(h==="="||h==="<>"||h==="<"||h===">"||h==="<="||h===">="){var x=M(t,c);return h==="="?x===0:h==="<>"?x!==0:h==="<"?x<0:h===">"?x>0:h==="<="?x<=0:x>=0}var y=v(t),w=v(c);if(h==="+")return y+w;if(h==="-")return y-w;if(h==="*")return y*w;if(h==="/"){if(w===0)throw g("#DIV/0!");return y/w}var R=Math.pow(y,w);if(!isFinite(R))throw g("#VALUE!");return R}return{get:d}}function A(e,r){if(!r||!Number.isInteger(r.c)||r.c<1||r.c>12||!Number.isInteger(r.r)||r.r<1||r.r>30)throw new Error("Sheet dimensions must be within 12 columns and 30 rows.");if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Cells must be an object.");for(let[s,l]of Object.entries(e))if(!/^[A-L](?:[1-9]|[12][0-9]|30)$/.test(s)||s.charCodeAt(0)-65>=r.c||Number(s.slice(1))>r.r||typeof l!="string"||l.length>256)throw new Error("Invalid cell or contents: "+s);for(var o=V(e,r),i={},a=1;a<=r.r;a++)for(var u=0;u<r.c;u++){var d=O(u)+a;try{i[d]={v:o.get(u,a)}}catch(s){if(!s.code)throw s;i[d]={err:s.code}}}return i}function N({cols:e=4,rows:r=4,cells:o={},editable:i=null}={}){let a={c:e,r},u=A(o,a),d=Object.keys(u);if(i!==null&&(!Array.isArray(i)||i.some(n=>!d.includes(n))))throw new Error("Invalid editable cell list.");let s=new Set(i===null?d:i),l={...o},f={...l},p=u;function m(){return{cols:e,rows:r,cells:{...f},values:Object.fromEntries(Object.entries(p).map(([n,t])=>[n,{...t}])),editable:[...s]}}return{get state(){return m()},setCell(n,t){if(!s.has(n)||typeof t!="string"||t.length>256)return!1;let c={...f,[n]:t};return p=A(c,a),f=c,!0},reset(){f={...l},p=A(f,a)}}}function L(){if(customElements.get("wp-sheet-grid"))return;class e extends HTMLElement{#s=N();#t;#n;#l;#e;#c;#a;#u;#r="A1";#o=new Map;constructor(){super(),this.#t=this.attachShadow({mode:"open"}),this.#t.innerHTML=\`<style>
        :host{display:block;min-width:0;font:15px system-ui;color:#172235}
        .panel{box-sizing:border-box;background:#fff;border:1px solid #cad2df;border-radius:10px;padding:12px;display:grid;gap:10px}
        .editor{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0}label{font-weight:600;min-width:72px}
        input,button{font:inherit;color:inherit;box-sizing:border-box;min-height:40px;border:1px solid #94a3b8;border-radius:5px;background:#fff}
        input{padding:7px 9px;flex:1;min-width:80px;width:1px}input:read-only{background:#f1f5f9}
        button{cursor:pointer;padding:6px 10px}button:disabled{cursor:default;opacity:.65}
        button:focus-visible,input:focus-visible{outline:3px solid #2563eb;outline-offset:-2px}
        .grid{overflow-x:auto;max-width:100%;border:1px solid #cbd5e1;border-radius:6px}
        table{border-collapse:collapse;width:100%;table-layout:fixed;min-width:var(--grid-width,240px)}
        th{background:#edf2f7;font-size:13px;padding:6px;color:#475569}th:first-child{width:25px}
        td{padding:0;border:1px solid #dce3eb;height:44px}td button{border:0;border-radius:0;width:100%;height:100%;text-align:left;padding:5px 8px;overflow-wrap:anywhere;background:#f8fafc}
        td button.editable{background:#fff}td button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #2563eb;background:#eff6ff}
        td button.error{color:#a82424} .status{min-height:20px;margin:0;font-size:13px;color:#475569}
      </style><section class="panel" aria-label="Spreadsheet"><div class="editor"><label for="cell-input">Cell A1</label><input id="cell-input" maxlength="256" autocomplete="off" spellcheck="false"><button type="button">Apply</button></div><div class="grid"><table aria-label="Sheet cells"></table></div><p class="status" role="status"></p><div><button type="button" data-reset>Reset sheet</button></div></section>\`,this.#n=this.#t.querySelector("table"),this.#l=this.#t.querySelector(".editor"),this.#e=this.#t.querySelector("input"),this.#c=this.#t.querySelector("label"),this.#a=this.#l.querySelector("button"),this.#u=this.#t.querySelector(".status");let o=()=>{this.#e.readOnly||this.setCell(this.#r,this.#e.value)};this.#a.addEventListener("click",o),this.#e.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),o())}),this.#t.querySelector("[data-reset]").addEventListener("click",()=>this.reset()),this.#n.addEventListener("keydown",i=>{let a=i.target.closest("button[data-cell]");if(!a)return;let u={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(i.key==="F2"){i.preventDefault(),this.#e.focus();return}if(!Object.hasOwn(u,i.key))return;i.preventDefault();let[d,s]=u[i.key],l=a.dataset.cell,f=String.fromCharCode(l.charCodeAt(0)+d)+(Number(l.slice(1))+s);this.#o.has(f)&&(this.#d(f),this.#o.get(f).focus())})}connectedCallback(){this.#h(),this.#i()}configure(o){this.#s=N(o),this.#r="A1",this.#h(),this.#i()}get state(){return this.#s.state}setCell(o,i){return this.#s.setCell(o,i)?(this.#i(),this.#f("edit",o),!0):!1}reset(){this.#s.reset(),this.#i(),this.#f("reset",null)}#f(o,i){this.dispatchEvent(new CustomEvent("sheet-change",{bubbles:!0,composed:!0,detail:{action:o,cell:i,...this.state}}))}#h(){let o=this.state;this.#o.clear(),this.#n.replaceChildren(),this.#n.style.setProperty("--grid-width",o.cols*64+25+"px");let i=this.#n.createTHead().insertRow();i.append(document.createElement("th"));for(let u=0;u<o.cols;u++){let d=document.createElement("th");d.scope="col",d.textContent=String.fromCharCode(65+u),i.append(d)}let a=this.#n.createTBody();for(let u=1;u<=o.rows;u++){let d=a.insertRow(),s=document.createElement("th");s.scope="row",s.textContent=u,d.append(s);for(let l=0;l<o.cols;l++){let f=String.fromCharCode(65+l)+u,p=d.insertCell(),m=document.createElement("button");m.type="button",m.dataset.cell=f,m.addEventListener("click",()=>{this.#d(f),this.#e.readOnly||(this.#e.focus(),this.#e.select())}),p.append(m),this.#o.set(f,m)}}}#d(o){this.#r=o,this.#i()}#i(){let o=this.state,i=new Set(o.editable);for(let[s,l]of this.#o){let f=o.values[s],p=f.err||E(f.v);l.textContent=p,l.classList.toggle("editable",i.has(s)),l.classList.toggle("error",!!f.err),l.setAttribute("aria-pressed",String(s===this.#r)),l.setAttribute("aria-label",s+(p?": "+p:", blank")+(i.has(s)?", editable":", read only"))}let a=this.#r,u=o.values[a],d=!i.has(a);this.#c.textContent="Cell "+a,this.#e.value=o.cells[a]||"",this.#e.readOnly=d,this.#a.disabled=d,this.#u.textContent=u.err?k[u.err]:d?"Read-only cell. Select an editable cell to change it.":"Edit a value or formula, then press Enter or Apply."}}customElements.define("wp-sheet-grid",e)}function S(e){if(typeof e=="number")return Number.isFinite(e)?e:void 0;if(typeof e=="boolean")return e;if(typeof e=="string")return e.length<=1e3?e:void 0}function F(e,{properties:r={},actions:o={},events:i={}},a){let u=new AbortController;for(let[d,s]of Object.entries(i))e.addEventListener(d,l=>{for(let[f,p]of Object.entries(s(l.detail)||{})){let m=S(p);m!==void 0&&a(f,m)}},{signal:u.signal});return{receive(d,s){let l=S(s);l!==void 0&&(Object.hasOwn(r,d)&&r[d](e,l),Object.hasOwn(o,d)&&o[d](e,l))},disconnect(){u.abort()}}}function $(e,r){let o=F(e,r,(a,u)=>{parent!==window&&parent.postMessage({name:a,value:u},"*")}),i=a=>{a.source===parent&&parent!==window&&a.data&&typeof a.data=="object"&&o.receive(a.data.name,a.data.value)};return window.addEventListener("message",i),()=>{o.disconnect(),window.removeEventListener("message",i)}}function I(e){if(!Array.isArray(e.lines))return e;let r=e.lines.map(({cells:s})=>s.split(s.includes("	")?"	":"|").map(l=>l.trim())),o=Math.max(...r.map(s=>s.length));if(o>12)throw new Error("A row can\\u2019t have more than 12 cells.");let i={};r.forEach((s,l)=>s.forEach((f,p)=>{f&&(i[String.fromCharCode(65+p)+(l+1)]=f)}));let a=s=>{let l=/^([A-L])([1-9]\\d?)$/.exec(s);return l&&l[1].charCodeAt(0)-65<o&&Number(l[2])<=r.length},u=s=>{if(!a(s))throw new Error(\`There\\u2019s no cell \${s} on this sheet.\`);return s},d=[];for(let s of e.change.toUpperCase().split(/[\\s,;]+/).filter(Boolean)){let[l,f=l]=s.split(":").map(u),p=[l.charCodeAt(0),f.charCodeAt(0)].sort((n,t)=>n-t),m=[Number(l.slice(1)),Number(f.slice(1))].sort((n,t)=>n-t);for(let n=p[0];n<=p[1];n++)for(let t=m[0];t<=m[1];t++)d.push(String.fromCharCode(n)+t)}return{cols:o,rows:r.length,cells:i,editable:[...new Set(d)],answer:u(e.answer.trim().toUpperCase())}}function T(e){let r=/^\\s*([A-L][1-9]\\d?)\\s*=\\s?([\\s\\S]*)$/i.exec(String(e));return r?[r[1].toUpperCase(),r[2].trim()]:null}function U(e){try{return e()}catch(r){let o=document.createElement("p");return o.setAttribute("role","alert"),o.textContent=r.message,document.querySelector("main").replaceChildren(o),null}}L();U(()=>{let e=I(JSON.parse(document.getElementById("sheet-config").textContent)),r=document.createElement("wp-sheet-grid");r.configure(e);let o=r.state,i={reset(s,l){l===!0&&s.reset()}},a=new Set(["errors"]),u=s=>/^[a-z][a-z0-9_]{0,31}$/.test(s);for(let[s,l]of Object.entries(e.inputs||{})){if(!u(s)||Object.hasOwn(i,s)||!o.editable.includes(l))throw new Error("Invalid numeric input mapping.");i[s]=(f,p)=>{typeof p=="number"&&Number.isFinite(p)&&Math.abs(p)<=1e12&&f.setCell(l,p.toLocaleString("en-US",{useGrouping:!1,maximumSignificantDigits:17}))}}e.answer&&(i.set_cell=(s,l)=>{let f=T(l);f&&s.setCell(...f)});let d=Object.entries(e.outputs||{});for(let[s,l]of d){if(!u(s)||!Object.hasOwn(o.values,l))throw new Error("Invalid numeric output mapping.");for(let f of[s,s+"_valid",s+"_display"]){if(a.has(f))throw new Error("Duplicate output message.");a.add(f)}}$(r,{actions:i,events:{"sheet-change":s=>{let l={};if(e.answer){let{v:f,err:p}=s.values[e.answer];l.answer=typeof f=="number"?f:0,l.answer_text=p||E(f)}l.errors=Object.values(s.values).filter(f=>f.err).length;for(let[f,p]of d){let m=s.values[p].v,n=typeof m=="number"&&Number.isFinite(m);l[f]=n?m:0,l[f+"_valid"]=n,l[f+"_display"]=n?String(Number(m.toPrecision(12))):"Not available"}return l}}}),document.querySelector("main").append(r),e.answer&&r.dispatchEvent(new CustomEvent("sheet-change",{detail:r.state}))});})();
<\/script></body></html>`
    }
  },
  "reading-analysis": {
    "0.11.0": {
      "title": "Reading evidence",
      "description": "Choose the sentence that best supports a claim.",
      "face": {
        "version": "0.11.0",
        "label": "Reading evidence",
        "hint": "Choose the sentence that best supports a claim.",
        "file": "dist/reading-analysis.html",
        "marker": "__WP_READING_CONFIG__",
        "objectName": "Reading",
        "size": {
          "width": 560,
          "height": 480
        },
        "settings": [
          {
            "name": "question",
            "label": "Question",
            "type": "text",
            "maxLength": 400,
            "default": "Which sentence best supports the claim that the garden saves water?",
            "long": true
          },
          {
            "name": "sentences",
            "label": "Sentences",
            "type": "list",
            "itemLabel": "sentence",
            "min": 2,
            "max": 30,
            "default": [
              {
                "text": "The garden has twelve planter boxes.",
                "right": false
              },
              {
                "text": "A drip system delivers water directly to the roots.",
                "right": true
              },
              {
                "text": "The path is made of gravel.",
                "right": false
              }
            ],
            "help": "One sentence in each row. Tick the one that is the best evidence.",
            "fields": [
              {
                "name": "text",
                "label": "Sentence",
                "type": "text",
                "maxLength": 600,
                "default": "A new sentence.",
                "long": true,
                "unique": true
              },
              {
                "name": "right",
                "label": "Best evidence",
                "type": "yesno",
                "default": false,
                "ticks": [
                  1,
                  1
                ]
              }
            ]
          }
        ],
        "sends": [
          {
            "name": "attempts",
            "type": "number",
            "atStart": false,
            "when": "An answer is checked",
            "help": "How many answers have been checked."
          },
          {
            "name": "correct",
            "type": "boolean",
            "atStart": false,
            "when": "An answer is checked, after attempts",
            "help": "True when it was right."
          },
          {
            "name": "result",
            "type": "string",
            "atStart": false,
            "when": "An answer is checked, after the other two",
            "help": '"Correct" or "Try again".'
          }
        ],
        "actions": [
          {
            "name": "retry",
            "type": "true",
            "example": true,
            "does": "Clear the answer to try again",
            "help": "Send true. The number of attempts stays."
          },
          {
            "name": "question",
            "type": "string",
            "example": "Which sentence is about water?",
            "does": "Change the question",
            "help": "The sentences and the answer stay the same."
          }
        ],
        "example": {
          "question": "Which sentence best supports the claim that the garden saves water?",
          "sentences": [
            {
              "text": "The garden has twelve planter boxes.",
              "right": false
            },
            {
              "text": "A drip system delivers water directly to the roots.",
              "right": true
            },
            {
              "text": "The path is made of gravel.",
              "right": false
            }
          ]
        }
      },
      "file": "components/0.11.0/reading-analysis.html"
    }
  },
  "image-dropzone": {
    "0.11.0": {
      "title": "Image labelling",
      "description": "Put labels on the right parts of a picture.",
      "face": {
        "version": "0.11.0",
        "label": "Image labelling",
        "hint": "Put labels on the right parts of a picture.",
        "file": "dist/image-dropzone.html",
        "marker": "__WP_IMAGE_DROPZONE_CONFIG__",
        "objectName": "Labels",
        "size": {
          "width": 560,
          "height": 720
        },
        "settings": [
          {
            "name": "title",
            "label": "Title",
            "type": "text",
            "maxLength": 120,
            "default": "A lever"
          },
          {
            "name": "question",
            "label": "Question",
            "type": "text",
            "maxLength": 400,
            "default": "Label the effort, pivot and load on this lever.",
            "long": true
          },
          {
            "name": "picture",
            "label": "Picture",
            "type": "picture",
            "optional": true,
            "default": "",
            "help": "Leave it empty for the example, a lever."
          },
          {
            "name": "alt",
            "label": "Picture in words",
            "type": "text",
            "maxLength": 1e3,
            "default": "A straight horizontal bar supported by a triangle near the middle. A downward arrow is on the left and a block on the right.",
            "long": true,
            "help": "For people who can\u2019t see the picture. Don\u2019t give the answers away."
          },
          {
            "name": "labels",
            "label": "Labels",
            "type": "list",
            "itemLabel": "label",
            "min": 2,
            "max": 16,
            "default": [
              {
                "label": "Effort",
                "zone": "Left arrow",
                "x": 3,
                "y": 5,
                "width": 31,
                "height": 37
              },
              {
                "label": "Pivot",
                "zone": "Triangle support",
                "x": 33,
                "y": 56,
                "width": 34,
                "height": 39
              },
              {
                "label": "Load",
                "zone": "Right block",
                "x": 66,
                "y": 5,
                "width": 31,
                "height": 37
              },
              {
                "label": "Wheel",
                "zone": "",
                "x": 10,
                "y": 10,
                "width": 30,
                "height": 30
              }
            ],
            "help": "Where each label goes, in percent of the picture. For an extra label that goes nowhere, leave Place in words empty.",
            "fields": [
              {
                "name": "label",
                "label": "Label",
                "type": "text",
                "maxLength": 120,
                "default": "New label",
                "unique": true
              },
              {
                "name": "zone",
                "label": "Place in words",
                "type": "text",
                "maxLength": 120,
                "default": "New place",
                "optional": true
              },
              {
                "name": "x",
                "label": "From the left",
                "type": "number",
                "default": 10,
                "min": 0,
                "max": 99
              },
              {
                "name": "y",
                "label": "From the top",
                "type": "number",
                "default": 10,
                "min": 0,
                "max": 99
              },
              {
                "name": "width",
                "label": "Width",
                "type": "number",
                "default": 30,
                "min": 1,
                "max": 100
              },
              {
                "name": "height",
                "label": "Height",
                "type": "number",
                "default": 30,
                "min": 1,
                "max": 100
              }
            ]
          }
        ],
        "sends": [
          {
            "name": "attempts",
            "type": "number",
            "atStart": false,
            "when": "An answer is checked",
            "help": "How many answers have been checked."
          },
          {
            "name": "correct",
            "type": "boolean",
            "atStart": false,
            "when": "An answer is checked, after attempts",
            "help": "True when it was right."
          },
          {
            "name": "result",
            "type": "string",
            "atStart": false,
            "when": "An answer is checked, after the other two",
            "help": '"Correct" or "Try again".'
          }
        ],
        "actions": [
          {
            "name": "retry",
            "type": "true",
            "example": true,
            "does": "Clear the answer to try again",
            "help": "Send true. The number of attempts stays."
          }
        ],
        "example": {
          "title": "A lever",
          "question": "Label the effort, pivot and load on this lever.",
          "picture": "",
          "alt": "A straight horizontal bar supported by a triangle near the middle. A downward arrow is on the left and a block on the right.",
          "labels": [
            {
              "label": "Effort",
              "zone": "Left arrow",
              "x": 3,
              "y": 5,
              "width": 31,
              "height": 37
            },
            {
              "label": "Pivot",
              "zone": "Triangle support",
              "x": 33,
              "y": 56,
              "width": 34,
              "height": 39
            },
            {
              "label": "Load",
              "zone": "Right block",
              "x": 66,
              "y": 5,
              "width": 31,
              "height": 37
            },
            {
              "label": "Wheel",
              "zone": "",
              "x": 10,
              "y": 10,
              "width": 30,
              "height": 30
            }
          ]
        }
      },
      "file": "components/0.11.0/image-dropzone.html"
    }
  },
  "compare-image": {
    "0.11.0": {
      "title": "Before and after",
      "description": "Slide between two pictures of the same thing.",
      "face": {
        "version": "0.11.0",
        "label": "Before and after",
        "hint": "Slide between two pictures of the same thing.",
        "file": "dist/compare-image.html",
        "marker": "__WP_COMPARE_CONFIG__",
        "objectName": "Compare",
        "size": {
          "width": 560,
          "height": 560
        },
        "settings": [
          {
            "name": "title",
            "label": "Title",
            "type": "text",
            "maxLength": 400,
            "default": "Kerrin catchment"
          },
          {
            "name": "description",
            "label": "Description",
            "type": "text",
            "maxLength": 400,
            "default": "Compare the same made-up slope and lake before and after a storm. The diagrams show change, not actual amounts.",
            "long": true
          },
          {
            "name": "before",
            "label": "Before picture",
            "type": "picture",
            "optional": true,
            "default": "",
            "help": "Leave both pictures empty for the example. Use two the same size."
          },
          {
            "name": "beforeAlt",
            "label": "Before in words",
            "type": "text",
            "maxLength": 240,
            "default": "The bare slope is smooth and the lake entrance has no sediment fan.",
            "long": true
          },
          {
            "name": "after",
            "label": "After picture",
            "type": "picture",
            "optional": true,
            "default": "",
            "help": "The same view, later."
          },
          {
            "name": "afterAlt",
            "label": "After in words",
            "type": "text",
            "maxLength": 240,
            "default": "A small gully cuts into the slope, and a brown sediment fan has formed at the lake entrance.",
            "long": true
          },
          {
            "name": "position",
            "label": "Starts at",
            "type": "number",
            "default": 50,
            "min": 0,
            "max": 100,
            "whole": true,
            "help": "0 is all before and 100 is all after."
          },
          {
            "name": "fade",
            "label": "Fade instead of slide",
            "type": "yesno",
            "default": false
          }
        ],
        "sends": [
          {
            "name": "position",
            "type": "number",
            "atStart": true,
            "when": "The slider moves",
            "help": "How far along it is, from 0 (before) to 100 (after)."
          }
        ],
        "actions": [
          {
            "name": "set_position",
            "type": "number",
            "example": 100,
            "does": "Move the slider",
            "help": "From 0 (before) to 100 (after).",
            "min": 0,
            "max": 100
          }
        ],
        "example": {
          "title": "Kerrin catchment",
          "description": "Compare the same made-up slope and lake before and after a storm. The diagrams show change, not actual amounts.",
          "before": "",
          "beforeAlt": "The bare slope is smooth and the lake entrance has no sediment fan.",
          "after": "",
          "afterAlt": "A small gully cuts into the slope, and a brown sediment fan has formed at the lake entrance.",
          "position": 50,
          "fade": false
        }
      },
      "file": "components/0.11.0/compare-image.html"
    }
  },
  "identify-hotspots": {
    "0.11.0": {
      "title": "Image hotspots",
      "description": "Find the right places on a picture.",
      "face": {
        "version": "0.11.0",
        "label": "Image hotspots",
        "hint": "Find the right places on a picture.",
        "file": "dist/identify-hotspots.html",
        "marker": "__WP_IDENTIFY_HOTSPOTS_CONFIG__",
        "objectName": "Hotspots",
        "size": {
          "width": 560,
          "height": 700
        },
        "settings": [
          {
            "name": "title",
            "label": "Title",
            "type": "text",
            "maxLength": 120,
            "default": "Switch symbols"
          },
          {
            "name": "question",
            "label": "Question",
            "type": "text",
            "maxLength": 400,
            "default": "Find both open switches. Look for a gap between the contacts.",
            "long": true
          },
          {
            "name": "picture",
            "label": "Picture",
            "type": "picture",
            "optional": true,
            "default": "",
            "help": "Leave it empty for the example, four switches."
          },
          {
            "name": "alt",
            "label": "Picture in words",
            "type": "text",
            "maxLength": 1e3,
            "default": "Four switch symbols arranged in a grid. A, top left, has a raised arm; B, top right, has a straight joined arm; C, bottom left, has a straight joined arm; D, bottom right, has a raised arm.",
            "long": true,
            "help": "For people who can\u2019t see the picture."
          },
          {
            "name": "maxMisses",
            "label": "Misses allowed",
            "type": "number",
            "default": 2,
            "min": 1,
            "max": 10,
            "whole": true,
            "help": "After this many, the attempt is over."
          },
          {
            "name": "regions",
            "label": "Spots",
            "type": "list",
            "itemLabel": "spot",
            "min": 1,
            "max": 16,
            "default": [
              {
                "label": "Switch A",
                "correct": true,
                "x": 4,
                "y": 6,
                "width": 44,
                "height": 40
              },
              {
                "label": "Switch B",
                "correct": false,
                "x": 52,
                "y": 6,
                "width": 44,
                "height": 40
              },
              {
                "label": "Switch C",
                "correct": false,
                "x": 4,
                "y": 53,
                "width": 44,
                "height": 40
              },
              {
                "label": "Switch D",
                "correct": true,
                "x": 52,
                "y": 53,
                "width": 44,
                "height": 40
              }
            ],
            "help": "Where each spot is, in percent of the picture. Tick the right ones.",
            "fields": [
              {
                "name": "label",
                "label": "Name",
                "type": "text",
                "maxLength": 120,
                "default": "New spot",
                "unique": true
              },
              {
                "name": "correct",
                "label": "Right",
                "type": "yesno",
                "default": false,
                "ticks": [
                  1,
                  16
                ]
              },
              {
                "name": "x",
                "label": "From the left",
                "type": "number",
                "default": 10,
                "min": 0,
                "max": 99
              },
              {
                "name": "y",
                "label": "From the top",
                "type": "number",
                "default": 10,
                "min": 0,
                "max": 99
              },
              {
                "name": "width",
                "label": "Width",
                "type": "number",
                "default": 30,
                "min": 1,
                "max": 100
              },
              {
                "name": "height",
                "label": "Height",
                "type": "number",
                "default": 30,
                "min": 1,
                "max": 100
              }
            ]
          }
        ],
        "sends": [
          {
            "name": "attempts",
            "type": "number",
            "atStart": false,
            "when": "An answer is checked",
            "help": "How many answers have been checked."
          },
          {
            "name": "correct",
            "type": "boolean",
            "atStart": false,
            "when": "An answer is checked, after attempts",
            "help": "True when it was right."
          },
          {
            "name": "result",
            "type": "string",
            "atStart": false,
            "when": "An answer is checked, after the other two",
            "help": '"Correct" or "Try again".'
          }
        ],
        "actions": [
          {
            "name": "retry",
            "type": "true",
            "example": true,
            "does": "Clear the answer to try again",
            "help": "Send true. The number of attempts stays."
          }
        ],
        "example": {
          "title": "Switch symbols",
          "question": "Find both open switches. Look for a gap between the contacts.",
          "picture": "",
          "alt": "Four switch symbols arranged in a grid. A, top left, has a raised arm; B, top right, has a straight joined arm; C, bottom left, has a straight joined arm; D, bottom right, has a raised arm.",
          "maxMisses": 2,
          "regions": [
            {
              "label": "Switch A",
              "correct": true,
              "x": 4,
              "y": 6,
              "width": 44,
              "height": 40
            },
            {
              "label": "Switch B",
              "correct": false,
              "x": 52,
              "y": 6,
              "width": 44,
              "height": 40
            },
            {
              "label": "Switch C",
              "correct": false,
              "x": 4,
              "y": 53,
              "width": 44,
              "height": 40
            },
            {
              "label": "Switch D",
              "correct": true,
              "x": 52,
              "y": 53,
              "width": 44,
              "height": 40
            }
          ]
        }
      },
      "file": "components/0.11.0/identify-hotspots.html"
    }
  },
  "text-identification": {
    "0.11.0": {
      "title": "Text identification",
      "description": "Choose the right words, lines or bits of code.",
      "face": {
        "version": "0.11.0",
        "label": "Text identification",
        "hint": "Choose the right words, lines or bits of code.",
        "file": "dist/text-identification.html",
        "marker": "__WP_TEXT_IDENTIFICATION_CONFIG__",
        "objectName": "Words",
        "size": {
          "width": 480,
          "height": 400
        },
        "settings": [
          {
            "name": "question",
            "label": "Question",
            "type": "text",
            "maxLength": 400,
            "default": "Choose every variable name in this Python code.",
            "long": true
          },
          {
            "name": "passage",
            "label": "Text",
            "type": "text",
            "maxLength": 6e3,
            "default": "[[score|right]] = [[0]]\n[[score|right]] = [[score|right]] + [[1]]\n[[print]]([[score|right]])",
            "long": true,
            "help": "Put [[ ]] around each part people can choose, and |right in the right ones: [[score|right]]."
          },
          {
            "name": "hint",
            "label": "If wrong",
            "type": "text",
            "maxLength": 800,
            "default": "Look for the names that hold values, rather than the function name or literal numbers.",
            "long": true,
            "optional": true,
            "help": "What it says after a wrong answer."
          },
          {
            "name": "explain",
            "label": "If right",
            "type": "text",
            "maxLength": 800,
            "default": "Correct. score is the variable, 0 and 1 are literal numbers, and print is a built-in function.",
            "long": true,
            "optional": true,
            "help": "What it says after a right answer."
          },
          {
            "name": "code",
            "label": "Show it as code",
            "type": "yesno",
            "default": true
          }
        ],
        "sends": [
          {
            "name": "attempts",
            "type": "number",
            "atStart": false,
            "when": "An answer is checked",
            "help": "How many answers have been checked."
          },
          {
            "name": "correct",
            "type": "boolean",
            "atStart": false,
            "when": "An answer is checked, after attempts",
            "help": "True when it was right."
          },
          {
            "name": "result",
            "type": "string",
            "atStart": false,
            "when": "An answer is checked, after the other two",
            "help": '"Correct" or "Try again".'
          }
        ],
        "actions": [
          {
            "name": "retry",
            "type": "true",
            "example": true,
            "does": "Clear the answer to try again",
            "help": "Send true. The number of attempts stays."
          }
        ],
        "example": {
          "question": "Choose every variable name in this Python code.",
          "passage": "[[score|right]] = [[0]]\n[[score|right]] = [[score|right]] + [[1]]\n[[print]]([[score|right]])",
          "code": true,
          "hint": "Look for the names that hold values, rather than the function name or literal numbers.",
          "explain": "Correct. score is the variable, 0 and 1 are literal numbers, and print is a built-in function."
        }
      },
      "html": `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Text identification</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'"><style>body{margin:8px;font:16px system-ui}main{max-width:100%}</style></head><body><main></main><script type="application/json" id="text-identification-config">__WP_TEXT_IDENTIFICATION_CONFIG__<\/script><script>(()=>{function b(e){if(!e||typeof e.question!="string"||!e.question.trim()||e.question.length>400||!Array.isArray(e.parts)||e.parts.length<2||e.parts.length>80)throw Error("Supply a question and 2\\u201380 text parts.");for(let t of["hint","explain"])if(e[t]!==void 0&&(typeof e[t]!="string"||e[t].length>800))throw Error("Invalid feedback text.");let r=e.parts.map(t=>{if(!t||typeof t.text!="string"||!t.text.length||t.text.length>500||t.selectable!==void 0&&typeof t.selectable!="boolean"||t.correct!==void 0&&typeof t.correct!="boolean"||t.correct===!0&&t.selectable!==!0)throw Error("Invalid text part.");if(t.selectable&&!t.text.trim())throw Error("Selectable parts must contain text.");return{text:t.text,selectable:t.selectable===!0,correct:t.correct===!0}}),o=r.map((t,c)=>t.correct?c:-1).filter(t=>t>=0);if(!o.length||r.filter(t=>t.selectable).length<2)throw Error("Supply selectable targets and alternatives.");let i=new Set,s=0,n=!1,a=!1;return{get state(){return{selected:[...i].sort((t,c)=>t-c),attempts:s,correct:n,checked:a}},toggle(t){return!Number.isInteger(t)||!r[t]?.selectable||a?!1:(i.has(t)?i.delete(t):i.add(t),!0)},check(){return a||!i.size?!1:(s++,n=i.size===o.length&&o.every(t=>i.has(t)),a=!0,!0)},retry(){i.clear(),n=!1,a=!1},parts:r.map(({text:t,selectable:c})=>({text:t,selectable:c})),question:e.question.trim(),hint:e.hint||"Not quite. Try again.",explain:e.explain||"Correct."}}function d(){customElements.get("wp-text-identification")||customElements.define("wp-text-identification",class extends HTMLElement{#e;#t=[];constructor(){super(),this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML=\`<style>
      :host{display:block;color:#172033;font:inherit}*{box-sizing:border-box}
      .activity{border:1px solid #bfcbd9;border-radius:10px;padding:14px;background:white}
      p{margin:0 0 12px;line-height:1.45} .parts{white-space:pre-wrap;overflow-wrap:anywhere;line-height:2.3;background:#f3f6fa;padding:12px;border-radius:8px}
      .parts.code{font-family:ui-monospace,monospace}button{font:inherit;color:#172033;min-height:36px;cursor:pointer;border:1px solid #9cacc0;background:#fff;border-radius:5px;padding:3px 5px;white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%}
      button[aria-pressed=true]{border-color:#2563eb;box-shadow:inset 0 0 0 1px #2563eb;background:#dbeafe;color:#173e77}button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
      button:disabled{cursor:default;opacity:.75}.actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.actions button{padding:6px 12px;min-height:44px}
      .feedback{margin:12px 0 0;min-height:1.5em}
      </style><div class="activity"><p id="question"></p><div class="parts" role="group" aria-labelledby="question"></div><div class="actions"><button type="button" id="check">Check answer</button><button type="button" id="retry">Try again</button></div><p role="status" tabindex="-1" class="feedback"></p></div>\`,this.shadowRoot.querySelector("#check").addEventListener("click",()=>{this.check()&&this.shadowRoot.querySelector(this.state.correct?".feedback":"#retry").focus()}),this.shadowRoot.querySelector("#retry").addEventListener("click",()=>{this.retry(),this.#t[0]?.[1].focus()})}configure(e){this.#e=b(e);let r=this.shadowRoot,o=r.querySelector(".parts");r.querySelector("#question").textContent=this.#e.question,o.classList.toggle("code",e.style==="code"),this.#t=[],o.replaceChildren(...this.#e.parts.map((i,s)=>{if(!i.selectable)return document.createTextNode(i.text);let n=document.createElement("button");return n.type="button",n.textContent=i.text,n.setAttribute("aria-pressed","false"),n.addEventListener("click",()=>{this.#e.toggle(s)&&this.#n()}),this.#t.push([s,n]),n})),this.#n()}get state(){return this.#e?.state}check(){return this.#e?.check()?(this.#n(),this.dispatchEvent(new CustomEvent("identification-check",{detail:this.state,bubbles:!0,composed:!0})),!0):!1}retry(){this.#e&&(this.#e.retry(),this.#n())}#n(){let{selected:e,checked:r,correct:o}=this.state,i=this.shadowRoot;for(let[s,n]of this.#t)n.setAttribute("aria-pressed",String(e.includes(s))),n.disabled=r;i.querySelector("#check").disabled=r||!e.length,i.querySelector("#retry").disabled=!r,i.querySelector(".feedback").textContent=r?o?this.#e.explain:this.#e.hint:"Select the parts that answer the question."}})}function l(e){if(typeof e=="number")return Number.isFinite(e)?e:void 0;if(typeof e=="boolean")return e;if(typeof e=="string")return e.length<=1e3?e:void 0}function x(e,{properties:r={},actions:o={},events:i={}},s){let n=new AbortController;for(let[a,t]of Object.entries(i))e.addEventListener(a,c=>{for(let[m,g]of Object.entries(t(c.detail)||{})){let u=l(g);u!==void 0&&s(m,u)}},{signal:n.signal});return{receive(a,t){let c=l(t);c!==void 0&&(Object.hasOwn(r,a)&&r[a](e,c),Object.hasOwn(o,a)&&o[a](e,c))},disconnect(){n.abort()}}}function p(e,r){let o=x(e,r,(s,n)=>{parent!==window&&parent.postMessage({name:s,value:n},"*")}),i=s=>{s.source===parent&&parent!==window&&s.data&&typeof s.data=="object"&&o.receive(s.data.name,s.data.value)};return window.addEventListener("message",i),()=>{o.disconnect(),window.removeEventListener("message",i)}}function h(e){if(typeof e.passage!="string")return e;let r=[],o=0;for(let n of e.passage.matchAll(/\\[\\[([\\s\\S]+?)\\]\\](?!\\])/g)){n.index>o&&r.push({text:e.passage.slice(o,n.index)});let a=/\\|\\s*right\\s*$/i.test(n[1]);r.push({text:a?n[1].replace(/\\|\\s*right\\s*$/i,""):n[1],selectable:!0,correct:a}),o=n.index+n[0].length}o<e.passage.length&&r.push({text:e.passage.slice(o)});let i=r.filter(n=>n.selectable);if(i.length<2)throw new Error("Put [[ ]] around at least two parts people can choose.");if(!i.some(n=>n.correct))throw new Error("Mark a right answer, like [[this|right]].");let s=r.flatMap(n=>n.selectable||n.text.length<=500?[n]:n.text.match(/[\\s\\S]{1,500}/g).map(a=>({text:a})));return{question:e.question,parts:s,style:e.code?"code":void 0,hint:e.hint||void 0,explain:e.explain||void 0}}function f(e){try{return e()}catch(r){let o=document.createElement("p");return o.setAttribute("role","alert"),o.textContent=r.message,document.querySelector("main").replaceChildren(o),null}}d();f(()=>{let e=document.createElement("wp-text-identification");e.configure(h(JSON.parse(document.getElementById("text-identification-config").textContent))),p(e,{actions:{retry:(r,o)=>{o===!0&&r.retry()}},events:{"identification-check":r=>({attempts:r.attempts,correct:r.correct,result:r.correct?"Correct":"Try again"})}}),document.querySelector("main").append(e)});})();
<\/script></body></html>`
    }
  },
  "viewer-3d": {
    "0.11.0": {
      "title": "3D viewer",
      "description": "Turn a 3D model around and choose its parts.",
      "face": {
        "version": "0.11.0",
        "label": "3D viewer",
        "hint": "Turn a 3D model around and choose its parts.",
        "file": "dist/viewer-3d.html",
        "marker": "__WP_VIEWER_3D_CONFIG__",
        "objectName": "Model",
        "size": {
          "width": 480,
          "height": 460
        },
        "settings": [
          {
            "name": "title",
            "label": "Title",
            "type": "text",
            "maxLength": 120,
            "default": "A chair",
            "help": "Read out to people who can\u2019t see it."
          },
          {
            "name": "model",
            "label": "Model file",
            "type": "model",
            "optional": true,
            "default": "",
            "help": "A .glb file. Leave it empty to make the model from the parts below."
          },
          {
            "name": "parts",
            "label": "Parts",
            "type": "list",
            "itemLabel": "part",
            "min": 0,
            "max": 60,
            "default": [
              {
                "name": "Seat",
                "shape": "box",
                "width": 4.4,
                "height": 0.5,
                "depth": 4.4,
                "across": 0,
                "up": 3.5,
                "forward": 0,
                "colour": "#2563eb",
                "turn": 0,
                "tilt": 0,
                "about": "The part you sit on."
              },
              {
                "name": "Back",
                "shape": "box",
                "width": 4.4,
                "height": 4.2,
                "depth": 0.4,
                "across": 0,
                "up": 4,
                "forward": -2,
                "colour": "#2563eb",
                "turn": 0,
                "tilt": 0,
                "about": "Holds you up when you lean back."
              },
              {
                "name": "Front left leg",
                "shape": "cylinder",
                "width": 0.45,
                "height": 3.5,
                "depth": 0.45,
                "across": -1.8,
                "up": 0,
                "forward": 1.8,
                "colour": "#b45309",
                "turn": 0,
                "tilt": 0,
                "about": ""
              },
              {
                "name": "Front right leg",
                "shape": "cylinder",
                "width": 0.45,
                "height": 3.5,
                "depth": 0.45,
                "across": 1.8,
                "up": 0,
                "forward": 1.8,
                "colour": "#b45309",
                "turn": 0,
                "tilt": 0,
                "about": ""
              },
              {
                "name": "Back left leg",
                "shape": "cylinder",
                "width": 0.45,
                "height": 3.5,
                "depth": 0.45,
                "across": -1.8,
                "up": 0,
                "forward": -1.8,
                "colour": "#b45309",
                "turn": 0,
                "tilt": 0,
                "about": ""
              },
              {
                "name": "Back right leg",
                "shape": "cylinder",
                "width": 0.45,
                "height": 3.5,
                "depth": 0.45,
                "across": 1.8,
                "up": 0,
                "forward": -1.8,
                "colour": "#b45309",
                "turn": 0,
                "tilt": 0,
                "about": ""
              }
            ],
            "help": "Used when there\u2019s no model file. Up is the height of the underside, so 0 stands on the ground.",
            "fields": [
              {
                "name": "name",
                "label": "Name",
                "type": "text",
                "maxLength": 60,
                "default": "New part",
                "unique": true
              },
              {
                "name": "shape",
                "label": "Shape",
                "type": "choice",
                "options": [
                  "box",
                  "ball",
                  "cylinder",
                  "cone"
                ],
                "default": "box"
              },
              {
                "name": "width",
                "label": "Width",
                "type": "number",
                "default": 1,
                "above": 0,
                "max": 1e4
              },
              {
                "name": "height",
                "label": "Height",
                "type": "number",
                "default": 1,
                "above": 0,
                "max": 1e4
              },
              {
                "name": "depth",
                "label": "Depth",
                "type": "number",
                "default": 1,
                "above": 0,
                "max": 1e4
              },
              {
                "name": "across",
                "label": "Across",
                "type": "number",
                "default": 0,
                "min": -1e4,
                "max": 1e4
              },
              {
                "name": "up",
                "label": "Up",
                "type": "number",
                "default": 0,
                "min": -1e4,
                "max": 1e4
              },
              {
                "name": "forward",
                "label": "Forward",
                "type": "number",
                "default": 0,
                "min": -1e4,
                "max": 1e4
              },
              {
                "name": "colour",
                "label": "Colour",
                "type": "colour",
                "default": "#2563eb"
              },
              {
                "name": "turn",
                "label": "Turn",
                "type": "number",
                "default": 0,
                "min": -360,
                "max": 360,
                "quiet": true
              },
              {
                "name": "tilt",
                "label": "Tilt",
                "type": "number",
                "default": 0,
                "min": -360,
                "max": 360,
                "quiet": true
              },
              {
                "name": "about",
                "label": "About it",
                "type": "text",
                "maxLength": 300,
                "default": "",
                "optional": true,
                "quiet": true
              }
            ]
          },
          {
            "name": "background",
            "label": "Background colour",
            "type": "colour",
            "default": "#eef3f9"
          },
          {
            "name": "controls",
            "label": "Show the part list and view buttons",
            "type": "yesno",
            "default": true
          },
          {
            "name": "spin",
            "label": "Turn slowly by itself",
            "type": "yesno",
            "default": false,
            "help": "It stops when someone uses it."
          }
        ],
        "sends": [
          {
            "name": "part",
            "type": "string",
            "atStart": true,
            "when": "A part is chosen",
            "help": 'The name of the chosen part, or "" when nothing is chosen.'
          },
          {
            "name": "view",
            "type": "string",
            "atStart": true,
            "when": "A view is chosen",
            "help": "start, front, back, left, right or top."
          }
        ],
        "actions": [
          {
            "name": "choose_part",
            "type": "string",
            "example": "Seat",
            "does": "Choose a part",
            "help": 'Its name, or "" for none.'
          },
          {
            "name": "set_view",
            "type": "string",
            "example": "front",
            "does": "Look from one side",
            "help": "start, front, back, left, right or top."
          },
          {
            "name": "colour_part",
            "type": "string",
            "example": "Seat = red",
            "does": "Change the colour of a part",
            "help": "Its name, = and a colour, such as red or #dc2626."
          },
          {
            "name": "hide_part",
            "type": "string",
            "example": "Back",
            "does": "Hide a part",
            "help": "Its name."
          },
          {
            "name": "show_part",
            "type": "string",
            "example": "Back",
            "does": "Show a hidden part",
            "help": "Its name."
          }
        ],
        "example": {
          "title": "A chair",
          "model": "",
          "parts": [
            {
              "name": "Seat",
              "shape": "box",
              "width": 4.4,
              "height": 0.5,
              "depth": 4.4,
              "across": 0,
              "up": 3.5,
              "forward": 0,
              "colour": "#2563eb",
              "turn": 0,
              "tilt": 0,
              "about": "The part you sit on."
            },
            {
              "name": "Back",
              "shape": "box",
              "width": 4.4,
              "height": 4.2,
              "depth": 0.4,
              "across": 0,
              "up": 4,
              "forward": -2,
              "colour": "#2563eb",
              "turn": 0,
              "tilt": 0,
              "about": "Holds you up when you lean back."
            },
            {
              "name": "Front left leg",
              "shape": "cylinder",
              "width": 0.45,
              "height": 3.5,
              "depth": 0.45,
              "across": -1.8,
              "up": 0,
              "forward": 1.8,
              "colour": "#b45309",
              "turn": 0,
              "tilt": 0,
              "about": ""
            },
            {
              "name": "Front right leg",
              "shape": "cylinder",
              "width": 0.45,
              "height": 3.5,
              "depth": 0.45,
              "across": 1.8,
              "up": 0,
              "forward": 1.8,
              "colour": "#b45309",
              "turn": 0,
              "tilt": 0,
              "about": ""
            },
            {
              "name": "Back left leg",
              "shape": "cylinder",
              "width": 0.45,
              "height": 3.5,
              "depth": 0.45,
              "across": -1.8,
              "up": 0,
              "forward": -1.8,
              "colour": "#b45309",
              "turn": 0,
              "tilt": 0,
              "about": ""
            },
            {
              "name": "Back right leg",
              "shape": "cylinder",
              "width": 0.45,
              "height": 3.5,
              "depth": 0.45,
              "across": 1.8,
              "up": 0,
              "forward": -1.8,
              "colour": "#b45309",
              "turn": 0,
              "tilt": 0,
              "about": ""
            }
          ],
          "background": "#eef3f9",
          "controls": true,
          "spin": false
        }
      },
      "file": "components/0.11.0/viewer-3d.html"
    }
  }
};

// src/core/ready-made.js
var newest = (id2) => Object.keys(READY_MADE_FILES[id2]).at(-1);
var READY_MADE = Object.entries(READY_MADE_FILES).map(([id2, versions]) => ({ id: id2, ...versions[newest(id2)] }));

// src/core/assets.js
var svgUrl = (body, fill) => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="${fill}" stroke="none">${body}</g></svg>`
);
var BUILTIN_IMAGES = {
  star: svgUrl('<path d="M32 4l8.6 17.5 19.4 2.8-14 13.7 3.3 19.3L32 48.2 14.7 57.3 18 38 4 24.3l19.4-2.8z"/>', "#f5b301"),
  heart: svgUrl('<path d="M32 56S6 40 6 22a13 13 0 0 1 26-4 13 13 0 0 1 26 4c0 18-26 34-26 34z"/>', "#e5484d"),
  trophy: svgUrl('<path d="M18 6h28v14a14 14 0 0 1-28 0z"/><path d="M18 10H8v4a10 10 0 0 0 10 10zM46 10h10v4a10 10 0 0 1-10 10z" opacity=".7"/><rect x="28" y="34" width="8" height="12"/><rect x="18" y="46" width="28" height="8" rx="2"/>', "#e0a100"),
  tick: svgUrl('<circle cx="32" cy="32" r="28"/><path d="M18 33l9 9 19-20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', "#2fa36b"),
  cross: svgUrl('<circle cx="32" cy="32" r="28"/><path d="M22 22l20 20M42 22L22 42" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', "#e5484d"),
  water: svgUrl('<path d="M32 4C22 20 12 30 12 42a20 20 0 0 0 40 0C52 30 42 20 32 4z"/>', "#2f8fdd"),
  music: svgUrl('<path d="M24 10l30-6v38a8 8 0 1 1-6-7.7V14l-18 3.6V48a8 8 0 1 1-6-7.7z"/>', "#7c3aed"),
  smile: svgUrl('<circle cx="32" cy="32" r="28"/><circle cx="23" cy="26" r="4" fill="#4a3500"/><circle cx="41" cy="26" r="4" fill="#4a3500"/><path d="M20 38a14 14 0 0 0 24 0" fill="none" stroke="#4a3500" stroke-width="4" stroke-linecap="round"/>', "#f5c400")
};
var imageNames = (project) => [...Object.keys(BUILTIN_IMAGES), ...(project.assets || []).map((a) => a.name)];
var OWN = "Made for App Builder, CC0";
var BUILTIN_SOUNDS = {
  chime: { title: "Chime", credit: OWN, effect: true },
  pop: { title: "Pop", credit: OWN, effect: true },
  win: { title: "Win jingle", credit: OWN, effect: true },
  oops: { title: "Oops", credit: OWN, effect: true },
  beat: { title: "Beat loop", credit: OWN },
  calm: { title: "Calm", credit: OWN },
  upbeat: { title: "Upbeat", credit: OWN },
  sleepy: { title: "Music box", credit: OWN }
};
var soundNames = (project) => [...Object.keys(BUILTIN_SOUNDS), ...(project.sounds || []).map((a) => a.name)];

// src/core/extensions.js
var EXTENSIONS = {
  graphs: {
    id: "graphs",
    name: "Interactive Graphs",
    summary: "Plot a line and explore how its slope changes.",
    kinds: ["lineargraph"],
    cond: [],
    act: [],
    globals: []
  },
  charts: {
    id: "charts",
    name: "Charts",
    summary: "Turn any Table into a live bar, line or pie chart.",
    kinds: ["chart"],
    cond: [],
    act: [],
    globals: []
  },
  // Synth & Drums, Web MIDI and MIDI Instruments until 2.31.0. was: the ids they had, still read in saved apps, links and event text
  music: {
    id: "music",
    name: "Music",
    summary: "Play notes, instruments and drums, add a piano, and use a music keyboard you plug in.",
    kinds: ["piano"],
    cond: ["onPianoPlayed", "onMidiNote", "onMidiNoteOff", "onMidiCC"],
    act: ["playNote", "stopNote", "playDrum", "setSynthWave", "setPianoInstrument", "highlightNote", "clearHighlights"],
    globals: ["MIDI"],
    was: ["synth", "midi", "instruments"],
    wasNamed: "Synth & Drums, Web MIDI and MIDI Instruments"
  },
  model: {
    id: "model",
    name: "Pattern Trainer (AI Model)",
    summary: "Load a trained image or pose model (.json) from Pattern Trainer and classify photos or drawings.",
    kinds: [],
    cond: ["onModelReady"],
    act: ["classifyPicture"],
    globals: ["Model"]
  },
  export: {
    id: "export",
    name: "Export & Backup",
    summary: "Download tables as CSV or Excel (.xlsx), print them, open CSV and text files, add or download many pictures at once, and save or restore JSON backups.",
    kinds: [],
    cond: ["onBackupRestored", "onImported"],
    act: ["importCsv", "importText", "exportCsv", "exportXlsx", "exportBackup", "importBackup", "printTable", "printShown", "importPictures", "exportPictures"],
    globals: []
  },
  aichat: {
    id: "aichat",
    name: "AI chat",
    summary: "Copy a prompt made from your app\u2019s rows for your own AI chat, and paste its answer back into a table. The app itself never connects to an AI.",
    kinds: [],
    cond: ["onAnswerPasted"],
    act: ["copyPrompt", "pasteAnswer"],
    globals: []
  },
  maps: {
    id: "maps",
    name: "Maps & location",
    summary: "Show a table\u2019s rows as pins on a map, and use where someone is, if they allow it. The map\u2019s pictures need the internet.",
    kinds: ["map"],
    cond: ["onLocationFound"],
    act: ["findLocation", "centreMap"],
    globals: ["Location"]
  },
  codes: {
    id: "codes",
    name: "QR codes & barcodes",
    summary: "Show a QR code for a link or any words, and scan QR codes and the barcodes on packets with the camera.",
    kinds: ["qrcode", "scanner"],
    cond: ["onScanned"],
    act: [],
    globals: []
  },
  sensors: {
    id: "sensors",
    name: "Sensors & micro:bit",
    summary: "Use the temperature, light, sound, tilt and buttons of a micro:bit V2, or how a phone is tilted and shaken.",
    kinds: ["microbit", "phonesensors"],
    cond: ["onShaken", "onSent"],
    act: ["setIcon"],
    globals: []
  },
  speech: {
    id: "speech",
    name: "Speech",
    summary: "Read words aloud, and type what someone says into a box.",
    kinds: [],
    cond: ["onSpeechFinished"],
    act: ["sayAloud", "stopSpeech", "pauseSpeech", "resumeSpeech", "listenFor"],
    globals: []
  },
  webdata: {
    id: "webdata",
    name: "Data from websites",
    summary: "Fill a table with the weather, places, earthquakes, public holidays, exchange rates or wildlife, from free websites.",
    kinds: [],
    cond: ["onImported"],
    act: ["importData"],
    globals: []
  },
  formanswers: {
    id: "formanswers",
    name: "Google Form answers",
    summary: "A button that brings in what people send with your Google Form, such as messages from your website. You sign in to Google and pick the form\u2019s sheet.",
    kinds: [],
    cond: ["onImported"],
    act: ["importAnswers"],
    globals: []
  },
  // Functions written in a coding language (core/code-parts.js). They're called with the same block as any other function
  code: {
    id: "code",
    name: "Code",
    summary: "Write a function in Python or JavaScript for your events to use, or add a Code box where people write and run their own. Python needs the internet the first time.",
    kinds: ["codebox"],
    cond: ["onCodeFinished", "onCodeFailed", "forEachResult", "onBoxFinished", "onBoxFailed"],
    act: ["runBox"],
    globals: [],
    uses: (project) => (project.codes || []).length > 0
  },
  // A table's rows from a Google Sheet (core/online-source.js). An AI can write an app that
  // uses one; the person then connects their own sheet, as its address never goes in the text.
  online: {
    id: "online",
    name: "Google Sheets",
    summary: "Show a list from a Google Sheet. You and your group change the sheet, and everyone\u2019s app shows the latest. For adults and older students, as anyone with the app can read the whole sheet.",
    kinds: [],
    cond: ["onTableLoaded"],
    act: ["refreshTable", "openForm", "openSheet"],
    globals: [],
    uses: (project) => (project.variables || []).some((v) => v.table && v.source?.kind && v.source.kind !== "supabase")
  },
  // Rows in the maker's own Supabase project (core/supabase.js). item: it has a place of its own in the Project list, for settings
  // that belong to the whole app rather than a screen (panels/side.js). Not offered to an AI: only a person can connect a project.
  supabase: {
    id: "supabase",
    name: "Supabase",
    summary: "People sign in, and each person\u2019s rows are kept in your own Supabase project. For adults.",
    kinds: [],
    cond: ["onTableLoaded", "onTableFailed"],
    act: ["refreshTable"],
    globals: [],
    item: true,
    ai: false,
    uses: (project) => (project.variables || []).some((v) => v.table && v.source?.kind === "supabase")
  }
};
var EXTENSION_LIST = Object.values(EXTENSIONS);
var AI_EXTENSIONS = EXTENSION_LIST.filter((e) => e.ai !== false);
var EXTENSION_KINDS = new Set(EXTENSION_LIST.flatMap((e) => e.kinds));
var EXTENSION_CONDS = new Set(EXTENSION_LIST.flatMap((e) => e.cond));
var EXTENSION_ACTS = new Set(EXTENSION_LIST.flatMap((e) => e.act));
var NOW = new Map(EXTENSION_LIST.flatMap((e) => [e.id, ...e.was || []].map((id2) => [id2, e.id])));
var extensionId = (id2) => NOW.get(id2) ?? null;
var extensionIds = (ids) => [...new Set((Array.isArray(ids) ? ids : []).map(extensionId).filter(Boolean))];
function enabledExtensions(project) {
  return extensionIds(project?.extensions);
}
function hasExtension(project, id2) {
  return enabledExtensions(project).includes(id2);
}

// src/core/supabase.js
var isOwn = (v) => !!v?.table && v.source?.kind === "supabase";
var HIDDEN = { id: "_row_id", owner: "_row_owner", added: "_row_added" };
var REF = /^[a-z0-9]{20}$/;
function readProjectAddress(text) {
  let url;
  try {
    url = new URL(String(text ?? "").trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.port || url.username) return null;
  const ref = url.hostname.endsWith(".supabase.co") ? url.hostname.slice(0, -".supabase.co".length) : url.hostname === "supabase.com" ? /^\/dashboard\/project\/([^/]+)/.exec(url.pathname)?.[1] : "";
  return REF.test(ref || "") ? `https://${ref}.supabase.co` : null;
}
var PUBLISHABLE = /^sb_publishable_[\w-]+$/;
function keyProblem(text) {
  const key = String(text ?? "").trim();
  if (PUBLISHABLE.test(key)) return null;
  if (/sb_secret_/.test(key)) return { secret: true, message: "That\u2019s a secret key. It gets past every rule, so it must never go in an app. It hasn\u2019t been saved. Copy the publishable key instead." };
  if (/^eyJ/.test(key)) return { secret: true, message: "That\u2019s one of Supabase\u2019s older keys, and some of those are secret. It hasn\u2019t been saved. Copy the publishable key instead, which starts with sb_publishable_." };
  return { secret: false, message: "That isn\u2019t a publishable key. It starts with sb_publishable_." };
}
var soundProject = (p) => !!p?.address && readProjectAddress(p.address) === p.address && !keyProblem(p.key);
var id = (name) => `"${String(name).replace(/"/g, '""')}"`;
var MINE = `(select auth.uid()) = ${id(HIDDEN.owner)}`;
var ROW = Symbol("row in Supabase");
function cleanSupabase(project) {
  for (const v of project.variables) if (isOwn(v) && v.source.address) {
    project.supabase ||= { address: v.source.address, key: v.source.key };
    delete v.source.address;
    delete v.source.key;
    project.extensions = [.../* @__PURE__ */ new Set([...project.extensions || [], "supabase"])];
  }
  if (project.supabase && !soundProject(project.supabase)) delete project.supabase;
}

// src/core/online-source.js
var isOnline = (v) => !!v?.table && !!v.source?.kind;
var isSheet = (v) => isOnline(v) && !isOwn(v);

// src/core/every-screen.js
function guestsOf(project, screen) {
  const names = new Set((screen?.objects || []).map((o) => o.name)), guests = [];
  for (const s of project?.screens || []) {
    if (s.id === screen?.id) continue;
    const ids = /* @__PURE__ */ new Set();
    for (const o of s.objects || []) {
      if (!o.everyScreen || names.has(o.name) || (o.notOn || []).includes(screen.id)) continue;
      for (const i of o.instances) if (!i.parent) ids.add(i.id);
    }
    if (!ids.size) continue;
    const all2 = s.objects.flatMap((o) => o.instances);
    for (let more = true; more; ) {
      more = false;
      for (const i of all2) if (i.parent && ids.has(i.parent) && !ids.has(i.id)) {
        ids.add(i.id);
        more = true;
      }
    }
    for (const o of s.objects) {
      const instances = o.instances.filter((i) => ids.has(i.id));
      if (!instances.length || names.has(o.name)) continue;
      names.add(o.name);
      guests.push({ ...o, instances, home: s.id });
    }
  }
  return guests;
}
function withEveryScreen(project, screen) {
  if (!screen || !project?.screens?.some((s) => s.objects?.some((o) => o.everyScreen))) return screen;
  const guests = guestsOf(project, screen);
  return guests.length ? { ...screen, objects: [...guests, ...screen.objects || []] } : screen;
}
function cleanEveryScreen(project) {
  const ids = new Set(project.screens.map((s) => s.id));
  for (const s of project.screens) for (const o of s.objects) {
    if (o.everyScreen !== void 0 && (o.everyScreen !== true || o.instances.every((i) => i.parent))) delete o.everyScreen;
    if (o.notOn === void 0) continue;
    o.notOn = o.everyScreen && Array.isArray(o.notOn) ? o.notOn.filter((id2) => ids.has(id2) && id2 !== s.id) : [];
    if (!o.notOn.length) delete o.notOn;
  }
}

// src/core/web-page.js
var WEB_PAGE = "WebPage";
var WEB_ID = "web-page";
function pageId(project) {
  const ids = new Set(project.screens.flatMap((s) => (s.objects || []).flatMap((o) => (o.instances || []).map((i) => i.id))));
  let id2 = WEB_ID;
  while (ids.has(id2)) id2 += "-";
  return id2;
}
function withWebPage(project, screen) {
  const { messages: m } = messageFacts(project);
  if (!m || !screen || hasWebPageConflict(project)) return screen;
  const object = { name: WEB_PAGE, virtualPage: true, kind: "embed", instanceVars: [], instances: [{
    id: pageId(project),
    text: "",
    page: "",
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    visible: true,
    vars: {},
    sends: m.listens.join(", "),
    listens: m.sends.join(", ")
  }] };
  return { ...screen, objects: [...screen.objects || [], object] };
}

// src/core/project.js
var DEVICES = {
  web: { ...SIZES.web, label: "Web page" },
  wide: { ...SIZES.wide, label: "Widescreen" },
  phone: { ...SIZES.phone, label: "Phone" }
};
var THEMES = {
  light: { label: "Light" },
  dark: { label: "Dark" },
  warm: { label: "Warm" },
  contrast: { label: "High contrast" }
};
function sizeOf(project, scr) {
  const base = DEVICES[project?.device] || DEVICES.web;
  const h = scr?.height && Number(scr.height) > base.h ? Math.min(3e3, Math.round(Number(scr.height))) : base.h;
  return h === base.h ? base : { w: base.w, h, viewH: base.h, label: base.label };
}
var PROP_NAMES = ["text", "x", "y", "w", "h", "visible"];
function newScreen(name = "Screen") {
  return { id: uid("s"), name, objects: [], events: [] };
}
function newProject(name = "My app") {
  return { version: POSITIONS_FROM, name, device: "web", features: { level: 4 }, variables: [], screens: [newScreen("Home")] };
}
function uniqueObjectName(screen, base) {
  const names = new Set(screen.objects.map((o) => o.name));
  let n = 1;
  while (names.has(base + n)) n++;
  return base + n;
}
function addObject(screen, kind, size = DEVICES.web, base = OBJECT_KINDS[kind].base) {
  const k = OBJECT_KINDS[kind];
  const name = uniqueObjectName(screen, base);
  const bottom = screen.objects.flatMap((o) => o.instances).reduce((m, i) => Math.max(m, i.y + i.h), 8);
  const y = Math.min(bottom + 16, size.h - k.props.h - 8);
  const inst = { id: uid("i"), x: Math.round((size.w - k.props.w) / 2), y, w: k.props.w, h: k.props.h, text: k.props.text, visible: true, vars: {}, ...k.extra || {} };
  const obj2 = { name, kind, instanceVars: [], instances: [inst] };
  if (kind === "menu") {
    obj2.everyScreen = true;
    Object.assign(inst, { x: 0, w: size.w, ...bottom <= 8 ? { y: 0 } : {} });
  }
  screen.objects.push(obj2);
  return { obj: obj2, inst };
}
function duplicateInstance(obj2, inst, size = DEVICES.web, screen = null) {
  const copy = JSON.parse(JSON.stringify(inst));
  copy.id = uid("i");
  copy.x = Math.min(inst.x + 16, size.w - inst.w);
  copy.y = Math.min(inst.y + inst.h + 12, size.h - inst.h);
  const boxes = [[inst.id, copy.id]], inside = [];
  for (const [from, to] of boxes) for (const { obj: o, inst: i } of childrenOf(screen, from)) {
    const c = { ...JSON.parse(JSON.stringify(i)), id: uid("i"), parent: to };
    inside.push([o, c]);
    boxes.push([i.id, c.id]);
  }
  obj2.instances.push(copy);
  for (const [o, c] of inside) o.instances.push(c);
  return copy;
}
function findInstance(screen, id2) {
  for (const obj2 of screen.objects) {
    const inst = obj2.instances.find((i) => i.id === id2);
    if (inst) return { obj: obj2, inst };
  }
  return null;
}
function childrenOf(screen, parentId, tabName = null) {
  const out = [];
  for (const obj2 of screen?.objects || []) {
    for (const inst of obj2.instances || []) {
      if (inst.parent !== parentId) continue;
      if (tabName != null && (inst.tab || "") !== tabName) continue;
      out.push({ obj: obj2, inst });
    }
  }
  return out;
}
function ancestorsOf(screen, instId) {
  const out = [];
  const seen = /* @__PURE__ */ new Set([instId]);
  let cur = findInstance(screen, instId)?.inst?.parent;
  while (cur && !seen.has(cur)) {
    seen.add(cur);
    out.push(cur);
    cur = findInstance(screen, cur)?.inst?.parent;
  }
  return out;
}
function descendantsOf(screen, parentId) {
  const out = [];
  const queue = [parentId];
  const seen = /* @__PURE__ */ new Set([parentId]);
  while (queue.length) {
    const pid = queue.shift();
    for (const hit of childrenOf(screen, pid)) {
      if (seen.has(hit.inst.id)) continue;
      seen.add(hit.inst.id);
      out.push(hit);
      queue.push(hit.inst.id);
    }
  }
  return out;
}
function canReparent(screen, childId, targetParentId) {
  if (!targetParentId) return true;
  if (childId === targetParentId) return false;
  const target = findInstance(screen, targetParentId);
  if (!target || !isContainerKind(target.obj.kind)) return false;
  if (ancestorsOf(screen, targetParentId).includes(childId)) return false;
  const isCards = (id2) => findInstance(screen, id2)?.obj.kind === "repeater";
  if ([targetParentId, ...ancestorsOf(screen, targetParentId)].some(isCards) && [childId, ...descendantsOf(screen, childId).map((d) => d.inst.id)].some(isCards)) return false;
  return true;
}
function reparentInstance(screen, childId, targetParentId, { tab = null, side = null, x = null, y = null, insertBeforeId = null } = {}) {
  const hit = findInstance(screen, childId);
  if (!hit || !canReparent(screen, childId, targetParentId)) return false;
  const { obj: obj2, inst } = hit;
  if (!targetParentId) {
    delete inst.parent;
    delete inst.tab;
    delete inst.side;
    delete inst.fill;
  } else {
    const target = findInstance(screen, targetParentId);
    inst.parent = targetParentId;
    if (target.obj.kind === "tabs") {
      const names = tabNames(target.inst.tabs);
      inst.tab = tab && names.includes(tab) ? tab : target.inst.value || names[0] || "";
    } else {
      delete inst.tab;
    }
    if (side === "back" && hasSides(target.obj)) inst.side = side;
    else delete inst.side;
    const targetLayout = insideLayout(target.obj.kind, target.inst);
    if (targetLayout === "free") delete inst.fill;
  }
  if (x != null) inst.x = Math.max(0, Math.round(x));
  if (y != null) inst.y = Math.max(0, Math.round(y));
  const cards = findInstance(screen, targetParentId);
  if (cards?.obj.kind === "repeater") placeOnCard(screen, cards.inst, inst);
  if (insertBeforeId && insertBeforeId !== childId) {
    const fromIdx = screen.objects.indexOf(obj2);
    const beforeObj = findInstance(screen, insertBeforeId)?.obj;
    const toIdx = beforeObj ? screen.objects.indexOf(beforeObj) : -1;
    if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) {
      screen.objects.splice(fromIdx, 1);
      const nextIdx = screen.objects.indexOf(beforeObj);
      screen.objects.splice(nextIdx, 0, obj2);
    }
  }
  return true;
}
function moveChildOrder(screen, childId, delta) {
  const hit = findInstance(screen, childId);
  if (!hit || !delta) return false;
  const parentId = hit.inst.parent || null;
  const tab = hit.inst.tab || null;
  const siblings = parentId ? childrenOf(screen, parentId, tab) : screen.objects.flatMap((o) => o.instances.filter((i) => !i.parent).map((i) => ({ obj: o, inst: i })));
  const idx = siblings.findIndex((s) => s.inst.id === childId);
  const swapIdx = idx + (delta > 0 ? 1 : -1);
  if (idx < 0 || swapIdx < 0 || swapIdx >= siblings.length) return false;
  const aObj = siblings[idx].obj;
  const bObj = siblings[swapIdx].obj;
  if (aObj === bObj) return false;
  const aPos = screen.objects.indexOf(aObj);
  const bPos = screen.objects.indexOf(bObj);
  if (aPos < 0 || bPos < 0) return false;
  screen.objects[aPos] = bObj;
  screen.objects[bPos] = aObj;
  return true;
}
function deleteInstance(screen, id2, { deleteChildren = false } = {}) {
  const hit = findInstance(screen, id2);
  if (!hit) return;
  if (deleteChildren) {
    const desc = descendantsOf(screen, id2).map((d) => d.inst.id);
    for (const did of desc) {
      const dh = findInstance(screen, did);
      if (!dh) continue;
      dh.obj.instances = dh.obj.instances.filter((i) => i.id !== did);
      if (!dh.obj.instances.length) screen.objects = screen.objects.filter((o) => o !== dh.obj);
    }
  } else {
    const parentOfDeleted = hit.inst.parent || null;
    const tabOfDeleted = hit.inst.tab || null;
    for (const { inst: ch } of childrenOf(screen, id2)) {
      if (parentOfDeleted) {
        ch.parent = parentOfDeleted;
        if (tabOfDeleted) ch.tab = tabOfDeleted;
        else delete ch.tab;
        delete ch.side;
      } else {
        delete ch.side;
        delete ch.parent;
        delete ch.tab;
        delete ch.fill;
        ch.x = Math.max(0, Math.round((hit.inst.x || 0) + (ch.x || 0)));
        ch.y = Math.max(0, Math.round((hit.inst.y || 0) + (ch.y || 0)));
      }
    }
  }
  hit.obj.instances = hit.obj.instances.filter((i) => i.id !== id2);
  if (!hit.obj.instances.length) screen.objects = screen.objects.filter((o) => o !== hit.obj);
}
var isTable = (v) => !!v?.table;
var isList = (v) => Array.isArray(v?.value) && !v.table;
var tableFields = (v) => (v?.table?.fields || []).map((f) => f.name);
var FIELD_TYPES = [["text", "Text"], ["number", "Number"], ["list", "List"], ["picture", "Picture"], ["sound", "Sound"]];
var linkKeys = (project, tableName) => {
  const t = project.variables.find((v) => v.name === tableName && v.table);
  const key = t?.table.fields[0]?.name;
  return key ? t.value.map((r) => String(r[key] ?? "")) : [];
};
var linksTo = (project, tableName) => project.variables.filter(isTable).flatMap((v) => v.table.fields.filter((f) => f.type === "link" && f.to === tableName).map((f) => ({ table: v, field: f })));
function renameKey(project, tableName, from, to) {
  if (from === to || from === "") return 0;
  let n = 0;
  for (const { table, field } of linksTo(project, tableName)) for (const r of table.value) if (r[field.name] === from) {
    r[field.name] = to;
    n++;
  }
  return n;
}
function nestedView(project, parentName, childName, fieldName) {
  const parent2 = project.variables.find((v) => v.name === parentName && v.table);
  const child = project.variables.find((v) => v.name === childName && v.table);
  const key = parent2?.table.fields[0]?.name;
  if (!parent2 || !child || !key) return [];
  return parent2.value.map((r) => ({ ...r, [childName]: child.value.filter((c) => c[fieldName] === r[key]).map((c) => Object.fromEntries(Object.entries(c).filter(([k]) => k !== fieldName))) }));
}
function unlinkTable(project, tableName) {
  for (const { field } of linksTo(project, tableName)) {
    field.type = "text";
    delete field.to;
  }
}
function tableColumns(project, inst) {
  const v = project.variables.find((x) => x.name === inst.source && x.table);
  const all2 = tableFields(v);
  const want = String(inst.columns || "").split(",").map((x) => x.trim()).filter(Boolean);
  return want.length ? want.filter((f) => all2.includes(f)) : all2;
}
function newTable(name) {
  return { name, table: { fields: [{ name: "name", type: "text" }] }, value: [] };
}
function parseCells(text) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n").replace(/\n+$/, "");
  if (src === "") return [];
  const sep = src.includes("	") ? "	" : ",";
  const rows = [[]];
  let cell = "", i = 0, quoted = false;
  while (i < src.length) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i += 2;
        continue;
      }
      if (c === '"') {
        quoted = false;
        i++;
        continue;
      }
      cell += c;
      i++;
      continue;
    }
    if (c === '"' && cell === "") {
      quoted = true;
      i++;
      continue;
    }
    if (c === sep) {
      rows.at(-1).push(cell);
      cell = "";
      i++;
      continue;
    }
    if (c === "\n") {
      rows.at(-1).push(cell);
      cell = "";
      rows.push([]);
      i++;
      continue;
    }
    cell += c;
    i++;
  }
  rows.at(-1).push(cell);
  return rows.map((r) => r.map((x) => x.trim()));
}
function pasteRows(table, text, { row = 1, field } = {}) {
  const fields = table.table.fields;
  let cells = parseCells(text);
  let col = Math.max(0, fields.findIndex((f) => f.name === field));
  if (cells.length > 1 && cells[0].every((c, i) => fields[col + i] && c.toLowerCase() === fields[col + i].name.toLowerCase())) cells = cells.slice(1);
  if (!cells.length) return { rows: 0, skipped: 0 };
  let skipped = 0;
  const writes = [];
  for (const [ri, r] of cells.entries()) {
    for (const [ci, c] of r.entries()) {
      const f = fields[col + ci];
      if (!f) {
        if (c !== "") skipped++;
        continue;
      }
      const res = fieldValue(f.type, c);
      if (res.error) return { error: `row ${row + ri}, ${f.name}: ${res.error}` };
      writes.push([row - 1 + ri, f.name, res.value]);
    }
  }
  for (const [ri, name, value] of writes) {
    while (table.value.length <= ri) table.value.push(Object.fromEntries(fields.map((f) => [f.name, f.type === "number" ? null : f.type === "list" ? [] : ""])));
    table.value[ri][name] = value;
  }
  return { rows: cells.length, skipped };
}
function groupsOf(project) {
  return project?.groups || [];
}
function groupMembers(project, name) {
  return groupsOf(project).find((g) => g.name === name)?.members || null;
}
function objectMatchesKinds(o, kinds) {
  if (!kinds) return true;
  if (o.kind !== "group") return kinds.includes(o.kind);
  return (o.memberKinds?.length || 0) > 0 && o.memberKinds.every((k) => kinds.includes(k));
}
function groupInfo(project, screen, g) {
  const byName = new Map((screen?.objects || []).map((o) => [o.name, o]));
  let present = g.members.map((n) => byName.get(n)).filter(Boolean);
  if (!present.length && project?.screens) {
    const all2 = /* @__PURE__ */ new Map();
    for (const s of project.screens) for (const o of s.objects || []) if (!all2.has(o.name)) all2.set(o.name, o);
    present = g.members.map((n) => all2.get(n)).filter(Boolean);
  }
  const memberKinds = [...new Set(present.map((o) => o.kind))];
  const vars = present.length ? present[0].instanceVars.map((v) => v.name).filter((n) => present.every((o) => o.instanceVars.some((v) => v.name === n))) : [];
  const behaviours = present.length ? (present[0].behaviours || []).map((b) => b.id).filter((id2) => present.every((o) => o.behaviours?.some((b) => b.id === id2))) : [];
  return { present, memberKinds, vars, behaviours };
}
var givesNumber = (o) => o.kind === "input" && o.instances[0]?.takes === "number";
function scopeFor(project, screen) {
  screen = withWebPage(project, withEveryScreen(project, screen));
  const objs = (screen?.objects || []).map((o) => ({
    name: o.name,
    kind: o.kind,
    ...o.virtualPage ? { virtualPage: true } : {},
    vars: o.instanceVars.map((v) => v.name),
    ...o.behaviours?.length ? { behaviours: o.behaviours.map((b) => b.id), dropOn: behaviourOf(o, "draggable")?.dropOn } : {},
    ...givesNumber(o) ? { number: true } : {},
    ...o.kind === "embed" ? { sends: messageNames(o.instances[0]?.sends), listens: messageNames(o.instances[0]?.listens) } : {}
  }));
  const groups = groupsOf(project).map((g) => {
    const { memberKinds, vars, behaviours } = groupInfo(project, screen, g);
    return { name: g.name, kind: "group", members: [...g.members], memberKinds, vars, ...behaviours.length ? { behaviours } : {} };
  });
  return {
    objects: [...objs, ...groups],
    groups: groupsOf(project).map((g) => ({ name: g.name, members: [...g.members] })),
    variables: project.variables.filter((v) => !Array.isArray(v.value)).map((v) => v.name),
    lists: project.variables.filter(isList).map((v) => v.name),
    tables: project.variables.filter(isTable).map((v) => v.name),
    onlineTables: project.variables.filter(isOnline).map((v) => v.name),
    sheetTables: project.variables.filter(isSheet).map((v) => v.name),
    tableFields: Object.fromEntries(project.variables.filter(isTable).map((v) => [v.name, tableFields(v)])),
    screens: project.screens.map((s) => ({ id: s.id, name: s.name })),
    functions: (project.functions || []).map((f) => ({ name: f.name, params: [...f.params], gives: givesValue(f) })).concat(codesOf(project).map((c) => ({ name: c.name, ...signature(c), gives: false, code: true }))),
    // called the same way
    codes: codesOf(project).map((c) => c.name),
    pictures: imageNames(project),
    sounds: soundNames(project)
  };
}
function exprScopeFor(project, screen, fn) {
  screen = withWebPage(project, withEveryScreen(project, screen));
  const objStarts = Object.fromEntries((screen?.objects || []).map((o) => {
    const i = o.instances[0] || {};
    const k = OBJECT_KINDS[o.kind] || {};
    const vals = { text: i.text ?? "", x: i.x ?? 0, y: i.y ?? 0, w: i.w ?? 0, h: i.h ?? 0, visible: i.visible !== false };
    for (const [key, v] of Object.entries(k.extra || {})) vals[key] = i[key] ?? v;
    for (const name of readableProps(o.kind)) if (!(name in vals) && storedProp(o.kind, name) in vals) vals[name] = vals[storedProp(o.kind, name)];
    if (givesNumber(o)) vals.value = inputValue(i);
    if (k.exposes?.includes("playing")) vals.playing = false;
    if (k.exposes?.includes("enabled")) vals.enabled = true;
    for (const b of o.behaviours || []) if (BEHAVIOURS[b.id]) vals[BEHAVIOURS[b.id].name] = startValues(b);
    for (const iv of o.instanceVars) vals[iv.name] = i.vars && iv.name in i.vars ? i.vars[iv.name] : iv.value;
    return [o.name, vals];
  }));
  const groupEntries = groupsOf(project).map((g) => {
    const { present, vars } = groupInfo(project, screen, g);
    if (present.length && objStarts[present[0].name]) objStarts[g.name] = { ...objStarts[present[0].name] };
    const props = /* @__PURE__ */ new Set([...PROP_NAMES, ...vars]);
    if (present.length) {
      for (const p of behaviourNames(present[0])) if (present.every((o) => behaviourNames(o).includes(p))) props.add(p);
      const firstReadable = [...readableProps(present[0].kind), ...OBJECT_KINDS[present[0].kind]?.exposes || []];
      for (const p of firstReadable) {
        if (present.every((o) => readableProps(o.kind).includes(p) || (OBJECT_KINDS[o.kind]?.exposes || []).includes(p))) props.add(p);
      }
    }
    return [g.name, props];
  });
  const start = {
    vars: Object.fromEntries(project.variables.map((v) => [v.name, v.value])),
    objects: objStarts
  };
  return {
    start,
    fields: new Set(project.variables.filter(isTable).flatMap(tableFields).concat(codeWords(project))),
    vars: /* @__PURE__ */ new Set([...project.variables.map((v) => v.name), ...fn?.params || []]),
    params: new Set(fn?.params || []),
    pictures: imageNames(project),
    sounds: soundNames(project),
    functions: new Map((project.functions || []).map((f) => [f.name, f.params])),
    codes: new Set(codesOf(project).map((c) => c.name)),
    inside: BEHAVIOUR_VALUES,
    // what comes after a behaviour's name: Card.Draggable.enabled
    // an Embed's values are the names it sends (Sim.period)
    objects: new Map([
      ...(screen?.objects || []).map((o) => [o.name, /* @__PURE__ */ new Set([
        ...PROP_NAMES,
        ...readableProps(o.kind),
        ...OBJECT_KINDS[o.kind]?.exposes || [],
        ...behaviourNames(o),
        ...o.instanceVars.map((v) => v.name),
        ...givesNumber(o) ? ["value"] : [],
        ...onCard(screen, o) ? ["index", "row"] : [],
        ...o.kind === "embed" ? messageNames(o.instances[0]?.sends) : []
      ])]),
      ...groupEntries,
      ...codesOf(project).map((c) => [c.name, new Set(CODE_VALUES)]),
      // OrderList.result
      ...hasExtension(project, "music") ? [["MIDI", /* @__PURE__ */ new Set(["note", "velocity", "channel", "cc", "value", "device", "input"])]] : [],
      ...hasExtension(project, "maps") ? [["Location", /* @__PURE__ */ new Set(["lat", "lon", "accuracy"])]] : [],
      ...hasExtension(project, "model") ? [["Model", /* @__PURE__ */ new Set(["label", "confidence", "scores", "classes", "probs"])]] : []
    ])
  };
}
function isIdentifier(s) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(s) && s !== "true" && s !== "false";
}
function checkProject(p) {
  if (!p || typeof p !== "object" || !Array.isArray(p.screens) || !p.screens.length) throw new Error("This file is not an app project.");
  if (p.webPage !== void 0) {
    const m = cleanMessages(p.webPage);
    if (m) p.webPage = { sends: m.sends.join(", "), listens: m.listens.join(", "), choices: m.choices };
    else delete p.webPage;
  }
  if (p.fit !== void 0) {
    const fit = fitOf(p.fit);
    if (fit === void 0) delete p.fit;
    else p.fit = fit;
  }
  if (p.phones !== void 0 && p.phones !== true) delete p.phones;
  if (p.plan !== void 0 && (typeof p.plan !== "string" || !p.plan.trim() || p.plan.length > 2e4)) delete p.plan;
  if (p.appId !== void 0 && !/^[a-z0-9]{12,32}$/.test(p.appId)) delete p.appId;
  p.variables ||= [];
  for (const v of p.variables) if (v.table) {
    v.table.fields ||= [];
    if (!Array.isArray(v.value)) v.value = [];
  }
  for (const v of p.variables) for (const f of v.table?.fields || []) if (f.type === "link" && !p.variables.some((t) => t.table && t.name === f.to && t !== v)) {
    f.type = "text";
    delete f.to;
  }
  cleanSupabase(p);
  p.allScreens ||= { events: [] };
  p.allScreens.events ||= [];
  p.functions ||= [];
  for (const f of p.functions) {
    f.id ||= uid("f");
    f.params ||= [];
    f.events ||= [];
    if (!f.events.length) f.events.push(newEvent());
  }
  cleanCodes(p);
  if (Array.isArray(p.groups)) p.groups = p.groups.filter((g) => g && g.name).map((g) => ({ name: String(g.name), members: Array.isArray(g.members) ? g.members.map(String) : [] }));
  if (p.extensions !== void 0) {
    p.extensions = enabledExtensions(p);
    if (!p.extensions.length) delete p.extensions;
  }
  joinActions(p);
  p.assets ||= [];
  p.sounds ||= [];
  if (Array.isArray(p.pages)) p.pages = p.pages.filter((a) => a && typeof a === "object").map((a) => a.component === void 0 ? a : { name: String(a.name), component: String(a.component), version: String(a.version), settings: a.settings });
  p.device ||= "phone";
  p.features ||= { level: 4 };
  const seen = /* @__PURE__ */ new Set();
  for (const s of p.screens) {
    s.objects ||= [];
    s.events ||= [];
    for (const o of s.objects) {
      o.instanceVars ||= [];
      o.instances ||= [];
      cleanBehaviours(o);
      if (o.kind === "lineargraph") for (const i of o.instances) {
        const value = Number(i.value ?? 1), intercept = Number(i.intercept ?? 1);
        i.value = Number.isFinite(value) ? Math.max(-5, Math.min(5, value)) : 1;
        i.intercept = Number.isFinite(intercept) ? intercept : 1;
      }
      if (o.kind === "input") for (const i of o.instances) cleanInput(i);
      if (o.kind === "ticklist") for (const i of o.instances) i.chosen = Array.isArray(i.chosen) ? i.chosen.filter((c) => typeof c === "string") : [];
      if (o.kind === "piano") {
        for (const i of o.instances) if (!instrumentVoice(i.instrument)) i.instrument = "Piano";
      }
      for (const i of o.instances) {
        let id2 = String(i.id ?? "");
        if (!id2 || seen.has(id2)) {
          let n = 1;
          while (seen.has(`${id2 || "i"}-${n}`)) n++;
          id2 = `${id2 || "i"}-${n}`;
        }
        i.id = id2;
        seen.add(id2);
      }
    }
    const byId = /* @__PURE__ */ new Map();
    for (const o of s.objects) for (const i of o.instances) byId.set(i.id, { obj: o, inst: i });
    for (const o of s.objects) {
      for (const i of o.instances) {
        if (!i.parent) continue;
        const target = byId.get(i.parent);
        if (!target || !isContainerKind(target.obj.kind) || i.parent === i.id) {
          delete i.parent;
          delete i.tab;
          delete i.fill;
          delete i.side;
          continue;
        }
        if ("side" in i && (!hasSides(target.obj) || i.side !== "back" && i.side !== "both")) delete i.side;
        const walk = /* @__PURE__ */ new Set([i.id]);
        let cur = i.parent, cycle = false;
        while (cur) {
          if (walk.has(cur)) {
            cycle = true;
            break;
          }
          walk.add(cur);
          cur = byId.get(cur)?.inst?.parent;
        }
        if (cycle) {
          delete i.parent;
          delete i.tab;
          delete i.fill;
        }
      }
    }
  }
  for (const s of p.screens) cleanCards(s);
  cleanEveryScreen(p);
  return countFromZero(p);
}
export {
  DEVICES,
  FIELD_TYPES,
  PROP_NAMES,
  THEMES,
  addObject,
  ancestorsOf,
  canReparent,
  checkProject,
  childrenOf,
  deleteInstance,
  descendantsOf,
  duplicateInstance,
  exprScopeFor,
  fieldValue,
  findInstance,
  groupMembers,
  groupsOf,
  isIdentifier,
  isList,
  isTable,
  linkKeys,
  linksTo,
  moveChildOrder,
  nestedView,
  newEvent,
  newProject,
  newScreen,
  newTable,
  objectMatchesKinds,
  parseCells,
  parseValue,
  pasteRows,
  renameKey,
  reparentInstance,
  scopeFor,
  sizeOf,
  tableColumns,
  tableFields,
  uid,
  uniqueObjectName,
  unlinkTable
};
