// Bundled from edu-matthew-pham/waypoints-tools app-builder/src/edu/behaviour-tests.js @ f4f2e41 (App Builder 2.29.0): behaviour tests for App Builder steps, and checkText (sheet text + the student's own tests), run by tools/check-appbuilder.mjs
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
  const same2 = list.filter((c) => c.toLowerCase() === want.toLowerCase());
  if (same2.length === 1) return same2[0];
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
    const two = src.slice(i, i + 2);
    if (["==", "!=", "<=", ">="].includes(two)) {
      toks.push({ t: "cmp", v: two });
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
    const l = concat();
    if (peek()?.t !== "cmp") throw new ExprError('if() needs a test first, like  if(score \u2265 10, "Win", "Keep going")');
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
var EACH = { max: ["biggest", "(lives - 1, 0)"], min: ["smallest", "(score, 100)"], average: ["average", null] };
function numbersOf(fn, args, name2) {
  const [list, field] = args, [what, two] = EACH[fn], called = name2 || "The list";
  const forms = `${fn}(scores), or a table and a field: ${fn}(trials, "time")`;
  if (!Array.isArray(list)) {
    if (two && args.length > 1) return args.map((v) => needNum(v));
    throw new ExprError(`${fn}() needs a list, like ${forms}${two ? `. Or numbers to choose from: ${fn}${two}` : ""}`);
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
var NEW_NAMES = /* @__PURE__ */ new Set(["average"]);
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
var FUNCTION_NAMES = () => [...Object.keys(FUNCS), "round", "min", "max", "random", "sum", "average", "today", "time", "minutesBetween", "daysAgo", "weekday", "if"];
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
  advance(ms) {
    if (!this.screen || this.busy || !this.hasTimers) return;
    this.time += ms;
    this.clockMoved(ms);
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
  clockMoved(ms) {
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
      const { id, vars: initial, ...props } = structuredClone(original);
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
    for (const id of victimIds) {
      this.byId.delete(id);
      this.dropped(id);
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
    const id = this.pendingScreen;
    this.pendingScreen = null;
    this.#load(id);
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
      if (entry.loop === "each") {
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
      return items.map((item, i) => ({ index: i, item, kind }));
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

// src/core/media.js
var REF_RE = /^media:[0-9a-f]{8}(#t=\d+(\.\d+)?,\d+(\.\d+)?)?$/;
var isRef = (v) => typeof v === "string" && REF_RE.test(v);
var refFile = (ref) => ref.slice(0, 14);
var sec = (n) => String(Math.round(n * 10) / 10);
var withRange = (ref, start, end, length) => start > 0.05 || end < length - 0.05 ? `${refFile(ref)}#t=${sec(start)},${sec(end)}` : refFile(ref);
var isDataUrl = (v) => typeof v === "string" && v.startsWith("data:");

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
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of all) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

// src/core/export.js
var utf82 = (s) => new TextEncoder().encode(s);
var cellStr = (v) => Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v);
function tableToCsv(fields, rows) {
  const esc = (v) => {
    const s = cellStr(v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [fields.map(esc).join(",")];
  for (const r of rows || []) lines.push(fields.map((f) => esc(r && typeof r === "object" ? r[f] : "")).join(","));
  return lines.join("\r\n") + "\r\n";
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
  const esc = (v) => xmlEsc(cellStr(v));
  const head = fields.map((f) => `<th>${esc(f)}</th>`).join("");
  const body = (rows || []).length ? rows.map((r) => `<tr>${fields.map((f) => `<td>${esc(r && typeof r === "object" ? r[f] : "")}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${Math.max(1, fields.length)}" class="empty">No rows</td></tr>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:system-ui,sans-serif;margin:24px;color:#1c2333}h1{font-size:18px;margin:0 0 12px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #d0d5dd;padding:7px 10px;text-align:left}th{background:#f2f4f7;font-weight:700}.empty{text-align:center;color:#667085}@media print{body{margin:0}}</style></head><body><h1>${esc(title)}</h1><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`;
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
var storedProp = (kind, name2) => (READABLE_PROPS[kind] || PLACE)[name2] ?? name2;
var readableProps = (kind) => Object.keys(READABLE_PROPS[kind] || PLACE);
var isContainerKind = (kind) => kind === "container" || kind === "tabs";
var tabNames = (tabs) => String(tabs ?? "").split(",").map((s) => s.trim()).filter(Boolean);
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
var behaviourOf = (obj2, id) => (obj2?.behaviours || []).find((b) => b.id === id) || null;
var behaviourNames = (obj2) => (obj2?.behaviours || []).map((b) => BEHAVIOURS[b.id]?.name).filter(Boolean);
var BEHAVIOUR_VALUES = Object.fromEntries(BEHAVIOUR_LIST.map((b) => [b.name, b.gives]));
var startValues = (b) => ({ enabled: true, ...BEHAVIOURS[b.id]?.starts?.(b) });
function behaviourText(b) {
  const def = BEHAVIOURS[b.id];
  const words = def.settings.filter((s) => !s.when || s.when(b)).map((s) => {
    const v = b[s.name];
    return `${s.name}: ${s.type === "target" ? v || s.empty[0] : s.type === "yesno" ? v ? "yes" : "no" : JSON.stringify(v)}`;
  });
  return [`behaviour ${def.name}`, ...words].join("; ");
}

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
function wordsFor(id, names = {}) {
  const { text, label, was } = DICTIONARY[id];
  const mine = (s) => s.replace(/\{(\w+)\}/g, (m, slot) => `{${names[slot] ?? slot}}`);
  return { means: id, text: mine(text), label: mine(label), ...was ? { was: was.map(mine) } : {} };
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
var clickedDefault = (name2, field, fallback) => ({ ...expr(name2, `LIST.clickedItem.${field}`), fallback });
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
  return (credits ? LINE : 0) + (keys ? LINE : 0);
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
  synth: {
    id: "synth",
    name: "Synth & Drums",
    summary: "Play musical notes (by MIDI number) and electronic drums using Web Audio.",
    kinds: [],
    cond: [],
    act: ["playNote", "stopNote", "playDrum", "setSynthWave"],
    globals: []
  },
  midi: {
    id: "midi",
    name: "Web MIDI",
    summary: "Connect a USB MIDI keyboard or Raspberry Pi Pico instrument (Chrome or Edge).",
    kinds: [],
    cond: ["onMidiNote", "onMidiNoteOff", "onMidiCC"],
    act: [],
    globals: ["MIDI"]
  },
  instruments: {
    id: "instruments",
    name: "MIDI Instruments",
    summary: "Play General MIDI instruments and switch between acoustic and electronic drums.",
    kinds: [],
    cond: [],
    act: ["playInstrument", "playMidiDrum"],
    globals: []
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
    summary: "Download tables as CSV or Excel (.xlsx), print tables, and save or restore JSON backups.",
    kinds: [],
    cond: ["onBackupRestored"],
    act: ["exportCsv", "exportXlsx", "exportBackup", "importBackup", "printTable"],
    globals: []
  },
  // A table's rows from a Google Sheet (core/online-source.js). Not offered to an AI (ai: false): only a person can share a
  // sheet and connect it. An app that already has one says so in its prompt.
  online: {
    id: "online",
    name: "Online data",
    summary: "Show a table\u2019s rows from a Google Sheet that anyone can open. For adults and older students.",
    kinds: [],
    cond: ["onTableLoaded"],
    act: ["refreshTable", "openForm"],
    globals: [],
    ai: false,
    uses: (project) => (project.variables || []).some((v) => v.table && v.source?.kind)
  }
};
var EXTENSION_LIST = Object.values(EXTENSIONS);
var AI_EXTENSIONS = EXTENSION_LIST.filter((e) => e.ai !== false);
var EXTENSION_KINDS = new Set(EXTENSION_LIST.flatMap((e) => e.kinds));
var EXTENSION_CONDS = new Set(EXTENSION_LIST.flatMap((e) => e.cond));
var EXTENSION_ACTS = new Set(EXTENSION_LIST.flatMap((e) => e.act));
function enabledExtensions(project) {
  return (project?.extensions || []).filter((id) => id in EXTENSIONS);
}
function hasExtension(project, id) {
  return enabledExtensions(project).includes(id);
}

// src/core/online-source.js
var isOnline = (v) => !!v?.table && !!v.source?.kind;
var isConnected = (v) => isOnline(v) && !!v.source.id;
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

// src/core/web-page.js
var WEB_PAGE = "WebPage";
var WEB_ID = "web-page";
function pageId(project) {
  const ids = new Set(project.screens.flatMap((s) => (s.objects || []).flatMap((o) => (o.instances || []).map((i) => i.id))));
  let id = WEB_ID;
  while (ids.has(id)) id += "-";
  return id;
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
    const all = /* @__PURE__ */ new Map();
    for (const s of project.screens) for (const o of s.objects || []) if (!all.has(o.name)) all.set(o.name, o);
    present = g.members.map((n) => all.get(n)).filter(Boolean);
  }
  const memberKinds = [...new Set(present.map((o) => o.kind))];
  const vars = present.length ? present[0].instanceVars.map((v) => v.name).filter((n) => present.every((o) => o.instanceVars.some((v) => v.name === n))) : [];
  const behaviours = present.length ? (present[0].behaviours || []).map((b) => b.id).filter((id) => present.every((o) => o.behaviours?.some((b) => b.id === id))) : [];
  return { present, memberKinds, vars, behaviours };
}
function scopeFor(project, screen) {
  screen = withWebPage(project, screen);
  const objs = (screen?.objects || []).map((o) => ({
    name: o.name,
    kind: o.kind,
    ...o.virtualPage ? { virtualPage: true } : {},
    vars: o.instanceVars.map((v) => v.name),
    ...o.behaviours?.length ? { behaviours: o.behaviours.map((b) => b.id), dropOn: behaviourOf(o, "draggable")?.dropOn } : {},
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
    tableFields: Object.fromEntries(project.variables.filter(isTable).map((v) => [v.name, tableFields(v)])),
    screens: project.screens.map((s) => ({ id: s.id, name: s.name })),
    functions: (project.functions || []).map((f) => ({ name: f.name, params: [...f.params], gives: givesValue(f) })),
    pictures: imageNames(project),
    sounds: soundNames(project)
  };
}
function exprScopeFor(project, screen, fn) {
  screen = withWebPage(project, screen);
  const objStarts = Object.fromEntries((screen?.objects || []).map((o) => {
    const i = o.instances[0] || {};
    const k = OBJECT_KINDS[o.kind] || {};
    const vals = { text: i.text ?? "", x: i.x ?? 0, y: i.y ?? 0, w: i.w ?? 0, h: i.h ?? 0, visible: i.visible !== false };
    for (const [key, v] of Object.entries(k.extra || {})) vals[key] = i[key] ?? v;
    for (const name2 of readableProps(o.kind)) if (!(name2 in vals) && storedProp(o.kind, name2) in vals) vals[name2] = vals[storedProp(o.kind, name2)];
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
    fields: new Set(project.variables.filter(isTable).flatMap(tableFields)),
    vars: /* @__PURE__ */ new Set([...project.variables.map((v) => v.name), ...fn?.params || []]),
    params: new Set(fn?.params || []),
    pictures: imageNames(project),
    sounds: soundNames(project),
    functions: new Map((project.functions || []).map((f) => [f.name, f.params])),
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
        ...o.kind === "embed" ? messageNames(o.instances[0]?.sends) : []
      ])]),
      ...groupEntries,
      ...hasExtension(project, "midi") ? [["MIDI", /* @__PURE__ */ new Set(["note", "velocity", "channel", "cc", "value", "device", "input"])]] : [],
      ...hasExtension(project, "model") ? [["Model", /* @__PURE__ */ new Set(["label", "confidence", "scores", "classes", "probs"])]] : []
    ])
  };
}

// src/core/runtime.js
var HELD = 350;
var triggerOf = (ev) => triggerIn(CATALOG, ev);
var isBlank = (v) => v === null || v === "";
var inOrder = (numbers, dir) => {
  const sign = dir === "down" ? -1 : 1;
  return numbers ? (a, b) => isBlank(a) || isBlank(b) ? isBlank(a) - isBlank(b) : sign * ((Number(a) || 0) - (Number(b) || 0)) : (a, b) => sign * String(a).localeCompare(String(b), void 0, { sensitivity: "base", numeric: true });
};
var Runtime = class extends EventRuntime {
  constructor(project, opts = {}) {
    super(projectWithWebPage(project), { ...opts, catalog: CATALOG });
    this.gridHighlights = /* @__PURE__ */ new Map();
    this.midi = { note: 0, velocity: 0, channel: 1, cc: 0, value: 0, device: "", input: "" };
    this.model = { label: "", confidence: 0, scores: {}, classes: [], probs: [] };
    this.dialog = { tag: "", value: "" };
    this.lastToast = "";
    this.pendingDialog = null;
    this.sorts = /* @__PURE__ */ new Map();
  }
  // ---------- tables that read a Google Sheet (online-source.js) ----------
  // The page fetches the rows (online-loader.js) and says so with hooks.refreshTable. Without that (tests, trying an AI's
  // app), the example rows count as the ones that arrived, so "has loaded" still runs.
  start(screenId) {
    this.sorts.clear();
    super.start(screenId);
    if (!this.hooks.refreshTable) {
      for (const v of this.project.variables) if (isOnline(v)) this.loadRows(v.name, v.value);
    }
  }
  #online(name2) {
    this.tableOf(name2);
    const v = this.project.variables.find((x) => x.name === name2);
    return isOnline(v) ? v : null;
  }
  refreshTable(name2) {
    const v = this.#online(name2);
    if (!v) throw new ExprError(`${name2} doesn't read a Google Sheet, so there's nothing to refresh`);
    if (this.current?.name === "tableLoaded" && this.current.table === name2) throw new ExprError(`Refresh ${name2} can't go under "${name2} has loaded": it would never stop`);
    if (this.hooks.refreshTable) this.hooks.refreshTable(name2);
    else this.loadRows(name2, v.value);
  }
  openForm(name2) {
    const v = this.#online(name2);
    if (!v) throw new ExprError(`${name2} doesn't read a Google Sheet, so it has no form`);
    if (!isConnected(v)) {
      this.toast(`${name2} isn't connected to a Google Sheet yet`);
      return;
    }
    const url = readFormLink(v.source.form?.url);
    if (!url) throw new ExprError(`${name2} has no form. Choose Set up beside the table to add one.`);
    this.hooks.openForm?.({ url, prototype: !!v.source.prototype });
  }
  tableChange(name2, fn) {
    if (this.#online(name2)) throw new ExprError(`${name2} reads a Google Sheet, so the app can't change its rows. Change them in the sheet.`);
    super.tableChange(name2, fn);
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
  clockMoved(ms) {
    this.#moveWithKeys(ms);
    this.#countDown(ms);
    for (const [id, due] of this.gridHighlights) {
      if (due > this.time) continue;
      this.gridHighlights.delete(id);
      const inst = this.byId.get(id);
      if (inst?.selected != null) {
        inst.selected = null;
        this.changed();
      }
    }
  }
  leavingScreen() {
    this.gridHighlights.clear();
    this.dragging = null;
    this.dragHeard = null;
  }
  dropped(instanceId) {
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
    return occ.name === "clicked" && occ.instance?.kind === "button" && !this.dragMode(occ.instance) && !this.ruleOf(occ.instance, "oneChosen");
  }
  // inside Tabs, only the open tab's objects are shown
  shownIn(p, cur) {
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
    if (d.parent) props.parent = d.parent;
    if (d.tab) props.tab = d.tab;
    if (d.fill) props.fill = true;
    if (kind.exposes?.includes("playing")) props.playing = false;
    if (od.kind === "drawing") {
      props.lines = 0;
      props.picture = "";
    }
    if (od.kind === "recorder") Object.assign(props, { file: "", length: 0, start: 0, end: 0, recording: false });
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
    if (o === "Model") {
      if (!(p in this.model)) throw new ExprError("Model has: Model.label, Model.confidence, Model.scores, Model.classes, Model.probs");
      return this.model[p];
    }
    return NOT_SYSTEM;
  }
  readObject(o, p, inst, kind, ctx) {
    if ((kind === "list" || kind === "table" || kind === "repeater" || kind === "grid") && (p === "clickedItem" || p === "clickedIndex" || p === "clickedRow" || p === "clickedCol")) {
      const clickedMatch = ctx.clicked?.object === o || this.groups.get(o)?.has(ctx.clicked?.object);
      if (!clickedMatch) throw new ExprError(`${o}.${p} only works in a "${o}.item clicked" event`);
      if (p === "clickedRow") return ctx.clicked.row ?? ctx.clicked.index;
      if (p === "clickedCol") return ctx.clicked.col ?? 0;
      return p === "clickedIndex" ? ctx.clicked.index : ctx.clicked.item;
    }
    if (!inst) throw new ExprError(`There's no ${o} to read "${p}" from`);
    const b = !(p in inst.vars) && (this.objects.get(inst.object)?.def.behaviours || []).find((x) => BEHAVIOURS[x.id]?.name === p);
    if (b) return Object.fromEntries(BEHAVIOURS[b.id].gives.map((v) => [v, this.behaviourValue(inst, b.id, v)]));
    if (p === "enabled" && !(p in inst.vars) && OBJECT_KINDS[inst.kind]?.exposes?.includes(p)) return !inst.props.disabled;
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
  // ---------- behaviours (core/behaviours.js) ----------
  // A copy keeps a behaviour's values with its other properties, under the behaviour's name ('CountsDown.secondsRemaining').
  // One that hasn't been changed yet has the value it starts with.
  ruleOf(inst, id) {
    return behaviourOf(this.objects.get(inst.object)?.def, id);
  }
  behaviourValue(inst, id, value) {
    if (id === "snapsToGrid" && value !== "enabled") return this.#squareOf(inst)?.[value] ?? -1;
    return inst.props[`${BEHAVIOURS[id].name}.${value}`] ?? startValues(this.ruleOf(inst, id) || { id })[value];
  }
  // its settings, if it has the behaviour and it's switched on
  working(inst, id) {
    const b = this.ruleOf(inst, id);
    return b && this.behaviourValue(inst, id, "enabled") ? b : null;
  }
  // every copy on the screen that has it
  having(id) {
    return [...this.objects.values()].filter((o) => behaviourOf(o.def, id)).flatMap((o) => o.instances);
  }
  switchBehaviour(inst, id, on) {
    if (!this.ruleOf(inst, id)) throw new ExprError(`${inst.object} doesn't have the ${BEHAVIOURS[id].name} behaviour. Add it in the Design tab.`);
    this.setProp(inst, `${BEHAVIOURS[id].name}.enabled`, on);
    if (id === "staysInside") this.#keepInside(inst);
    if (id === "snapsToGrid") this.#snap(inst);
  }
  // a copy as its screen opens
  #begin(props, b, od, d) {
    if (b.id === "countsDown" && b.show) props.text = String(b.from);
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
    super.setProp(inst, name2, value);
    if (name2 !== "x" && name2 !== "y" && name2 !== "w" && name2 !== "h") return;
    this.#keepInside(inst);
    for (const i of this.having("staysInside")) if (i !== inst && this.ruleOf(i, "staysInside").within === inst.object) this.#keepInside(i);
  }
  // Counts down: a second at a time, in the app's own time, as Every 1 seconds would
  #counts(inst) {
    return this.behaviourValue(inst, "countsDown", "secondsRemaining") > 0 && !!this.working(inst, "countsDown");
  }
  #countDown(ms) {
    while (ms > 0) {
      const going = this.having("countsDown").filter((i) => this.#counts(i));
      if (!going.length) return;
      const step = Math.min(ms, ...going.map((i) => i.untilNext ?? 1e3)), screen = this.screen;
      ms -= step;
      for (const inst of going) inst.untilNext = (inst.untilNext ?? 1e3) - step;
      this.at = this.time - ms;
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
  #moveWithKeys(ms) {
    if (!this.keysDown.size) return;
    for (const inst of this.movers()) {
      if (this.dragging?.id === inst.id) continue;
      const rule = this.working(inst, "movesWithKeys"), { speed } = rule, { dx, dy } = this.#way(rule, this.keysDown);
      if (!dx && !dy) continue;
      const grid = this.working(inst, "snapsToGrid");
      if (grid) {
        inst.wait = (inst.wait ?? HELD) - ms;
        for (let n = 0; inst.wait <= 0 && n < 20; n++) {
          this.#stepOne(inst, { dx, dy });
          inst.wait += Math.max(80, 1e3 * (dx ? grid.width : grid.height) / speed);
        }
        continue;
      }
      const far = speed * ms / 1e3 / Math.hypot(dx, dy), { x, y } = inst.props;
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
    if (parent2 && (parent2.props.layout || (parent2.kind === "tabs" ? "free" : "column")) !== "free") return null;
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
    if (inst.props.disabled) return null;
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
    const { x, y, parent: parent2, tab } = inst.props;
    this.dragging = { id: instanceId, mode, home: { x, y, parent: parent2, tab } };
    if (mode === "move") {
      inst.props.parent = void 0;
      inst.props.tab = void 0;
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
    if (isContainerKind(met.kind)) {
      inst.props.parent = met.id;
      if (met.kind === "tabs") inst.props.tab = met.props.value || tabNames(met.props.tabs)[0] || "";
      if ((met.props.layout || (met.kind === "tabs" ? "free" : "column")) !== "free") return;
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
  click(id) {
    if (this.isOff(id)) return;
    const inst = this.byId.get(id);
    if (inst && this.working(inst, "oneChosen")) this.choose(inst);
    super.click(id);
  }
  press(id) {
    if (!this.isOff(id)) super.press(id);
  }
  submit(id) {
    if (!this.isOff(id)) super.submit(id);
  }
  typeInto(id, text) {
    if (!this.isOff(id)) super.typeInto(id, text);
  }
  // The user changed a value: text typed, toggle switched, slider moved.
  userChange(instanceId, value) {
    const inst = this.byId.get(instanceId);
    if (!inst || inst.props.disabled) return;
    if (inst.kind === "input") inst.props.text = String(value);
    else if (inst.kind === "toggle") inst.props.on = !!value;
    else if (inst.kind === "slider" || inst.kind === "lineargraph") {
      const n = Number(value);
      if (!Number.isFinite(n)) return;
      inst.props.value = inst.kind === "lineargraph" ? Math.max(-5, Math.min(5, n)) : Math.max(inst.props.min, Math.min(inst.props.max, n));
    } else if (inst.kind === "dropdown") {
      inst.props.value = String(value);
    } else if (inst.kind === "tabs") {
      const names = String(inst.props.tabs || "").split(",").map((s) => s.trim()).filter(Boolean);
      inst.props.value = String(value);
      const idx = names.indexOf(inst.props.value);
      if (idx >= 0) inst.props.index = idx;
      this.changed();
    } else if (inst.kind === "drawing") {
      inst.props.lines = Math.max(0, Number(value) || 0);
      inst.drawn = true;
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
      if (empty) delete inst.filters[slot];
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
    const matchOne = (cell, op, target) => {
      if (Array.isArray(cell)) return cell.some((x) => matchOne(x, op, target));
      if (op === "contains" || op === "containsAll") return fmt(cell).toLowerCase().includes(fmt(target).toLowerCase());
      if (op === "=" || op === "\u2260") return compare(cell, op, target);
      if (typeof cell === "number" && typeof target === "string" && target.trim() !== "" && Number.isFinite(Number(target))) {
        return compare(cell, op, Number(target));
      }
      if (typeof cell === "string" && typeof target === "number") return compare(cell, op, fmt(target));
      return compare(cell, op, target);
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
  printTable(tableName) {
    const rows = this.tableOf(tableName);
    const fields = this.fieldsOf(tableName).map((f) => f.name);
    const html = tableToPrintHtml(`${this.project.name || "App"} \u2014 ${tableName}`, fields, rows);
    this.lastPrint = { table: tableName, html };
    this.hooks.print?.(html);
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
  ["fit", "fit", (v) => Number.isInteger(v) ? String(v) : null]
];
var KNOWN_TOP = /* @__PURE__ */ new Set(["webPage", "version", "name", "features", "variables", "screens", "allScreens", "functions", "groups", "assets", "sounds", "pages", "extensions", "model", ...SETTINGS.map((s) => s[0])]);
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
var KEY_IDS = new Map(KEYS.map(([id, label]) => [id.toLowerCase(), id]));
var KEY_LABELS = new Map(KEYS.map(([id, label]) => [label.toLowerCase(), id]));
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
  for (const [type, entry] of Object.entries(book)) for (const t of entry.was || []) {
    const parts = compile(t);
    out.push({ type, entry, parts, size: parts.reduce((n, p) => n + (p.size || 0), 0), order: order++, old: true, was: true });
  }
  for (const [type, entry] of Object.entries(book)) {
    if (!entry.text || entry.text === entry.label) continue;
    const parts = compile(entry.label);
    const size = parts.reduce((n, p) => n + (p.size || 0), 0);
    out.push({ type, entry, parts, size, order: order++, old: true });
    const bare = entry.label.replace(/\s*\{args\}$/, "");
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
        const id2 = KEY_LABELS.get(piece.toLowerCase());
        if (id2) return { value: id2 };
      }
      if (/^any$/i.test(piece)) return { value: "any" };
      const id = KEY_IDS.get(piece.toLowerCase());
      return id ? { value: id } : { error: `"${piece}" isn't a key App Builder knows. Use a letter, a number, Space, Enter, Backspace, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight or Any.` };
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
      if (old && prm.type === "args") body = body.replace(/^with\s+/i, "");
      if (body === "") return { value: out };
      const allowed = prm.type === "fields" ? scope.tableFields[item.table] || [] : scope.functions.find((f) => f.name === item.fn)?.params || [];
      for (const pair of splitTop(body, ",")) {
        const m = pair.match(/^\s*([A-Za-z_]\w*)\s*=(?!=)\s*(.*?)\s*$/);
        if (!m || m[2] === "") return { error: `Write each value as name = value, like ${allowed[0] ?? "name"} = 1` };
        if (!allowed.includes(m[1])) {
          return { error: prm.type === "fields" ? `The table ${item.table} has no field called "${m[1]}".${meant(m[1], allowed)}` : `${item.fn} has no parameter called "${m[1]}".${meant(m[1], allowed)}`, name: true };
        }
        out[m[1]] = m[2];
      }
      return { value: out };
    }
    default:
      return { value: piece };
  }
}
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
  const plain = matchPlain(kind, line, names);
  if (kind !== "cond" || !plain.error) return plain;
  const text = line.trim(), late = text.match(/^(\S+)\s+not\s+(contains\s.+)$/i);
  if (late) return { error: `Put not in front of the condition: not ${late[1]} ${late[2]}` };
  const m = text.match(/^not(?:\s+|(?=\())(.+)$/i);
  if (!m) return plain;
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
    for (const pieces of fits(t.parts, text, (type, piece) => {
      const prm = t.entry.params.find((p) => p.name === type);
      return prm?.words && t.old && !t.was ? !!wordKey(prm, piece) : shape(prm?.type, piece, t.old && !t.was, t.was);
    })) {
      const item = { type: t.type };
      let problem = null, nameProblems = 0, oldOp = false;
      if (t.type === "setEnabled" && names.objects.get(pieces.target)?.vars?.includes("enabled")) continue;
      for (const prm of byNeed(t.entry.params)) {
        const r = readPiece(prm, pieces[prm.name] ?? "", item, names, { old: t.old });
        if (r.error) {
          problem ||= r.error;
          if (r.name) nameProblems++;
          else nameProblems += 10;
          continue;
        }
        if (r.oldOp) oldOp = true;
        item[prm.name] = r.value;
      }
      if (!problem) for (const v of valuesOf(t.entry, item)) {
        const msg = check(v, names.exprScope);
        if (msg) {
          problem = msg;
          nameProblems++;
          break;
        }
      }
      tried.push({ t, item, problem, nameProblems, oldOp });
    }
  }
  if (!tried.length) return { error: kind === "cond" ? `I can't read this as a condition.` : `I can't read this as an action.` };
  tried.sort((a, b) => a.nameProblems - b.nameProblems || a.t.old - b.t.old || b.t.size - a.t.size || a.t.order - b.t.order);
  const best = tried[0];
  if (best.problem) return { error: best.problem };
  const other = tried.find((x) => !x.problem && x.t.old === best.t.old && clashes(x, best));
  if (other) return { error: `This could mean ${thingIn(best)} or ${thingIn(other)} called ${best.item[firstName(best)?.name]}. Give one of them another name.` };
  return { item: inOrder2(best.t.entry, best.item), old: best.t.old, oldOp: best.oldOp, entry: best.t.entry };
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
      const fill = (body, line) => body.replace(/\{(\w+)\}/g, (all, k) => {
        if (row && k in row.values) return row.values[k];
        if (n === 0) errors.push({ line, message: row ? `There's no column "${k}" in the test data (${t.data.columns.join(", ")})` : `{${k}} needs a Test data table with a "${k}" column` });
        return all;
      });
      const test = { name: row ? `${t.name} (${Object.entries(row.values).map(([k, v]) => `${k} ${v}`).join(", ")})` : t.name, steps: [], expect: [], notes: t.notes };
      if (row) Object.assign(test, { group: t.name, row: row.values, columns: t.data.columns });
      for (const s of t.steps) {
        const body = fill(s.body, s.line);
        const st = parseLine(STEP_FORMS, body);
        if (st) test.steps.push({ ...st, given: s.body });
        else if (n === 0) errors.push({ line: s.line, message: `Unknown step "${body}". Steps: Click X, Click X 3 times, Click X row 0, Click X copy 0, Type "\u2026" in X, Switch X on, Choose "\u2026" in X, Wait 2 seconds, Press Space, Close and reopen the app, Do: <action>, Sim sends period 2.01` });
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
var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function changes(before, after) {
  const out = [];
  for (const [k, b] of Object.entries(after)) {
    const a = before[k];
    if (same(a, b)) continue;
    if (Array.isArray(b) && Array.isArray(a) && b.length !== a.length) {
      const d = b.length - a.length;
      out.push(`${k}: ${d > 0 ? `${d} added` : b.length ? `${-d} removed` : "emptied"} (${show(a)} \u2192 ${show(b)})`);
    } else if (Array.isArray(b) && Array.isArray(a)) out.push(`${k}: ${b.length === 1 ? "its item" : `its ${b.length} items`} changed`);
    else out.push(`${k}: ${show(a)} \u2192 ${show(b)}`);
  }
  return out;
}
var texts = (rt) => Object.fromEntries(rt.allInstances.filter((i) => typeof i.props?.text === "string" && i.kind !== "input").map((i) => [`${i.object}${rt.instancesOf(i.object).length > 1 ? "#" + i.id : ""} text`, i.props.text]));
var visibleTexts = (rt) => rt.allInstances.filter((i) => i.kind !== "input" && rt.isEffectivelyVisible(i) && typeof i.props?.text === "string").map((i) => i.props.text);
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
var TooLong = class extends Error {
};
var deepest = (list) => list.filter((l) => !list.some((o) => o !== l && o.startsWith(l + " > ")));
function runTest(project, test, { budgetMs = 2e3, seed = 1, inspect = null } = {}) {
  const roots = /* @__PURE__ */ new Map();
  const labels = eventLabels(project, roots);
  const flow = /* @__PURE__ */ new Map();
  let rec = false, cur = null, buf = null, via = null;
  let stepWrites = null;
  const proc = (id) => {
    if (!flow.has(id)) flow.set(id, { id, label: labels.get(id), from: /* @__PURE__ */ new Set(), reads: /* @__PURE__ */ new Set(), writes: /* @__PURE__ */ new Set() });
    return flow.get(id);
  };
  const key = (o, p) => p ? `${o}.${p}` : o;
  const trace = {
    onEventCheck: (id) => {
      if (rec && roots.get(id) === id) buf = /* @__PURE__ */ new Set();
    },
    // a top-level event's conditions are read before it runs
    onEventRan: (id) => {
      if (!rec || roots.get(id) !== id) return;
      cur = proc(id);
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
      hooks: { ...trace, onEventRan: (id) => {
        sink?.push(id);
        trace.onEventRan(id);
      }, synth: noop, sendToEmbed: noop, toast: noop, dialog: noop, download: noop, openLink: noop, classify: noop }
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
  const frame = (rt2, ms = FRAME) => {
    if (Date.now() - t0 > budgetMs) throw new TooLong();
    const got = [], was = sink;
    sink = got;
    try {
      recording(() => {
        if (rt2.hasTimers) rt2.advance(ms);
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
        const all = rt.instancesOf(s.target);
        if (!all.length) throw new Error(`There's no ${s.target} on the ${rt.screen?.name} screen`);
        const inst = all[s.copy || 0];
        if (!inst) throw new Error(`There are only ${all.length} copies of ${s.target}`);
        if (!rt.isEffectivelyVisible(inst)) throw new Error(`${s.target} is hidden, so it can't be used`);
        if (inst.props.disabled) throw new Error(`${s.target} is turned off, so it can't be used`);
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
        } else if (s.op === "row") act(() => rt.itemClick(one().id, s.index));
        else if (s.op === "type") act(() => rt.typeInto(one().id, s.value));
        else if (s.op === "switch" || s.op === "choose") act(() => rt.userChange(one().id, s.value));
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
      const diff = Object.keys(after).filter((k) => !same(before[k], after[k])).map((k) => ({ name: k, from: before[k], to: after[k] }));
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
        ran: deepest([...new Set([...acted, ...framed.filter((id) => !quiet.has(id))].map((id) => labels.get(id)).filter(Boolean))]),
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
      const seen = insts.filter((i) => rt.isEffectivelyVisible(i) && typeof i.props?.text === "string").map((i) => i.props.text);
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
  const lines = [];
  if (result.error) return [result.error];
  for (const s of result.steps) {
    if (s.error) {
      lines.push(`${s.text}: ${s.error}`);
      continue;
    }
    if (s.op === "do") {
      lines.push(`First the test changed the data: ${s.text.replace(/^do:\s*/i, "")}${s.changes.length ? ` (${s.changes.join(", ")})` : ""}`);
      continue;
    }
    if (s.op === "wait" || s.op === "reopen") {
      if (s.changes.length) lines.push(`${s.text}: ${s.changes.join(", ")}`);
      continue;
    }
    if (s.op === "type" && !s.ran.length && !s.changes.length) continue;
    const where = s.ran.length ? `ran ${s.ran.map((r) => `"${r}"`).join(", ")}` : "no event ran";
    lines.push(`${s.text}: ${where}${s.changes.length ? `. Changed ${s.changes.join(", ")}` : ". Nothing changed"}${s.goes ? `. Went to ${s.goes}` : ""}`);
  }
  for (const x of result.expect) if (!x.pass) lines.push(x.message);
  return lines;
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
  const lines = [...results.map((r) => `test: ${r.name} (${r.pass ? "passes" : "fails"})`), ...sketches.map((k) => `test: ${k.name} (planned)`)];
  return lines.length ? text + "\n" + lines.join("\n") : text;
}
export {
  allPass,
  checkText,
  eventLabels,
  explain,
  isDark,
  lessonTests,
  parseTests,
  runTest,
  runTests,
  show,
  stripTests
};
