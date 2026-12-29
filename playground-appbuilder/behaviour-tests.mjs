// Bundled from edu-matthew-pham/waypoints-tools app-builder/src/edu/behaviour-tests.js @ 7ba1ade (App Builder 2.70.0): behaviour tests for App Builder steps, and checkText (sheet text + the student's own tests), run by tools/check-appbuilder.mjs
// src/core/sensors.js
var SENSORS = {
  microbit: { reads: ["temperature", "light", "sound", "tiltX", "tiltY"], buttons: ["A", "B", "A+B", "logo"] },
  phonesensors: { reads: ["tiltX", "tiltY", "heading", "sound"], buttons: [] }
};
var ICONS = ["heart", "yes", "no", "happy", "sad", "surprised", "asleep", "up", "down", "left", "right"];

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
var NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
var noteName = (note) => NOTE_NAMES[note % 12];
var PIANO_LOW = 60;
var PIANO_HIGH = 83;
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

// ../event-core/names.js
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
function closest(name2, candidates) {
  const want = String(name2 ?? "");
  const list = [...new Set([...candidates || []].map(String))].filter((c) => c && c !== want);
  if (!want || !list.length) return "";
  const same3 = list.filter((c) => c.toLowerCase() === want.toLowerCase());
  if (same3.length === 1) return same3[0];
  const limit = want.length <= 4 ? 1 : 2;
  let best = "", bestD = Infinity, tie = false;
  for (const c of list) {
    const dd = distance(want.toLowerCase(), c.toLowerCase());
    if (dd < bestD) {
      best = c;
      bestD = dd;
      tie = false;
    } else if (dd === bestD) tie = true;
  }
  return bestD <= limit && !tie ? best : "";
}
var meant = (name2, candidates) => {
  const c = closest(name2, candidates);
  return c ? ` Did you mean ${c}?` : "";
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
    const two3 = src.slice(i, i + 2);
    if (["==", "!=", "<=", ">="].includes(two3)) {
      toks.push({ t: "cmp", v: two3 });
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
function fieldOf(rec, name2, what = "This") {
  if (!isRecord(rec)) throw new ExprError(`${what} isn't a row of a table, so it has no field "${name2}"`);
  if (!(name2 in rec)) {
    const lower = Object.keys(rec).find((k) => k.toLowerCase() === name2.toLowerCase());
    throw new ExprError(lower ? `Use .${lower} (small letters), not .${name2}` : `There's no field "${name2}". The fields are ${Object.keys(rec).join(", ") || "none yet"}.`);
  }
  return rec[name2];
}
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
var EACH = { max: ["biggest", "(lives - 1, 0)"], min: ["smallest", "(score, 100)"], average: ["average", null] };
function numbersOf(fn, args, name2) {
  const [list, field] = args, [what, two3] = EACH[fn], called = name2 || "The list";
  const forms = `${fn}(scores), or a table and a field: ${fn}(trials, "time")`;
  if (!Array.isArray(list)) {
    if (two3 && args.length > 1) return args.map((v) => needNum(v));
    throw new ExprError(`${fn}() needs a list, like ${forms}${two3 ? `. Or numbers to choose from: ${fn}${two3}` : ""}`);
  }
  if (args.length > 2) throw new ExprError(`${fn}() takes one list, like ${forms}`);
  const table = list.some(isRecord);
  if (table && args.length === 1) throw new ExprError(`${called} is a table, so say which field to use: ${fn}(${name2 || "trials"}, "${Object.keys(list.find(isRecord))[0]}")`);
  if (!table && list.length && args.length === 2) throw new ExprError(`${called} is a list, so it has no fields. Use ${fn}(${name2 || "scores"})`);
  const values = table ? list.map((r) => fieldOf(r, fmt(field), "This")) : list;
  const numbers = values.filter((v) => v !== null && (typeof v !== "string" || v.trim() !== "")).map((v) => {
    const n = typeof v === "number" || typeof v === "string" ? Number(v) : NaN;
    if (!Number.isFinite(n)) throw new ExprError(`${fn}() needs numbers, but ${called} has ${typeof v === "string" ? `"${v}"` : "something else"} in it`);
    return n;
  });
  if (!numbers.length && list.length) throw new ExprError(`${called} has only blanks${table ? ` in ${fmt(field)}` : ""}, so it has no ${what}${fn === "average" ? "" : " number"}.`);
  if (!numbers.length) throw new ExprError(`${called} is empty, so it has no ${what}${fn === "average" ? "" : " number"}.${name2 ? ` Check that count(${name2}) > 0 first.` : ""}`);
  return numbers;
}
function roundTo(x, places = 0) {
  if (!Number.isInteger(needNum(places)) || places < 0 || places > 10) throw new ExprError("round() keeps 0 to 10 decimal places, like round(price, 2)");
  const text = String(needNum(x));
  if (!places || text.includes("e")) return Math.round(x * 10 ** places) / 10 ** places;
  return Number(`${Math.round(Number(`${text}e${places}`))}e-${places}`);
}
var NEW_NAMES = /* @__PURE__ */ new Set(["average", "asMoney", "asDate", "daysBetween", "addDays"]);
var DAY = 864e5;
function dayNumber(value, fn) {
  const text = fmt(value).trim();
  if (!text) return null;
  const [, y, m, d] = (/^(\d{4})-(\d{2})-(\d{2})$/.exec(text) || []).map(Number);
  const ms2 = Date.UTC(y, m - 1, d);
  if (!y || new Date(ms2).getUTCMonth() !== m - 1 || new Date(ms2).getUTCDate() !== d) throw new ExprError(`${fn}() needs a YYYY-MM-DD date, like today() or "2027-01-05", but this is "${text}"`);
  return ms2 / DAY;
}
function daysBetween(start, end) {
  const a = dayNumber(start, "daysBetween"), b = dayNumber(end, "daysBetween");
  return a === null || b === null ? null : b - a;
}
function addDays(date, days) {
  const from = dayNumber(date, "addDays"), n = needNum(days);
  if (!Number.isInteger(n)) throw new ExprError(`addDays() needs a whole number of days, but this is ${fmt(n)}. Use round(...) on it first.`);
  if (from === null) return "";
  const to = new Date((from + n) * DAY);
  if (!(to.getUTCFullYear() >= 1e3 && to.getUTCFullYear() <= 9999)) throw new ExprError(`addDays() can't go as far as ${fmt(n)} days from ${fmt(date)}`);
  return to.toISOString().slice(0, 10);
}
function asMoney(x, sign = "$") {
  if (x === null || x === "") return "";
  const [whole2, cents] = Math.abs(roundTo(x, 2)).toFixed(2).split(".");
  return `${roundTo(x, 2) < 0 ? "-" : ""}${fmt(sign)}${whole2.replace(/\B(?=(\d{3})+$)/g, ",")}.${cents}`;
}
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function asDate(value, size = "long") {
  const text = fmt(value).trim();
  if (!text) return "";
  if (size !== "long" && size !== "short") throw new ExprError('asDate() is "long" or "short", like asDate(today(), "short")');
  const [, year, month, day] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text) || [];
  if (!year || !MONTHS[month - 1] || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) throw new ExprError(`asDate() needs a YYYY-MM-DD date, like today() or "2027-01-05", but this is "${text}"`);
  return size === "short" ? `${Number(day)} ${MONTHS[month - 1].slice(0, 3)}` : `${Number(day)} ${MONTHS[month - 1]} ${year}`;
}
FUNCS.uppercase = FUNCS.upper;
FUNCS.lowercase = FUNCS.lower;
var LOOP_WORDS = ["item", "row", "index"];
var LOOP_NAMES = [...LOOP_WORDS, "LoopIndex", "LoopItem", "ClickedIndex", "ClickedItem"];
var COLLECTIONS = { Pictures: "picture", Sounds: "sound" };
var isCollection = (name2, owns) => Object.hasOwn(COLLECTIONS, name2) && !owns(name2);
function atPosition(list, i, what = "the list") {
  if (!Array.isArray(list)) throw new ExprError(`[ ] picks an item from a list or a row from a table, but ${what} isn't one`);
  if (typeof i !== "number" || !Number.isInteger(i)) throw new ExprError(`Put a whole number inside [ ], like ${what}[0] (0 is the first)`);
  if (i < 0 || i >= list.length) {
    const n = list.length;
    throw new ExprError(n ? `${what} has ${n} item${n === 1 ? "" : "s"}, so there is no ${what}[${i}]. Positions start at 0: the first is ${what}[0], the last is ${what}[${n - 1}].` : `${what} is empty, so there is no ${what}[${i}]`);
  }
  return list[i];
}
var FUNCTION_NAMES = () => [...Object.keys(FUNCS), "round", "min", "max", "random", "sum", "average", "today", "time", "minutesBetween", "daysBetween", "daysAgo", "addDays", "weekday", "asMoney", "asDate", "if"];
function evaluate(n, env) {
  const ev = (x) => evaluate(x, env);
  const owns = env.owns || (() => false);
  const asset = (coll, name2) => env.asset ? env.asset(COLLECTIONS[coll], name2) : name2;
  switch (n.k) {
    case "num":
    case "str":
    case "bool":
      return n.v;
    case "list":
      return n.items.map(ev);
    case "var":
      if (isCollection(n.name, owns)) throw new ExprError(`${n.name} holds the app's ${COLLECTIONS[n.name]}s: pick one, like ${n.name === "Pictures" ? "Pictures.heart" : "Sounds.win"} or ${n.name}[Choice]`);
      return env.getVar(n.name);
    case "prop":
      if (isCollection(n.obj, owns)) return asset(n.obj, n.prop);
      return env.getProp(n.obj, n.prop);
    case "index": {
      if (n.e.k === "var" && isCollection(n.e.name, owns)) return asset(n.e.name, fmt(ev(n.i)));
      return atPosition(ev(n.e), ev(n.i), n.e.k === "var" ? n.e.name : n.e.k === "prop" ? `${n.e.obj}.${n.e.prop}` : "the list");
    }
    case "field":
      return fieldOf(ev(n.e), n.name);
    case "neg":
      return -needNum(ev(n.e));
    case "cmp":
      return compare(ev(n.l), n.op, ev(n.r));
    case "truth": {
      const v = ev(n.e);
      if (typeof v === "boolean") return v;
      throw new ExprError(`if() needs a test, or something that is true or false, but this is ${v === null || v === "" ? "blank" : typeof v === "string" ? `"${v}"` : isRecord(v) ? "a row" : fmt(v)}. Compare it with something, like if(score > 0, "Win", "Keep going")`);
    }
    case "logic":
      return n.op === "and" ? ev(n.l) && ev(n.r) : ev(n.l) || ev(n.r);
    case "if":
      return ev(n.cond) ? ev(n.yes) : ev(n.no);
    // only the chosen side is worked out
    case "bin": {
      const a = ev(n.l), b = ev(n.r);
      if (n.op === "&") return fmt(a) + fmt(b);
      needNum(a, n.op === "+");
      needNum(b, n.op === "+");
      switch (n.op) {
        case "+":
          return a + b;
        case "-":
          return a - b;
        case "*":
          return a * b;
        case "/":
          if (b === 0) throw new ExprError("Can't divide by zero");
          return a / b;
        case "%":
          if (b === 0) throw new ExprError("Can't divide by zero");
          return a % b;
      }
      break;
    }
    case "call": {
      if (NEW_NAMES.has(n.name) && env.hasFunction?.(n.name)) return env.call(n.name, n.args.map(ev));
      if (Object.hasOwn(EACH, n.name)) {
        const numbers = numbersOf(n.name, n.args.map(ev), n.args[0]?.k === "var" ? n.args[0].name : "");
        if (n.name === "average") return numbers.reduce((a, x) => a + x, 0) / numbers.length;
        return numbers.reduce((a, x) => (n.name === "max" ? x > a : x < a) ? x : a);
      }
      if (n.name === "round") {
        if (n.args.length !== 1 && n.args.length !== 2) throw new ExprError("round() needs a number, or a number and how many decimal places: round(2.6) or round(price, 2)");
        return roundTo(...n.args.map(ev));
      }
      if (n.name === "asMoney") {
        if (n.args.length !== 1 && n.args.length !== 2) throw new ExprError('asMoney() needs a number, or a number and a money sign: asMoney(total) or asMoney(total, "\u20AC")');
        return asMoney(...n.args.map(ev));
      }
      if (n.name === "asDate") {
        if (n.args.length !== 1 && n.args.length !== 2) throw new ExprError('asDate() needs a date, and can take "short": asDate(today()) or asDate(today(), "short")');
        return asDate(...n.args.map(ev));
      }
      if (n.name === "random") {
        if (n.args.length === 1) return Math.floor(env.random() * needNum(ev(n.args[0])));
        if (n.args.length !== 2) throw new ExprError("random() needs 1 or 2 values: random(6) or random(1, 6)");
        let lo = Math.ceil(needNum(ev(n.args[0]))), hi = Math.floor(needNum(ev(n.args[1])));
        if (lo > hi) [lo, hi] = [hi, lo];
        return lo + Math.floor(env.random() * (hi - lo + 1));
      }
      if (n.name === "sum") {
        if (n.args.length !== 1 && n.args.length !== 2) throw new ExprError('sum() needs a list, or a table and a field name: sum(scores) or sum(expenses, "amount")');
        const list = needList(ev(n.args[0]), "sum");
        if (n.args.length === 1) return list.reduce((a, x) => a + (Number(x) || 0), 0);
        const key = fmt(ev(n.args[1]));
        return list.reduce((a, r) => a + (isRecord(r) ? Number(r[key]) || 0 : 0), 0);
      }
      if (n.name === "today" || n.name === "time") {
        if (n.args.length !== 0) throw new ExprError(`${n.name}() takes no values \u2014 write ${n.name}()`);
        const d = env.now ? env.now() : /* @__PURE__ */ new Date();
        const pad = (x) => String(x).padStart(2, "0");
        return n.name === "today" ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : `${pad(d.getHours())}:${pad(d.getMinutes())}`;
      }
      if (n.name === "daysAgo") {
        if (n.args.length !== 1) throw new ExprError("daysAgo() needs 1 number, e.g. daysAgo(7)");
        const days = Math.trunc(needNum(ev(n.args[0])));
        const d = env.now ? env.now() : /* @__PURE__ */ new Date();
        const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() - days);
        const pad = (x) => String(x).padStart(2, "0");
        return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
      }
      if (n.name === "daysBetween" || n.name === "addDays") {
        const both = n.name === "daysBetween";
        if (n.args.length !== 2) throw new ExprError(both ? "daysBetween() needs two dates, the start first: daysBetween(row.due, today())" : "addDays() needs a date and how many days: addDays(today(), 7)");
        return (both ? daysBetween : addDays)(...n.args.map(ev));
      }
      if (n.name === "weekday") {
        if (n.args.length !== 1) throw new ExprError('weekday() needs a date like today() or "2026-12-16"');
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fmt(ev(n.args[0])).trim());
        if (!m) throw new ExprError('weekday() needs a YYYY-MM-DD date, like today() or "2026-12-16"');
        const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
        return (dt.getDay() + 6) % 7 + 1;
      }
      if (n.name === "minutesBetween") {
        if (n.args.length !== 2) throw new ExprError('minutesBetween() needs two times, e.g. minutesBetween("09:15", time())');
        const s1 = fmt(ev(n.args[0])).trim(), s2 = fmt(ev(n.args[1])).trim();
        const parseTM = (s) => {
          let m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s);
          if (m) return { kind: "time", min: Number(m[1]) * 60 + Number(m[2]) + (m[3] ? Number(m[3]) / 60 : 0) };
          m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
          if (m) return { kind: "date", ms: new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0)).getTime() };
          throw new ExprError(`"${s}" isn't a time or date. Use "HH:MM" or "YYYY-MM-DD HH:MM".`);
        };
        const a = parseTM(s1), b = parseTM(s2);
        if (a.kind === "time" && b.kind === "time") return Math.round((b.min - a.min) * 10) / 10;
        const d = env.now ? env.now() : /* @__PURE__ */ new Date();
        const toMs = (p) => p.kind === "date" ? p.ms : new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, Math.round(p.min * 60)).getTime();
        return Math.round((toMs(b) - toMs(a)) / 6e4 * 10) / 10;
      }
      const fn = FUNCS[n.name];
      if (!fn && env.call) return env.call(n.name, n.args.map(ev));
      if (!fn) throw new ExprError(`There's no function called "${n.name}"`);
      if (n.args.length !== fn.n) throw new ExprError(`${n.name}() needs ${fn.n} value${fn.n > 1 ? "s" : ""}`);
      return fn.f(...n.args.map(ev));
    }
  }
  throw new ExprError("Unknown expression");
}
function check(src, scope) {
  const checkField = (name2) => {
    if (!scope.fields || scope.fields.has(name2)) return;
    const lower = [...scope.fields].find((f) => f.toLowerCase() === name2.toLowerCase());
    throw new ExprError(lower ? `Use .${lower} (small letters), not .${name2}` : scope.fields.size ? `No table has a field called "${name2}".${meant(name2, scope.fields)}` : `"${name2}" would be a field of a table, but there are no tables yet`);
  };
  const owns = (name2) => scope.vars.has(name2) || scope.objects.has(name2);
  const checkAsset = (coll, name2) => {
    const kind = COLLECTIONS[coll], names = scope[kind === "picture" ? "pictures" : "sounds"];
    if (names && !names.includes(name2)) throw new ExprError(`There's no ${kind} called "${name2}".${meant(name2, names)}`);
  };
  try {
    const ast = parse(String(src ?? ""));
    (function walk(n) {
      switch (n.k) {
        case "index":
          if (n.e.k === "var" && isCollection(n.e.name, owns)) {
            if (n.i.k === "str") checkAsset(n.e.name, n.i.v);
            walk(n.i);
            break;
          }
          if (n.i.k === "str") throw new ExprError("Put a position number inside [ ], like songs[0] (0 is the first)");
          walk(n.e);
          walk(n.i);
          break;
        case "list":
          n.items.forEach(walk);
          break;
        case "var":
          if (isCollection(n.name, owns)) throw new ExprError(`${n.name} holds the app's ${COLLECTIONS[n.name]}s: pick one, like ${n.name === "Pictures" ? "Pictures.heart" : "Sounds.win"} or ${n.name}[Choice]`);
          if (!scope.vars.has(n.name) && !LOOP_NAMES.includes(n.name)) {
            if (scope.objects.has(n.name)) throw new ExprError(`${n.name} is an object, not a variable: use one of its properties, like ${n.name}.text`);
            throw new ExprError(`There's no variable called "${n.name}".${meant(n.name, [...scope.vars, ...LOOP_WORDS])}`);
          }
          break;
        case "prop": {
          if (isCollection(n.obj, owns)) {
            checkAsset(n.obj, n.prop);
            break;
          }
          if (n.obj === "Screen" && !owns("Screen")) {
            if (n.prop !== "background") throw new ExprError(`Screen has one property a formula can read: Screen.background`);
            break;
          }
          if (n.obj === "Key" && !owns("Key")) {
            if (n.prop !== "last") throw new ExprError("Key has one property a formula can read: Key.last");
            break;
          }
          if (n.obj === "Pointer" && !owns("Pointer")) {
            if (n.prop !== "x" && n.prop !== "y") throw new ExprError("Pointer has: Pointer.x and Pointer.y");
            break;
          }
          if (n.obj === "Dialog" && !owns("Dialog")) {
            if (n.prop !== "value" && n.prop !== "tag") throw new ExprError("Dialog has: Dialog.value and Dialog.tag");
            break;
          }
          const props = scope.objects.get(n.obj);
          if (!props && (scope.vars.has(n.obj) || LOOP_NAMES.includes(n.obj))) {
            checkField(n.prop);
            break;
          }
          if (!props) throw new ExprError(`There's no object called "${n.obj}" on this screen.${meant(n.obj, [...scope.objects.keys(), ...scope.vars])}`);
          if (!props.has(n.prop)) {
            const lower = [...props].find((p) => p.toLowerCase() === n.prop.toLowerCase());
            throw new ExprError(lower ? `Use ${n.obj}.${lower}${/^[a-z]/.test(lower) ? " (small letters)" : ""}, not ${n.obj}.${n.prop}` : `${n.obj} has no property "${n.prop}".${meant(n.prop, props)}`);
          }
          if (scope.inside?.[n.prop]) throw new ExprError(`${n.obj}.${n.prop} is a behaviour: use one of its values, like ${n.obj}.${n.prop}.${scope.inside[n.prop][0]}`);
          break;
        }
        case "neg":
          walk(n.e);
          break;
        case "truth":
          walk(n.e);
          if (n.e.k === "var" && scope.vars.has(n.e.name) && !scope.params?.has(n.e.name) && typeof scope.start?.vars?.[n.e.name] !== "boolean") throw new ExprError(`if() needs a test first, and ${n.e.name} doesn't start as true or false. Compare it with something, like if(${n.e.name} > 0, "Yes", "No")`);
          break;
        case "cmp":
        case "logic":
          walk(n.l);
          walk(n.r);
          break;
        case "if": {
          walk(n.cond);
          walk(n.yes);
          walk(n.no);
          if (n.yes.k !== n.no.k && ["num", "str"].includes(n.yes.k) && ["num", "str"].includes(n.no.k)) {
            throw new ExprError("Both choices in if() should be the same kind: both text or both numbers");
          }
          break;
        }
        case "bin":
          walk(n.l);
          walk(n.r);
          break;
        case "field":
          if (n.e.k === "prop" && scope.inside?.[n.e.prop] && scope.objects.get(n.e.obj)?.has(n.e.prop)) {
            const has = scope.inside[n.e.prop];
            if (!has.includes(n.name)) throw new ExprError(`${n.e.obj}.${n.e.prop} has no "${n.name}". It has: ${has.join(", ")}`);
            break;
          }
          walk(n.e);
          if (!(n.e.k === "prop" && n.e.obj === "Model" && n.e.prop === "scores")) checkField(n.name);
          break;
        case "call": {
          if (scope.codes?.has(n.name)) throw new ExprError(`${n.name} is code, so its answer comes a moment later. Run it as an action, then use ${n.name}.result under "${n.name} finished"`);
          const own = scope.functions?.get(n.name);
          if (own && n.args.length !== own.length) throw new ExprError(`${n.name}() needs ${own.length} value${own.length === 1 ? "" : "s"}${own.length ? ` (${own.join(", ")})` : ""}`);
          if (!own && !FUNCTION_NAMES().includes(n.name)) throw new ExprError(`There's no function called "${n.name}".${meant(n.name, [...scope.functions?.keys() || [], ...FUNCTION_NAMES()])}`);
          n.args.forEach(walk);
          break;
        }
      }
    })(ast);
    return null;
  } catch (e) {
    if (e instanceof ExprError) return e.message;
    throw e;
  }
}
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

// ../event-core/events.js
var RETURN = "setReturn";
var uid = (prefix = "") => prefix + Math.random().toString(36).slice(2, 8);
var entryIn = (catalog, kind, type) => (kind === "cond" ? catalog.conditions : catalog.actions)[type];
var triggerIn = (catalog, ev) => (ev.conds || []).find((c) => catalog.conditions[c.type]?.trigger);
var runsOnce = (catalog, ev) => (ev.conds || []).some((c) => catalog.conditions[c.type]?.trigger || catalog.conditions[c.type]?.once);
var isAfter = (catalog, c) => catalog.conditions[c?.type]?.timer === "after";
var NOT_ONCE = "This would start a new wait many times a second. Put After under a \u26A1 event, or under one with Trigger once while true.";
var EVERY_INSIDE = "Every can't go in a sub-event: each time the event above ran, it would add another that never stops. Use After, or give Every an event of its own.";
var WAIT_IN_FUNCTION = "A function can't wait. Put After under the event that calls it.";
var canBeNot = (entry) => !!entry && !entry.trigger && !entry.loop && !entry.once && !entry.always;
var NOT_A_CHECK = "not can only go in front of a plain condition. This isn't one: it says when or how often the event runs.";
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
function objectsMentioned(catalog, ev, known) {
  const { conditions: CONDITIONS2, actions: ACTIONS2 } = catalog;
  const out = /* @__PURE__ */ new Set();
  (function walk(e) {
    for (const c of e.conds || []) itemObjects(c, CONDITIONS2[c.type], known, out);
    for (const a of e.actions || []) itemObjects(a, ACTIONS2[a.type], known, out);
    for (const ch of e.children || []) walk(ch);
  })(ev);
  return out;
}
function itemObjects(item, entry, known, out = /* @__PURE__ */ new Set()) {
  const fromExpr = (src) => {
    for (const [k, t] of highlight(String(src ?? ""))) {
      if (k !== "name") continue;
      const dot = t.indexOf(".");
      if (dot > 0 && known.has(t.slice(0, dot))) out.add(t.slice(0, dot));
    }
  };
  for (const p of entry?.params || []) {
    if (p.type === "object" && item[p.name]) out.add(item[p.name]);
    else if (p.type === "expr") fromExpr(item[p.name]);
    else if (p.type === "fields" || p.type === "args") for (const v of Object.values(item[p.name] || {})) fromExpr(v);
  }
  return out;
}
function sharedEventsFor(catalog, project, screen) {
  const events = allScreensEvents(project);
  if (!events.length) return [];
  const known = objectNames(project);
  const here = new Set((screen?.objects || []).map((o) => o.name));
  const groups = new Map((project.groups || []).map((g) => [g.name, g.members || []]));
  const present = (n) => here.has(n) || (groups.get(n)?.some((m) => here.has(m)) ?? false);
  return events.filter((ev) => ev.comment == null && [...objectsMentioned(catalog, ev, known)].every(present));
}
function allObjectsScreen(project) {
  const byName = /* @__PURE__ */ new Map();
  for (const s of project.screens || []) {
    for (const o of s.objects || []) {
      const have = byName.get(o.name);
      if (!have) {
        byName.set(o.name, { ...o, instanceVars: [...o.instanceVars || []] });
        continue;
      }
      for (const iv of o.instanceVars || []) if (!have.instanceVars.some((x) => x.name === iv.name)) have.instanceVars.push(iv);
    }
  }
  return { id: "__all", name: "All screens", objects: [...byName.values()], events: allScreensEvents(project) };
}

// ../event-core/functions.js
var functionsOf = (project) => project?.functions || [];
var findFunction = (project, name2) => functionsOf(project).find((f) => f.name === name2);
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
var MAX_DEPTH = 50;
var MAX_WAITS = 1e3;
var NOT_SYSTEM = Symbol("not a system name");
var normaliseKey = (k) => k === " " ? "Space" : String(k).length === 1 ? String(k).toUpperCase() : String(k);
function checkPosition(list, i, name2, what) {
  if (Number.isInteger(i) && i >= 0 && i < list.length) return;
  const n = list.length, s = n === 1 ? "" : "s";
  if (!n) throw new ExprError(`${name2} is empty, so there is no ${what} ${i}`);
  throw new ExprError(`${name2} has ${n} ${what}${s}, so there is no ${what} ${i}. Positions start at 0: the first is ${what} 0, the last is ${what} ${n - 1}.`);
}
var EventRuntime = class {
  // opts.catalog: { conditions, actions } (events.js). opts.random, opts.clock, opts.store, opts.hooks as below.
  constructor(project, opts = {}) {
    if (!opts.catalog?.conditions || !opts.catalog?.actions) throw new Error("EventRuntime needs a catalog: { conditions, actions }");
    this.catalog = opts.catalog;
    this.project = project;
    this.random = opts.random || Math.random;
    this.clock = opts.clock || (() => /* @__PURE__ */ new Date());
    this.store = opts.store || null;
    this.hooks = opts.hooks || {};
    this.globals = /* @__PURE__ */ new Map();
    this.errors = [];
    this.queue = [];
    this.busy = false;
    this.pendingScreen = null;
    this.screen = null;
    this.screenId = null;
    this.shared = [];
    this.objects = /* @__PURE__ */ new Map();
    this.groups = /* @__PURE__ */ new Map();
    this.byId = /* @__PURE__ */ new Map();
    this.version = 0;
    this.ticks = 0;
    this.keysDown = /* @__PURE__ */ new Set();
    this.lastKey = "";
    this.pointer = { x: 0, y: 0 };
    this.time = 0;
    this.timers = [];
    this.at = null;
    this.once = /* @__PURE__ */ new Map();
    this.depth = 0;
    this.mentions = /* @__PURE__ */ new WeakMap();
  }
  triggerOf(ev) {
    return triggerIn(this.catalog, ev);
  }
  // ---------- lifecycle ----------
  start(screenId) {
    this.globals = new Map(this.project.variables.map((v) => [v.name, structuredClone(v.value)]));
    this.tables = new Map(this.project.variables.filter((v) => v.table).map((v) => [v.name, v.table.fields || []]));
    this.loaded = /* @__PURE__ */ new Map();
    this.remembered = new Set(this.project.variables.filter((v) => v.remember).map((v) => v.name));
    for (const name2 of this.remembered) {
      let saved;
      try {
        saved = this.store?.load(name2);
      } catch {
        saved = void 0;
      }
      if (saved !== void 0 && Array.isArray(saved) === Array.isArray(this.globals.get(name2))) this.globals.set(name2, saved);
    }
    this.errors = [];
    this.groups = new Map((this.project.groups || []).map((g) => [g.name, new Set(g.members || [])]));
    this.known = objectNames(this.project);
    this.depth = 0;
    this.keysDown = /* @__PURE__ */ new Set();
    this.lastKey = "";
    this.pointer = { x: 0, y: 0 };
    this.time = 0;
    this.queue = [{ name: "start" }];
    this.pendingScreen = null;
    this.#load(screenId ?? this.project.screens[0].id);
    this.#pump();
  }
  // Timers run on app time, not the wall clock, so tests can say advance(1000) and get exactly one second.
  get hasTimers() {
    return this.timers.length > 0;
  }
  advance(ms2) {
    if (!this.screen || this.busy || !this.hasTimers) return;
    this.time += ms2;
    this.clockMoved(ms2);
    const list = this.timers, runs = /* @__PURE__ */ new Map();
    try {
      for (; ; ) {
        let t = null;
        for (const x of list) if (!x.done && x.due <= this.time && !(runs.get(x) >= 20) && (!t || x.due < t.due)) t = x;
        if (!t) break;
        runs.set(t, (runs.get(t) || 0) + 1);
        this.at = t.due;
        if (t.kind !== "every") t.done = true;
        this.fire("timer", t.kind === "wait" ? { wait: t } : { eventId: t.ev.id });
        if (this.timers !== list) return;
        if (t.done) continue;
        const gap = this.#timerGap(t.ev);
        if (gap === null) t.done = true;
        else t.due += gap;
      }
      for (const t of list) if (!t.done && t.due <= this.time) t.due = this.time + (this.#timerGap(t.ev) ?? 1e3);
      this.timers = list.filter((t) => !(t.kind === "wait" && t.done));
    } finally {
      this.at = null;
    }
  }
  // the app clock moved on by ms (before timers run): a tool's own timed things
  clockMoved(ms2) {
  }
  #timerGap(ev, ctx = null) {
    const trig = this.triggerOf(ev);
    try {
      const secs = this.evalExpr(trig.seconds, ctx || this.#ctx());
      if (ctx && secs === 0) return 0;
      if (typeof secs !== "number" || !(secs >= 0.1)) throw new ExprError("A timer needs a number of seconds of at least 0.1");
      return secs * 1e3;
    } catch (e) {
      if (e instanceof ExprError) {
        this.reportError(ev.id, e.message);
        return null;
      }
      throw e;
    }
  }
  // the events an After can start a wait in: under one that runs once, on this screen
  #findWaits(events, once = false) {
    for (const ev of events || []) {
      if (once && isAfter(this.catalog, this.triggerOf(ev))) this.canWait.add(ev);
      this.#findWaits(ev.children, once || runsOnce(this.catalog, ev));
    }
  }
  // the event above an After has run: start its wait, keeping what that event had picked
  #startWait(ev, ctx) {
    if (!this.canWait.has(ev)) {
      const { timer } = this.catalog.conditions[this.triggerOf(ev).type];
      this.reportError(ev.id, this.#where(ctx, timer === "every" ? EVERY_INSIDE : timer !== "after" ? "Triggers can't go in sub-events. Only After can." : ctx.fn ? WAIT_IN_FUNCTION : NOT_ONCE));
      return;
    }
    const gap = this.#timerGap(ev, ctx);
    if (gap === null) return;
    if (this.timers.filter((t) => t.kind === "wait" && !t.done).length >= MAX_WAITS) {
      this.reportError(ev.id, `More than ${MAX_WAITS} waits are under way, so no more were started. Does something start them over and over?`);
      return;
    }
    this.timers.push({ ev, ctx: { ...ctx, picked: new Map(ctx.picked) }, kind: "wait", due: (this.at ?? this.time) + gap, done: false });
  }
  // the time is up: run it with the copies that are still there
  #runWait({ ev, ctx }) {
    for (const [name2, list] of ctx.picked) ctx.picked.set(name2, list.filter((i) => this.byId.has(i.id)));
    this.#runEvent(ev, ctx, this.triggerOf(ev));
  }
  #setUpTimers() {
    this.timers = [];
    this.canWait = /* @__PURE__ */ new Set();
    this.#findWaits(this.events);
    for (const ev of this.events) {
      const entry = this.catalog.conditions[this.triggerOf(ev)?.type];
      if (!entry?.timer) continue;
      const gap = this.#timerGap(ev);
      if (gap !== null) this.timers.push({ ev, kind: entry.timer, due: this.time + gap, done: false });
    }
  }
  // every event that can run on this screen: the shared ones first, then its own
  get events() {
    return this.screen ? [...this.shared, ...this.screen.events || []] : [];
  }
  get needsTick() {
    return this.events.some((ev) => ev.comment == null && !this.triggerOf(ev));
  }
  tick() {
    if (!this.screen || this.busy) return;
    this.ticks++;
    this.#pump(() => this.#runBoth(null));
  }
  // ---------- input from a renderer ----------
  click(instanceId) {
    const inst = this.byId.get(instanceId);
    if (inst) this.fire("clicked", { object: inst.object, instance: inst });
  }
  typeInto(instanceId, text) {
    const inst = this.byId.get(instanceId);
    if (!inst) return;
    inst.props.text = String(text);
    this.fire("changed", { object: inst.object, instance: inst });
  }
  press(instanceId) {
    this.#touch("pressed", instanceId);
  }
  release(instanceId) {
    this.#touch("released", instanceId);
  }
  submit(instanceId) {
    this.#touch("submitted", instanceId);
  }
  #touch(name2, instanceId) {
    const inst = this.byId.get(instanceId);
    if (inst) this.fire(name2, { object: inst.object, instance: inst });
  }
  // Keyboard: name is a browser key ("a", "Enter", " ", "ArrowUp"). Holding a key fires once, not repeatedly.
  key(name2, down) {
    const k = normaliseKey(name2);
    this.lastKey = k;
    if (down) {
      if (this.keysDown.has(k)) return;
      this.keysDown.add(k);
      this.fire("keyDown", { key: k });
    } else {
      this.keysDown.delete(k);
      this.fire("keyUp", { key: k });
    }
  }
  releaseKeys() {
    this.keysDown.clear();
  }
  // Where the finger or mouse is, in the app's own pixels: a renderer says so as it moves. Not an event.
  pointAt(x, y) {
    this.pointer = { x: Math.round(x), y: Math.round(y) };
  }
  fire(name2, occ = {}) {
    this.queue.push({ name: name2, ...occ });
    if (!this.busy) this.#pump();
  }
  // ---------- state access (used by catalog functions and renderers) ----------
  get allInstances() {
    return [...this.objects.values()].flatMap((o) => o.instances);
  }
  isEffectivelyVisible(inst) {
    if (!inst || inst.props.visible === false) return false;
    const seen = /* @__PURE__ */ new Set([inst.id]);
    let cur = inst;
    while (cur.props.parent) {
      const pid = cur.props.parent;
      if (seen.has(pid)) break;
      seen.add(pid);
      const p = this.byId.get(pid);
      if (!p) break;
      if (p.props.visible === false) return false;
      if (!this.shownIn(p, cur)) return false;
      cur = p;
    }
    return true;
  }
  // is this child shown inside this (visible) parent?
  shownIn(parent2, child) {
    return true;
  }
  instancesOf(name2) {
    if (this.objects.has(name2)) return this.objects.get(name2).instances;
    const members = this.groups.get(name2);
    if (members) return [...members].flatMap((m) => this.objects.get(m)?.instances ?? []);
    return [];
  }
  // "There's no variable called "Minuts". Did you mean Minutes?"
  #noVar(name2) {
    return new ExprError(`There's no variable called "${name2}".${meant(name2, this.globals.keys())}`);
  }
  getVar(name2) {
    if (!this.globals.has(name2)) throw this.#noVar(name2);
    this.hooks.onRead?.(name2);
    return this.globals.get(name2);
  }
  setVar(name2, value) {
    if (!this.globals.has(name2)) throw this.#noVar(name2);
    if (this.tables.has(name2)) throw new ExprError(`${name2} is a table: use the table actions (Add a row, Set a field ...)`);
    if (Array.isArray(this.globals.get(name2))) throw new ExprError(`${name2} is a list: use the list actions (Add to list, Clear list ...)`);
    if (Array.isArray(value)) throw new ExprError(`A variable can't hold a whole list or table. Use one item, like ${name2}[0]`);
    if (value === null) value = 0;
    this.hooks.onWrite?.(name2);
    if (this.globals.get(name2) !== value) {
      this.globals.set(name2, isRecord(value) ? { ...value } : value);
      this.changed(name2);
    }
  }
  // Every variable and list back to how the app starts. Not tables, which hold records people added, and not what's
  // remembered between visits: a New game button mustn't wipe someone's work or a best score.
  resetVariables() {
    for (const { name: name2, value, table } of this.project.variables) {
      if (table || this.remembered.has(name2)) continue;
      this.hooks.onWrite?.(name2);
      this.globals.set(name2, structuredClone(value));
      this.changed(name2);
    }
  }
  // the same items in a random order (Fisher and Yates), in place: none added, lost or repeated
  shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
  }
  // a list or a table (both are lists of items; a table's items are rows)
  listOf(name2) {
    const l = this.globals.get(name2);
    if (!Array.isArray(l)) throw new ExprError(`There's no list or table called "${name2}".${meant(name2, [...this.globals].filter(([, v]) => Array.isArray(v)).map(([k]) => k))}`);
    return l;
  }
  listChange(name2, fn) {
    if (this.tables.has(name2)) throw new ExprError(`${name2} is a table: use the table actions (Add a row ...)`);
    fn(this.listOf(name2));
    this.hooks.onWrite?.(name2);
    this.changed(name2);
  }
  // ---------- tables ----------
  tableOf(name2) {
    if (!this.tables.has(name2)) throw new ExprError(`There's no table called "${name2}".${meant(name2, this.tables.keys())}`);
    return this.globals.get(name2);
  }
  fieldsOf(name2) {
    this.tableOf(name2);
    return this.tables.get(name2);
  }
  fieldType(table, field) {
    const f = this.fieldsOf(table).find((x) => x.name === field);
    if (!f) throw new ExprError(`${table} has no field "${field}". Its fields are ${this.fieldsOf(table).map((x) => x.name).join(", ") || "none yet"}.`);
    return f.type;
  }
  // a value going into a field, in the field's type (a number field won't take "abc")
  toField(table, field, v) {
    const type = this.fieldType(table, field);
    if (type === "list") return Array.isArray(v) ? [...v] : fieldValue("list", v).value;
    if (type !== "number") return typeof v === "string" ? v : String(v ?? "");
    if (typeof v === "number") return v;
    const t = String(v ?? "").trim();
    if (t === "") return null;
    const n = Number(t);
    if (!Number.isFinite(n)) throw new ExprError(`${field} is a number field, but this is text: "${v}". Use int(...) to turn text into a number.`);
    return n;
  }
  // A table's rows arrived from outside the app (the tool fetched them; the engine never uses the network): put them in
  // and fire 'tableLoaded'. Rows the same as last time change nothing, so a sort and the clicked row stay.
  // Returns whether they were different.
  loadRows(name2, rows) {
    this.tableOf(name2);
    const key = JSON.stringify(rows), fresh = this.loaded.get(name2) !== key;
    if (fresh) {
      this.loaded.set(name2, key);
      this.globals.set(name2, this.arranged(name2, structuredClone(rows)));
      this.changed(name2);
    }
    this.fire("tableLoaded", { table: name2 });
    return fresh;
  }
  // rows that arrived, in the order a tool wants them (App Builder sorts them as the app last did)
  arranged(name2, rows) {
    return rows;
  }
  tableChange(name2, fn) {
    fn(this.tableOf(name2));
    this.hooks.onWrite?.(name2);
    this.changed(name2);
  }
  // positions count from 0: the first row is row 0, the last is row count - 1
  checkRow(t, i, name2) {
    checkPosition(t, i, name2, "row");
  }
  checkIndex(l, i, name2 = "The list") {
    checkPosition(l, i, name2, "item");
  }
  instVar(inst, name2) {
    if (!(name2 in inst.vars)) throw new ExprError(`${inst.object} has no variable called "${name2}"`);
    return inst.vars[name2];
  }
  setInstVar(inst, name2, value) {
    if (value === null) value = 0;
    if (!(name2 in inst.vars)) throw new ExprError(`${inst.object} has no variable called "${name2}"`);
    if (inst.vars[name2] !== value) {
      inst.vars[name2] = isRecord(value) ? { ...value } : value;
      this.changed();
    }
  }
  setProp(inst, name2, value) {
    this.hooks.onWrite?.(inst.object, name2);
    if (inst.props[name2] !== value) {
      inst.props[name2] = value;
      this.changed();
    }
  }
  // Make a new copy (instance) of an object at (x, y) and pick it so subsequent actions configure it.
  createCopy(ctx, objName, x, y, withContents = false) {
    const entry = this.objects.get(objName);
    if (!entry) return;
    const tpl = entry.def.instances?.[0] || {};
    const copies = /* @__PURE__ */ new Map();
    const clone = (object, original, extra) => {
      const { id: id2, vars: initial, ...props } = structuredClone(original);
      const vars = Object.fromEntries((object.def.instanceVars || []).map((v) => [v.name, structuredClone(withContents && initial && v.name in initial ? initial[v.name] : v.value)]));
      const inst = { id: uid("i"), object: object.def.name, kind: object.kind, props: { ...props, ...extra }, vars };
      object.instances.push(inst);
      this.byId.set(inst.id, inst);
      const picks = copies.get(inst.object) || [];
      picks.push(inst);
      copies.set(inst.object, picks);
      return inst;
    };
    const copy = clone(entry, tpl, { x, y, visible: true });
    if (withContents && tpl.id) {
      const children = /* @__PURE__ */ new Map();
      for (const object of this.objects.values()) for (const original of object.def.instances || []) {
        if (!original.parent) continue;
        const siblings = children.get(original.parent) || [];
        siblings.push([object, original]);
        children.set(original.parent, siblings);
      }
      const parents = [[tpl.id, copy.id]];
      for (const [originalId, copyId] of parents) {
        for (const [object, original] of children.get(originalId) || []) {
          parents.push([original.id, clone(object, original, { parent: copyId }).id]);
        }
      }
    }
    for (const [name2, picks] of copies) ctx.picked.set(name2, picks);
    this.changed();
  }
  destroy(ctx, objName) {
    const members = this.groups.get(objName);
    const entry = this.objects.get(objName);
    if (!entry && !members) return;
    const victimIds = new Set(this.pickList(ctx, objName).map((i) => i.id));
    if (!victimIds.size) return;
    let added = true;
    while (added) {
      added = false;
      for (const inst of this.byId.values()) {
        if (!victimIds.has(inst.id) && inst.props.parent && victimIds.has(inst.props.parent)) {
          victimIds.add(inst.id);
          added = true;
        }
      }
    }
    for (const o of this.objects.values()) {
      o.instances = o.instances.filter((i) => !victimIds.has(i.id));
    }
    for (const id2 of victimIds) {
      this.byId.delete(id2);
      this.dropped(id2);
    }
    ctx.picked.set(objName, []);
    this.changed();
  }
  // a copy was destroyed: forget anything a tool keeps about it
  dropped(instanceId) {
  }
  goTo(screenId) {
    if (!this.project.screens.some((s) => s.id === screenId)) throw new ExprError("That screen no longer exists");
    this.pendingScreen = screenId;
  }
  // picking: the copies an event is currently working on
  pickList(ctx, objName) {
    const known = this.objects.has(objName) || this.groups.has(objName);
    if (!known && ctx.fn) return [];
    if (!known) throw new ExprError(`There's no object called "${objName}" on this screen.${meant(objName, [...this.objects.keys(), ...this.groups.keys()])}`);
    return ctx.picked.get(objName) ?? this.instancesOf(objName);
  }
  ctxWith(ctx, objName, inst) {
    const picked = new Map(ctx.picked);
    picked.set(objName, [inst]);
    return { picked, loop: ctx.loop, clicked: ctx.clicked, fn: ctx.fn };
  }
  // Run fn once per picked copy; expressions see just that copy.
  each(ctx, objName, fn) {
    for (const inst of this.pickList(ctx, objName)) fn(inst, this.ctxWith(ctx, objName, inst));
  }
  evalExpr(src, ctx) {
    return evaluate(parse(String(src ?? "")), this.exprEnv(ctx));
  }
  // what a formula sees (expr.js: evaluate's env)
  exprEnv(ctx) {
    const env = {
      random: this.random,
      now: () => this.clock(),
      getVar: (n) => {
        if (n === "ClickedIndex" || n === "ClickedItem") {
          if (!ctx.clicked) throw new ExprError(`${n} only works in an "item in ... is clicked" event`);
          return n === "ClickedIndex" ? ctx.clicked.index : ctx.clicked.item;
        }
        if ((n === "item" || n === "row" || n === "index") && !this.globals.has(n)) return this.#loopWord(n, ctx);
        if (n === "LoopIndex" || n === "LoopItem") {
          const l = ctx.loop?.[ctx.loop.length - 1];
          if (!l) throw new ExprError(`${n} only works inside a "For each" or "Repeat" event`);
          return n === "LoopIndex" ? l.index : l.item;
        }
        if (ctx.fn?.args.has(n)) return ctx.fn.args.get(n);
        return this.getVar(n);
      },
      owns: (n) => this.globals.has(n) || this.objects.has(n) || this.groups.has(n) || !!ctx.fn?.args.has(n),
      getProp: (o, p) => this.readProp(o, p, ctx, env),
      call: (name2, values) => this.callFunction(name2, values, ctx, true),
      // Total(price, qty)
      hasFunction: (name2) => !!findFunction(this.project, name2)
    };
    return env;
  }
  // Name.prop in a formula
  readProp(o, p, ctx, env) {
    if (!this.objects.has(o) && (this.globals.has(o) || ctx.fn?.args.has(o) || /^(Loop|Clicked)(Item|Index)$/.test(o) || o === "item" || o === "row")) {
      return fieldOf(evaluate({ k: "var", name: o }, env), p, o);
    }
    if (!this.objects.has(o)) {
      const v = this.readSystem(o, p);
      if (v !== NOT_SYSTEM) return v;
    }
    const list = this.pickList(ctx, o);
    const inst = list[0];
    const kind = inst?.kind ?? this.objects.get(o)?.kind;
    this.hooks.onRead?.(o, p);
    return this.readObject(o, p, inst, kind, ctx);
  }
  // a name that isn't an object here (the engine's: Key.last, Pointer.x)
  readSystem(o, p) {
    if (o === "Key") {
      if (p !== "last") throw new ExprError("Key has one property a formula can read: Key.last");
      return this.lastKey;
    }
    if (o === "Pointer") {
      if (p !== "x" && p !== "y") throw new ExprError("Pointer has: Pointer.x and Pointer.y");
      return this.pointer[p];
    }
    return NOT_SYSTEM;
  }
  // Object.prop, once picked (inst: the first picked copy, or none)
  readObject(o, p, inst, kind, ctx) {
    if (!inst) throw new ExprError(`There's no ${o} to read "${p}" from`);
    if (p in inst.vars) return inst.vars[p];
    if (p in inst.props) return inst.props[p];
    throw new ExprError(`${o} has no property "${p}".${meant(p, [...Object.keys(inst.props), ...Object.keys(inst.vars)])}`);
  }
  // item / row: the nearest loop going through a list / a table; index: the nearest loop's position (from 0)
  #loopWord(n, ctx) {
    const loops = ctx.loop || [];
    if (n === "index") {
      if (!loops.length) throw new ExprError('index only works inside a "For each" or "Repeat" event');
      return loops[loops.length - 1].index;
    }
    const l = [...loops].reverse().find((x) => x.kind === n);
    if (l) return l.item;
    const near = loops[loops.length - 1];
    if (near?.kind === "item") throw new ExprError('This loop goes through a list: use item (row is for "For each row" in a table)');
    if (near?.kind === "row") throw new ExprError('This loop goes through a table: use row, like row.title (item is for "For each item" in a list)');
    if (near) throw new ExprError(`Repeat counts with index (0, 1, 2 ...); ${n} is for "For each ${n}"`);
    throw new ExprError(`${n} only works inside a "For each ${n}" event`);
  }
  // ---------- functions ----------
  // the values a call gives, in the order of the function's parameters (args = { param: expression })
  argValues(name2, args, ctx) {
    const f = findFunction(this.project, name2);
    if (!f) throw new ExprError(name2 ? `There's no function called "${name2}".${meant(name2, functionsOf(this.project).map((x) => x.name))}` : "Choose a function to call");
    return f.params.map((p) => {
      const src = args?.[p];
      if (src == null || String(src).trim() === "") throw new ExprError(`${name2} needs a value for ${p}`);
      return this.evalExpr(src, ctx);
    });
  }
  // Run a function now. asValue: it was used in a value box, so it must set a return value.
  callFunction(name2, values, ctx, asValue = false) {
    const f = findFunction(this.project, name2);
    if (!f) throw new ExprError(`There's no function called "${name2}".${meant(name2, functionsOf(this.project).map((x) => x.name))}`);
    if (values.length !== f.params.length) throw new ExprError(`${name2}() needs ${f.params.length} value${f.params.length === 1 ? "" : "s"}`);
    if (this.depth >= MAX_DEPTH) throw new ExprError(`${name2} was called inside itself more than ${MAX_DEPTH} times, so it was stopped. Does it call itself without a way to stop?`);
    const frame = { fn: f, args: new Map(f.params.map((p, i) => [p, values[i]])), ret: void 0, returned: false };
    const fctx = f.copyPicked ? { picked: new Map(ctx.picked), loop: [], clicked: ctx.clicked, fn: frame } : { picked: /* @__PURE__ */ new Map(), loop: [], clicked: null, fn: frame };
    this.depth++;
    try {
      this.#runChain(f.events || [], fctx, false, null);
    } finally {
      this.depth--;
    }
    if (asValue && !frame.returned) throw new ExprError(`${name2} doesn't give a value back yet. Add "Set return value" inside it.`);
    return frame.ret;
  }
  setReturn(ctx, value) {
    if (!ctx.fn) throw new ExprError("Set return value only works inside a function");
    ctx.fn.ret = isRecord(value) ? { ...value } : value;
    ctx.fn.returned = true;
  }
  // in a function: does this condition or action mention an object this screen doesn't have?
  #absent(item, entry) {
    let names = this.mentions.get(item);
    if (!names) {
      names = [...itemObjects(item, entry, this.known)];
      this.mentions.set(item, names);
    }
    return names.some((n) => !this.objects.has(n) && !(this.groups.has(n) && [...this.groups.get(n)].some((m) => this.objects.has(m))));
  }
  #where(ctx, message) {
    return ctx.fn ? `${ctx.fn.fn.name}: ${message}` : message;
  }
  watch() {
    return { screen: this.screen?.name, tables: [...this.tables.keys()], fields: Object.fromEntries([...this.tables].map(([k, f]) => [k, f.map((x) => x.name)])), vars: Object.fromEntries([...this.globals].map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => isRecord(x) ? { ...x } : x) : v])) };
  }
  // Forget what "Remember between visits" kept, so the next start is a first visit.
  forget() {
    for (const name2 of this.remembered) {
      try {
        this.store?.save(name2, void 0);
      } catch {
      }
    }
  }
  // Something changed (name: the variable, list or table, if it was one): the renderer redraws.
  changed(name2) {
    this.version++;
    if (name2 && this.remembered?.has(name2)) {
      try {
        this.store?.save(name2, this.globals.get(name2));
      } catch {
      }
    }
    this.hooks.onChange?.();
  }
  // A problem while the app runs, shown once with a count (the latest 50 kept)
  reportError(eventId, message) {
    const hit = this.errors.find((e) => e.eventId === eventId && e.message === message);
    if (hit) {
      hit.count++;
      return;
    }
    const err = { eventId, message, count: 1 };
    this.errors.push(err);
    if (this.errors.length > 50) this.errors.shift();
    this.hooks.onError?.(err);
  }
  // ---------- internals ----------
  #ctx() {
    return { picked: /* @__PURE__ */ new Map(), loop: [], clicked: null, fn: null };
  }
  // an object copy's starting props (a tool sets its objects' own)
  instanceProps(od, d) {
    const props = { x: d.x ?? 0, y: d.y ?? 0, w: d.w ?? 0, h: d.h ?? 0, text: d.text ?? "", visible: d.visible !== false };
    if (d.parent) props.parent = d.parent;
    return props;
  }
  // about to load a screen: a tool's per-screen state is cleared here
  leavingScreen() {
  }
  #load(screenId) {
    this.leavingScreen();
    const scr = this.project.screens.find((s) => s.id === screenId) || this.project.screens[0];
    this.screen = scr;
    this.screenId = scr.id;
    this.shared = sharedEventsFor(this.catalog, this.project, scr);
    this.objects = /* @__PURE__ */ new Map();
    this.byId = /* @__PURE__ */ new Map();
    for (const od of scr.objects || []) {
      const instances = (od.instances || []).map((d) => {
        const vars = {};
        for (const iv of od.instanceVars || []) vars[iv.name] = d.vars && iv.name in d.vars ? d.vars[iv.name] : iv.value;
        const inst = { id: d.id, object: od.name, kind: od.kind, vars, props: this.instanceProps(od, d) };
        this.byId.set(inst.id, inst);
        return inst;
      });
      this.objects.set(od.name, { def: od, kind: od.kind, instances });
    }
    this.once = /* @__PURE__ */ new Map();
    this.#setUpTimers();
    this.hooks.onScreen?.(scr);
    this.changed();
  }
  #applyPending() {
    if (this.pendingScreen === null) return;
    const id2 = this.pendingScreen;
    this.pendingScreen = null;
    this.#load(id2);
    this.queue = [{ name: "start" }];
  }
  #pump(initial) {
    this.busy = true;
    try {
      initial?.();
      this.#applyPending();
      let guard = 0;
      while (this.queue.length) {
        if (++guard > 500) {
          this.reportError(null, "Too many screen changes in a row. Is one screen sending you back and forth?");
          this.queue = [];
          break;
        }
        const occ = this.queue.shift();
        this.#runBoth(occ);
        this.#applyPending();
      }
    } finally {
      this.busy = false;
    }
  }
  // should a click that no event listens for be reported (hooks.onUnheard)?
  reportsUnheard(occ) {
    return false;
  }
  // the All screens chain, then this screen's own (skipped if a shared event is changing screen)
  // For "why didn't it work?" (29 Nov 2026): while a click, key or other happening is handled, conditions that turn out
  // false are reported (hooks.onCondFalse(eventId, index in conds, the condition, what happened)); a click that no event
  // listens for is reported too, where reportsUnheard says so (hooks.onUnheard(occ)). Not for the events that run every
  // tick: they'd report all the time.
  #runBoth(occ) {
    this.current = occ;
    this.heard = false;
    if (occ?.wait) {
      this.#runWait(occ.wait);
      this.current = null;
      return;
    }
    if (this.shared.length) this.#runChain(this.shared, this.#ctx(), true, occ);
    if (this.pendingScreen === null) this.#runChain(this.screen.events || [], this.#ctx(), true, occ);
    if (occ && !this.heard && this.reportsUnheard(occ)) this.hooks.onUnheard?.(occ);
    this.current = null;
  }
  #matches(trig, occ, ctx, ev) {
    const entry = this.catalog.conditions[trig.type];
    let target;
    if (!entry || entry.trigger !== occ.name) return false;
    if (entry.keyed && trig.key !== "any" && trig.key !== occ.key) return false;
    if (entry.timer && occ.eventId !== ev.id) return false;
    if (entry.message && trig[entry.message] !== occ.message) return false;
    if (entry.table && trig[entry.table] !== occ.table) return false;
    if (entry.tag && fmt(this.evalExpr(trig[entry.tag], ctx)) !== occ.tag) return false;
    if (entry.object) {
      target = trig[entry.object];
      const match = target === occ.object || (this.groups.get(target)?.has(occ.object) ?? false);
      if (!match) return false;
      if (occ.clicked) ctx.clicked = occ.clicked;
      ctx.picked.set(target, [occ.instance]);
      if (target !== occ.object) ctx.picked.set(occ.object, [occ.instance]);
    }
    if (entry.onto) {
      const other = trig[entry.onto], met = occ.onto;
      if (!met || !(other === met.object || this.groups.get(other)?.has(met.object))) return false;
      for (const name2 of [other, met.object]) if (name2 !== target && name2 !== occ.object) ctx.picked.set(name2, [met]);
    }
    return true;
  }
  #runChain(events, parentCtx, top, occ) {
    let chainRan = true;
    for (const ev of events) {
      if (ev.comment != null) continue;
      if (parentCtx.fn?.returned) return;
      const trig = this.triggerOf(ev);
      const ctx = { picked: new Map(parentCtx.picked), loop: parentCtx.loop, clicked: parentCtx.clicked, fn: parentCtx.fn };
      if (top) {
        if (occ ? !trig || !this.#matches(trig, occ, ctx, ev) : !!trig) {
          chainRan = true;
          continue;
        }
        if (occ) this.heard = true;
      } else if (trig) {
        this.#startWait(ev, ctx);
        chainRan = true;
        continue;
      }
      if (ev.else && chainRan) continue;
      const ran = this.#runEvent(ev, ctx, trig);
      if (ev.else) {
        if (ran) chainRan = true;
      } else chainRan = ran;
    }
  }
  // Remove jobs[index], inside For each row in jobs: the rows after it have moved up one, so the rounds still to come count from
  // where their own rows are now. Without this the loop skips a row and removes the wrong ones (29 Dec 2026). Only for index on
  // its own: an app that allows for the move itself, with index - removed, goes on working as it did.
  removedHere(ctx, name2, index, at) {
    const round = ctx.loop?.at(-1);
    if (round?.from === name2 && String(index).trim() === "index") {
      for (const r of round.rounds) if (r.index > at) r.index--;
    }
  }
  // Test one event's conditions and, if they pass, run its actions and then its sub-events (once for each round of a loop).
  // Returns whether it ran.
  #runEvent(ev, ctx, trig) {
    const loopC = (ev.conds || []).find((c) => this.catalog.conditions[c.type]?.loop);
    const rounds = loopC ? this.#loopRounds(ev, loopC, ctx) : [null];
    let ran = false;
    for (const round of rounds) {
      if (ctx.fn?.returned) break;
      const rctx = round ? { picked: new Map(ctx.picked), loop: [...ctx.loop, round], clicked: ctx.clicked, fn: ctx.fn } : ctx;
      this.hooks.onEventCheck?.(ev.id);
      if (!this.#testConds(ev, rctx, trig)) continue;
      ran = true;
      this.hooks.onEventRan?.(ev.id);
      this.#runActions(ev, rctx);
      if (rctx.fn?.returned) break;
      this.#runChain(ev.children || [], rctx, false, null);
    }
    return ran;
  }
  // the rounds of a For each / Repeat event: [{ index, item }]. The list is copied first, so adding to it
  // inside the loop can't make the loop run forever.
  #loopRounds(ev, c, ctx) {
    const entry = this.catalog.conditions[c.type];
    try {
      let items;
      if (entry.items) items = [...entry.items(this, c)];
      else if (entry.loop === "each") {
        items = [...this.listOf(c.list ?? c.table)];
        this.hooks.onRead?.(c.list ?? c.table);
      } else {
        const n = this.evalExpr(c.count, ctx);
        if (typeof n !== "number" || n < 0) throw new ExprError("Repeat needs a number of times, like 3");
        items = Array.from({ length: Math.floor(n) }, (_, i) => i);
      }
      if (items.length > 1e3) {
        this.reportError(ev.id, "That loop would run more than 1000 times, so it was stopped.");
        items = items.slice(0, 1e3);
      }
      const kind = entry.loop === "each" ? entry.gives || "item" : "index";
      const rounds = items.map((item, i) => ({ index: i, item, kind }));
      if (kind !== "index" && !entry.items) for (const r of rounds) Object.assign(r, { from: c.list ?? c.table, rounds });
      return rounds;
    } catch (e) {
      if (e instanceof ExprError) {
        this.reportError(ev.id, this.#where(ctx, e.message));
        return [];
      }
      throw e;
    }
  }
  // Does this condition pass? With not, it passes when the condition doesn't. A condition that picks copies keeps the others instead,
  // so "not Star.x == 40" is every star that isn't at 40, and it's false when all of them are (or there are none).
  passes(entry, ctx, c) {
    if (!c.not) return entry.test(this, ctx, c);
    const tried = { ...ctx, picked: new Map(ctx.picked) };
    const passed = entry.test(this, tried, c);
    const picks = [...tried.picked].filter(([name2, list]) => list !== ctx.picked.get(name2));
    if (!picks.length) return !passed;
    for (const [name2, list] of picks) ctx.picked.set(name2, this.pickList(ctx, name2).filter((i) => !list.includes(i)));
    return picks.some(([name2]) => ctx.picked.get(name2).length > 0);
  }
  #testConds(ev, ctx, matchedTrigger) {
    const CONDITIONS2 = this.catalog.conditions;
    if (ev.or && (ev.conds || []).length > 0) {
      const basePicked = new Map(ctx.picked);
      const union = /* @__PURE__ */ new Map();
      let anyPassed = false;
      const led = !!CONDITIONS2[ev.conds[0].type]?.loop || ev.conds[0] === matchedTrigger;
      if (led && ev.conds.length === 1) return true;
      for (const [ci, c] of ev.conds.entries()) {
        if (led && ci === 0) continue;
        const entry = CONDITIONS2[c.type];
        if (!entry) {
          this.reportError(ev.id, `Unknown condition "${c.type}"`);
          continue;
        }
        if (entry.trigger) {
          this.reportError(ev.id, "In an OR event a trigger has to come first.");
          return false;
        }
        if (entry.loop) {
          this.reportError(ev.id, "In an OR event a loop has to come first.");
          return false;
        }
        if (entry.once) {
          this.reportError(ev.id, "An OR event can't contain Trigger once.");
          return false;
        }
        if (ctx.fn && this.#absent(c, entry)) continue;
        const bctx = { ...ctx, picked: new Map(basePicked) };
        try {
          if (this.passes(entry, bctx, c)) {
            anyPassed = true;
            for (const [k, list] of bctx.picked) {
              if (list === basePicked.get(k)) continue;
              let bucket = union.get(k);
              if (!bucket) {
                bucket = /* @__PURE__ */ new Map();
                union.set(k, bucket);
              }
              for (const inst of list) bucket.set(inst.id, inst);
            }
          }
        } catch (e) {
          if (e instanceof ExprError) {
            this.reportError(ev.id, this.#where(ctx, e.message));
            continue;
          }
          throw e;
        }
      }
      if (!anyPassed) {
        if (this.current) this.hooks.onCondFalse?.(ev.id, led ? 1 : 0, ev.conds[led ? 1 : 0], this.current);
        return false;
      }
      for (const [k, bucket] of union) ctx.picked.set(k, [...bucket.values()]);
      return true;
    }
    for (const [ci, c] of (ev.conds || []).entries()) {
      if (c === matchedTrigger) continue;
      const entry = CONDITIONS2[c.type];
      if (!entry) {
        this.reportError(ev.id, `Unknown condition "${c.type}"`);
        return false;
      }
      if (entry.trigger) {
        this.reportError(ev.id, "A trigger can only be the first condition of a top-level event.");
        return false;
      }
      if (c.not && !canBeNot(entry)) {
        this.reportError(ev.id, NOT_A_CHECK);
        return false;
      }
      if (entry.loop) continue;
      if (ctx.fn && this.#absent(c, entry)) return false;
      if (entry.once) {
        const prev = this.once.get(ev.id);
        this.once.set(ev.id, this.ticks);
        if (prev === this.ticks - 1 || prev === this.ticks) return false;
        continue;
      }
      try {
        if (!this.passes(entry, ctx, c)) {
          if (this.current) this.hooks.onCondFalse?.(ev.id, ci, c, this.current);
          return false;
        }
      } catch (e) {
        if (e instanceof ExprError) {
          this.reportError(ev.id, this.#where(ctx, e.message));
          return false;
        }
        throw e;
      }
    }
    return true;
  }
  #runActions(ev, ctx) {
    for (const a of ev.actions || []) {
      const entry = this.catalog.actions[a.type];
      if (!entry) {
        this.reportError(ev.id, `Unknown action "${a.type}"`);
        continue;
      }
      if (ctx.fn && this.#absent(a, entry)) continue;
      try {
        entry.run(this, ctx, a);
        if (ctx.fn?.returned) return;
      } catch (e) {
        if (e instanceof ExprError) this.reportError(ev.id, this.#where(ctx, e.message));
        else throw e;
      }
    }
  }
};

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

// src/core/input-kinds.js
var INPUT_SETTINGS = ["label", "takes", "from", "to"];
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
var storedProp = (kind, name2) => (READABLE_PROPS[kind] || PLACE)[name2] ?? name2;
var readableProps = (kind) => Object.keys(READABLE_PROPS[kind] || PLACE);
var isContainerKind = (kind) => kind === "container" || kind === "tabs" || kind === "repeater";
var insideLayout = (kind, props) => kind === "repeater" ? "free" : props?.layout || (kind === "tabs" ? "free" : "column");
var tabNames = (tabs) => String(tabs ?? "").split(",").map((s) => s.trim()).filter(Boolean);
function dropdownOptions(props, listItems, fields) {
  if (props?.source && Array.isArray(listItems)) {
    if (listItems.length && listItems[0] && typeof listItems[0] === "object" && !Array.isArray(listItems[0])) {
      const f = props.field || fields?.[0] || Object.keys(listItems[0])[0];
      return listItems.map((r) => String(r?.[f] ?? ""));
    }
    return listItems.map((x) => String(x ?? ""));
  }
  return String(props?.options ?? "").split(",").map((s) => s.trim()).filter(Boolean);
}
function dropdownChoice(props, options2, mustChoose = false) {
  const value = String(props?.value ?? "");
  return options2.includes(value) ? value : value && !mustChoose ? options2[0] ?? "" : "";
}
function tickedFrom(v, options2) {
  const words2 = Array.isArray(v) ? v.map((x) => String(x ?? "").trim()) : options2.includes(String(v ?? "").trim()) ? [String(v).trim()] : String(v ?? "").split(",").map((s) => s.trim());
  const want = new Set(words2.filter(Boolean));
  return [.../* @__PURE__ */ new Set([...options2.filter((o) => want.has(o)), ...want])];
}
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

// src/core/geo.js
var CLOSEST = 19;
var number = (v) => v === "" || v == null || !Number.isFinite(Number(v)) ? null : Number(v);
function placeOf(lat, lon) {
  const a = number(lat), b = number(lon);
  return a === null || b === null || Math.abs(a) > 90 || Math.abs(b) > 180 ? null : { lat: a, lon: b };
}

// src/core/web-data.js
var two = (n) => String(n).padStart(2, "0");
var near2 = (n) => Number(n).toFixed(2);
var query = (o) => new URLSearchParams(o).toString();
var SKY = [[0, "Clear"], [1, "Mostly clear"], [2, "Partly cloudy"], [3, "Cloudy"], [48, "Fog"], [57, "Drizzle"], [67, "Rain"], [77, "Snow"], [82, "Showers"], [86, "Snow showers"], [99, "Thunderstorm"]];
var skyWords = (code) => typeof code === "number" ? SKY.find(([last]) => code <= last)?.[1] || "" : "";
var whole = (v, low2, high, usual) => {
  const n = Math.round(Number(v));
  return v === "" || v == null || !Number.isFinite(n) ? usual : Math.max(low2, Math.min(high, n));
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
var said = (names) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
function webProblem({ from, ...o }, fields) {
  const s = Object.hasOwn(SERVICES, from) ? SERVICES[from] : null;
  if (!s) return from ? `There\u2019s no website data called "${from}". There\u2019s ${said(SERVICE_NAMES)}.` : `Say which data: from = "weather". There\u2019s ${said(SERVICE_NAMES)}.`;
  const extra = Object.keys(o).filter((k) => !s.options.includes(k));
  if (extra.length) return `"${from}" doesn\u2019t use ${said(extra)}. It uses ${said(s.options)}.`;
  if (!fields.some((f) => s.columns.includes(f.name))) return `This table has no column for "${from}" to fill in. It gives ${said(s.columns)}.`;
  if (s.near && !o.place && !placeOf(o.lat, o.lon)) return `Say where: place = "Ballarat", or lat and lon.`;
  if (s.needs?.some((k) => !o[k])) return `Say which ${said(s.needs)}.`;
  return "";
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
function phone(number2) {
  const plain3 = number2.replace(/[\s().-]/g, "");
  if (!plain3) throw new ExprError("There\u2019s no phone number here yet");
  if (!/^\+?\d{3,15}$/.test(plain3)) throw new ExprError(`"${number2.trim()}" isn't a phone number (use digits, like 0400 000 000 or +61 400 000 000)`);
  return plain3;
}
var callLink = (number2) => `tel:${phone(number2)}`;
var textLink = (number2, message = "") => `sms:${phone(number2)}${message ? `?body=${words(message)}` : ""}`;

// src/core/print-page.js
var esc = (v) => String(v ?? "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var linesOf = (text) => String(text ?? "").replace(/\\n/g, "\n").split(/\r?\n/).map((l) => l.trim());
var lines = (text) => {
  const all2 = linesOf(text);
  while (all2.length && !all2.at(-1)) all2.pop();
  return all2;
};
var heading = (name2) => {
  const words2 = name2.replace(/_/g, " ").replace(/([a-z\d])([A-Z])/g, (m, a, b) => `${a} ${b.toLowerCase()}`).trim();
  return words2.charAt(0).toUpperCase() + words2.slice(1);
};
var PICTURE = /^(?:data:image\/|blob:|https?:|\.{0,2}\/|[\w-]+\/)/i;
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
function cell(value, field, money, pictureUrl) {
  if (value == null || value === "") return "";
  if (field.type === "picture") {
    const src = pictureUrl(value);
    return PICTURE.test(src) ? `<img src="${esc(src)}" alt="">` : "";
  }
  if (money && Number.isFinite(Number(value))) return esc(asMoney(Number(value)));
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    try {
      return esc(asDate(value));
    } catch {
      return esc(value);
    }
  }
  return esc(Array.isArray(value) ? value.join(", ") : value);
}
function printPage({ app, fields, rows, money = [], title, from, to, date, logo, totals, note, pictureUrl = (v) => String(v) }) {
  const isMoney = (f) => money.includes(f.name), right = (f) => isMoney(f) || f.type === "number" ? ' class="n"' : "";
  const block = (text, first) => lines(text).map((l, i) => i === 0 && first ? `<${first}>${esc(l)}</${first}>` : `<div>${esc(l) || "&nbsp;"}</div>`).join("");
  const name2 = String(title || app || "App"), src = logo ? pictureUrl(logo) : "";
  const sums = lines(totals).filter(Boolean).map((l) => {
    const at = l.indexOf(":");
    return at < 0 ? `<div><span>${esc(l)}</span></div>` : `<div><span>${esc(l.slice(0, at))}</span><span>${esc(l.slice(at + 1).trim())}</span></div>`;
  }).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(name2)}</title><style>
@page{margin:16mm}*{box-sizing:border-box}body{font:14px/1.5 system-ui,sans-serif;color:#14171a;background:#fff;max-width:180mm;margin:24px auto;padding:0 16px}
header{display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between;margin-bottom:28px}.from h2,h1{font-size:21px;line-height:1.2;margin:0 0 4px}.about{margin-left:auto;text-align:right}
.logo{display:block;max-width:60mm;max-height:24mm;margin-bottom:10px}.to{margin-bottom:22px}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{padding:8px 6px;text-align:left;vertical-align:top;border-bottom:1px solid #d9dee2;overflow-wrap:anywhere}th{border-bottom:2px solid #14171a;overflow-wrap:normal}
th:first-child,td:first-child{padding-left:0}th:last-child,td:last-child{padding-right:0}.n{text-align:right;white-space:nowrap}td img{max-width:30mm;max-height:30mm}thead{display:table-header-group}tr{break-inside:avoid}.empty{text-align:center}
.totals{width:min(100%,80mm);margin:14px 0 0 auto;break-inside:avoid}.totals div{display:flex;gap:16px;justify-content:space-between;padding:3px 0}.totals div:last-child{font-size:20px;font-weight:700;border-top:2px solid #14171a;margin-top:6px;padding-top:8px}
.note{margin-top:28px;break-inside:avoid}@media print{body{margin:0;padding:0;max-width:none}}
</style></head><body><header><div class="from">${PICTURE.test(src) ? `<img class="logo" src="${esc(src)}" alt="">` : ""}${block(from, "h2")}</div><div class="about"><h1>${esc(name2)}</h1>${block(date)}</div></header>${lines(to).length ? `<div class="to"><b>For</b>${block(to)}</div>` : ""}<table><thead><tr>${fields.map((f) => `<th${right(f)}>${esc(heading(f.name))}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((r) => `<tr>${fields.map((f) => `<td${right(f)}>${cell(r?.[f.name], f, isMoney(f), pictureUrl)}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${Math.max(1, fields.length)}" class="empty">No rows</td></tr>`}</tbody></table>${sums ? `<div class="totals">${sums}</div>` : ""}${lines(note).length ? `<div class="note">${block(note)}</div>` : ""}</body></html>`;
}
function columnsFor(fields, words2, setting) {
  const names = [...new Set(String(words2 ?? "").split(",").map((s) => s.trim()).filter(Boolean))];
  const wrong = names.find((n) => !fields.some((f) => f.name === n));
  if (wrong) throw new ExprError(`Print can't find a column called "${wrong}" for ${setting}. There ${fields.length === 1 ? "is" : "are"}: ${fields.map((f) => f.name).join(", ")}`);
  return names.map((n) => fields.find((f) => f.name === n));
}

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
var onSide = (thing, flipped) => {
  const side = thing.side || "front";
  return side === "both" || side === "back" === !!flipped;
};
var copyValues = (obj2) => (obj2?.behaviours || []).flatMap((b) => (BEHAVIOURS[b.id]?.ofCopy || []).filter((v) => v.suits.includes(obj2.kind)).map((v) => ({ ...v, key: `${BEHAVIOURS[b.id].name}.${v.name}` })));
var COPY_KEYS = BEHAVIOUR_LIST.flatMap((b) => (b.ofCopy || []).map((v) => `${b.name}.${v.name}`));
var behaviourNames = (obj2) => (obj2?.behaviours || []).map((b) => BEHAVIOURS[b.id]?.name).filter(Boolean);
var BEHAVIOUR_VALUES = Object.fromEntries(BEHAVIOUR_LIST.map((b) => [b.name, b.gives]));
var startValues = (b) => ({ enabled: true, ...BEHAVIOURS[b.id]?.starts?.(b) });
function behaviourText(b) {
  const def = BEHAVIOURS[b.id];
  const words2 = def.settings.filter((s) => (!s.when || s.when(b)) && !(s.type === "words" && !b[s.name])).map((s) => {
    const v = b[s.name];
    return `${s.name}: ${s.type === "target" ? v || s.empty[0] : s.type === "yesno" ? v ? "yes" : "no" : JSON.stringify(v)}`;
  });
  return [`behaviour ${def.name}`, ...words2].join("; ");
}

// src/core/colour.js
var NAMES = "black white red green blue yellow orange purple pink brown grey gray silver gold navy teal aqua cyan lime olive maroon magenta fuchsia violet indigo coral salmon tomato crimson khaki beige ivory lavender plum orchid tan chocolate turquoise skyblue lightblue darkblue lightgreen darkgreen lightgrey lightgray darkgrey darkgray dimgray dimgrey slategray slategrey whitesmoke gainsboro midnightblue royalblue steelblue dodgerblue deepskyblue seagreen forestgreen limegreen darkorange orangered hotpink deeppink lightpink lightyellow lemonchiffon mintcream honeydew aliceblue azure snow linen wheat peru sienna firebrick darkred darkviolet rebeccapurple transparent";
var KNOWN = new Set(NAMES.split(" "));
function colourValue(v) {
  const s = String(v ?? "").trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) return s.toLowerCase();
  const name2 = s.toLowerCase().replace(/\s+/g, "");
  if (KNOWN.has(name2)) return name2;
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

// src/core/catalog.js
var OBJECT_KINDS = COMPONENTS;
function objectFits(o, prm) {
  const kindOk = (k) => !prm.kinds || prm.kinds.includes(k);
  if (o.kind === "group") return (!prm.kinds || (o.memberKinds?.length || 0) > 0 && o.memberKinds.every(kindOk)) && (!prm.behaviour || !!o.behaviours?.includes(prm.behaviour));
  return kindOk(o.kind) && (!prm.behaviour || !!o.behaviours?.includes(prm.behaviour));
}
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
var expr = (name2 = "value", def = "") => ({ name: name2, type: "expr", default: def });
var options = (help, pick = {}) => ({ name: "options", type: "fields", names: Object.keys(help), helps: help, pick });
var given = (v) => String(v ?? "").trim() === "" ? "" : v;
var printSettings = (rt, ctx, p) => Object.fromEntries(Object.entries(p.options || {}).filter(([, v]) => given(v)).map(([k, v]) => [k, k === "logo" ? rt.evalExpr(v, ctx) : fmt(rt.evalExpr(v, ctx))]));
var clickedDefault = (name2, field, fallback) => ({ ...expr(name2, `LIST.clickedItem.${field}`), fallback });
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
      const name2 = fmt(rt.evalExpr(p.name, c));
      if (!rt.hasSound(name2)) throw new ExprError(`There is no sound called "${name2}"`);
      rt.media(inst, "stop");
      rt.setProp(inst, "sound", name2);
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

// ../shared/app-size.js
var SIZES = { web: { w: 800, h: 600 }, wide: { w: 1200, h: 720 }, phone: { w: 390, h: 700 } };
var SPACE = 16;
var LEAST = 80;
var LINE = 26;
var KEYED = /* @__PURE__ */ new Set(["onKey", "onKeyUp", "keyHeld"]);
var num2 = (v) => Number.isFinite(Number(v)) ? Number(v) : 0;
var noRoom = (kind, i) => kind === "sound" && i.player === false || kind === "embed" && i.showBox === false;
var lowest = (screen) => Math.max(0, ...(screen?.objects || []).flatMap((o) => (o.instances || []).filter((i) => !i.parent && !noRoom(o.kind, i)).map((i) => num2(i.y) + num2(i.h))));
var baseOf = (project) => SIZES[project?.device] || SIZES.web;
var isTall = (project, screen) => num2(screen?.height) > baseOf(project).h;
function usesKeyboard(node) {
  if (Array.isArray(node)) return node.some(usesKeyboard);
  if (!node || typeof node !== "object") return false;
  if ((node.conds || []).some((c) => KEYED.has(c?.type))) return true;
  if ((node.objects || []).some((o) => (o?.behaviours || []).some((b) => b?.id === "movesWithKeys"))) return true;
  return usesKeyboard(node.children || []) || usesKeyboard(node.events || []);
}
function footOf(project) {
  const screens = project.screens || [];
  const credits = (project.extensions || []).includes("instruments") || screens.some((s) => (s.objects || []).some((o) => o.kind === "sound" && (o.instances || []).some((i) => i.player === false)));
  const keys = usesKeyboard(screens) || usesKeyboard(project.allScreens?.events || []);
  const account = (project.variables || []).some((v) => v?.table && v.source?.kind === "supabase" && v.source.table) && !!project.supabase;
  return (credits ? LINE : 0) + (keys ? LINE : 0) + (account ? LINE : 0);
}
function fittedSize(project, space = project.fit ?? SPACE) {
  const { w, h: full } = baseOf(project), screens = project.screens || [];
  const heights = screens.map((s) => isTall(project, s) ? full : lowest(s) + num2(space));
  const h = Math.min(full, Math.max(LEAST, ...heights));
  return { w, h, full, foot: footOf(project), tallest: screens[heights.indexOf(Math.max(...heights))] };
}
function playSize(project, screen, sizeNow) {
  if (project.fit == null || isTall(project, screen)) return sizeNow;
  const { w, h } = fittedSize(project);
  return { w, h, label: sizeNow.label };
}

// src/core/cards.js
var FROM_ROW = { picture: "image", colour: "color", on: "on", value: "value", max: "max", hidden: "visible" };
function eachBrace(text, plain3, formula) {
  const t = String(text);
  let out = "";
  for (let i = 0; i < t.length; ) {
    if ((t[i] === "{" || t[i] === "}") && t[i + 1] === t[i]) {
      out += plain3(t[i] + t[i]);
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
var wordsFrom = (text, fn) => eachBrace(text, (two3) => two3[0], fn);
var all = (screen) => (screen?.objects || []).flatMap((o) => (o.instances || []).map((inst) => ({ o, inst })));
function cardsOf(screen, inst) {
  const byId = new Map(all(screen).map((x) => [x.inst.id, x]));
  for (let at = byId.get(inst?.parent), n = 0; at && n < 50; at = byId.get(at.inst.parent), n++) if (at.o.kind === "repeater") return at;
  return null;
}
var onCard = (screen, o) => !!o?.instances?.some((i) => i.parent) && o.instances.some((i) => cardsOf(screen, i));
var FOOT = 12;
var cardHeight = (parts) => Math.max(60, ...parts.map((p) => (Number(p.y) || 0) + (Number(p.h) || 0) + FOOT)) + 2;
var AS = {
  image: (v) => v == null ? "" : String(v),
  color: (v) => v == null ? "" : String(v),
  on: (v) => v === true || (typeof v === "string" ? /^(yes|true|done|1)$/i.test(v.trim()) : !!v),
  max: (v) => Number(v) > 0 ? Number(v) : 100,
  visible: (v) => !AS.on(v),
  value: (v, kind) => kind === "dropdown" ? String(v ?? "") : Number(v) || 0
};
var hasWords = (kind) => typeof COMPONENTS[kind]?.props.text === "string" && ["text", "button", "shape", "input", "toggle"].includes(kind);
var asked = (name2, src) => {
  if (name2 !== "on" && name2 !== "hidden") return src;
  try {
    parse(src);
    return src;
  } catch {
    return `if(${src}, 1, 0)`;
  }
};
function fromRowOf(kind, props) {
  const out = [];
  if (hasWords(kind) && /\{/.test(props.text ?? "")) out.push(["text", (ev) => wordsFrom(props.text, (src) => fmt(ev(src)))]);
  for (const [name2, src] of Object.entries(props.fromRow || {})) if (FROM_ROW[name2]) out.push([FROM_ROW[name2], (ev) => AS[FROM_ROW[name2]](ev(asked(name2, src)), kind)]);
  return out;
}

// src/core/code-box.js
var BOX_START = { printed: "", problem: "", problemLine: null, passed: 0, total: 0, wrong: "", results: [], running: false, ran: false };
var cell2 = (row, name2, nth) => {
  const keys = Object.keys(row), key = keys.find((k) => k.toLowerCase() === name2) ?? keys[nth];
  return key ? fmt(row[key]).trim() : "";
};
var checksFrom = (rows) => (Array.isArray(rows) ? rows : []).filter(isRecord).map((r) => ({ try: cell2(r, "try", 0), expect: cell2(r, "expect", 1) })).filter((c) => c.try);
function boxAfter(checks, r) {
  if (!r.ok) return { ...BOX_START, ran: true, printed: r.printed || "", problem: r.line ? `Line ${r.line}: ${r.problem}` : r.problem, problemLine: r.line ?? null, total: checks.length };
  const results = checks.map((c, i) => ({ ...c, ok: !!r.value?.[i]?.ok, got: r.value?.[i]?.got ?? "", slip: r.value?.[i]?.slip ?? "", line: r.value?.[i]?.line ?? null }));
  const miss = results.find((x) => !x.ok);
  return { ...BOX_START, ran: true, printed: r.printed || "", results, passed: results.filter((x) => x.ok).length, total: results.length, wrong: miss ? missed(miss) : "", problemLine: miss?.slip ? miss.line : null };
}
var missed = (c) => c.slip ? `${c.try} stopped${c.line ? ` on line ${c.line}` : ""}: ${c.slip}` : `${c.try} gave ${c.got}. It should be ${c.expect || "true"}.`;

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
var codesOf = (project) => project?.codes || [];
var findCode = (project, name2) => codesOf(project).find((c) => c.name === name2);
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
var heads = (name2, lang) => lang === "python" ? [new RegExp(`^(?:async[ \\t]+)?def[ \\t]+${name2}[ \\t]*\\(`, "m")] : [new RegExp(`^(?:async\\s+)?function\\s+${name2}\\s*\\(`, "m"), new RegExp(`^(?:const|let|var)\\s+${name2}\\s*=\\s*(?:async\\s*)?(?:function\\s*\\w*\\s*)?\\(`, "m")];
function signature({ name: name2, lang, code }) {
  const src = String(code ?? ""), none = (problem) => ({ params: [], optional: [], problem });
  const m = heads(name2, lang).map((re) => re.exec(src)).find(Boolean);
  if (!m) return none(`The code needs a function called ${name2}, starting ${LANGS[lang].first(name2, "")}`);
  const list = pieces(src, m.index + m[0].length);
  if (!list) return none(`The brackets after ${name2} never close`);
  const params = [], optional = [];
  for (const p of list) {
    const x = p.replace(/\s*(?:#|\/\/).*$/gm, "").trim(), at = x.match(/^([A-Za-z_]\w*)\s*(?::[^=]*)?(=.*)?$/s);
    if (!x) continue;
    if (!at) return none(`${name2} can only be given plain names, like ${LANGS[lang].first(name2, "stock, weeks")}`);
    if (params.includes(at[1])) return none(`${name2} is given ${at[1]} twice`);
    params.push(at[1]);
    if (at[2]) optional.push(at[1]);
  }
  return { params, optional };
}
var codeWords = (project) => codesOf(project).flatMap((c) => c.code.match(/[A-Za-z_]\w*/g) || []);

// src/core/rename.js
var RESERVED2 = /* @__PURE__ */ new Set([...FUNCTION_NAMES(), ...LOOP_WORDS, "Pictures", "Sounds", "Screen", "true", "false", "and", "or", "not"]);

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
var shareOf = (table) => isOwn(table) && table.source.share || "";
var id = (name2) => `"${String(name2).replace(/"/g, '""')}"`;
var MINE = `(select auth.uid()) = ${id(HIDDEN.owner)}`;
var ROW = Symbol("row in Supabase");

// src/core/online-source.js
var isOnline = (v) => !!v?.table && !!v.source?.kind;
var isConnected = (v) => isOnline(v) && !!(v.source.id || v.source.table);
var isSheet = (v) => isOnline(v) && !isOwn(v);
function readFormLink(text) {
  let url;
  try {
    url = new URL(String(text ?? "").trim());
  } catch {
    url = null;
  }
  const ok = url?.protocol === "https:" && (url.hostname === "forms.gle" && url.pathname.length > 1 || url.hostname === "docs.google.com" && /^\/forms\/(?:u\/\d+\/)?d\/.+\/viewform$/.test(url.pathname));
  return ok ? url.href : null;
}
var sheetPage = ({ id: id2, gid }) => `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id2)}/edit${gid ? "#gid=" + encodeURIComponent(gid) : ""}`;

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
function projectWithEveryScreen(project) {
  return project.screens.some((s) => s.objects?.some((o) => o.everyScreen)) ? { ...project, screens: project.screens.map((s) => withEveryScreen(project, s)) } : project;
}
function menuScreens(project, props) {
  const named = String(props.screens ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const all2 = project.screens.map(({ id: id2, name: name2 }) => ({ id: id2, name: name2 }));
  return named.length ? named.map((n) => all2.find((s) => s.name === n)).filter(Boolean) : all2;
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
function projectWithWebPage(project) {
  return messageFacts(project).messages ? { ...project, screens: project.screens.map((s) => withWebPage(project, s)) } : project;
}

// src/core/project.js
var DEVICES = {
  web: { ...SIZES.web, label: "Web page" },
  wide: { ...SIZES.wide, label: "Widescreen" },
  phone: { ...SIZES.phone, label: "Phone" }
};
function sizeOf(project, scr) {
  const base = DEVICES[project?.device] || DEVICES.web;
  const h = scr?.height && Number(scr.height) > base.h ? Math.min(3e3, Math.round(Number(scr.height))) : base.h;
  return h === base.h ? base : { w: base.w, h, viewH: base.h, label: base.label };
}
var PROP_NAMES = ["text", "x", "y", "w", "h", "visible"];
var isTable = (v) => !!v?.table;
var isList = (v) => Array.isArray(v?.value) && !v.table;
var tableFields = (v) => (v?.table?.fields || []).map((f) => f.name);
function parseCells(text) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n").replace(/\n+$/, "");
  if (src === "") return [];
  const sep = src.includes("	") ? "	" : ",";
  const rows = [[]];
  let cell4 = "", i = 0, quoted2 = false;
  while (i < src.length) {
    const c = src[i];
    if (quoted2) {
      if (c === '"' && src[i + 1] === '"') {
        cell4 += '"';
        i += 2;
        continue;
      }
      if (c === '"') {
        quoted2 = false;
        i++;
        continue;
      }
      cell4 += c;
      i++;
      continue;
    }
    if (c === '"' && cell4 === "") {
      quoted2 = true;
      i++;
      continue;
    }
    if (c === sep) {
      rows.at(-1).push(cell4);
      cell4 = "";
      i++;
      continue;
    }
    if (c === "\n") {
      rows.at(-1).push(cell4);
      cell4 = "";
      rows.push([]);
      i++;
      continue;
    }
    cell4 += c;
    i++;
  }
  rows.at(-1).push(cell4);
  return rows.map((r) => r.map((x) => x.trim()));
}
function groupsOf(project) {
  return project?.groups || [];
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
    for (const name2 of readableProps(o.kind)) if (!(name2 in vals) && storedProp(o.kind, name2) in vals) vals[name2] = vals[storedProp(o.kind, name2)];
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

// src/core/media.js
var REF_RE = /^media:[0-9a-f]{8}(#t=\d+(\.\d+)?,\d+(\.\d+)?)?$/;
var isRef = (v) => typeof v === "string" && REF_RE.test(v);
var refFile = (ref) => ref.slice(0, 14);
var sec = (n) => String(Math.round(n * 10) / 10);
var withRange = (ref, start, end, length) => start > 0.05 || end < length - 0.05 ? `${refFile(ref)}#t=${sec(start)},${sec(end)}` : refFile(ref);
var isDataUrl = (v) => typeof v === "string" && v.startsWith("data:");
var types = /* @__PURE__ */ new Map();
var mediaType = (ref) => types.get(refFile(ref)) || "";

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

// ../shared/zip.js
var CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 4294967295;
  for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
var utf8 = (s) => new TextEncoder().encode(s);
function makeZip(files, date = /* @__PURE__ */ new Date()) {
  const time = date.getHours() << 11 | date.getMinutes() << 5 | date.getSeconds() >> 1;
  const day = Math.max(1980, date.getFullYear()) - 1980 << 9 | date.getMonth() + 1 << 5 | date.getDate();
  const parts = [], central = [];
  let offset = 0;
  for (const f of files) {
    const name2 = utf8(f.name), data = f.bytes, crc = crc32(data);
    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, 67324752, true);
    head.setUint16(4, 20, true);
    head.setUint16(6, 2048, true);
    head.setUint16(8, 0, true);
    head.setUint16(10, time, true);
    head.setUint16(12, day, true);
    head.setUint32(14, crc, true);
    head.setUint32(18, data.length, true);
    head.setUint32(22, data.length, true);
    head.setUint16(26, name2.length, true);
    head.setUint16(28, 0, true);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 33639248, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(8, 2048, true);
    cen.setUint16(10, 0, true);
    cen.setUint16(12, time, true);
    cen.setUint16(14, day, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, data.length, true);
    cen.setUint32(24, data.length, true);
    cen.setUint16(28, name2.length, true);
    cen.setUint32(42, offset, true);
    parts.push(new Uint8Array(head.buffer), name2, data);
    central.push(new Uint8Array(cen.buffer), name2);
    offset += 30 + name2.length + data.length;
  }
  const cenSize = central.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 101010256, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cenSize, true);
  end.setUint32(16, offset, true);
  const all2 = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all2.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of all2) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

// src/core/export.js
var utf82 = (s) => new TextEncoder().encode(s);
var cellStr = (v) => Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v);
function tableToCsv(fields, rows) {
  const esc2 = (v) => {
    const s = cellStr(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines2 = [fields.map(esc2).join(",")];
  for (const r of rows || []) lines2.push(fields.map((f) => esc2(r && typeof r === "object" ? r[f] : "")).join(","));
  return lines2.join("\r\n") + "\r\n";
}
var xmlEsc = (v) => String(v ?? "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function colRef(idx) {
  let s = "", n = idx + 1;
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}
function safeSheetName(name2, used) {
  const base = String(name2 || "Sheet").replace(/[:\\/?*[\]]/g, " ").trim().slice(0, 31) || "Sheet";
  let out = base, n = 2;
  while (used.has(out.toLowerCase())) {
    const suf = ` ${n++}`;
    out = base.slice(0, 31 - suf.length) + suf;
  }
  used.add(out.toLowerCase());
  return out;
}
function sheetXml(fields, rows) {
  const cols = fields.length ? fields : ["Value"];
  const allRows = [cols, ...(rows || []).map((r) => cols.map((f) => r && typeof r === "object" ? r[f] : ""))];
  const widths = cols.map((f, j) => Math.min(42, Math.max(12, ...allRows.slice(0, 200).map((row) => cellStr(row[j]).length + 3))));
  const rowsXml = allRows.map((row, i) => {
    const cells2 = row.map((v, j) => {
      const ref = `${colRef(j)}${i + 1}`;
      if (i > 0 && typeof v === "number" && Number.isFinite(v)) return `<c r="${ref}"><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr"${i === 0 ? ' s="1"' : ""}><is><t xml:space="preserve">${xmlEsc(cellStr(v))}</t></is></c>`;
    }).join("");
    return `<row r="${i + 1}">${cells2}</row>`;
  }).join("");
  const lastCol = colRef(cols.length - 1);
  return `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${rowsXml}</sheetData><autoFilter ref="A1:${lastCol}${allRows.length}"/></worksheet>`;
}
function tablesToXlsx(sheets, date = /* @__PURE__ */ new Date()) {
  const used = /* @__PURE__ */ new Set();
  const list = (sheets || []).map((s, idx) => ({ ...s, sheetName: safeSheetName(s.name || `Sheet${idx + 1}`, used) }));
  const files = [
    {
      name: "[Content_Types].xml",
      bytes: utf82(`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${list.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`)
    },
    {
      name: "_rels/.rels",
      bytes: utf82('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')
    },
    {
      name: "xl/workbook.xml",
      bytes: utf82(`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${list.map((s, i) => `<sheet name="${xmlEsc(s.sheetName)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`)
    },
    {
      name: "xl/_rels/workbook.xml.rels",
      bytes: utf82(`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${list.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${list.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`)
    },
    {
      name: "xl/styles.xml",
      bytes: utf82('<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF176149"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>')
    },
    ...list.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, bytes: utf82(sheetXml(s.fields, s.rows)) }))
  ];
  return makeZip(files, date);
}
function makeBackup(project, globals, now = /* @__PURE__ */ new Date()) {
  const vars = (project?.variables || []).filter((v) => !v.source?.kind);
  const picked = vars.some((v) => v.remember) ? vars.filter((v) => v.remember) : vars;
  const data = {};
  for (const v of picked) if (globals.has(v.name)) data[v.name] = structuredClone(globals.get(v.name));
  return JSON.stringify({
    format: "appbuilder-backup",
    version: 1,
    app: project?.name || "App",
    exportedAt: now.toISOString(),
    data
  }, null, 2);
}
function parseBackup(text, project) {
  let raw;
  try {
    raw = JSON.parse(String(text ?? ""));
  } catch {
    return { ok: false, error: "Could not read JSON backup file." };
  }
  if (!raw || raw.format !== "appbuilder-backup" || raw.version !== 1 || !raw.data || typeof raw.data !== "object" || Array.isArray(raw.data)) {
    return { ok: false, error: "Not a valid App Builder v1 backup file." };
  }
  const byName = new Map((project?.variables || []).map((v) => [v.name, v]));
  const data = {};
  let count = 0;
  for (const [k, val] of Object.entries(raw.data)) {
    const def = byName.get(k);
    if (!def || def.source?.kind) continue;
    const expectArray = Array.isArray(def.value);
    if (Array.isArray(val) !== expectArray) continue;
    data[k] = structuredClone(val);
    count++;
  }
  return { ok: true, data, count };
}
function tableToPrintHtml(title, fields, rows) {
  const esc2 = (v) => xmlEsc(cellStr(v));
  const head = fields.map((f) => `<th>${esc2(f)}</th>`).join("");
  const body = (rows || []).length ? rows.map((r) => `<tr>${fields.map((f) => `<td>${esc2(r && typeof r === "object" ? r[f] : "")}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${Math.max(1, fields.length)}" class="empty">No rows</td></tr>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc2(title)}</title><style>body{font-family:system-ui,sans-serif;margin:24px;color:#1c2333}h1{font-size:18px;margin:0 0 12px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #d0d5dd;padding:7px 10px;text-align:left}th{background:#f2f4f7;font-weight:700}.empty{text-align:center;color:#667085}@media print{body{margin:0}}</style></head><body><h1>${esc2(title)}</h1><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`;
}

// src/core/ai-chat.js
var KIND = { number: "a number, digits only", list: "a few items separated by semicolons", text: "text" };
var isFile = (f) => f.type === "picture" || f.type === "sound";
var said2 = (names) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
var namesIn = (words2) => String(words2 ?? "").split(",").map((s) => s.trim()).filter(Boolean);
function fieldsNamed(fields, words2) {
  const names = namesIn(words2), can = fields.filter((f) => !isFile(f));
  if (!names.length) return { fields: can };
  const wrong = names.filter((n) => !can.some((f) => f.name === n));
  if (wrong.length) return { error: `There's no column called ${said2(wrong)} for an AI to fill in. There ${can.length === 1 ? "is" : "are"} ${said2(can.map((f) => f.name))}.` };
  return { fields: [...new Set(names)].map((n) => can.find((f) => f.name === n)) };
}
function pictureNames(table, fields, rows) {
  const clean = (v) => String(v ?? "").trim().replace(/[\\/:*?"<>|\x00-\x1f]+/g, "-").slice(0, 60);
  const first = fields.find((f) => !isFile(f) && f.type !== "list");
  const names = rows.map((r) => first ? clean(r[first.name]) : "");
  const good = names.every((n) => n && !/^[.\s-]+$/.test(n)) && new Set(names.map((n) => n.toLowerCase())).size === names.length;
  const wide = Math.max(2, String(rows.length).length);
  return good ? names : rows.map((r, i) => `${table}-${String(i + 1).padStart(wide, "0")}`);
}
var quoted = (v) => `"${String(v).replace(/"/g, '""')}"`;
var cell3 = (v) => typeof v === "number" ? String(v) : Array.isArray(v) ? quoted(v.join("; ")) : v == null || v === "" ? "" : quoted(v);
function answerPrompt({ ask, table, fields, using = [], linked = {} }) {
  const lines2 = [String(ask).trim()];
  let pictures = false;
  for (const t of using) {
    const cols = t.fields.filter((f) => f.type !== "sound"), pic = cols.find((f) => f.type === "picture");
    const names = pic ? pictureNames(t.name, t.fields, t.rows) : [];
    const shown = cols.filter((f) => f.type !== "picture" || f === pic);
    if (pic) pictures = true;
    lines2.push(
      "",
      `## ${t.name}`,
      "```csv",
      shown.map((f) => f.name).join(","),
      ...t.rows.map((r, i) => shown.map((f) => f === pic ? r[f.name] ? quoted(names[i]) : "" : cell3(r[f.name])).join(",")),
      "```"
    );
    if (pic) lines2.push(`The ${pic.name} column is the name of a picture I've attached: its file name, or the title above it in the PDF.`);
  }
  if (pictures) lines2.push("", "If you can't see the attached pictures, say so and stop. Don't guess what is in them.");
  const head = fields.map((f) => f.name).join(",");
  lines2.push("", "## How to answer", `Answer with one CSV code block of rows for ${table}. Its first line is exactly:`, head, "", "Columns:");
  for (const f of fields) {
    const from = f.type === "link" ? (linked[f.to] || []).filter(Boolean) : [];
    lines2.push(`- ${f.name}: ${f.type === "link" ? `one of the values in the first column of ${f.to}${from.length && from.length <= 60 ? ` (${from.join(", ")})` : ""}` : KIND[f.type] || "text"}`);
  }
  lines2.push(
    "",
    "- Put every text value in double quotes. Write a double quote inside one as two double quotes.",
    "- Leave a value empty if you can't tell what it should be. Don't make one up.",
    "- Give every row, even if there are many. Don't shorten the list."
  );
  return lines2.join("\n");
}
var low = (s) => String(s ?? "").trim().replace(/\s+/g, " ").toLowerCase();
var plain = (s) => String(s ?? "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
function cellsIn(text, fields) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n");
  if (!src.trim()) return { error: "There\u2019s nothing there yet." };
  const known = (cells2) => cells2.filter((c) => fields.some((f) => plain(f.name) === plain(c))).length;
  const blocks = [...src.matchAll(/^[ \t]*```[^\n]*\n([\s\S]*?)^[ \t]*```/gm)].map((m) => m[1]);
  const open = (src.match(/^[ \t]*```/gm) || []).length % 2 === 1;
  if (open) return { error: "The answer stops partway: its code block has no end. Ask the AI to carry on, or copy the whole answer again." };
  const bodies = [...blocks, src];
  for (const body of bodies) {
    const t = body.trim();
    if (/^[[{]/.test(t)) {
      try {
        const data = JSON.parse(t), list = Array.isArray(data) ? data : Object.values(data).find(Array.isArray);
        if (list?.length && list.every((r) => r && typeof r === "object" && !Array.isArray(r))) {
          const head = [...new Set(list.flatMap((r) => Object.keys(r)))];
          return { cells: [head, ...list.map((r) => head.map((k) => Array.isArray(r[k]) ? r[k].join("; ") : String(r[k] ?? "")))] };
        }
      } catch {
      }
    }
    let lines2 = body.split("\n");
    const drawn = lines2.filter((l) => /^\s*\|.*\|\s*$/.test(l));
    if (drawn.length > 1) return { cells: drawn.filter((l) => !/^[\s|:-]+$/.test(l)).map((l) => l.trim().slice(1, -1).split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"))) };
    const best = Math.max(0, ...lines2.map((l) => known(parseCells(l)[0] || [])));
    if (!best) continue;
    lines2 = lines2.slice(lines2.findIndex((l) => known(parseCells(l)[0] || []) === best));
    const cells2 = parseCells(lines2.join("\n")).filter((r) => r.some((c) => c !== ""));
    while (cells2.length > 1 && cells2[0].length > 1 && cells2.at(-1).length === 1) cells2.pop();
    return { cells: cells2 };
  }
  return { error: `I can\u2019t find a table in that. Its first line should be the column names: ${fields.map((f) => f.name).join(",")}` };
}
function readAnswer({ text, fields, rows = [], match = [], linked = {} }) {
  const can = fields.filter((f) => !isFile(f)), out = { add: [], change: [], fields: [], problems: [], notes: [] };
  const found = cellsIn(text, can);
  if (found.error) {
    out.problems.push(found.error);
    return out;
  }
  const [headings, ...lines2] = found.cells;
  const head = headings.map((c) => can.find((f) => plain(f.name) === plain(c)));
  out.fields = can.filter((f) => head.includes(f));
  const twice = out.fields.filter((f) => head.filter((x) => x === f).length > 1).map((f) => f.name);
  if (twice.length) out.problems.push(`The column ${said2(twice)} is there more than once.`);
  const left = headings.filter((c, i) => !head[i] && c);
  if (left.length) out.notes.push(`Left out ${said2(left)}: the table has no column for ${left.length === 1 ? "it" : "them"}.`);
  const needs = match.filter((f) => !head.includes(f)).map((f) => f.name);
  if (needs.length) out.problems.push(`The column ${said2(needs)} is missing, so there\u2019s no telling which row is which.`);
  if (!lines2.length) out.problems.push("There are column names, but no rows under them.");
  if (out.problems.length) return out;
  const keyOf = (r) => match.map((f) => low(r[f.name])).join("\0"), keySaid = (r) => match.map((f) => r[f.name]).join(", ");
  const now = new Map(match.length ? rows.map((r, i) => [keyOf(r), i]).reverse() : []), seen = /* @__PURE__ */ new Map();
  lines2.forEach((line, i) => {
    const where = `Row ${i + 1}`, values = {};
    if (line.length !== headings.length) {
      out.problems.push(`${where} has ${line.length} value${line.length === 1 ? "" : "s"}, but there are ${headings.length} columns. Text with a comma in it needs double quotes around it.`);
      return;
    }
    head.forEach((f, n) => {
      if (!f) return;
      const v = fieldValue(f.type, f.type === "list" ? line[n].replace(/;/g, ",") : line[n]);
      if (v.error) {
        out.problems.push(`${where}, ${f.name}: ${v.error}`);
        return;
      }
      values[f.name] = v.value;
      if (f.type === "link" && linked[f.to] && v.value !== "") {
        const same3 = linked[f.to].find((k) => low(k) === low(v.value));
        if (same3 === void 0) out.problems.push(`${where}, ${f.name}: there\u2019s no "${v.value}" in ${f.to}.`);
        else values[f.name] = same3;
      }
    });
    if (!match.length) {
      out.add.push(values);
      return;
    }
    const blank = match.find((f) => String(values[f.name] ?? "") === "");
    if (blank) {
      if (!out.problems.some((p) => p.startsWith(`${where}, ${blank.name}`))) out.problems.push(`${where} has no ${blank.name}.`);
      return;
    }
    const key = keyOf(values);
    if (seen.has(key)) {
      out.problems.push(`Rows ${seen.get(key)} and ${i + 1} are both for ${keySaid(values)}.`);
      return;
    }
    seen.set(key, i + 1);
    if (now.has(key)) out.change.push({ at: now.get(key), values });
    else out.add.push(values);
  });
  return out;
}

// src/core/calendar.js
var VIEWS = ["month", "week", "list"];
var two2 = (n) => String(n).padStart(2, "0");
var ms = (day) => Date.parse(day + "T00:00:00Z");
var dayOf = (time) => new Date(time).toISOString().slice(0, 10);
function whenOf(v) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d\d)(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:?\d\d)?)?$/.exec(String(v ?? "").trim());
  if (!m) return null;
  const day = `${m[1]}-${two2(m[2])}-${two2(m[3])}`, at = new Date(ms(day));
  if (Number.isNaN(at.getTime()) || dayOf(at) !== day) return null;
  return { day, time: m[4] !== void 0 && +m[4] < 24 ? `${two2(m[4])}:${m[5]}` : "" };
}
var dayNow = (d = /* @__PURE__ */ new Date()) => `${d.getFullYear()}-${two2(d.getMonth() + 1)}-${two2(d.getDate())}`;

// src/core/form-answers.js
var WHEN = "timestamp";
function readCsv(text) {
  const lines2 = [], s = String(text).replace(/^\uFEFF/, "");
  let line = [], cell4 = "", quoted2 = false;
  const endCell = () => {
    line.push(cell4);
    cell4 = "";
  }, endLine = () => {
    endCell();
    lines2.push(line);
    line = [];
  };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted2) {
      if (c !== '"') cell4 += c;
      else if (s[i + 1] === '"') {
        cell4 += '"';
        i++;
      } else quoted2 = false;
    } else if (c === '"') quoted2 = true;
    else if (c === ",") endCell();
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      endLine();
    } else cell4 += c;
  }
  if (cell4 || line.length) endLine();
  return lines2.filter((l) => l.some((x) => x.trim()));
}
var plain2 = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
var same = (a, b) => plain2(a) === plain2(b);
var A_TIME = /\d\D+\d.*\d[:.]\d\d/;
var isWhen = (f) => same(f.name, WHEN) && f.type !== "number" && f.type !== "list";
function formProblem(table, fields, extra = "") {
  if (!fields.some(isWhen)) return `${table} needs a text column called ${WHEN}, so the app can tell which answers it already has`;
  if (!extra) return "";
  const f = fields.find((x) => x.name === extra);
  if (!f) return `${table} has no column called "${extra}". It has: ${fields.map((x) => x.name).join(", ")}`;
  return !f.type || f.type === "text" ? "" : `extra needs a text column, and ${extra} isn't one`;
}
function newAnswers({ text, fields, rows, extra = "", seen = {} }) {
  const [head, ...lines2] = readCsv(text);
  if (!head) return { problem: "That sheet is empty. Did you pick the one your form fills in?" };
  const mine = fields.filter((f) => f.type !== "picture" && f.type !== "sound");
  const at = head.map((q2) => mine.find((f) => same(f.name, q2)) ?? null), whenField = fields.find(isWhen);
  let when = head.findIndex((q2) => same(q2, WHEN));
  if (when < 0 && lines2.length && lines2.every((l) => !l[0]?.trim() || A_TIME.test(l[0])) && lines2.some((l) => l[0]?.trim())) when = 0;
  if (when < 0) return { problem: "That sheet doesn\u2019t look like answers from a form, because it has no Timestamp column on its first tab. Try picking a different one." };
  at[when] = whenField;
  const asks = head.filter((q2, i) => i !== when && q2.trim());
  if (!extra && asks.length && !at.some((f, i) => f && i !== when)) return { problem: `None of the form\u2019s questions match this app\u2019s columns. The form asks \u201C${asks.slice(0, 3).join("\u201D, \u201C")}\u201D, and the app has ${mine.filter((f) => f !== whenField).map((f) => f.name).join(", ")}.` };
  const have = /* @__PURE__ */ new Map(), inSheet = {}, left = /* @__PURE__ */ new Set(), all2 = [];
  for (const r of rows) {
    const t = String(r[whenField.name] ?? "").trim();
    have.set(t, (have.get(t) || 0) + 1);
  }
  for (const [t, n] of Object.entries(seen)) have.set(t, Math.max(have.get(t) || 0, Number(n) || 0));
  for (const line of lines2) {
    const time = (line[when] ?? "").trim();
    if (!time) continue;
    inSheet[time] = (inSheet[time] || 0) + 1;
    const said3 = {}, more = [], lost = [];
    head.forEach((q2, i) => {
      const a = (line[i] ?? "").trim(), f = at[i];
      if (!a || !q2.trim()) return;
      if (f && fieldValue(f.type, a).error === void 0) (said3[f.name] ??= []).push(a);
      else if (extra) more.push(`${q2.trim()} ${a}`);
      else lost.push(q2.trim());
    });
    const values = Object.fromEntries(Object.entries(said3).map(([n, a]) => {
      const { type } = mine.find((f) => f.name === n);
      return [n, fieldValue(type, type === "number" ? a.at(-1) : a.join(", ")).value];
    }));
    if (more.length) values[extra] = [values[extra], ...more].filter(Boolean).join("\n");
    all2.push({ time, values, lost });
  }
  const has = (x) => {
    if (!have.get(x.time)) return false;
    have.set(x.time, have.get(x.time) - 1);
    return true;
  };
  const words2 = (v) => String(v ?? ""), rest = all2.filter((x) => !(inSheet[x.time] > 1 && rows.some((r) => Object.entries(x.values).every(([k, v]) => words2(r[k]) === words2(v))) && has(x)));
  const fresh = rest.filter((x) => !has(x)), add = fresh.map((x) => x.values);
  for (const x of fresh) for (const q2 of x.lost) left.add(q2);
  return { add, left: [...left], seen: inSheet };
}

// src/core/form-check.js
var MONTHS2 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function inWords(takes, v) {
  if (takes === "date") {
    const [y, m, d] = v.split("-").map(Number);
    return `${d} ${MONTHS2[m - 1]} ${y}`;
  }
  if (takes === "time") {
    const [hour, min] = v.split(":");
    return `${+hour % 12 || 12}:${min} ${+hour < 12 ? "am" : "pm"}`;
  }
  return String(v);
}
var ASKS = { number: ["Use a number", "or more", "or less"], date: ["Choose a date", "or later", "or earlier"], time: ["Choose a time", "or later", "or earlier"] };
function limitWords({ takes, from, to }) {
  const [ask, more, less] = ASKS[takes], say = (v) => inWords(takes, v);
  if (from !== void 0 && to !== void 0) return `${ask} from ${say(from)} to ${say(to)}.`;
  return from !== void 0 ? `${ask}: ${say(from)} ${more}.` : `${ask}: ${say(to)} ${less}.`;
}
var isBlank = (kind, props) => kind === "toggle" ? !props.on : kind === "ticklist" ? !props.chosen?.length : String((kind === "dropdown" ? props.value : props.text) ?? "").trim() === "";
var FILL_IN = { input: () => "Fill this in.", dropdown: () => "Choose one.", ticklist: () => "Tick at least one.", toggle: (p) => p.look === "tick" ? "Tick this to go on." : "Switch this on to go on." };
function problemWith(kind, props, must) {
  if (!FILL_IN[kind]) return "";
  if (isBlank(kind, props)) return must ? must.message || FILL_IN[kind](props) : "";
  if (kind !== "input" || !ASKS[props.takes]) return "";
  const { takes, from, to } = props, t = heldText(takes, props.text), v = takes === "number" ? Number(t) : t;
  return from !== void 0 && v < from || to !== void 0 && v > to ? limitWords(props) : "";
}
function inForm(all2, button, within) {
  const byId = new Map(all2.map((t) => [t.id, t]));
  const tabsOf = (t) => {
    const out = /* @__PURE__ */ new Map();
    for (let at = t, n = 0; at && n < 50; at = byId.get(at.parent), n++) {
      const p = byId.get(at.parent);
      if (p?.kind === "tabs") out.set(p.id, at.tab || tabNames(p.tabs)[0]);
    }
    return out;
  };
  const mine = tabsOf(button), things = all2.filter((t) => FILL_IN[t.kind] && [...tabsOf(t)].every(([id2, tab]) => !mine.has(id2) || mine.get(id2) === tab));
  if (!within) return things;
  const boxOf = (t) => {
    for (let at = byId.get(t.parent), n = 0; at && n < 50; at = byId.get(at.parent), n++) if (at.name === within) return at;
    return null;
  };
  const own = boxOf(button);
  return things.filter((t) => {
    const box = boxOf(t);
    return !!box && (!own || own === box);
  });
}
function optionalIds(objects, things) {
  const defs = new Map(objects.map((o) => [o.name, o])), must = (t) => !!behaviourOf(defs.get(t.name), "mustBeFilledIn"), out = /* @__PURE__ */ new Set();
  for (const b of things) {
    const rule = behaviourOf(defs.get(b.name), "checksForm");
    if (!rule) continue;
    const form = inForm(things, b, rule.within);
    if (form.some(must)) {
      for (const t of form) if ((t.kind === "input" || t.kind === "ticklist") && !must(t)) out.add(t.id);
    }
  }
  return out;
}

// src/core/runtime.js
var HELD = 350;
var triggerOf = (ev) => triggerIn(CATALOG, ev);
var isBlank2 = (v) => v === null || v === "";
var inOrder = (numbers, dir) => {
  const sign = dir === "down" ? -1 : 1;
  return numbers ? (a, b) => isBlank2(a) || isBlank2(b) ? isBlank2(a) - isBlank2(b) : sign * ((Number(a) || 0) - (Number(b) || 0)) : (a, b) => sign * String(a).localeCompare(String(b), void 0, { sensitivity: "base", numeric: true });
};
var Runtime = class extends EventRuntime {
  constructor(project, opts = {}) {
    super(projectWithWebPage(projectWithEveryScreen(project)), { ...opts, catalog: CATALOG });
    this.pianoHeld = /* @__PURE__ */ new Map();
    this.gridHighlights = /* @__PURE__ */ new Map();
    this.midi = { note: 0, velocity: 0, channel: 1, cc: 0, value: 0, device: "", input: "" };
    this.model = { label: "", confidence: 0, scores: {}, classes: [], probs: [] };
    this.location = { lat: null, lon: null, accuracy: null };
    this.dialog = { tag: "", value: "" };
    this.lastToast = "";
    this.pendingDialog = null;
    this.codes = /* @__PURE__ */ new Map();
    this.sorts = /* @__PURE__ */ new Map();
  }
  // ---------- tables that read a Google Sheet (online-source.js) ----------
  // The page fetches the rows (online-loader.js) and says so with hooks.refreshTable. Without that (tests, trying an AI's
  // app), the example rows count as the ones that arrived, so "has loaded" still runs.
  start(screenId) {
    this.sorts.clear();
    this.codes = /* @__PURE__ */ new Map();
    this.visited = [];
    this.going = "";
    super.start(screenId);
    if (!this.hooks.refreshTable) {
      for (const v of this.project.variables) if (isOnline(v)) this.loadRows(v.name, v.value);
    }
  }
  // ---------- code parts (code-parts.js) ----------
  // The page runs the code (../code-runner.js) and says how it went with codeDone. Without a page (tests), nothing runs it.
  argValues(name2, args, ctx) {
    const part = findCode(this.project, name2);
    if (!part) return super.argValues(name2, args, ctx);
    const { params, optional, problem } = signature(part);
    if (problem) throw new ExprError(problem);
    const out = {};
    for (const p of params) {
      const src = args?.[p];
      if (src != null && String(src).trim() !== "") out[p] = this.evalExpr(src, ctx);
      else if (!optional.includes(p)) throw new ExprError(`${name2} needs a value for ${p}`);
    }
    return out;
  }
  callFunction(name2, values, ctx, asValue = false) {
    const part = findCode(this.project, name2);
    if (!part) return super.callFunction(name2, values, ctx, asValue);
    if (asValue) throw new ExprError(`${name2} is code, so its answer comes a moment later. Run it as an action, then use ${name2}.result under "${name2} finished"`);
    const now = this.codes.get(name2) || { result: null, problem: "", printed: "" };
    this.codes.set(name2, now);
    const ask = { name: name2, lang: part.lang, code: part.code, args: structuredClone(values), params: signature(part).params };
    if (now.busy) now.next = ask;
    else {
      now.busy = true;
      this.lastCode = ask;
      this.hooks.runCode?.(ask);
    }
  }
  codeDone(name2, { ok, value = null, problem = "", line = null, printed = "" }) {
    const now = this.codes.get(name2);
    if (!now?.busy) return;
    const { next } = now, said3 = line ? `Line ${line}: ${problem}` : problem;
    this.codes.set(name2, { result: ok ? value : now.result, problem: ok ? "" : said3, printed, busy: !!next });
    if (next) {
      this.lastCode = next;
      this.hooks.runCode?.(next);
    }
    if (!ok) this.reportError(null, `${name2}, ${said3.replace(/^Line/, "line")}`);
    this.changed();
    this.fire(ok ? "codeFinished" : "codeFailed", { message: name2 });
  }
  // ---------- a Code box (code-box.js) ----------
  runBox(inst) {
    if (inst.kind !== "codebox" || inst.props.disabled) return;
    if (inst.props.running) {
      inst.again = true;
      return;
    }
    const checks = checksFrom(inst.props.source ? this.viewItems(inst) : []);
    Object.assign(inst.props, BOX_START, { running: true, shown: inst.props.text, runs: (inst.props.runs || 0) + 1 });
    this.changed();
    this.hooks.runCode?.({ box: inst.id, name: inst.object, lang: inst.props.language, code: String(inst.props.text), checks });
  }
  clearBox(inst) {
    const { running } = inst.props;
    Object.assign(inst.props, BOX_START, { running, shown: inst.props.text });
    this.changed();
  }
  boxDone(id2, checks, r) {
    const inst = this.byId.get(id2);
    if (!inst?.props.running) return;
    Object.assign(inst.props, boxAfter(checks, r));
    this.changed();
    if (inst.again) {
      inst.again = false;
      this.runBox(inst);
      return;
    }
    this.fire(r.ok ? "boxFinished" : "boxFailed", { object: inst.object, instance: inst });
  }
  codeRows(name2) {
    const v = this.codes.get(name2)?.result;
    if (!Array.isArray(v)) throw new ExprError(this.codes.has(name2) && v != null ? `${name2} didn't give back a list, so there are no rows to go through. Use ${name2}.result` : `${name2} hasn't given back any rows yet`);
    return v;
  }
  #online(name2) {
    this.tableOf(name2);
    const v = this.project.variables.find((x) => x.name === name2);
    return isOnline(v) ? v : null;
  }
  refreshTable(name2) {
    const v = this.#online(name2);
    if (!v) throw new ExprError(`${name2} keeps its own rows, so there's nothing to refresh`);
    if (this.current?.name === "tableLoaded" && this.current.table === name2) throw new ExprError(`Refresh ${name2} can't go under "${name2} has loaded": it would never stop`);
    if (this.hooks.refreshTable) this.hooks.refreshTable(name2);
    else this.loadRows(name2, v.value);
  }
  openForm(name2) {
    const v = this.#online(name2);
    if (!v || !isSheet(v)) throw new ExprError(`${name2} doesn't read a Google Sheet, so it has no form`);
    if (!isConnected(v)) {
      this.toast(`${name2} isn't connected to a Google Sheet yet`);
      return;
    }
    const url = readFormLink(v.source.form?.url);
    if (!url) throw new ExprError(`${name2} has no form. Choose Set up beside the table to add one.`);
    this.hooks.openForm?.({ url, prototype: !!v.source.prototype });
  }
  openSheet(name2) {
    const v = this.#online(name2);
    if (!v || !isSheet(v)) throw new ExprError(`${name2} doesn't read a Google Sheet, so there's no sheet to open`);
    if (!isConnected(v)) {
      this.toast(`${name2} isn't connected to a Google Sheet yet`);
      return;
    }
    this.hooks.openLink?.(sheetPage(v.source));
  }
  tableChange(name2, fn) {
    const v = this.#online(name2), own = isOwn(v);
    if (v && !own) throw new ExprError(`${name2} reads a Google Sheet, so the app can't change its rows. Change them in the sheet.`);
    if (own && this.hooks.canChange?.(name2) === false) throw new ExprError(`${name2} hasn't loaded yet, so its rows can't change. Put this under "${name2} loaded", or wait for the rows.`);
    super.tableChange(name2, fn);
    if (own) this.hooks.tableChanged?.(name2);
  }
  // A person's own rows, from Supabase (own-rows.js). Each has its ROW, which is how a change finds its way back.
  // quiet: only putting right what's on the screen, so "loaded" doesn't run
  loadOwnRows(name2, rows, { quiet = false } = {}) {
    const text = (list) => JSON.stringify(list.map((r) => [r[ROW], r]));
    const fresh = this.arranged(name2, [...rows]);
    if (text(this.tableOf(name2)) !== text(fresh)) {
      this.globals.set(name2, fresh);
      this.changed(name2);
    }
    if (!quiet) this.fire("tableLoaded", { table: name2 });
  }
  sortTable(name2, field, dir) {
    const order = this.#order(name2, field, dir);
    if (this.#online(name2)) {
      this.sorts.set(name2, [...(this.sorts.get(name2) || []).filter(([f]) => f !== field), [field, dir]]);
    }
    super.tableChange(name2, (t) => {
      const sorted = [...t].sort(order);
      t.splice(0, t.length, ...sorted);
    });
  }
  shuffleTable(name2) {
    this.sorts.delete(name2);
    super.tableChange(name2, (t) => this.shuffle(t));
  }
  // a list has no field type, so it sorts by size when every item is a number (typed ones, "10", count)
  sortList(name2, dir) {
    this.listChange(name2, (l) => {
      l.sort(inOrder(l.every((v) => v === null || String(v).trim() !== "" && Number.isFinite(Number(v))), dir));
    });
  }
  #order(name2, field, dir) {
    const order = inOrder(this.fieldType(name2, field) === "number", dir);
    return (a, b) => order(a[field], b[field]);
  }
  arranged(name2, rows) {
    for (const [field, dir] of this.sorts.get(name2) || []) rows.sort(this.#order(name2, field, dir));
    return rows;
  }
  // ---------- the engine's places for App Builder's objects ----------
  get hasTimers() {
    return super.hasTimers || this.gridHighlights.size > 0 || this.keysDown.size > 0 || this.having("countsDown").some((i) => this.#counts(i));
  }
  clockMoved(ms2) {
    this.#moveWithKeys(ms2);
    this.#countDown(ms2);
    for (const [id2, due] of this.gridHighlights) {
      if (due > this.time) continue;
      this.gridHighlights.delete(id2);
      const inst = this.byId.get(id2);
      if (inst?.selected != null) {
        inst.selected = null;
        this.changed();
      }
    }
  }
  // Go back: the screens on the way here, the newest last. Going back takes one off, so it can be done again and again.
  goTo(id2) {
    super.goTo(id2);
    this.going = "on";
  }
  goBack() {
    if (this.visited.length) {
      super.goTo(this.visited.at(-1));
      this.going = "back";
    }
  }
  // on the first screen there's nowhere to go
  leavingScreen() {
    if (this.going === "back") this.visited.pop();
    else if (this.going === "on") this.visited.push(this.screen.id);
    this.going = "";
    this.#tidyScreen();
  }
  #tidyScreen() {
    for (const id2 of [...this.pianoHeld.keys()]) this.#letKeysGo(id2);
    this.gridHighlights.clear();
    this.dragging = null;
    this.dragHeard = null;
  }
  dropped(instanceId) {
    this.#letKeysGo(instanceId);
    this.gridHighlights.delete(instanceId);
    if (this.dragging?.id === instanceId) this.dragging = null;
  }
  // a list, table or grid showing a variable that changed: its clicked row can't stay picked
  changed(name2) {
    if (name2) {
      for (const inst of this.allInstances) if (inst.selected != null && !inst.gridRows && inst.props.source === name2) inst.selected = null;
    }
    super.changed(name2);
  }
  // only a button clicked with no event listening is worth a note ("Nothing happens when …"). One that's dragged was picked up by the tap
  reportsUnheard(occ) {
    return occ.name === "clicked" && occ.instance?.kind === "button" && !this.dragMode(occ.instance) && !this.ruleOf(occ.instance, "oneChosen") && !this.turnsOnTap(occ.instance);
  }
  // inside Tabs, only the open tab's objects are shown, and on a card that Flips, only the side that's up
  shownIn(p, cur) {
    if (this.isCard(p)) return onSide(cur.props, this.behaviourValue(p, "flips", "flipped"));
    if (p.kind !== "tabs") return true;
    const names = tabNames(p.props.tabs);
    const active = p.props.value || names[0] || "";
    const myTab = cur.props.tab || names[0] || "";
    return myTab === active;
  }
  instanceProps(od, d) {
    const kind = OBJECT_KINDS[od.kind] || OBJECT_KINDS.text;
    const props = { x: d.x ?? 0, y: d.y ?? 0, w: d.w ?? kind.props.w, h: d.h ?? kind.props.h, text: d.text ?? kind.props.text, visible: d.visible !== false };
    for (const [k, v] of Object.entries(kind.extra || {})) props[k] = d[k] ?? v;
    if (d.filterMode) props.filterMode = d.filterMode;
    if (d.valign) props.valign = d.valign;
    if (od.kind === "input") {
      for (const k of INPUT_SETTINGS) if (d[k] !== void 0) props[k] = d[k];
    }
    if (d.parent) props.parent = d.parent;
    if (d.fromRow) props.fromRow = d.fromRow;
    if (d.tab) props.tab = d.tab;
    if (d.side) props.side = d.side;
    if (d.fill) props.fill = true;
    if (kind.exposes?.includes("playing")) props.playing = false;
    if (od.kind === "drawing") {
      props.lines = 0;
      props.picture = "";
    }
    if (od.kind === "recorder") Object.assign(props, { file: "", length: 0, start: 0, end: 0, recording: false });
    if (od.kind === "piano") Object.assign(props, { note: "", noteName: "", keysDown: [], marked: [] });
    if (od.kind === "codebox") Object.assign(props, BOX_START, { starter: props.text, shown: props.text });
    if (od.kind === "calendar") Object.assign(props, { clickedDate: "", clickedRow: "" });
    if (SENSORS[od.kind]) Object.assign(props, { ...Object.fromEntries(SENSORS[od.kind].reads.map((r) => [r, 0])), ready: false, ...od.kind === "microbit" ? { button: "", sentName: "", sentValue: "", icon: "" } : {} });
    if (od.kind === "scanner") Object.assign(props, { code: "", ready: false });
    if (od.kind === "photo") {
      props.ready = false;
      props.picture = "";
    }
    for (const b of od.behaviours || []) this.#begin(props, b, od, d);
    return props;
  }
  exprEnv(ctx) {
    const env = super.exprEnv(ctx);
    env.asset = (kind, name2) => {
      const names = kind === "picture" ? imageNames(this.project) : soundNames(this.project);
      if (!names.includes(name2)) throw new ExprError(`There's no ${kind} called "${name2}".${meant(name2, names)}`);
      return name2;
    };
    return env;
  }
  // Screen.background, Key.last (the engine's), Dialog, MIDI and Model
  readSystem(o, p) {
    if (o === "Screen") {
      if (p !== "background") throw new ExprError("Screen has one property a formula can read: Screen.background");
      return this.background || "";
    }
    if (findCode(this.project, o)) {
      if (!CODE_VALUES.includes(p)) throw new ExprError(`${o} has: ${CODE_VALUES.map((v2) => `${o}.${v2}`).join(", ")}`);
      return this.codes.get(o)?.[p] ?? (p === "result" ? null : "");
    }
    const v = super.readSystem(o, p);
    if (v !== NOT_SYSTEM) return v;
    if (o === "Dialog") {
      if (p !== "value" && p !== "tag") throw new ExprError("Dialog has: Dialog.value and Dialog.tag");
      return this.dialog[p];
    }
    if (o === "MIDI") {
      if (!(p in this.midi)) throw new ExprError("MIDI has: MIDI.note, MIDI.velocity, MIDI.channel, MIDI.cc, MIDI.value, MIDI.device, MIDI.input");
      return this.midi[p];
    }
    if (o === "Location") {
      if (!(p in this.location)) throw new ExprError("Location has: Location.lat, Location.lon and Location.accuracy");
      return this.location[p];
    }
    if (o === "Model") {
      if (!(p in this.model)) throw new ExprError("Model has: Model.label, Model.confidence, Model.scores, Model.classes, Model.probs");
      return this.model[p];
    }
    return NOT_SYSTEM;
  }
  readObject(o, p, inst, kind, ctx) {
    if ((kind === "list" || kind === "table" || kind === "repeater" || kind === "gallery" || kind === "map" || kind === "calendar" || kind === "grid") && (p === "clickedItem" || p === "clickedIndex" || p === "clickedRow" && kind !== "calendar" || p === "clickedCol")) {
      const clickedMatch = ctx.clicked?.object === o || this.groups.get(o)?.has(ctx.clicked?.object);
      if (!clickedMatch) throw new ExprError(`${o}.${p} only works in a "${o}.item clicked" event`);
      if (p === "clickedRow") return ctx.clicked.row ?? ctx.clicked.index;
      if (p === "clickedCol") return ctx.clicked.col ?? 0;
      return p === "clickedIndex" ? ctx.clicked.index : ctx.clicked.item;
    }
    if (!inst) throw new ExprError(`There's no ${o} to read "${p}" from`);
    if (inst.card && (p === "index" || p === "row") && !(p in inst.vars)) {
      this.#dealCards();
      return p === "row" ? inst.card.row : inst.card.index;
    }
    const b = !(p in inst.vars) && (this.objects.get(inst.object)?.def.behaviours || []).find((x) => BEHAVIOURS[x.id]?.name === p);
    if (b) return Object.fromEntries(BEHAVIOURS[b.id].gives.map((v) => [v, this.behaviourValue(inst, b.id, v)]));
    if (p === "enabled" && !(p in inst.vars) && OBJECT_KINDS[inst.kind]?.exposes?.includes(p)) return !inst.props.disabled;
    if (p === "value" && inst.kind === "input" && !(p in inst.vars)) {
      if (inst.props.takes === "number") return inputValue(inst.props);
      throw new ExprError(`${o} only has a value when it takes numbers. Use ${o}.text`);
    }
    if (p === "value" && inst.kind === "dropdown" && !(p in inst.vars)) return this.choiceOf(inst);
    if (p === "date" && inst.kind === "calendar" && !(p in inst.vars)) return inst.props.date || dayNow();
    p = storedProp(kind, p);
    if (p in inst.vars) return inst.vars[p];
    if (p === "picture" && (inst.kind === "drawing" || inst.kind === "photo")) return this.pictureOf(inst);
    if (p === "sound" && inst.kind === "recorder") return isRef(inst.props.file) ? withRange(inst.props.file, inst.props.start, inst.props.end, inst.props.length) : inst.props.file || "";
    if (p in inst.props) return inst.props[p];
    if (inst.kind === "embed") {
      if (inst.received && p in inst.received) return inst.received[p];
      throw new ExprError(`${o} hasn't sent ${p} yet`);
    }
    throw new ExprError(`${o} has no property "${p}".${meant(p, [...Object.keys(inst.props), ...Object.keys(inst.vars)])}`);
  }
  // ---------- Cards you design (core/cards.js) ----------
  // What's inside a Cards object as the screen opens is the pattern: it comes off the screen, and each row showing gets
  // copies of it, kept with that row for as long as it's there (so what someone typed on a card stays on it).
  get allInstances() {
    this.#dealCards();
    return super.allInstances;
  }
  instancesOf(name2) {
    this.#dealCards();
    return super.instancesOf(name2);
  }
  // the cards of one Cards object: { keys: [one for each row showing], height }, or null when it has no pattern
  cardsShown(inst) {
    this.#dealCards();
    const deck = this.decks?.get(inst.id);
    return deck ? { keys: deck.hands.map((h) => h.key), height: deck.height } : null;
  }
  #findPatterns() {
    this.dealtFor = this.objects;
    this.dealtAt = -1;
    this.decks = /* @__PURE__ */ new Map();
    for (const cards of super.allInstances) {
      if (cards.kind !== "repeater") continue;
      const parts = [], inside = /* @__PURE__ */ new Set([cards.id]);
      for (let more = true; more; ) {
        more = false;
        for (const i of super.allInstances) if (inside.has(i.props.parent) && !inside.has(i.id)) {
          inside.add(i.id);
          parts.push(i);
          more = true;
        }
      }
      if (parts.length) this.decks.set(cards.id, { parts, hands: [], height: cardHeight(parts.filter((i) => i.props.parent === cards.id).map((i) => i.props)) });
    }
    const gone = new Set([...this.decks.values()].flatMap((d) => d.parts));
    for (const o of this.objects.values()) o.instances = o.instances.filter((i) => !gone.has(i));
    for (const i of gone) this.byId.delete(i.id);
  }
  // A card's formula can call a function that changes a variable. While the cards are being worked out, that doesn't start them
  // again, and once they're done it doesn't count as a change since: otherwise it would never end.
  #dealCards() {
    if (this.dealing) return;
    this.dealing = true;
    try {
      this.#deal();
    } finally {
      this.dealing = false;
    }
  }
  #deal() {
    if (this.dealtFor !== this.objects) this.#findPatterns();
    if (!this.decks.size || this.dealtAt === this.version) return;
    for (const [id2, deck] of this.decks) {
      const cards = this.byId.get(id2);
      if (!cards) {
        for (const h of deck.hands) for (const i of h.parts) this.#takeOff(i);
        this.decks.delete(id2);
        continue;
      }
      const rows = this.globals.get(cards.props.source), showing = Array.isArray(rows) ? this.viewItems(cards) : [], was = new Map(deck.hands.map((h) => [h.of, h])), hands = [];
      let at = 0;
      for (const row of showing) {
        while (at < rows.length && rows[at] !== row) at++;
        const index = at++, of = isRecord(row) ? row : index;
        const hand = was.get(of) || [...was.values()].find((h) => h.index === index && !rows.includes(h.of)) || this.#newHand(cards, deck, of);
        was.delete(hand.of);
        hands.push(hand);
        hand.of = of;
        hand.index = index;
        hand.parts = hand.parts.filter((i) => this.byId.has(i.id));
        for (const i of hand.parts) i.card = { key: hand.key, index, row };
      }
      for (const h of was.values()) for (const i of h.parts) this.#takeOff(i);
      deck.hands = hands;
      const names = new Set(deck.parts.map((i) => i.object));
      for (const name2 of names) {
        const o = this.objects.get(name2), mine = new Set(hands.flatMap((h) => h.parts).filter((i) => i.object === name2));
        o.instances = [...o.instances.filter((i) => !mine.has(i)), ...mine];
      }
      for (const h of hands) for (const inst of h.parts) this.#fromRow(inst);
    }
    this.dealtAt = this.version;
  }
  #newHand(cards, deck, of) {
    const ids = /* @__PURE__ */ new Map([[cards.id, cards.id]]), key = `c${this.cardCount = (this.cardCount || 0) + 1}`;
    for (const p of deck.parts) ids.set(p.id, `${p.id}.${key}`);
    const parts = deck.parts.map((p) => {
      const inst = { id: ids.get(p.id), object: p.object, kind: p.kind, vars: structuredClone(p.vars), props: { ...structuredClone(p.props), parent: ids.get(p.props.parent) }, pattern: fromRowOf(p.kind, p.props), top: p.props.parent === cards.id };
      this.byId.set(inst.id, inst);
      this.objects.get(p.object).instances.push(inst);
      return inst;
    });
    return { key, of, parts };
  }
  #takeOff(inst) {
    const o = this.objects.get(inst.object);
    o.instances = o.instances.filter((i) => i !== inst);
    if (this.byId.delete(inst.id)) this.dropped(inst.id);
  }
  // what comes from the row, put in when its answer is new
  #fromRow(inst) {
    const { row, index } = inst.card, ctx = { picked: /* @__PURE__ */ new Map([[inst.object, [inst]]]), loop: [{ kind: isRecord(row) ? "row" : "item", item: row, index }], clicked: null, fn: null };
    inst.worked ||= {};
    for (const [prop, work] of inst.pattern) {
      try {
        const v = work((src) => this.evalExpr(src, ctx));
        if (inst.worked[prop] === v) continue;
        inst.worked[prop] = v;
        inst.props[prop] = v;
      } catch (e) {
        if (!(e instanceof ExprError)) throw e;
        this.reportError(null, `${inst.object}: ${e.message}`);
      }
    }
  }
  // ---------- behaviours (core/behaviours.js) ----------
  // A copy keeps a behaviour's values with its other properties, under the behaviour's name ('CountsDown.secondsRemaining').
  // One that hasn't been changed yet has the value it starts with.
  ruleOf(inst, id2) {
    return behaviourOf(this.objects.get(inst.object)?.def, id2);
  }
  behaviourValue(inst, id2, value) {
    if (id2 === "snapsToGrid" && value !== "enabled") return this.#squareOf(inst)?.[value] ?? -1;
    return inst.props[`${BEHAVIOURS[id2].name}.${value}`] ?? startValues(this.ruleOf(inst, id2) || { id: id2 })[value];
  }
  // its settings, if it has the behaviour and it's switched on
  working(inst, id2) {
    const b = this.ruleOf(inst, id2);
    return b && this.behaviourValue(inst, id2, "enabled") ? b : null;
  }
  // every copy on the screen that has it
  having(id2) {
    return [...this.objects.values()].filter((o) => behaviourOf(o.def, id2)).flatMap((o) => o.instances);
  }
  switchBehaviour(inst, id2, on) {
    if (!this.ruleOf(inst, id2)) throw new ExprError(`${inst.object} doesn't have the ${BEHAVIOURS[id2].name} behaviour. Add it in the Design tab.`);
    this.setProp(inst, `${BEHAVIOURS[id2].name}.enabled`, on);
    if (id2 === "staysInside") this.#keepInside(inst);
    if (id2 === "snapsToGrid") this.#snap(inst);
  }
  // a copy as its screen opens
  #begin(props, b, od, d) {
    for (const { key } of copyValues({ kind: od.kind, behaviours: [b] })) if (key in d) props[key] = d[key];
    if (b.id === "countsDown" && b.show) props.text = String(b.from);
    if (b.id === "mustBeFilledIn" && od.kind === "dropdown") props.value = "";
    if (b.id === "oneChosen" && b.firstChosen && od.instances[0] === d) {
      const objects = this.screen.objects, mates = objects.filter((o) => behaviourOf(o, "oneChosen")?.among === b.among);
      if (!b.among || mates[0] === od) props["OneChosen.chosen"] = true;
    }
  }
  // a copy an event made begins the same way, but isn't the chosen one
  createCopy(ctx, objName, ...rest) {
    super.createCopy(ctx, objName, ...rest);
    for (const inst of ctx.picked.get(objName) || []) {
      const count = this.ruleOf(inst, "countsDown");
      if (count?.show) inst.props.text = String(count.from);
      this.#keepInside(inst);
      this.#snap(inst);
    }
  }
  setProp(inst, name2, value) {
    super.setProp(inst, name2, name2 === "text" && inst.props.takes ? heldText(inst.props.takes, value) : value);
    this.#lookAgain(inst);
    if (name2 !== "x" && name2 !== "y" && name2 !== "w" && name2 !== "h") return;
    this.#keepInside(inst);
    for (const i of this.having("staysInside")) if (i !== inst && this.ruleOf(i, "staysInside").within === inst.object) this.#keepInside(i);
  }
  // Counts down: a second at a time, in the app's own time, as Every 1 seconds would
  #counts(inst) {
    return this.behaviourValue(inst, "countsDown", "secondsRemaining") > 0 && !!this.working(inst, "countsDown");
  }
  #countDown(ms2) {
    while (ms2 > 0) {
      const going = this.having("countsDown").filter((i) => this.#counts(i));
      if (!going.length) return;
      const step = Math.min(ms2, ...going.map((i) => i.untilNext ?? 1e3)), screen = this.screen;
      ms2 -= step;
      for (const inst of going) inst.untilNext = (inst.untilNext ?? 1e3) - step;
      this.at = this.time - ms2;
      try {
        for (const inst of going) {
          if (inst.untilNext > 1e-6 || !this.byId.has(inst.id) || !this.#counts(inst)) continue;
          inst.untilNext = 1e3;
          this.setSecondsRemaining(inst, this.behaviourValue(inst, "countsDown", "secondsRemaining") - 1);
          if (this.screen !== screen) return;
        }
      } finally {
        this.at = null;
      }
    }
  }
  // Reaching 0 is finishing, whether the time ran out or an event took the last of it away
  setSecondsRemaining(inst, seconds) {
    const rule = this.ruleOf(inst, "countsDown");
    if (!rule) throw new ExprError(`${inst.object} doesn't have the CountsDown behaviour. Add it in the Design tab.`);
    const was = this.behaviourValue(inst, "countsDown", "secondsRemaining"), now = Math.max(0, Math.ceil(seconds));
    if (!was) inst.untilNext = 1e3;
    this.setProp(inst, "CountsDown.secondsRemaining", now);
    if (rule.show) this.setProp(inst, "text", String(now));
    if (was > 0 && now === 0) this.fire("countedDown", { object: inst.object, instance: inst });
  }
  // One chosen: from its own copies, or from every object that names the same group
  choose(inst, on = true) {
    const rule = this.ruleOf(inst, "oneChosen");
    if (!rule) throw new ExprError(`${inst.object} doesn't have the OneChosen behaviour. Add it in the Design tab.`);
    const others = this.having("oneChosen").filter((i) => i !== inst && (rule.among ? this.ruleOf(i, "oneChosen").among === rule.among : i.object === inst.object));
    if (on) {
      for (const i of others) if (this.behaviourValue(i, "oneChosen", "chosen")) this.setProp(i, "OneChosen.chosen", false);
    }
    this.setProp(inst, "OneChosen.chosen", on);
  }
  // Checks form: what's wrong with each box that's showing, kept on it as inst.problem for the stage to draw, and the first
  // one to go to (formFocus). A message goes as soon as its box is right, and none is shown before the button is pressed.
  #things() {
    return this.allInstances.map((i) => ({ id: i.id, name: i.object, kind: i.kind, parent: i.props.parent, tab: i.props.tab, tabs: i.props.tabs, inst: i }));
  }
  #problemOf(inst) {
    return inst.props.disabled || !this.isEffectivelyVisible(inst) ? "" : problemWith(inst.kind, inst.kind === "dropdown" ? { ...inst.props, value: this.choiceOf(inst) } : inst.props, this.working(inst, "mustBeFilledIn"));
  }
  checkForm(button) {
    const rule = this.working(button, "checksForm");
    let first = null;
    if (rule) for (const { inst } of inForm(this.#things(), { parent: button.props.parent, tab: button.props.tab }, rule.within)) {
      const was = inst.problem || "";
      inst.problem = this.#problemOf(inst);
      if (inst.problem !== was) this.changed();
      if (inst.problem) first ||= inst;
    }
    this.formFocus = first?.id ?? null;
    this.setProp(button, "ChecksForm.passed", !first);
  }
  #lookAgain(inst) {
    if (inst.problem) {
      inst.problem = this.#problemOf(inst);
      this.changed();
    }
  }
  optionalBoxes() {
    return this.having("checksForm").length ? optionalIds([...this.objects.values()].map((o) => o.def), this.#things()) : /* @__PURE__ */ new Set();
  }
  // Flips: its text is always the front, and what's drawn is sideShown. On a Container it's the things inside that change
  isCard(inst) {
    return inst.kind === "container" && !!this.ruleOf(inst, "flips");
  }
  turnsOnTap(inst) {
    return !!this.working(inst, "flips")?.onTap;
  }
  // A tap on words, a picture or a box in a card is a tap on the card, unless it does something of its own
  #cardUnder(inst) {
    for (let cur = inst, n = 0; cur && n < 50; cur = this.byId.get(cur.props.parent), n++) {
      if (cur !== inst && this.turnsOnTap(cur) && this.isCard(cur)) return this.isOff(cur.id) ? null : cur;
      if (!["text", "shape", "image", "container"].includes(cur.kind) || ["oneChosen", "flips", "draggable"].some((id2) => this.ruleOf(cur, id2)) || this.#hearsClicks(cur.object)) return null;
    }
    return null;
  }
  #hearsClicks(name2) {
    return [...this.shared, ...this.screen.events || []].some((ev) => (ev.conds || []).some((c) => c.type === "onClicked" && (c.target === name2 || this.groups.get(c.target)?.has(name2))));
  }
  flip(inst, over = !this.behaviourValue(inst, "flips", "flipped")) {
    if (!this.ruleOf(inst, "flips")) throw new ExprError(`${inst.object} doesn't have the Flips behaviour. Add it in the Design tab.`);
    this.setProp(inst, "Flips.flipped", over);
  }
  setBack(inst, words2) {
    if (!this.ruleOf(inst, "flips")) throw new ExprError(`${inst.object} doesn't have the Flips behaviour. Add it in the Design tab.`);
    this.setProp(inst, "Flips.back", words2);
  }
  sideShown(inst) {
    return this.behaviourValue(inst, "flips", "flipped") ? this.behaviourValue(inst, "flips", "back") : inst.props.text;
  }
  // Moves with keys: as far as its speed takes it in this time. Two keys at once go diagonally, at the same speed
  movers() {
    return this.having("movesWithKeys").filter((i) => this.working(i, "movesWithKeys") && this.isEffectivelyVisible(i));
  }
  // the arrows on the screen for them: { across, upDown, keys: 'arrows' | 'wasd' | 'both' }, or null for none
  screenArrows() {
    const rules = this.movers().map((i) => this.ruleOf(i, "movesWithKeys")).filter((b) => b.showArrows);
    if (!rules.length) return null;
    return { across: rules.some((b) => b.directions !== "upDown"), upDown: rules.some((b) => b.directions !== "across"), keys: rules.every((b) => b.keys === rules[0].keys) ? rules[0].keys : "both" };
  }
  // which way these keys send it: { dx, dy }, each -1, 0 or 1
  #way({ keys, directions }, down) {
    const held = (arrow, letter) => Number(keys !== "wasd" && down.has(arrow) || keys !== "arrows" && down.has(letter));
    return { dx: directions === "upDown" ? 0 : held("ArrowRight", "D") - held("ArrowLeft", "A"), dy: directions === "across" ? 0 : held("ArrowDown", "S") - held("ArrowUp", "W") };
  }
  // With Snaps to grid, a press moves it one square straight away, so an event for that key finds it there
  key(name2, down) {
    const k = normaliseKey(name2);
    if (down && !this.keysDown.has(k)) {
      for (const inst of this.movers()) {
        const way = this.#way(this.working(inst, "movesWithKeys"), /* @__PURE__ */ new Set([k]));
        if ((way.dx || way.dy) && this.dragging?.id !== inst.id && this.working(inst, "snapsToGrid")) {
          this.#stepOne(inst, way);
          inst.wait = HELD;
        }
      }
    }
    super.key(name2, down);
  }
  #moveWithKeys(ms2) {
    if (!this.keysDown.size) return;
    for (const inst of this.movers()) {
      if (this.dragging?.id === inst.id) continue;
      const rule = this.working(inst, "movesWithKeys"), { speed } = rule, { dx, dy } = this.#way(rule, this.keysDown);
      if (!dx && !dy) continue;
      const grid = this.working(inst, "snapsToGrid");
      if (grid) {
        inst.wait = (inst.wait ?? HELD) - ms2;
        for (let n = 0; inst.wait <= 0 && n < 20; n++) {
          this.#stepOne(inst, { dx, dy });
          inst.wait += Math.max(80, 1e3 * (dx ? grid.width : grid.height) / speed);
        }
        continue;
      }
      const far = speed * ms2 / 1e3 / Math.hypot(dx, dy), { x, y } = inst.props;
      const from = (at, now) => inst.exact && Math.round(inst.exact[at]) === now ? inst.exact[at] : now;
      inst.exact = { x: from("x", x) + dx * far, y: from("y", y) + dy * far };
      this.setProp(inst, "x", Math.round(inst.exact.x));
      this.setProp(inst, "y", Math.round(inst.exact.y));
    }
  }
  // Stays inside: the edges of the screen or of the first copy of the object it names. One that's too big keeps its top left corner in.
  #keepInside(inst) {
    const rule = this.working(inst, "staysInside"), room = rule && this.#roomOf(inst, rule.within);
    if (!room) return;
    for (const [at, length] of [["x", "w"], ["y", "h"]]) {
      const least = room[at], most = Math.max(least, least + room[length] - inst.props[length]);
      super.setProp(inst, at, Math.max(least, Math.min(most, inst.props[at])));
    }
  }
  // The screen, or the first copy of the object a setting names, as { x, y, w, h } in the numbers this copy's own x and y use.
  // null in a row or column, which places it.
  #roomOf(inst, within) {
    const parent2 = this.byId.get(inst.props.parent), box = within && this.instancesOf(within).find((i) => i !== inst);
    if (parent2 && insideLayout(parent2.kind, parent2.props) !== "free") return null;
    const room = box ? { ...box === parent2 ? { x: 0, y: 0 } : this.placeOf(box), w: box.props.w, h: box.props.h } : { x: 0, y: 0, ...this.size };
    const from = parent2 && box !== parent2 ? this.placeOf(parent2) : { x: 0, y: 0 };
    return { x: room.x - from.x, y: room.y - from.y, w: room.w, h: room.h };
  }
  // Snaps to grid: the square it's on, as { column, row, x, y } with where it sits in that square, or null when its middle is off the grid.
  // Only whole squares count. One smaller than a square sits in the middle of it.
  #squareOf(inst) {
    const rule = this.ruleOf(inst, "snapsToGrid"), room = rule && this.#roomOf(inst, rule.within);
    if (!room) return null;
    const along = (at, length, size) => {
      const own = inst.props[length], from = room[at] + Math.max(0, (size - own) / 2), middle = inst.props[at] + own / 2 - room[at];
      if (middle < 0 || middle > room[length]) return null;
      const last = Math.max(0, Math.min(Math.floor(room[length] / size) - 1, Math.floor((room[length] - own) / size)));
      const n = Math.max(0, Math.min(last, Math.round((inst.props[at] - from) / size)));
      return { n, at: from + n * size };
    };
    const x = along("x", "w", rule.width), y = along("y", "h", rule.height);
    return x && y && { column: x.n, row: y.n, x: x.at, y: y.at };
  }
  #snap(inst) {
    const to = this.working(inst, "snapsToGrid") && this.#squareOf(inst);
    if (to) this.#place(inst, to);
  }
  #stepOne(inst, { dx, dy }) {
    const { width, height } = this.working(inst, "snapsToGrid"), from = this.#squareOf(inst) || inst.props;
    this.#place(inst, { x: from.x + dx * width, y: from.y + dy * height });
    this.#snap(inst);
  }
  // the screen as it's played, in the app's own pixels
  get size() {
    const { w, h } = playSize(this.project, this.screen, sizeOf(this.project, this.screen));
    return { w, h };
  }
  // ---------- dragging (the Draggable behaviour, core/behaviours.js, and the blocks that go with it) ----------
  // The stage finds what's under the pointer, as only it knows where things are drawn; what a drag does is all here.
  // A drag: pickUp, dragTo as it moves, then letGo, or cancelDrag to put it back. A tap or the keyboard does the same
  // steps. A dragged copy comes out of its container until it lands. Places are in the app's own pixels.
  //
  // What dragging this copy does: 'move' (it has the behaviour), 'tell' (only events hear of it), or null (nothing)
  dragMode(inst) {
    if (inst.props.disabled || inst.card) return null;
    if (this.dragRule(inst)) return "move";
    if (this.ruleOf(inst, "draggable")) return null;
    this.dragHeard ||= this.#hearsDrag();
    return this.dragHeard.has(inst.object) ? "tell" : null;
  }
  dragRule(inst) {
    return this.working(inst, "draggable");
  }
  // the objects with a "dragged" or "dropped" event; a group stands for its members
  #hearsDrag() {
    const out = /* @__PURE__ */ new Set();
    for (const ev of this.events) {
      const t = triggerOf(ev);
      if (t?.type === "onDragged" || t?.type === "onDropped" || t?.type === "onDroppedOn") for (const n of this.groups.get(t.target) || [t.target]) out.add(n);
    }
    return out;
  }
  // The copies this one can be dropped on: what the behaviour says, or (for anywhere) what the events ask about
  dropTargets(instanceId) {
    const inst = this.byId.get(instanceId);
    if (!inst) return [];
    const rule = this.dragRule(inst), names = /* @__PURE__ */ new Set();
    if (rule?.dropOn) names.add(rule.dropOn);
    else for (const ev of this.events) {
      const t = triggerOf(ev);
      if (t?.type === "onDroppedOn" && (t.target === inst.object || this.groups.get(t.target)?.has(inst.object))) names.add(t.onto);
    }
    const inside = (i) => {
      for (let at = i, n = 0; at && n < 50; at = this.byId.get(at.props.parent), n++) if (at === inst) return true;
      return false;
    };
    return [...new Set([...names].flatMap((n) => this.objects.has(n) || this.groups.has(n) ? this.instancesOf(n) : []))].filter((i) => !inside(i) && this.isEffectivelyVisible(i));
  }
  // Can it be left where there's nothing to drop it on?
  dropsAnywhere(instanceId) {
    const inst = this.byId.get(instanceId), rule = inst && this.dragRule(inst);
    return !!rule && (!rule.dropOn || rule.missed === "stay");
  }
  pickUp(instanceId, at) {
    const inst = this.byId.get(instanceId), mode = inst && this.dragMode(inst);
    if (!mode) return false;
    const { x, y, parent: parent2, tab, side } = inst.props;
    this.dragging = { id: instanceId, mode, home: { x, y, parent: parent2, tab, side } };
    if (mode === "move") {
      inst.props.parent = void 0;
      inst.props.tab = void 0;
      inst.props.side = void 0;
      this.#place(inst, at || this.placeOf(inst, this.dragging.home));
    }
    return true;
  }
  dragTo(instanceId, at) {
    const inst = this.byId.get(instanceId), d = this.dragging;
    if (!inst || d?.id !== instanceId) return;
    if (d.mode === "move") this.#place(inst, at);
    this.fire("dragged", { object: inst.object, instance: inst });
  }
  // onto: the id of the copy it landed on, or null. rect: where that copy is, and inner: where its inside starts.
  letGo(instanceId, { onto = null, rect = null, inner = null } = {}) {
    const inst = this.byId.get(instanceId), d = this.dragging;
    if (!inst || d?.id !== instanceId) return;
    this.dragging = null;
    const met = this.dropTargets(instanceId).find((i) => i.id === onto) || null;
    const rule = d.mode === "move" ? this.dragRule(inst) : null;
    if (d.mode === "move") {
      if (!rule || !met && rule.dropOn && rule.missed === "back") this.#goHome(inst, d.home);
      else {
        inst.dropped = this.drops = (this.drops || 0) + 1;
        const was = inst.on;
        inst.on = null;
        if (met) this.#land(inst, met, rule, rect || { ...this.placeOf(met), w: met.props.w, h: met.props.h }, inner, was);
        this.#snap(inst);
      }
      this.changed();
    }
    this.fire("dropped", { object: inst.object, instance: inst, onto: met });
  }
  cancelDrag(instanceId) {
    const inst = this.byId.get(instanceId), d = this.dragging;
    if (!inst || d?.id !== instanceId) return;
    this.dragging = null;
    if (d.mode === "move") this.#goHome(inst, d.home);
  }
  // One whole drag, for a tap, the keyboard, a test or a check: onto a copy, or to a place
  dropOnto(instanceId, ontoId, seen = {}) {
    if (!this.pickUp(instanceId, seen.from)) return false;
    const inst = this.byId.get(instanceId), t = this.byId.get(ontoId);
    const rect = seen.rect || t && { ...this.placeOf(t), w: t.props.w, h: t.props.h };
    if (rect) this.dragTo(instanceId, { x: rect.x + (rect.w - inst.props.w) / 2, y: rect.y + (rect.h - inst.props.h) / 2 });
    this.letGo(instanceId, { onto: ontoId, rect, inner: seen.inner });
    return true;
  }
  // where a copy is on the screen when only its numbers are known (one in a row or column has no place of its own)
  placeOf(inst, at = inst.props) {
    let { x = 0, y = 0 } = at;
    for (let p = this.byId.get(at.parent), n = 0; p && n < 50; p = this.byId.get(p.props.parent), n++) {
      x += p.props.x;
      y += p.props.y;
    }
    return { x, y };
  }
  #place(inst, { x, y }) {
    this.setProp(inst, "x", Math.round(x));
    this.setProp(inst, "y", Math.round(y));
  }
  #goHome(inst, home) {
    Object.assign(inst.props, home);
    this.changed();
  }
  // It landed. A Container or Tabs takes it inside, and a row or column lines it up. On anything else it sits on top.
  #land(inst, met, rule, rect, inner, was) {
    if (isContainerKind(met.kind) && met.kind !== "repeater") {
      inst.props.parent = met.id;
      if (met.kind === "tabs") inst.props.tab = met.props.value || tabNames(met.props.tabs)[0] || "";
      if (this.isCard(met) && this.behaviourValue(met, "flips", "flipped")) inst.props.side = "back";
      if (insideLayout(met.kind, met.props) !== "free") return;
      rect = { x: 0, y: 0, w: rect.w, h: rect.h, from: inner || rect };
      this.#place(inst, { x: inst.props.x - rect.from.x, y: inst.props.y - rect.from.y });
    }
    if (!rule.lineUp || this.working(inst, "snapsToGrid")) return;
    const GAP = 8, { w, h } = inst.props, taken = new Set(this.allInstances.filter((i) => i !== inst && i.on?.id === met.id).map((i) => i.on.slot));
    let slot = was?.id === met.id ? was.slot : 0;
    while (taken.has(slot)) slot++;
    inst.on = { id: met.id, slot };
    const across = Math.max(1, Math.floor((rect.w - GAP) / (w + GAP))), down = Math.max(1, Math.floor((rect.h - GAP) / (h + GAP)));
    const left = (rect.w - across * (w + GAP) + GAP) / 2, top = down === 1 ? (rect.h - h) / 2 : GAP;
    const over = Math.floor(slot / (across * down)), at = slot % (across * down);
    this.#place(inst, { x: rect.x + left + at % across * (w + GAP) + over * 6, y: rect.y + top + Math.floor(at / across) * (h + GAP) + over * 6 });
  }
  // ---------- input from the stage ----------
  // A control an event turned off ignores the user. Letting go still counts, so a note or a move that began can end.
  isOff(instanceId) {
    return !!this.byId.get(instanceId)?.props.disabled;
  }
  click(id2) {
    if (this.isOff(id2)) return;
    const inst = this.byId.get(id2);
    if (inst && this.working(inst, "oneChosen")) this.choose(inst);
    if (inst && this.ruleOf(inst, "checksForm")) this.checkForm(inst);
    if (inst && this.turnsOnTap(inst)) this.flip(inst);
    const card = inst && this.#cardUnder(inst);
    super.click(id2);
    if (card && this.byId.has(card.id)) this.click(card.id);
  }
  press(id2) {
    if (!this.isOff(id2) && this.byId.get(id2)?.kind !== "microbit") super.press(id2);
  }
  // a micro:bit is pressed on its own buttons, not here
  submit(id2) {
    if (!this.isOff(id2)) super.submit(id2);
  }
  typeInto(id2, text) {
    if (this.isOff(id2)) return;
    super.typeInto(id2, heldText(this.byId.get(id2)?.props.takes, text));
    if (this.byId.has(id2)) this.#lookAgain(this.byId.get(id2));
  }
  // what a Dropdown or Tick list offers now, from its own options or the list or table it shows
  optionsOf(inst) {
    const { source } = inst.props;
    return dropdownOptions(inst.props, this.globals.get(source), this.tables.get(source)?.map((f) => f.name));
  }
  choiceOf(inst) {
    return dropdownChoice(inst.props, this.optionsOf(inst), !!this.ruleOf(inst, "mustBeFilledIn"));
  }
  setTicked(inst, value) {
    this.setProp(inst, "chosen", tickedFrom(value, this.optionsOf(inst)));
  }
  // The user changed a value: text typed, toggle switched, slider moved.
  userChange(instanceId, value) {
    const inst = this.byId.get(instanceId);
    if (!inst || inst.props.disabled) return;
    if (inst.kind === "codebox") {
      if (value?.run) {
        this.runBox(inst);
        return;
      }
      if (value?.again) {
        inst.props.text = inst.props.starter;
        this.clearBox(inst);
      } else if (typeof value === "string") {
        inst.props.text = value;
        inst.props.problemLine = null;
      } else return;
    } else if (inst.kind === "input") inst.props.text = heldText(inst.props.takes, value);
    else if (inst.kind === "toggle") inst.props.on = !!value;
    else if (inst.kind === "slider" || inst.kind === "lineargraph") {
      const n = Number(value);
      if (!Number.isFinite(n)) return;
      inst.props.value = inst.kind === "lineargraph" ? Math.max(-5, Math.min(5, n)) : Math.max(inst.props.min, Math.min(inst.props.max, n));
    } else if (inst.kind === "dropdown") {
      inst.props.value = String(value);
    } else if (inst.kind === "ticklist") {
      const now = new Set(inst.props.chosen);
      if (value?.on) now.add(value.option);
      else now.delete(value?.option);
      inst.props.chosen = tickedFrom([...now], this.optionsOf(inst));
    } else if (inst.kind === "menu") {
      const to = menuScreens(this.project, inst.props).find((s) => s.name === String(value));
      if (to && to.id !== this.screen.id) this.goTo(to.id);
    } else if (inst.kind === "tabs") {
      const names = String(inst.props.tabs || "").split(",").map((s) => s.trim()).filter(Boolean);
      inst.props.value = String(value);
      const idx = names.indexOf(inst.props.value);
      if (idx >= 0) inst.props.index = idx;
      this.changed();
    } else if (inst.kind === "drawing") {
      inst.props.lines = Math.max(0, Number(value) || 0);
      inst.drawn = true;
    } else if (inst.kind === "piano") {
      const note = Number(value?.down ?? value?.up ?? value);
      if (value?.up === void 0) this.#pianoKey(inst, note, true);
      if (value?.down === void 0) this.#pianoKey(inst, note, false);
      return;
    } else if (inst.kind === "recorder") {
      if (value?.recording !== void 0) {
        inst.props.recording = !!value.recording;
        this.changed();
        return;
      }
      if (value?.trim) {
        const [s, e] = value.trim.map(Number);
        inst.props.start = Math.max(0, Math.min(s, inst.props.length));
        inst.props.end = Math.max(inst.props.start, Math.min(e, inst.props.length));
        this.changed();
        return;
      }
      if (!value?.ref) return;
      inst.props.recording = false;
      inst.props.file = value.ref;
      inst.props.length = Math.round((Number(value.length) || 0) * 10) / 10;
      inst.props.start = 0;
      inst.props.end = inst.props.length;
    } else if (inst.kind === "calendar") {
      if (value?.show) {
        Object.assign(inst.props, value.show);
        this.changed();
      } else if (value?.day) {
        Object.assign(inst.props, { clickedDate: value.day, clickedRow: String(value.row ?? "") });
        this.changed();
        this.fire("dayClicked", { object: inst.object, instance: inst });
      }
      return;
    } else if (inst.kind === "scanner") {
      if (typeof value?.ready === "boolean") {
        inst.props.ready = value.ready;
        this.changed();
      }
      const code = typeof value?.code === "string" ? value.code.trim() : "";
      if (code) {
        inst.props.code = code;
        this.changed();
        this.fire("scanned", { object: inst.object, instance: inst });
      }
      return;
    } else if (SENSORS[inst.kind]) {
      const { reads, buttons } = SENSORS[inst.kind], about = { object: inst.object, instance: inst };
      for (const r of reads) if (Number.isFinite(value?.set?.[r])) inst.props[r] = value.set[r];
      if (typeof value?.ready === "boolean") inst.props.ready = value.ready;
      if (buttons.includes(value?.press)) inst.props.button = value.press;
      if (value?.sent) Object.assign(inst.props, { sentName: String(value.sent.name ?? ""), sentValue: value.sent.value ?? "" });
      this.changed();
      if (buttons.includes(value?.press)) this.fire("pressed", about);
      if (value?.shake) this.fire("shaken", about);
      if (value?.sent) this.fire("sent", about);
      return;
    } else if (inst.kind === "formatted") {
      const to = this.project.screens.find((s) => s.name === value?.go);
      if (!to || to.id === this.screen.id) return;
      this.goTo(to.id);
    } else if (inst.kind === "map") {
      const { at, view } = value || {};
      if (at) Object.assign(inst.props, { clickedLat: at.lat, clickedLon: at.lon });
      if (view) Object.assign(inst.props, view);
      this.changed();
      return;
    } else if (inst.kind === "photo") {
      if (value?.shoot) {
        try {
          this.takePhoto(inst);
        } catch (e) {
          this.reportError(null, e.message);
          return;
        }
      } else if (typeof value?.chosen === "string") {
        this.setProp(inst, "picture", this.hooks.keepPicture?.(value.chosen) || value.chosen);
      } else {
        inst.props.ready = !!value;
        this.changed();
        return;
      }
    } else return;
    this.#lookAgain(inst);
    this.fire("changed", { object: inst.object, instance: inst });
  }
  itemClick(instanceId, index) {
    const inst = this.byId.get(instanceId);
    const items = inst && this.viewItems(inst);
    if (!Array.isArray(items) || !Number.isInteger(index) || index < 0 || index >= items.length) return;
    if (inst.selected !== index) {
      inst.selected = index;
      this.changed();
    }
    this.fire("itemClicked", { object: inst.object, instance: inst, clicked: { object: inst.object, index, item: items[index] } });
  }
  // Reorders: may its rows be put in a new order now? Not when the order comes from a sheet or a database
  canReorder(inst) {
    const name2 = inst.props.source;
    return !!name2 && !!this.working(inst, "reorders") && !inst.props.disabled && !isOnline(this.project.variables.find((v) => v.name === name2)) && Array.isArray(this.globals.get(name2));
  }
  // from, to: places among the rows showing. With some filtered out, it goes beside the one it was put next to
  reorder(instanceId, from, to) {
    const inst = this.byId.get(instanceId);
    if (!inst || !this.canReorder(inst)) return;
    const name2 = inst.props.source, all2 = this.globals.get(name2), places = [];
    let at = 0;
    for (const row of this.viewItems(inst)) {
      while (at < all2.length && all2[at] !== row) at++;
      places.push(at++);
    }
    if (!(from in places) || !(to in places) || from === to) return;
    const change = (rows) => {
      const [row] = rows.splice(places[from], 1);
      rows.splice(places[to], 0, row);
    };
    if (this.tables.has(name2)) {
      this.sorts.delete(name2);
      this.tableChange(name2, change);
    } else this.listChange(name2, change);
    this.fire("reordered", { object: inst.object, instance: inst });
  }
  gridClick(instanceId, row, col) {
    const inst = this.byId.get(instanceId);
    const items = inst && this.gridRows(inst);
    if (!Array.isArray(items) || !Number.isInteger(row) || row < 0 || row >= items.length) return;
    const r = items[row];
    if (!Array.isArray(r) || !Number.isInteger(col) || col < 0 || col >= r.length) return;
    this.gridHighlights.delete(instanceId);
    const sel = `${row}:${col}`;
    if (inst.selected !== sel) {
      inst.selected = sel;
      this.changed();
    }
    this.fire("itemClicked", { object: inst.object, instance: inst, clicked: { object: inst.object, index: row, row, col, item: r[col] } });
  }
  // ---------- Piano ----------
  // A key goes down or up: it sounds while it's held, and going down runs "Piano played"
  #pianoKey(inst, note, down) {
    if (!Number.isInteger(note) || note < 0 || note > 127) return;
    const held = this.pianoHeld.get(inst.id) || /* @__PURE__ */ new Set();
    if (held.has(note) === down) return;
    if (down) held.add(note);
    else held.delete(note);
    if (held.size) this.pianoHeld.set(inst.id, held);
    else this.pianoHeld.delete(inst.id);
    inst.props.keysDown = [...held];
    this.changed();
    if (!down) {
      this.synth("stopNote", { note });
      return;
    }
    this.synth("playInstrument", { ...instrumentVoice(inst.props.instrument) || instrumentVoice("Piano"), note, dur: 0 });
    inst.props.note = note;
    inst.props.noteName = noteName(note);
    this.fire("changed", { object: inst.object, instance: inst });
  }
  // the Piano is going away with keys still down
  #letKeysGo(instanceId) {
    for (const note of this.pianoHeld.get(instanceId) || []) this.synth("stopNote", { note });
    this.pianoHeld.delete(instanceId);
  }
  highlightNote(inst, note) {
    if (typeof note === "string") throw new ExprError(`Highlight needs a note's number, not "${note}". Middle C is 60. ${inst.object}.note is the number of the last key played.`);
    if (!Number.isInteger(note) || note < PIANO_LOW || note > PIANO_HIGH) throw new ExprError(`${inst.object} has keys ${PIANO_LOW} to ${PIANO_HIGH}, so there's no key ${fmt(note)} to highlight.`);
    if (inst.props.marked.includes(note)) return;
    inst.props.marked = [...inst.props.marked, note];
    this.changed();
  }
  clearHighlights(inst) {
    if (inst.props.marked.length) {
      inst.props.marked = [];
      this.changed();
    }
  }
  highlightGridCell(inst, row, col, seconds) {
    const items = this.gridRows(inst);
    if (!Array.isArray(items)) throw new ExprError(`${inst.object} needs a list of rows`);
    checkPosition(items, row, inst.object, "row");
    const cells2 = items[row];
    if (!Array.isArray(cells2)) throw new ExprError(`Row ${row} of ${inst.object} must be a list`);
    checkPosition(cells2, col, `Row ${row} of ${inst.object}`, "column");
    if (typeof seconds !== "number" || !Number.isFinite(seconds * 1e3) || seconds <= 0) {
      throw new ExprError("A cell highlight needs a positive number of seconds");
    }
    this.gridHighlights.set(inst.id, this.time + seconds * 1e3);
    const sel = `${row}:${col}`;
    if (inst.selected !== sel) {
      inst.selected = sel;
      this.changed();
    }
  }
  gridRows(inst) {
    return inst.gridRows ?? this.globals.get(inst.props.source);
  }
  setGridRows(inst, rows) {
    if (!Array.isArray(rows) || !rows.every(Array.isArray)) throw new ExprError(`${inst.object} needs a list of rows`);
    inst.gridRows = structuredClone(rows);
    this.gridHighlights.delete(inst.id);
    inst.selected = null;
    this.changed();
  }
  // Faceted view filter (top-level AND by default, or OR when filterMode === 'any';
  // within a list on one field: OR for '=' / 'contains', AND for 'containsAll'; "" or [] clears that filter).
  // Range ops (<, ≤, >, ≥) are keyed per (field, op) so lower and upper bounds stack on the same field.
  setFilter(inst, field, op, value) {
    const key = fmt(field).trim();
    const NORM = { "=": "=", "==": "=", "\u2260": "\u2260", "!=": "\u2260", "<": "<", "\u2264": "\u2264", "<=": "\u2264", ">": ">", "\u2265": "\u2265", ">=": "\u2265", contains: "contains", containsAll: "containsAll" };
    const normOp = NORM[op] || "=";
    const isRange = normOp === "<" || normOp === "\u2264" || normOp === ">" || normOp === "\u2265";
    if (!key) {
      inst.filters = {};
    } else {
      const slot = isRange ? `${key}\0${normOp}` : key;
      const empty = value === "" || value == null || Array.isArray(value) && value.length === 0;
      inst.filters ||= {};
      if (empty && normOp === "=") for (const k of Object.keys(inst.filters)) {
        if (inst.filters[k].field === key) delete inst.filters[k];
      }
      else if (empty) delete inst.filters[slot];
      else inst.filters[slot] = { field: key, op: normOp, value: Array.isArray(value) ? [...value] : value };
    }
    inst.selected = null;
    this.changed();
  }
  viewItems(inst) {
    const items = this.globals.get(inst?.props?.source);
    if (!Array.isArray(items)) return items;
    const entries = inst?.filters ? Object.entries(inst.filters) : [];
    if (!entries.length) return items;
    const matchOne = (cell4, op, target) => {
      if (Array.isArray(cell4)) return cell4.some((x) => matchOne(x, op, target));
      if (op === "contains" || op === "containsAll") return fmt(cell4).toLowerCase().includes(fmt(target).toLowerCase());
      if (op === "=" || op === "\u2260") return compare(cell4, op, target);
      if (typeof cell4 === "string" && cell4.trim() === "") return false;
      if (typeof cell4 === "number" && typeof target === "string" && target.trim() !== "" && Number.isFinite(Number(target))) {
        return compare(cell4, op, Number(target));
      }
      if (typeof cell4 === "string" && typeof target === "number") return compare(cell4, op, fmt(target));
      return compare(cell4, op, target);
    };
    const matchEntry = (row, [slot, { field: f, op, value }]) => {
      const field = f ?? slot;
      const targets = Array.isArray(value) ? value : [value];
      if (!targets.length) return true;
      const check3 = op === "containsAll" || op === "\u2260" ? "every" : "some";
      if (!isRecord(row)) return targets[check3]((t) => matchOne(row, op, t));
      if (field.toLowerCase() === "any") return targets[check3]((t) => Object.values(row).some((v) => matchOne(v, op, t)));
      return field in row && targets[check3]((t) => matchOne(row[field], op, t));
    };
    const combine = inst?.props?.filterMode === "any" ? "some" : "every";
    return items.filter((row) => entries[combine]((entry) => matchEntry(row, entry)));
  }
  // An Embed's page sent a value (already checked: a name it lists, one plain value). Sim.period reads the latest.
  embedMessage(instanceId, name2, value) {
    const inst = this.byId.get(instanceId);
    if (!inst || inst.kind !== "embed") return;
    (inst.received ||= {})[name2] = value;
    this.changed();
    this.fire("embedSent", { object: inst.object, instance: inst, message: name2 });
  }
  sendToEmbed(inst, name2, value) {
    this.hooks.sendToEmbed?.(inst.id, name2, value);
  }
  synth(cmd, data) {
    this.hooks.synth?.(cmd, data);
  }
  classifyPicture(picture) {
    this.hooks.classify?.(this.project.model, picture);
  }
  toast(message) {
    this.lastToast = String(message ?? "");
    this.hooks.toast?.(this.lastToast);
  }
  askConfirm(tag, message) {
    this.pendingDialog = { kind: "confirm", tag: String(tag || ""), message: String(message ?? "") };
    this.hooks.dialog?.(this.pendingDialog);
  }
  askInput(tag, message) {
    this.pendingDialog = { kind: "input", tag: String(tag || ""), message: String(message ?? "") };
    this.hooks.dialog?.(this.pendingDialog);
  }
  confirmDialog(tag, value = "") {
    this.pendingDialog = null;
    this.dialog = { tag: String(tag || ""), value: String(value ?? "") };
    this.changed();
    this.fire("confirmed", { tag: this.dialog.tag });
  }
  #stampDate() {
    const d = this.clock ? this.clock() : /* @__PURE__ */ new Date();
    const pad = (x) => String(x).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  #slug(s) {
    return String(s || "export").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "export";
  }
  exportCsv(tableName) {
    const rows = this.tableOf(tableName);
    const fields = this.fieldsOf(tableName).map((f) => f.name);
    const content = tableToCsv(fields, rows);
    const filename = `${this.#slug(tableName)}-${this.#stampDate()}.csv`;
    this.lastExport = { kind: "csv", filename, content };
    this.hooks.download?.({ filename, mime: "text/csv;charset=utf-8", content });
  }
  exportXlsx(tablesExpr) {
    const names = String(tablesExpr || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!names.length) throw new ExprError("Give at least one table name to export to Excel");
    const sheets = names.map((name2) => ({ name: name2, fields: this.fieldsOf(name2).map((f) => f.name), rows: this.tableOf(name2) }));
    const bytes = tablesToXlsx(sheets, this.clock ? this.clock() : /* @__PURE__ */ new Date());
    const filename = `${this.#slug(this.project.name)}-${this.#stampDate()}.xlsx`;
    this.lastExport = { kind: "xlsx", filename, bytes };
    this.hooks.download?.({ filename, mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", bytes });
  }
  exportBackup() {
    const content = makeBackup(this.project, this.globals, this.clock ? this.clock() : /* @__PURE__ */ new Date());
    const filename = `${this.#slug(this.project.name)}-backup-${this.#stampDate()}.json`;
    this.lastExport = { kind: "backup", filename, content };
    this.hooks.download?.({ filename, mime: "application/json", content });
  }
  importBackup() {
    this.hooks.pickBackup?.();
  }
  restoreBackup(text) {
    const res = parseBackup(text, this.project);
    if (!res.ok) {
      this.toast(res.error);
      return res;
    }
    for (const [k, val] of Object.entries(res.data)) {
      this.globals.set(k, val);
      if (this.remembered?.has(k)) {
        try {
          this.store?.save(k, val);
        } catch {
        }
      }
    }
    this.changed();
    this.fire("backupRestored", {});
    return res;
  }
  // settings: from the line, already worked out (print-page.js). None: the plain table
  printTable(tableName, settings = {}, rows = this.tableOf(tableName)) {
    const all2 = this.fieldsOf(tableName), { columns, money, ...rest } = settings;
    const picked = columnsFor(all2, columns, "columns"), fields = picked.length ? picked : all2, styled = Object.keys(settings).some((k) => k !== "columns");
    const html = styled ? printPage({ ...rest, app: this.project.name, fields, rows, money: columnsFor(all2, money, "money").map((f) => f.name), pictureUrl: (v) => String(this.hooks.pictureUrl?.(v) ?? v) }) : tableToPrintHtml(`${this.project.name || "App"} \u2014 ${tableName}`, fields.map((f) => f.name), rows);
    this.lastPrint = { table: tableName, html };
    this.hooks.print?.(html);
  }
  printShown(inst, settings = {}) {
    const { source } = inst.props;
    if (!this.tables.has(source)) throw new ExprError(`${inst.object} isn't showing a table, so there are no rows to print`);
    const shown = inst.kind === "table" ? String(inst.props.columns || "").split(",").map((c) => c.trim()).filter((c) => this.fieldsOf(source).some((f) => f.name === c)).join(", ") : "";
    this.printTable(source, { ...settings, ...settings.columns || !shown ? {} : { columns: shown } }, this.viewItems(inst));
  }
  // ---------- the person's own AI chat (ai-chat.js) ----------
  // the values a column that links to another table can have: { pages: ['S01', …] }
  #linkedValues(fields) {
    return Object.fromEntries(fields.filter((f) => f.type === "link" && this.tables.has(f.to)).map((f) => [f.to, this.tableOf(f.to).map((r) => String(r[this.fieldsOf(f.to)[0]?.name] ?? ""))]));
  }
  copyPrompt(name2, { ask, using, columns }) {
    if (!String(ask ?? "").trim()) throw new ExprError("Say what to ask: Copy prompt for " + name2 + ': ask = "\u2026"');
    const { fields, error } = fieldsNamed(this.fieldsOf(name2), columns);
    if (error) throw new ExprError(error);
    const tables = namesIn(using).map((n) => ({ name: n, fields: this.fieldsOf(n), rows: this.tableOf(n) }));
    const text = answerPrompt({ ask, table: name2, fields, using: tables, linked: this.#linkedValues(fields) });
    this.lastCopied = { table: name2, text };
    this.hooks.copyPrompt?.({ text, sent: tables.map((t) => ({ name: t.name, count: t.rows.length })) });
  }
  pasteAnswer(name2, { match, file = false } = {}) {
    if (isSheet(this.#online(name2))) this.tableChange(name2, () => {
    });
    const { fields, error } = match ? fieldsNamed(this.fieldsOf(name2), match) : { fields: [] };
    if (error) throw new ExprError(error);
    this.pendingAnswer = { table: name2, match: fields, file };
    this.hooks[file ? "pickCsv" : "pasteAnswer"]?.({ table: name2, fields: this.fieldsOf(name2).filter((f) => f.type !== "picture" && f.type !== "sound") });
  }
  readAnswer(text) {
    const { table, match } = this.pendingAnswer, fields = this.fieldsOf(table);
    return readAnswer({ text, fields, rows: this.tableOf(table), match, linked: this.#linkedValues(fields) });
  }
  // the person looked it over and said yes. -> what readAnswer says; the table only changes when there are no problems
  putAnswer(text) {
    if (!this.pendingAnswer) return null;
    const { table, file } = this.pendingAnswer, got = this.readAnswer(text);
    if (got.problems.length) return got;
    this.pendingAnswer = null;
    try {
      this.tableChange(table, (rows) => {
        for (const { at, values } of got.change) rows[at] = { ...rows[at], ...values };
        for (const values of got.add) rows.push(this.#blankRow(table, values));
      });
    } catch (e) {
      this.reportError(null, e.message);
      return got;
    }
    this.fire(file ? "imported" : "answerPasted", { table });
    return got;
  }
  #blankRow(table, values) {
    return Object.fromEntries(this.fieldsOf(table).map((f) => [f.name, values[f.name] ?? (f.type === "number" ? null : f.type === "list" ? [] : "")]));
  }
  // ---------- opening a file ----------
  importCsv(name2, { match } = {}) {
    this.pasteAnswer(name2, { match, file: true });
  }
  importText(inst) {
    this.hooks.pickText?.(inst.id);
  }
  // ---------- a Google Form's answers (form-answers.js) ----------
  importAnswers(name2, { extra = "" } = {}) {
    const problem = formProblem(name2, this.fieldsOf(name2), extra);
    if (problem) throw new ExprError(problem);
    if (isSheet(this.#online(name2))) this.tableChange(name2, () => {
    });
    this.hooks.formAnswers?.({ table: name2, extra });
  }
  // the sheet arrived: its new answers go at the end. seen only counts for a table that keeps its rows. -> what newAnswers says
  putAnswers(name2, { text, extra, seen }) {
    const got = newAnswers({ text, extra, fields: this.fieldsOf(name2), rows: this.tableOf(name2), seen: this.remembered?.has(name2) ? seen : {} });
    if (got.problem || !got.add.length) return got;
    try {
      this.tableChange(name2, (rows) => {
        rows.push(...got.add.map((values) => this.#blankRow(name2, values)));
      });
    } catch (e) {
      this.reportError(null, e.message);
      return { problem: e.message };
    }
    this.fire("imported", { table: name2 });
    return got;
  }
  // ---------- data from websites (web-data.js) ----------
  importData(name2, asked2) {
    const fields = this.fieldsOf(name2), problem = webProblem(asked2, fields);
    if (problem) throw new ExprError(problem);
    if (isSheet(this.#online(name2))) this.tableChange(name2, () => {
    });
    this.lastAsked = { table: name2, ...asked2 };
    this.hooks.webData?.({ table: name2, asked: asked2 });
  }
  // its rows arrived: they take the place of the ones there. Only the columns the table has
  putRows(name2, rows) {
    try {
      this.tableChange(name2, (old) => old.splice(0, old.length, ...rows.map((r) => this.#blankRow(name2, Object.fromEntries(this.fieldsOf(name2).filter((f) => r[f.name] != null).map((f) => [f.name, this.toField(name2, f.name, r[f.name])]))))));
    } catch (e) {
      this.reportError(null, e.message);
      return;
    }
    this.fire("imported", { table: name2 });
  }
  // ---------- where the device is, and maps (geo.js) ----------
  findLocation() {
    this.hooks.locate?.();
  }
  located({ lat, lon, accuracy }) {
    const five = (n) => Math.round(n * 1e5) / 1e5;
    this.location = { lat: five(lat), lon: five(lon), accuracy: Math.round(accuracy) };
    this.changed();
    this.fire("locationFound", {});
  }
  centreMap(inst, { lat, lon, zoom }) {
    const at = placeOf(lat, lon);
    if (!at && (lat !== null || lon !== null)) throw new ExprError("Centre needs both a lat from -90 to 90 and a lon from -180 to 180");
    const close = zoom === null ? null : Math.round(Number(zoom));
    if (close !== null && !(close >= 1 && close <= CLOSEST)) throw new ExprError(`A map's zoom goes from 1 (the world) to ${CLOSEST} (a building)`);
    if (at || close === null) Object.assign(inst.props, { lat: at?.lat ?? 0, lon: at?.lon ?? 0, zoom: at ? close ?? (inst.props.zoom || 12) : 0 });
    else inst.props.zoom = close;
    inst.props.viewSeq = (inst.props.viewSeq || 0) + 1;
    this.changed();
  }
  // ---------- calendars (calendar.js) ----------
  showDay(inst, value) {
    const at = whenOf(fmt(value));
    if (!at) throw new ExprError(`${inst.object}.date needs a date like today() or "2027-02-13", not "${fmt(value)}"`);
    this.setProp(inst, "date", at.day);
  }
  showIcon(inst, name2) {
    const v = name2.trim().toLowerCase();
    if (v && !ICONS.includes(v)) throw new ExprError(`There's no icon called "${name2}". ${inst.object}.icon can be ${ICONS.join(", ")}.`);
    this.setProp(inst, "icon", v);
    inst.props.text = "";
  }
  showAs(inst, view) {
    const v = view.trim().toLowerCase();
    if (!VIEWS.includes(v)) throw new ExprError(`${inst.object}.view is "month", "week" or "list", not "${view}"`);
    this.setProp(inst, "view", v);
  }
  // ---------- speech ----------
  sayAloud(words2, { language, speed, controls = false }) {
    if (!words2.trim()) return;
    this.lastSaid = { words: words2, language, speed: Math.max(0.5, Math.min(2, speed || 1)), controls };
    this.hooks.say?.(this.lastSaid);
  }
  stopSpeech() {
    this.hooks.stopSpeech?.();
  }
  pauseSpeech() {
    this.hooks.pauseSpeech?.();
  }
  resumeSpeech() {
    this.hooks.resumeSpeech?.();
  }
  speechFinished() {
    this.fire("speechFinished", {});
  }
  listenFor(inst, language) {
    if (inst.props.takes === "number" || inst.props.takes === "date" || inst.props.takes === "time") throw new ExprError(`${inst.object} takes a ${inst.props.takes}, so it can't take what's said`);
    this.hooks.listen?.({ id: inst.id, language });
  }
  // some words were heard: after what's in the box
  typeHeard(id2, words2) {
    const inst = this.byId.get(id2), now = String(inst?.props.text ?? "");
    if (words2.trim()) this.typeFor(id2, now + (now && !/\s$/.test(now) ? " " : "") + words2.trim());
  }
  // puts words in a box as if the person had typed them
  typeFor(id2, words2) {
    const inst = this.byId.get(id2);
    if (!inst) return;
    this.setProp(inst, "text", words2);
    this.#lookAgain(inst);
    this.fire("changed", { object: inst.object, instance: inst });
  }
  // ---------- many pictures at once ----------
  #pictureField(name2) {
    const f = this.fieldsOf(name2).find((x) => x.type === "picture");
    if (!f) throw new ExprError(`${name2} needs a picture column first, such as photo (picture)`);
    return f.name;
  }
  // The person chooses the files, and addPictures() gives each a row. values: formulas for the row's other fields, with index as its place
  importPictures(name2, values) {
    this.#pictureField(name2);
    if (isSheet(this.#online(name2))) this.tableChange(name2, () => {
    });
    this.pendingPictures = { table: name2, values: values || {} };
    this.hooks.pickPictures?.();
  }
  addPictures(srcs) {
    const p = this.pendingPictures;
    this.pendingPictures = null;
    if (!p || !srcs.length) return;
    const pic = this.#pictureField(p.table);
    try {
      this.tableChange(p.table, (rows) => {
        const more = srcs.map((src, i) => {
          const ctx = { picked: /* @__PURE__ */ new Map(), loop: [{ kind: "index", index: rows.length + i }] };
          const given2 = Object.entries(p.values).filter(([f, v]) => f !== pic && String(v ?? "").trim() !== "");
          return this.#blankRow(p.table, { ...Object.fromEntries(given2.map(([f, v]) => [f, this.toField(p.table, f, this.evalExpr(v, ctx))])), [pic]: src });
        });
        rows.push(...more);
      });
    } catch (e) {
      this.reportError(null, e.message);
      return;
    }
    this.fire("imported", { table: p.table });
  }
  exportPictures(name2, as) {
    const pic = this.#pictureField(name2), rows = this.tableOf(name2), names = pictureNames(name2, this.fieldsOf(name2), rows);
    const kind = String(as || "zip").toLowerCase().replace(/^\./, "");
    if (kind !== "zip" && kind !== "pdf") throw new ExprError(`Pictures can be saved as "zip" or "PDF", not "${as}"`);
    const files = rows.map((r, i) => ({ name: names[i], src: r[pic], type: isRef(r[pic]) ? mediaType(r[pic]) : "" })).filter((f) => f.src);
    const filename = `${this.#slug(name2)}-pictures-${this.#stampDate()}.${kind}`;
    this.lastExport = { kind: "pictures", filename, files };
    if (!files.length) {
      this.toast("There are no pictures to download yet");
      return;
    }
    this.hooks.savePictures?.({ filename, kind, files });
  }
  modelResult(res) {
    if (!res) return;
    const scores = { ...res.scores || {} };
    const classes = Array.isArray(res.classes) ? [...res.classes] : Object.keys(scores);
    const probs = Array.isArray(res.probs) ? [...res.probs] : classes.map((c) => Number(scores[c]) || 0);
    this.model = { label: String(res.label || ""), confidence: Number(res.confidence) || 0, scores, classes, probs };
    this.changed();
    this.fire("modelResult", {});
  }
  midiEvent(ev) {
    if (!ev) return;
    this.#heardMidi(ev);
    if (ev.kind !== "noteOn" && ev.kind !== "noteOff") return;
    for (const inst of this.allInstances) if (inst.kind === "piano" && inst.props.midiKeyboard && (ev.kind === "noteOff" || this.isEffectivelyVisible(inst))) this.#pianoKey(inst, Number(ev.note), ev.kind === "noteOn");
  }
  #heardMidi(ev) {
    const device = String(ev.device || "MIDI");
    const input = String(ev.input || "");
    if (ev.kind === "noteOn") {
      this.midi = { ...this.midi, note: Number(ev.note) || 0, velocity: Number(ev.velocity) || 100, channel: Number(ev.channel) || 1, device, input };
      this.fire("midiNoteOn", {});
    } else if (ev.kind === "noteOff") {
      this.midi = { ...this.midi, note: Number(ev.note) || 0, velocity: 0, channel: Number(ev.channel) || 1, device, input };
      this.fire("midiNoteOff", {});
    } else if (ev.kind === "cc") {
      this.midi = { ...this.midi, cc: Number(ev.cc) || 0, value: Number(ev.value) || 0, channel: Number(ev.channel) || 1, device, input };
      this.fire("midiCC", {});
    }
  }
  // Sound and video: the runtime keeps playing (true/false) and a counter the player watches, so "Play" twice starts
  // from the top twice. The page plays the media; when it finishes it calls mediaEnded().
  media(inst, op) {
    inst.props.playing = op === "play";
    inst.props.mediaSeq = (inst.props.mediaSeq || 0) + 1;
    this.changed();
  }
  mediaEnded(instanceId) {
    const inst = this.byId.get(instanceId);
    if (!inst || !inst.props.playing) return;
    inst.props.playing = false;
    this.changed();
    this.fire("ended", { object: inst.object, instance: inst });
  }
  // the user played or paused it with the player's own controls: record it (the player is already doing it)
  mediaState(instanceId, playing) {
    const inst = this.byId.get(instanceId);
    if (inst && !!inst.props.playing !== !!playing) {
      inst.props.playing = !!playing;
      this.changed();
    }
  }
  // ---------- pictures made while the app runs (Drawing, Photo) ----------
  // The page draws and holds the pixels; hooks.snapshot(instanceId) turns them into a picture now (a media reference,
  // or a data: URL when there is nowhere to keep files), or null. Without a page (tests) there is nothing to snapshot.
  drawing(inst, op) {
    if (op === "clear") {
      inst.props.lines = 0;
      inst.props.clearSeq = (inst.props.clearSeq || 0) + 1;
    }
    if (op === "undo") {
      if (!inst.props.lines) return;
      inst.props.lines--;
      inst.props.undoSeq = (inst.props.undoSeq || 0) + 1;
    }
    inst.drawn = true;
    this.changed();
  }
  // Drawing.picture: made when read (not after every line), and the same reference until the drawing changes
  pictureOf(inst) {
    if (inst.kind !== "drawing") return inst.props.picture ?? "";
    if (!inst.props.lines) return inst.props.background || "";
    if (inst.drawn || !inst.props.picture) {
      inst.props.picture = this.hooks.snapshot?.(inst.id) || "";
      inst.drawn = false;
    }
    return inst.props.picture;
  }
  takePhoto(inst) {
    if (!inst.props.ready) throw new ExprError(`${inst.object}'s camera isn't on yet: the user taps ${inst.object} to start it`);
    const ref = this.hooks.snapshot?.(inst.id);
    if (!ref) throw new ExprError(`${inst.object} couldn't take a photo`);
    this.setProp(inst, "picture", ref);
  }
  // a value used as a picture: a reference or data: URL, or the name of a built-in or uploaded picture
  pictureValue(v) {
    const s = fmt(v);
    if (isRef(s) || isDataUrl(s) || imageNames(this.project).includes(s)) return s;
    throw new ExprError(s === "" ? "There is no picture yet (nothing has been drawn or taken)" : `There is no picture called "${s}"`);
  }
  hasSound(name2) {
    return isRef(name2) || name2.startsWith("data:audio/") || soundNames(this.project).includes(name2);
  }
  openLink(link) {
    this.hooks.openLink?.(link);
  }
  // the screen background an event set (null: as designed); kept across screens until set again
  setBackground(colour) {
    if (this.background !== colour) {
      this.background = colour;
      this.changed();
    }
  }
};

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
    const name2 = m[1];
    const prm = entry.params.find((p) => p.name === name2);
    if (!prm) {
      out.push({ text: m[0] });
      continue;
    }
    out.push({ text: paramWords(prm, item[name2] ?? "", screens), value: name2 });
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

// src/core/ready-made-text.js
var PART_WORDS = READY_MADE.map((c) => c.title.toLowerCase());

// ../event-core/event-text.js
var ONCE = "Once while";
var ONCE_ALONE = `${ONCE} true`;
function compile(template) {
  const parts = [];
  let at = 0;
  const src = template.trim();
  const add = (lit, before, after) => {
    if (!lit) return;
    let re = "";
    for (const m of lit.matchAll(/(\s+)|([^\s]+)/g)) {
      if (m[1]) {
        const i = m.index;
        const prev = i === 0 ? before : lit[i - 1];
        const next = i + m[1].length >= lit.length ? after : lit[i + m[1].length];
        re += /\w/.test(prev) && /\w/.test(next) ? "\\s+" : "\\s*";
      } else re += m[2].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    parts.push({ lit, re: new RegExp(re, "iy"), size: lit.replace(/\s/g, "").length });
  };
  for (const m of src.matchAll(/\{(\w+)\}/g)) {
    add(src.slice(at, m.index), "a", "a");
    parts.push({ hole: m[1] });
    at = m.index + m[0].length;
  }
  add(src.slice(at), "a", "a");
  return parts;
}
function fits(parts, line, shapeOk) {
  const out = [], seen = /* @__PURE__ */ new Set();
  const go = (pi, pos, acc) => {
    if (pi === parts.length) {
      if (line.slice(pos).trim() !== "") return;
      const key = JSON.stringify(acc);
      if (!seen.has(key)) {
        seen.add(key);
        out.push({ ...acc });
      }
      return;
    }
    const p = parts[pi];
    if (p.lit) {
      p.re.lastIndex = pos;
      const m = p.re.exec(line);
      if (m) go(pi + 1, pos + m[0].length, acc);
      return;
    }
    for (let end = line.length; end >= pos; end--) {
      const piece = line.slice(pos, end).trim();
      if (!shapeOk(p.hole, piece)) continue;
      acc[p.hole] = piece;
      go(pi + 1, end, acc);
      delete acc[p.hole];
    }
  };
  go(0, 0, {});
  return out;
}

// src/core/event-text.js
var EVENT_TEXT_NUMBER = 3;
var EVENT_TEXT_VERSION = `events v${EVENT_TEXT_NUMBER}`;
var q = (v) => JSON.stringify(String(v ?? ""));
var word = (v) => /^[\w-]+$/.test(String(v)) ? String(v) : q(v);
var SETTINGS = [
  // project key, text key, how it's written (null: the default, so left out)
  ["device", "size", (v) => v && v !== "web" ? word(v) : null],
  ["theme", "theme", (v) => v && v !== "light" ? word(v) : null],
  ["allowCamera", "camera", (v) => v ? "on" : null],
  ["allowMic", "mic", (v) => v ? "on" : null],
  ["allowYoutube", "YouTube", (v) => v ? "on" : null],
  ["allowAnyEmbed", "any embed", (v) => v ? "on" : null],
  ["phones", "rearrange on phones", (v) => v ? "on" : null],
  ["fit", "fit", (v) => Number.isInteger(v) ? String(v) : null]
];
var KNOWN_TOP = /* @__PURE__ */ new Set(["plan", "supabase", "webPage", "version", "name", "features", "variables", "screens", "allScreens", "functions", "codes", "groups", "assets", "sounds", "pages", "extensions", "model", ...SETTINGS.map((s) => s[0])]);
var KIND_WORD = Object.fromEntries(Object.values(COMPONENTS).map((c) => [c.id, c.label.toLowerCase()]));

// src/core/event-text-read.js
var NAME2 = /^[A-Za-z_]\w*$/;
var QUOTE_CHARS = /* @__PURE__ */ new Set(['"', "\u201C", "\u201D"]);
function balanced(s) {
  let depth = 0, inQ = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQ) {
      if (QUOTE_CHARS.has(c)) inQ = false;
      continue;
    }
    if (QUOTE_CHARS.has(c)) {
      inQ = true;
      continue;
    }
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) {
      depth--;
      if (depth < 0) return false;
    }
  }
  return !inQ && depth === 0;
}
function splitTop(s, sep) {
  const out = [];
  let depth = 0, inQ = false, start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQ) {
      if (QUOTE_CHARS.has(c)) inQ = false;
      continue;
    }
    if (QUOTE_CHARS.has(c)) {
      inQ = true;
      continue;
    }
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (depth === 0 && s.startsWith(sep, i)) {
      out.push(s.slice(start, i));
      start = i + sep.length;
      i += sep.length - 1;
    }
  }
  out.push(s.slice(start));
  return out;
}
function collectionName(set, s) {
  const t = s.trim();
  let m = t.match(new RegExp(`^${set}\\.([A-Za-z_]\\w*)$`));
  if (m) return m[1];
  m = t.match(new RegExp(`^${set}\\[\\s*(".*")\\s*\\]$`));
  if (m) {
    try {
      return JSON.parse(m[1]);
    } catch {
      return null;
    }
  }
  return null;
}
var OPS = { "==": "=", "!=": "\u2260", "<=": "\u2264", ">=": "\u2265", "<": "<", ">": ">", "=": "=", "\u2260": "\u2260", "\u2264": "\u2264", "\u2265": "\u2265" };
var OLD_OPS = /* @__PURE__ */ new Set(["=", "\u2260", "\u2264", "\u2265"]);
var KEY_IDS = new Map(KEYS.map(([id2, label]) => [id2.toLowerCase(), id2]));
var KEY_LABELS = new Map(KEYS.map(([id2, label]) => [label.toLowerCase(), id2]));
function shape(type, s, old, was) {
  switch (type) {
    case "object":
    case "variable":
    case "list":
    case "table":
    case "instVar":
    case "field":
    case "function":
    case "message":
    case "code":
      return NAME2.test(s);
    case "screen":
      return s !== "" && balanced(s);
    case "key":
      return old ? /^[\w ]+$/.test(s) : /^\w+$/.test(s);
    case "operator":
      return s in OPS;
    case "filterOp":
      return s in OPS || /^(is|contains(?:\s*all)?)$/i.test(s);
    case "onoff":
      return old ? /^(on|off)$/i.test(s) : /^(true|false)$/i.test(s);
    case "enable":
      return old ? /^(enable|disable)$/i.test(s) : /^(true|false)$/i.test(s);
    case "showhide":
      return /^(show|hide)$/i.test(s);
    case "posSize":
      return old ? /^(width|height|x position|y position)$/i.test(s) : /^(width|height|x|y)$/i.test(s);
    case "sortdir":
      return old ? /^(A to Z, smallest first|Z to A, biggest first)$/i.test(s) : was ? /^,\s*biggest first$/i.test(s) : s === "" || /^:\s*order\s*=\s*"?(up|down)"?$/i.test(s);
    case "picture":
      return collectionName("Pictures", s) != null || old && /^[\w -]+$/.test(s);
    case "sound":
      return collectionName("Sounds", s) != null || old && /^[\w -]+$/.test(s);
    case "fields":
    case "args":
      return balanced(s);
    default:
      return s !== "" && balanced(s);
  }
}
function templatesOf(kind) {
  const book = kind === "cond" ? CONDITIONS : ACTIONS;
  const out = [];
  let order = 0;
  for (const [type, entry] of Object.entries(book)) {
    const t = entry.text ?? entry.label;
    const parts = compile(t);
    const size = parts.reduce((n, p) => n + (p.size || 0), 0);
    out.push({ type, entry, parts, size, order: order++, old: false });
    const bare = t.replace(/:\s*\{(\w+)\}$/, (m, name2) => entry.params.find((p) => p.name === name2)?.type === "fields" ? "" : m);
    if (bare !== t) out.push({ type, entry, parts: compile(bare), size, order: order++, old: false });
  }
  for (const [type, entry] of Object.entries(kind === "act" ? { ...book, ...JOINED } : book)) for (const t of entry.was || []) {
    const parts = compile(t);
    out.push({ type, entry, parts, size: parts.reduce((n, p) => n + (p.size || 0), 0), order: order++, old: true, was: true });
  }
  for (const [type, entry] of Object.entries(book)) {
    if (!entry.text || entry.text === entry.label) continue;
    const parts = compile(entry.label);
    const size = parts.reduce((n, p) => n + (p.size || 0), 0);
    out.push({ type, entry, parts, size, order: order++, old: true });
    const bare = entry.label.replace(/\s*\{(?:args|options)\}$/, "");
    if (bare !== entry.label) out.push({ type, entry, parts: compile(bare), size, order: order++, old: true });
  }
  return out;
}
var TEMPLATES;
var templates = (kind) => (TEMPLATES ||= { cond: templatesOf("cond"), act: templatesOf("act") })[kind];
function nameKinds(project, { screen, fn } = {}) {
  const scr = screen || allObjectsScreen(project);
  const scope = scopeFor(project, scr);
  return { scope, exprScope: exprScopeFor(project, scr, fn), objects: new Map(scope.objects.map((o) => [o.name, o])), screen: scr };
}
var KIND_NAME = Object.fromEntries(Object.values(COMPONENTS).map((c) => [c.id, c.label]));
var kindList = (kinds) => kinds.map((k) => `a ${KIND_NAME[k] ?? k}`).join(" or ");
function readPiece(prm, piece, item, names, { old } = {}) {
  const { scope, objects } = names;
  const notAnother = (name2) => {
    if (objects.has(name2)) return ` ${name2} is an object.`;
    if (scope.lists.includes(name2)) return ` ${name2} is a list.`;
    if (scope.tables.includes(name2)) return ` ${name2} is a table.`;
    if (scope.variables.includes(name2)) return ` ${name2} is a variable.`;
    return "";
  };
  switch (prm.type) {
    case "object": {
      const o = objects.get(piece);
      if (!o) return { error: `There's no object called "${piece}".${notAnother(piece) || meant(piece, objects.keys())}`, name: true };
      if (prm.kinds && !objectMatchesKinds(o, prm.kinds)) {
        if (o.kind === "group") return { error: `${piece} is a group whose objects don't all match: this needs ${kindList(prm.kinds)}.`, name: true };
        return { error: `${piece} is ${kindList([o.kind])}: this needs ${kindList(prm.kinds)}.`, name: true };
      }
      if (!objectFits(o, prm)) return { error: `${piece} doesn't have the behaviour ${BEHAVIOURS[prm.behaviour].name}. Under it, write: - behaviour ${BEHAVIOURS[prm.behaviour].name}`, name: true };
      return { value: piece };
    }
    case "variable":
      return scope.variables.includes(piece) ? { value: piece } : { error: `There's no variable called "${piece}".${notAnother(piece) || meant(piece, scope.variables)}`, name: true };
    case "list":
      return scope.lists.includes(piece) ? { value: piece } : { error: `There's no list called "${piece}".${notAnother(piece) || meant(piece, scope.lists)}`, name: true };
    case "table":
      return scope.tables.includes(piece) ? { value: piece } : { error: `There's no table called "${piece}".${notAnother(piece) || meant(piece, scope.tables)}`, name: true };
    case "instVar": {
      const t = objects.get(item.target);
      const vars = t?.vars || [];
      return vars.includes(piece) ? { value: piece } : { error: `${item.target} has no object variable called "${piece}".${meant(piece, vars)}`, name: true };
    }
    case "field": {
      const tableName = item.table;
      const fields = scope.tableFields[tableName] || [];
      return fields.includes(piece) ? { value: piece } : { error: `The table ${tableName} has no field called "${piece}".${meant(piece, fields)}`, name: true };
    }
    case "function": {
      const f = scope.functions.find((x) => x.name === piece);
      return f ? { value: piece } : { error: `There's no function called "${piece}".${meant(piece, scope.functions.map((x) => x.name))}`, name: true };
    }
    case "code":
      return scope.codes.includes(piece) ? { value: piece } : { error: `There's no code called "${piece}".${notAnother(piece) || meant(piece, scope.codes)}`, name: true };
    case "message": {
      const o = objects.get(item.target);
      const list = o?.[prm.list] || [];
      return !list.length || list.includes(piece) ? { value: piece } : { error: `${item.target} doesn't ${prm.list === "sends" ? "send" : "listen for"} "${piece}".${meant(piece, list)}`, name: true };
    }
    case "screen": {
      const s = scope.screens.find((x) => x.name === piece);
      return s ? { value: s.id } : { error: `There's no screen called "${piece}".${meant(piece, scope.screens.map((x) => x.name))}`, name: true };
    }
    case "key": {
      if (old) {
        const id3 = KEY_LABELS.get(piece.toLowerCase());
        if (id3) return { value: id3 };
      }
      if (/^any$/i.test(piece)) return { value: "any" };
      const id2 = KEY_IDS.get(piece.toLowerCase());
      return id2 ? { value: id2 } : { error: `"${piece}" isn't a key App Builder knows. Use a letter, a number, Space, Enter, Backspace, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight or Any.` };
    }
    case "operator":
      return { value: OPS[piece], oldOp: OLD_OPS.has(piece) };
    case "filterOp":
      return { value: /^contains\s*all$/i.test(piece) ? "containsAll" : /^contains$/i.test(piece) ? "contains" : OPS[piece] ?? "=" };
    case "onoff":
      return { value: wordKey(prm, piece) ?? (/^(true|on)$/i.test(piece) ? "on" : "off") };
    case "enable":
      return { value: /^(true|enable)$/i.test(piece) ? "enable" : "disable" };
    case "showhide":
      return { value: piece.toLowerCase() };
    case "posSize":
      return { value: { width: "w", height: "h", x: "x", y: "y", "x position": "x", "y position": "y" }[piece.toLowerCase()] };
    case "sortdir":
      return { value: /biggest|down/i.test(piece) ? "down" : "up" };
    case "picture":
      return { value: collectionName("Pictures", piece) ?? piece };
    // the 2.0.0 English: "to heart"
    case "sound":
      return { value: collectionName("Sounds", piece) ?? piece };
    case "fields":
    case "args": {
      const out = {};
      let body = piece.trim();
      if (old && (prm.type === "args" || prm.names)) body = body.replace(/^with\s+/i, "");
      if (body === "") return { value: out };
      const allowed = prm.names || (prm.type === "fields" ? scope.tableFields[item.table] || [] : scope.functions.find((f) => f.name === item.fn)?.params || []);
      for (const pair of splitTop(body, ",")) {
        const m = pair.match(/^\s*([A-Za-z_]\w*)\s*=(?!=)\s*(.*?)\s*$/);
        if (!m || m[2] === "") return { error: `Write each value as name = value, like ${allowed[0] ?? "name"} = 1` };
        if (!allowed.includes(m[1])) {
          return { error: prm.names ? `There's no setting called "${m[1]}" here. ${prm.names.length > 1 ? "The settings are" : "The one setting is"} ${prm.names.join(" and ")}.` : prm.type === "fields" ? `The table ${item.table} has no field called "${m[1]}".${meant(m[1], allowed)}` : `${item.fn} has no parameter called "${m[1]}".${meant(m[1], allowed)}`, name: true };
        }
        out[m[1]] = m[2];
      }
      return { value: out };
    }
    default:
      return { value: piece };
  }
}
var QUOTED = /* @__PURE__ */ new Set(["tag", "tables"]);
var needsQuotes = (entry, item, v) => entry.params.some((p) => p.type === "expr" && QUOTED.has(p.name) && item[p.name] === v) && /^[A-Za-z_]\w*(\s*,\s*[A-Za-z_]\w*)*$/.test(v.trim()) ? `Put quote marks round it: "${v.trim()}"` : "";
function valuesOf(entry, item) {
  const out = [];
  for (const p of entry.params) {
    if (p.type === "expr") out.push(item[p.name]);
    else if (p.type === "fields" || p.type === "args") out.push(...Object.values(item[p.name] || {}));
  }
  return out.filter((v) => String(v ?? "").trim() !== "");
}
var FIRST = /* @__PURE__ */ new Set(["object", "table", "function"]);
var byNeed = (params) => [...params.filter((p) => FIRST.has(p.type)), ...params.filter((p) => !FIRST.has(p.type))];
var inOrder2 = (entry, item) => Object.fromEntries([["type", item.type], ...entry.params.filter((p) => p.name in item).map((p) => [p.name, item[p.name]])]);
var firstName = (x) => x.t.entry.params.find((p) => ["object", "list", "table"].includes(p.type));
var thingIn = (x) => {
  const p = firstName(x);
  return p.type === "object" ? p.kinds?.length === 1 ? `the ${KIND_NAME[p.kinds[0]].toLowerCase()}` : "the object" : `the ${p.type}`;
};
var clashes = (a, b) => {
  const p = firstName(a), q2 = firstName(b);
  return !!p && !!q2 && p.type !== q2.type && a.item[p.name] === b.item[q2.name];
};
function matchLine(kind, line, names) {
  const plain3 = matchPlain(kind, line, names);
  if (kind !== "cond" || !plain3.error) return plain3;
  const text = line.trim(), late = text.match(/^(\S+)\s+not\s+(contains\s.+)$/i);
  if (late) return { error: `Put not in front of the condition: not ${late[1]} ${late[2]}` };
  const m = text.match(/^not(?:\s+|(?=\())(.+)$/i);
  if (!m) return plain3;
  if (/^\(.*\)$/.test(m[1])) return { error: "Leave the brackets out: not goes in front of one condition, like not score > 3. For more than one, put not in front of each." };
  const r = matchPlain(kind, m[1], names);
  if (r.error) return r;
  if (!canBeNot(r.entry)) return { error: `not goes in front of a plain condition, and ${m[1]} isn't one: it says when or how often the event runs.` };
  return { ...r, item: { ...r.item, not: true } };
}
var wordKey = (prm, piece) => Object.keys(prm.words || {}).find((k) => prm.words[k] === piece.trim().toLowerCase());
function matchPlain(kind, line, names) {
  const text = line.trim();
  const tried = [];
  for (const t of templates(kind)) {
    for (const pieces2 of fits(t.parts, text, (type, piece) => {
      const prm = t.entry.params.find((p) => p.name === type);
      return prm?.words && t.old && !t.was ? !!wordKey(prm, piece) : shape(prm?.type, piece, t.old && !t.was, t.was);
    })) {
      const item2 = { type: t.type };
      let problem = null, nameProblems = 0, oldOp = false;
      if (t.type === "setEnabled" && names.objects.get(pieces2.target)?.vars?.includes("enabled")) continue;
      for (const prm of byNeed(t.entry.params)) {
        const r = readPiece(prm, pieces2[prm.name] ?? "", item2, names, { old: t.old });
        if (r.error) {
          problem ||= r.error;
          if (r.name) nameProblems++;
          else nameProblems += 10;
          continue;
        }
        if (r.oldOp) oldOp = true;
        item2[prm.name] = r.value;
      }
      if (!problem) for (const v of valuesOf(t.entry, item2)) {
        const msg = check(v, names.exprScope);
        if (msg) {
          problem = needsQuotes(t.entry, item2, v) || msg;
          nameProblems++;
          break;
        }
      }
      tried.push({ t, item: item2, problem, nameProblems, oldOp });
    }
  }
  if (!tried.length) return { error: kind === "cond" ? `I can't read this as a condition.` : `I can't read this as an action.` };
  tried.sort((a, b) => a.nameProblems - b.nameProblems || a.t.old - b.t.old || b.t.size - a.t.size || a.t.order - b.t.order);
  const best = tried[0];
  if (best.problem) return { error: best.problem };
  const other = tried.find((x) => !x.problem && x.t.old === best.t.old && clashes(x, best));
  if (other) return { error: `This could mean ${thingIn(best)} or ${thingIn(other)} called ${best.item[firstName(best)?.name]}. Give one of them another name.` };
  const item = itemNow(inOrder2(best.t.entry, best.item));
  return { item, old: best.t.old, oldOp: best.oldOp, entry: entryFor(kind, item.type) };
}
var KIND_WORDS = Object.values(COMPONENTS).map((c) => [c.label.toLowerCase(), c.id]).sort((a, b) => b[0].length - a[0].length);

// src/edu/behaviour-tests.js
var FRAME = 1e3 / 60;
var MAX_WAIT = 120;
var name = (s) => String(s).trim();
var STEP_FORMS = [
  [/^click (\w+) row (\d+)$/i, (m) => ({ op: "row", target: m[1], index: +m[2] })],
  [/^click (\w+) copy (\d+)$/i, (m) => ({ op: "click", target: m[1], times: 1, copy: +m[2] })],
  [/^click (\w+) (\d+) times?$/i, (m) => ({ op: "click", target: m[1], times: +m[2] })],
  [/^drag (\w+)(?: copy (\d+))? to (\w+)(?: copy (\d+))?$/i, (m) => ({ op: "drag", target: m[1], copy: +(m[2] || 0), to: m[3], toCopy: +(m[4] || 0) })],
  [/^click (\w+)$/i, (m) => ({ op: "click", target: m[1], times: 1 })],
  [/^type "(.*)" in(?:to)? (\w+)$/i, (m) => ({ op: "type", target: m[2], value: m[1] })],
  [/^switch (\w+) (on|off)$/i, (m) => ({ op: "switch", target: m[1], value: m[2].toLowerCase() === "on" })],
  [/^choose "(.*)" in (\w+)$/i, (m) => ({ op: "choose", target: m[2], value: m[1] })],
  [/^(un)?tick "(.*)" in (\w+)$/i, (m) => ({ op: "tick", target: m[3], value: { option: m[2], on: !m[1] } })],
  [/^wait (\d+(?:\.\d+)?) seconds?$/i, (m) => ({ op: "wait", seconds: Math.min(+m[1], MAX_WAIT) })],
  [/^close and reopen the app$/i, () => ({ op: "reopen" })],
  [/^press (?:the )?(?:key )?(\S+)(?: key)?$/i, (m) => ({ op: "press", key: m[1] === "space" || m[1] === "Space" ? " " : m[1] })],
  [/^do:\s*(.+)$/i, (m) => ({ op: "do", action: m[1].trim() })],
  [/^(\w+) sends (\w+)(?: =)? (.+)$/i, (m) => ({ op: "sends", target: m[1], name: m[2], value: /^-?\d+(\.\d+)?$/.test(m[3].trim()) ? +m[3] : m[3].trim().replace(/^"(.*)"$/, "$1") })]
];
var EXPECT_FORMS = [
  [/^the screen shows "(.*)"$/i, (m) => ({ kind: "shows", value: m[1] })],
  [/^the screen (?:doesn't|does not) show "(.*)"$/i, (m) => ({ kind: "hides", value: m[1] })],
  [/^(\w+) played (\d+) times?$/i, (m) => ({ kind: "played", target: m[1], count: +m[2] })],
  [/^(\w+) is (not )?playing$/i, (m) => ({ kind: "playing", target: m[1], value: !m[2] })],
  [/^the screen is (\w+)$/i, (m) => ({ kind: "screen", value: m[1] })],
  [/^(\w+) shows "(.*)"$/i, (m) => ({ kind: "objshows", target: m[1], value: m[2] })],
  // TotalText shows "25 minutes"
  [/^(\w+) (?:doesn't|does not) show "(.*)"$/i, (m) => ({ kind: "objhides", target: m[1], value: m[2] })],
  [/^(\w+) has (\d+) cop(?:y|ies)$/i, (m) => ({ kind: "copies", target: m[1], count: +m[2] })],
  [/^the background is (dark|light)$/i, (m) => ({ kind: "background", value: m[1].toLowerCase() })]
];
function parseLine(forms, text) {
  for (const [re, make] of forms) {
    const m = text.match(re);
    if (m) return { text, ...make(m) };
  }
  return null;
}
var readStep = (text) => parseLine(STEP_FORMS, name(text));
var readExpect = (text) => parseLine(EXPECT_FORMS, name(text)) || { text: name(text), kind: "expr", src: name(text) };
var cells = (l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
function parseTests(text) {
  const raw = [], errors = [];
  let cur = null, part = null;
  String(text || "").replace(/\r\n/g, "\n").split("\n").forEach((rawLine, i) => {
    const l = rawLine.trim();
    const line = i + 1;
    if (!l) return;
    let m;
    if ((m = l.match(/^(?:#\s*)?Test:?\s+(.+)$/i)) && !/^Test data:?$/i.test(l) && !l.startsWith("-")) {
      cur = { name: name(m[1]), line, steps: [], expect: [], data: null, notes: [] };
      raw.push(cur);
      part = "steps";
      return;
    }
    if (m = l.match(/^(?:##\s*)?(Steps|Expect|Test data):?$/i)) {
      part = m[1].toLowerCase();
      if (!cur) errors.push({ line, message: `"${l}" comes before any Test: line` });
      else if (part === "test data") cur.data = { line, columns: null, rows: [] };
      return;
    }
    if (part === "test data" && cur && l.startsWith("|")) {
      if (/^\|[\s:|-]+\|?$/.test(l)) return;
      const c = cells(l);
      if (!cur.data.columns) cur.data.columns = c;
      else if (c.length !== cur.data.columns.length) errors.push({ line, message: `This row has ${c.length} values, but the table has ${cur.data.columns.length} columns (${cur.data.columns.join(", ")})` });
      else cur.data.rows.push({ line, values: Object.fromEntries(cur.data.columns.map((k, n) => [k, c[n]])) });
      return;
    }
    if (!l.startsWith("- ") && cur && part === "steps" && !cur.steps.length) {
      cur.notes.push(l);
      return;
    }
    if (!l.startsWith("- ")) {
      errors.push({ line, message: cur ? `I don't understand "${l}". Words go straight under the Test: line; after that, lines start with "- ", Expect:, Test data: or "|"` : `"${l}" comes before any Test: line` });
      return;
    }
    if (!cur) {
      errors.push({ line, message: `"${l}" comes before any Test: line` });
      return;
    }
    if (part === "test data") {
      errors.push({ line, message: "Test data is a table: a line of column names like | minutes | total |, then one line per row" });
      return;
    }
    (part === "steps" ? cur.steps : cur.expect).push({ line, body: l.slice(2).trim() });
  });
  const tests = [], sketches = [];
  for (const t of raw) {
    if (!t.steps.length && !t.expect.length && !t.data) {
      sketches.push({ name: t.name, notes: t.notes, line: t.line });
      continue;
    }
    if (!t.expect.length) errors.push({ line: t.line, message: `Test "${t.name}" has no Expect lines` });
    const rows = t.data?.rows.length ? t.data.rows : [null];
    if (t.data && !t.data.rows.length) errors.push({ line: t.data.line, message: `Test "${t.name}" has a Test data table with no rows` });
    rows.forEach((row, n) => {
      const fill = (body, line) => body.replace(/\{(\w+)\}/g, (all2, k) => {
        if (row && k in row.values) return row.values[k];
        if (n === 0) errors.push({ line, message: row ? `There's no column "${k}" in the test data (${t.data.columns.join(", ")})` : `{${k}} needs a Test data table with a "${k}" column` });
        return all2;
      });
      const test = { name: row ? `${t.name} (${Object.entries(row.values).map(([k, v]) => `${k} ${v}`).join(", ")})` : t.name, steps: [], expect: [], notes: t.notes };
      if (row) Object.assign(test, { group: t.name, row: row.values, columns: t.data.columns });
      for (const s of t.steps) {
        const body = fill(s.body, s.line);
        const st = parseLine(STEP_FORMS, body);
        if (st) test.steps.push({ ...st, given: s.body });
        else if (n === 0) errors.push({ line: s.line, message: `Unknown step "${body}". Steps: Click X, Click X 3 times, Click X row 0, Click X copy 0, Type "\u2026" in X, Switch X on, Choose "\u2026" in X, Tick "\u2026" in X, Wait 2 seconds, Press Space, Close and reopen the app, Do: <action>, Sim sends period 2.01` });
      }
      for (const e of t.expect) {
        const body = fill(e.body, e.line);
        test.expect.push({ ...parseLine(EXPECT_FORMS, body) || { text: body, kind: "expr", src: body }, given: e.body });
      }
      tests.push(test);
    });
  }
  return { tests, errors, sketches };
}
function eventLabels(project, roots = /* @__PURE__ */ new Map()) {
  const labels = /* @__PURE__ */ new Map();
  const screens = project.screens || [];
  const walk = (evs, path) => {
    let prev = null;
    for (const ev of evs || []) {
      if (ev.comment != null) continue;
      const conds = joinWhens(ev, (ev.conds || []).map((c) => "when " + itemText("cond", c, screens)));
      const otherwise = prev ? `else (not ${prev})` : "else";
      const here = [...ev.else ? [otherwise] : [], ...conds ? [conds] : []].join(" and ") || "always";
      if (!ev.else) prev = conds || "always";
      const p = [...path, here];
      labels.set(ev.id, p.join(" > "));
      if (root !== null) roots.set(ev.id, root ?? ev.id);
      const was = root;
      if (root === void 0) root = ev.id;
      walk(ev.children, p);
      root = was;
    }
  };
  let root;
  walk(allScreensEvents(project), []);
  root = null;
  for (const f of functionsOf(project)) walk(f.events, [`function ${f.name}`]);
  root = void 0;
  for (const s of screens) walk(s.events, []);
  return labels;
}
var show = (v) => Array.isArray(v) ? `${v.length} ${v.length === 1 ? "item" : "items"}` : typeof v === "string" ? JSON.stringify(v) : v === void 0 ? "nothing" : JSON.stringify(v);
var same2 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function changes(before, after) {
  const out = [];
  for (const [k, b] of Object.entries(after)) {
    const a = before[k];
    if (same2(a, b)) continue;
    if (Array.isArray(b) && Array.isArray(a) && b.length !== a.length) {
      const d = b.length - a.length;
      out.push(`${k}: ${d > 0 ? `${d} added` : b.length ? `${-d} removed` : "emptied"} (${show(a)} \u2192 ${show(b)})`);
    } else if (Array.isArray(b) && Array.isArray(a)) out.push(`${k}: ${b.length === 1 ? "its item" : `its ${b.length} items`} changed`);
    else out.push(`${k}: ${show(a)} \u2192 ${show(b)}`);
  }
  return out;
}
var texts = (rt) => Object.fromEntries(rt.allInstances.filter((i) => typeof i.props?.text === "string" && i.kind !== "input").map((i) => [`${i.object}${rt.instancesOf(i.object).length > 1 ? "#" + i.id : ""} text`, i.props.text]));
var visibleTexts = (rt) => {
  const seen = rt.allInstances.filter((i) => rt.isEffectivelyVisible(i));
  return [...seen.filter((i) => i.kind !== "input" && typeof i.props?.text === "string").map((i) => i.props.text), ...seen.map((i) => i.problem).filter(Boolean)];
};
function seeded(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function offers(rt, inst, s) {
  const want = s.op === "tick" ? s.value.option : s.value;
  const names = (t) => String(t || "").split(",").map((x) => x.trim()).filter(Boolean);
  const has = !["choose", "tick"].includes(s.op) ? null : inst.kind === "dropdown" || inst.kind === "ticklist" ? rt.optionsOf(inst) : inst.kind === "tabs" ? names(inst.props.tabs) : inst.kind === "menu" ? menuScreens(rt.project, inst.props).map((x) => x.name) : null;
  if (has && !has.map(String).includes(String(want))) throw new Error(`${s.target} has no "${want}". It has: ${has.join(", ") || "nothing yet"}`);
  if (s.op === "row") {
    const n = rt.viewItems(inst)?.length ?? 0;
    if (s.index >= n) throw new Error(`${s.target} has no row ${s.index}. ${n ? `Its rows are 0 to ${n - 1}` : "It has no rows yet"}`);
  }
}
var TooLong = class extends Error {
};
var deepest = (list) => list.filter((l) => !list.some((o) => o !== l && o.startsWith(l + " > ")));
function runTest(project, test, { budgetMs = 2e3, seed = 1, inspect = null } = {}) {
  const roots = /* @__PURE__ */ new Map();
  const labels = eventLabels(project, roots);
  const flow = /* @__PURE__ */ new Map();
  let rec = false, cur = null, buf = null, via = null;
  let stepWrites = null;
  const proc = (id2) => {
    if (!flow.has(id2)) flow.set(id2, { id: id2, label: labels.get(id2), from: /* @__PURE__ */ new Set(), reads: /* @__PURE__ */ new Set(), writes: /* @__PURE__ */ new Set() });
    return flow.get(id2);
  };
  const key = (o, p) => p ? `${o}.${p}` : o;
  const trace = {
    onEventCheck: (id2) => {
      if (rec && roots.get(id2) === id2) buf = /* @__PURE__ */ new Set();
    },
    // a top-level event's conditions are read before it runs
    onEventRan: (id2) => {
      if (!rec || roots.get(id2) !== id2) return;
      cur = proc(id2);
      for (const r of buf || []) cur.reads.add(r);
      buf = null;
      if (via) cur.from.add(`${via.op}:${via.target ?? ""}`);
    },
    onRead: (o, p) => {
      if (rec) (buf || cur?.reads)?.add(key(o, p));
    },
    onWrite: (o, p) => {
      if (rec) cur?.writes.add(key(o, p));
      if (via && p === "text") stepWrites?.add(o);
    }
  };
  const recording = (fn, step = null) => {
    rec = true;
    cur = null;
    buf = null;
    via = step;
    try {
      return fn();
    } finally {
      rec = false;
      cur = null;
      buf = null;
      via = null;
    }
  };
  const saved = /* @__PURE__ */ new Map();
  const store = { load: (k) => saved.has(k) ? structuredClone(saved.get(k)) : void 0, save: (k, v) => v === void 0 ? saved.delete(k) : saved.set(k, structuredClone(v)) };
  const plays = {};
  let sink = null;
  const t0 = Date.now();
  const noop = () => {
  };
  const make = () => {
    const rt2 = new Runtime(structuredClone(project), {
      store,
      random: seeded(seed),
      clock: () => new Date(2027, 1, 1, 9, 0, 0),
      hooks: {
        ...trace,
        onEventRan: (id2) => {
          sink?.push(id2);
          trace.onEventRan(id2);
        },
        synth: noop,
        sendToEmbed: noop,
        toast: noop,
        dialog: noop,
        download: noop,
        openLink: noop,
        classify: noop,
        runCode: ({ name: name2 }) => rt2.reportError(null, `Tests can't run code, so ${name2} never finishes here. Use Try it beside the code`)
      }
    });
    const media = rt2.media.bind(rt2);
    rt2.media = (inst, op) => {
      if (op === "play") {
        plays[inst.object] = (plays[inst.object] || 0) + 1;
        if (rec) cur?.writes.add(key(inst.object, "play"));
      }
      return media(inst, op);
    };
    return rt2;
  };
  const frame = (rt2, ms2 = FRAME) => {
    if (Date.now() - t0 > budgetMs) throw new TooLong();
    const got = [], was = sink;
    sink = got;
    try {
      recording(() => {
        if (rt2.hasTimers) rt2.advance(ms2);
        if (rt2.needsTick) rt2.tick();
      });
    } finally {
      sink = was;
    }
    return got;
  };
  const result = { name: test.name, group: test.group ?? test.name, row: test.row ?? null, columns: test.columns ?? null, pass: false, steps: [], expect: [], error: null, flow: [] };
  let rt;
  try {
    rt = make();
    recording(() => rt.start());
    let last = frame(rt);
    for (const s of test.steps) {
      const before = { ...rt.watch().vars, ...texts(rt) };
      const playsBefore = { ...plays };
      stepWrites = /* @__PURE__ */ new Set();
      const screen = rt.screen?.name;
      const errs = rt.errors.length;
      const quiet = new Set(last), acted = [], framed = [];
      const act = (fn, user = true) => {
        sink = acted;
        try {
          if (user) recording(fn, s);
          else fn();
        } finally {
          sink = null;
        }
        last = frame(rt);
        framed.push(...last);
      };
      let error = null;
      const one = () => {
        const all2 = rt.instancesOf(s.target);
        if (!all2.length) throw new Error(`There's no ${s.target} on the ${rt.screen?.name} screen`);
        const inst = all2[s.copy || 0];
        if (!inst) throw new Error(`There are only ${all2.length} copies of ${s.target}`);
        if (!rt.isEffectivelyVisible(inst)) throw new Error(`${s.target} is hidden, so it can't be used`);
        if (inst.props.disabled) throw new Error(`${s.target} is turned off, so it can't be used`);
        if (s.strict) offers(rt, inst, s);
        return inst;
      };
      try {
        if (s.op === "click") for (let n = 0; n < s.times; n++) act(() => rt.click(one().id));
        else if (s.op === "drag") {
          const inst = one(), to = rt.instancesOf(s.to)[s.toCopy];
          if (!rt.dragMode(inst)) throw new Error(`${s.target} can't be dragged: give it the Draggable behaviour`);
          if (!to) throw new Error(`There's no ${s.to}${s.toCopy ? ` copy ${s.toCopy}` : ""} on the ${rt.screen?.name} screen`);
          if (!rt.dropTargets(inst.id).includes(to)) throw new Error(`${s.target} can't be dropped on ${s.to}`);
          act(() => rt.dropOnto(inst.id, to.id));
        } else if (s.op === "point") {
          const inst = rt.instancesOf(s.target)[s.copy || 0];
          if (!inst) throw new Error(`There's no ${s.target} on the ${rt.screen?.name} screen`);
          if (!rt.isEffectivelyVisible(inst)) throw new Error(`${s.target} is hidden, so nobody can see it`);
        } else if (s.op === "row") act(() => rt.itemClick(one().id, s.index));
        else if (s.op === "type") act(() => rt.typeInto(one().id, s.value));
        else if (s.op === "switch" || s.op === "choose" || s.op === "tick") act(() => rt.userChange(one().id, s.value));
        else if (s.op === "wait") for (let n = Math.round(s.seconds * 60); n > 0; n--) {
          last = frame(rt);
          framed.push(...last);
        }
        else if (s.op === "sends") {
          const inst = one();
          act(() => rt.embedMessage(inst.id, s.name, s.value));
        } else if (s.op === "press") act(() => {
          rt.key(s.key, true);
          rt.key(s.key, false);
        });
        else if (s.op === "reopen") {
          rt = make();
          recording(() => rt.start());
          last = frame(rt);
        } else if (s.op === "do") {
          const r = matchLine("act", s.action, nameKinds(project, { screen: rt.screen }));
          if (r.error) throw new Error(`I can't read "${s.action}": ${r.error}`);
          act(() => ACTIONS[r.item.type].run(rt, { picked: /* @__PURE__ */ new Map(), loop: [], clicked: null, fn: null }, r.item), false);
        }
      } catch (e) {
        if (e instanceof TooLong) throw e;
        error = e.message;
      }
      const after = { ...rt.watch().vars, ...texts(rt) };
      const appErrors = rt.errors.slice(errs).map((e) => e.message);
      const vars = new Set(Object.keys(rt.watch().vars));
      const diff = Object.keys(after).filter((k) => !same2(before[k], after[k])).map((k) => ({ name: k, from: before[k], to: after[k] }));
      const played = Object.keys(plays).filter((k) => plays[k] > (playsBefore[k] || 0));
      const shownNow = diff.filter((d) => !vars.has(d.name)).map((d) => ({ ...d, name: d.name.replace(/ text$/, "") }));
      for (const o of stepWrites) if (!shownNow.some((d) => d.name === o)) {
        const t = rt.instancesOf(o)[0]?.props?.text;
        if (typeof t === "string") shownNow.push({ name: o, from: t, to: t });
      }
      stepWrites = null;
      result.steps.push({
        given: s.given ?? s.text,
        data: diff.filter((d) => vars.has(d.name)),
        shown: shownNow,
        played,
        text: s.text,
        op: s.op,
        screen,
        goes: rt.screen?.name !== screen ? rt.screen?.name : null,
        ran: deepest([...new Set([...acted, ...framed.filter((id2) => !quiet.has(id2))].map((id2) => labels.get(id2)).filter(Boolean))]),
        changes: changes(before, after),
        error: error || (appErrors.length ? appErrors.join("; ") : null)
      });
      if (error) break;
    }
    if (inspect) inspect(rt, plays);
    result.expect = test.expect.map((e) => check2(rt, e, plays));
  } catch (e) {
    result.error = e instanceof TooLong ? "This took too long to run. Is something waiting or looping a lot?" : e.message;
  }
  result.pass = !result.error && result.steps.every((s) => !s.error) && result.expect.length > 0 && result.expect.every((x) => x.pass);
  result.flow = [...flow.values()].map((f) => ({ ...f, from: [...f.from], reads: [...f.reads], writes: [...f.writes] }));
  return result;
}
var DARK_NAMES = new Set("black navy darkblue midnightblue darkgreen maroon darkred indigo purple dimgray dimgrey slategray slategrey rebeccapurple darkviolet teal olive brown firebrick sienna forestgreen seagreen royalblue steelblue crimson darkslategray darkslategrey darkolivegreen".split(" "));
function isDark(c) {
  const s = String(c).trim().toLowerCase().replace(/\s+/g, "");
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b < 128;
  }
  return DARK_NAMES.has(s);
}
var CMP2 = /^(.+?)\s*(==|!=|<=|>=|<|>|=)\s*(.+)$/;
function check2(rt, e, plays) {
  const ctx = { picked: /* @__PURE__ */ new Map(), loop: [], clicked: null, fn: null };
  try {
    if (e.kind === "shows" || e.kind === "hides") {
      const hit = visibleTexts(rt).find((t) => t.includes(e.value));
      const found = hit !== void 0;
      const pass2 = e.kind === "shows" ? found : !found;
      return { text: e.text, pass: pass2, actual: hit ?? null, message: pass2 ? "" : e.kind === "shows" ? `Nothing on the screen shows "${e.value}"` : `The screen still shows "${e.value}"` };
    }
    if (e.kind === "objshows" || e.kind === "objhides") {
      const insts = rt.instancesOf(e.target);
      if (!insts.length) return { text: e.text, pass: false, actual: null, message: `There's no ${e.target} on this screen` };
      const seen = insts.filter((i) => rt.isEffectivelyVisible(i) && typeof i.props?.text === "string").flatMap((i) => i.problem ? [i.props.text, i.problem] : [i.props.text]);
      const found = seen.some((t) => t.includes(e.value));
      const pass2 = e.kind === "objshows" ? found : !found;
      const now = seen.length ? seen.map((t) => JSON.stringify(t)).join(", ") : "nothing (hidden)";
      return { text: e.text, pass: pass2, actual: seen[0] ?? null, message: pass2 ? "" : e.kind === "objshows" ? `${e.target} shows ${now} (should show "${e.value}")` : `${e.target} still shows "${e.value}"` };
    }
    if (e.kind === "copies") {
      const n = rt.instancesOf(e.target).length;
      return { text: e.text, pass: n === e.count, actual: n, message: n === e.count ? "" : `${e.target} has ${n} ${n === 1 ? "copy" : "copies"} (should be ${e.count})` };
    }
    if (e.kind === "screen") {
      const now = rt.screen?.name;
      return { text: e.text, pass: now === e.value, actual: now, message: now === e.value ? "" : `The app is on the ${now} screen (should be ${e.value})` };
    }
    if (e.kind === "background") {
      const dark = rt.background ? isDark(rt.background) : false;
      const pass2 = e.value === "dark" === dark;
      return { text: e.text, pass: pass2, actual: rt.background, message: pass2 ? "" : `The background is ${dark ? "dark" : "light"} (should be ${e.value})` };
    }
    if (e.kind === "played") {
      const n = plays[e.target] || 0;
      return { text: e.text, pass: n === e.count, actual: n, message: n === e.count ? "" : `${e.target} played ${n} ${n === 1 ? "time" : "times"} (should be ${e.count})` };
    }
    if (e.kind === "playing") {
      const inst = rt.instancesOf(e.target)[0];
      if (!inst) return { text: e.text, pass: false, actual: null, message: `There's no ${e.target}` };
      const on = !!inst.props.playing;
      return { text: e.text, pass: on === e.value, actual: on, message: on === e.value ? "" : `${e.target} is ${on ? "still playing" : "not playing"}` };
    }
    const pass = rt.evalExpr(`if(${e.src}, 1, 0)`, ctx) === 1;
    const m = e.src.match(CMP2);
    if (pass) {
      let actual = true;
      try {
        if (m) actual = rt.evalExpr(m[1], ctx);
      } catch {
      }
      return { text: e.text, pass, actual, message: "" };
    }
    if (!m) return { text: e.text, pass, actual: false, message: `This isn't true yet: ${e.src}` };
    const left = rt.evalExpr(m[1], ctx);
    const want = m[2] === "==" || m[2] === "=" ? show(rt.evalExpr(m[3], ctx)) : m[2] === "!=" ? `anything but ${show(rt.evalExpr(m[3], ctx))}` : `${m[2]} ${m[3].trim()}`;
    return { text: e.text, pass, actual: left, message: `${m[1].trim()} is ${show(left)} (should be ${want})` };
  } catch (err) {
    return { text: e.text, pass: false, actual: null, message: err.message };
  }
}
var runTests = (project, tests, opts) => tests.map((t) => runTest(project, t, opts));
var allPass = (results) => results.length > 0 && results.every((r) => r.pass);
function explain(result) {
  const lines2 = [];
  if (result.error) return [result.error];
  for (const s of result.steps) {
    if (s.error) {
      lines2.push(`${s.text}: ${s.error}`);
      continue;
    }
    if (s.op === "do") {
      lines2.push(`First the test changed the data: ${s.text.replace(/^do:\s*/i, "")}${s.changes.length ? ` (${s.changes.join(", ")})` : ""}`);
      continue;
    }
    if (s.op === "wait" || s.op === "reopen") {
      if (s.changes.length) lines2.push(`${s.text}: ${s.changes.join(", ")}`);
      continue;
    }
    if (s.op === "type" && !s.ran.length && !s.changes.length) continue;
    const where = s.ran.length ? `ran ${s.ran.map((r) => `"${r}"`).join(", ")}` : "no event ran";
    lines2.push(`${s.text}: ${where}${s.changes.length ? `. Changed ${s.changes.join(", ")}` : ". Nothing changed"}${s.goes ? `. Went to ${s.goes}` : ""}`);
  }
  for (const x of result.expect) if (!x.pass) lines2.push(x.message);
  return lines2;
}
var TEST_RE = /^```test[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;
var stripTests = (text) => String(text).replace(/^```test[ \t]*\n[\s\S]*?\n```[ \t]*$\n?/gm, "");
function lessonTests(raw) {
  raw = String(raw).replace(/\r\n/g, "\n");
  const fm = raw.match(/^---\n[\s\S]*?\n---\n?/);
  const rest = (fm ? raw.slice(fm[0].length) : raw).replace(/^```code[ \t]+[\w.\-/]+#[\w-]+[ \t]*\n[\s\S]*?\n```[ \t]*$\n?/gm, "").replace(/^```teacher[ \t]*\n[\s\S]*?\n```[ \t]*$\n?/gm, "");
  const out = [];
  let sec2 = 0;
  for (const chunk of rest.split(/^## /m).slice(1)) {
    sec2++;
    const body = chunk.replace(/```step[ \t]*\n[\s\S]*?\n```[ \t]*\n?/, "");
    const parts = body.split(/^### /m);
    const lead = parts.shift();
    const add = (key, text) => {
      const blocks = [...text.matchAll(TEST_RE)].map((m) => m[1]);
      if (!blocks.length) return;
      const parsed = blocks.map(parseTests);
      out.push({ key, tests: parsed.flatMap((p) => p.tests), errors: parsed.flatMap((p) => p.errors) });
    };
    if (parts.length >= 2) {
      add(`step-${sec2}#t1`, lead + parts[0]);
      parts.slice(1).forEach((p, n) => add(`step-${sec2}#t${n + 2}`, p));
    } else add(`step-${sec2}`, body);
  }
  return out;
}
function checkText(project) {
  const text = sheetText(project);
  const own = String(project?.tests || "");
  if (!own.trim()) return text;
  const { tests, sketches } = parseTests(own);
  const { tests: _t, ...app } = project;
  let results = [];
  try {
    results = runTests(app, tests);
  } catch {
    results = tests.map((t) => ({ name: t.name, pass: false }));
  }
  const lines2 = [...results.map((r) => `test: ${r.name} (${r.pass ? "passes" : "fails"})`), ...sketches.map((k) => `test: ${k.name} (planned)`)];
  return lines2.length ? text + "\n" + lines2.join("\n") : text;
}
export {
  allPass,
  checkText,
  eventLabels,
  explain,
  isDark,
  lessonTests,
  parseTests,
  readExpect,
  readStep,
  runTest,
  runTests,
  show,
  stripTests
};
