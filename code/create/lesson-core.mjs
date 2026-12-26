// Pure lesson logic shared by the Node build and the in-browser /create/ page: no fs, no DOM.
// `read(file)` returns the text of a lesson-relative file (or undefined if missing).
import YAML from 'yaml';
import { scanModule } from './modules-scan.mjs?v=d7ee34ad86';
import { MATH } from './math-expr.mjs?v=d7ee34ad86';
import { diagramItems, diagramProblems } from './diagram-core.mjs?v=d7ee34ad86';
import { CONTEXT_RE, contextFrom, expandContext, failedAsserts } from './context-core.mjs?v=d7ee34ad86';

export const STAGES = ['predict', 'run', 'investigate', 'modify', 'practise', 'make', 'info'];
export const VERBS = ['caption', 'show', 'clear', 'run', 'type', 'click', 'press', 'expect', 'wait'];
export const LAYOUTS = ['split', 'full'];
/** Voiceover (frontmatter `voice:`): Kokoro voices graded A to C on its model card; US and UK English only. */
export const VOICES = ['af_heart', 'af_bella', 'bf_emma', 'am_fenrir', 'am_michael', 'bm_george', 'bm_fable'];
export const DEFAULT_VOICE = 'af_heart';
/** Voices students can choose between on voiced clips (picker under the clip, saved per browser as `wp-voice`).
 * The lesson's own voice is mixed into clips/<id>.mp4; each other voice here gets clips/<id>.<voice>.m4a. */
export const CLIP_VOICES = ['bf_emma', 'bm_george', 'af_heart'];
export const VOICE_LABELS = { af_heart: 'Heart', af_bella: 'Bella', bf_emma: 'Emma', am_fenrir: 'Fenrir', am_michael: 'Michael', bm_george: 'George', bm_fable: 'Fable' };
/** The voices recorded beside a lesson's own voice (same speed), as voice specs. */
export const otherVoices = (spec) => (spec ? CLIP_VOICES.filter((n) => n !== spec.name).map((name) => ({ name, speed: spec.speed })) : []);
/** A spoken line longer than this many words gets a validate warning: one sentence keeps clips short. */
export const SAY_MAX_WORDS = 15;
/** Frontmatter `voice:` -> { name, speed } or null. Accepts true, a voice name, or { name, speed }. */
export function voiceSpec(v) {
  if (!v) return null;
  if (v === true) return { name: DEFAULT_VOICE, speed: 1 };
  if (typeof v === 'string') return { name: v, speed: 1 };
  if (typeof v === 'object' && !Array.isArray(v)) return { name: v.name || DEFAULT_VOICE, speed: Number(v.speed) || 1 };
  return null;
}
/** A caption action is a string, or { text, say } when the voice should say a fuller line than the caption shows. */
export const captionText = (v) => (v && typeof v === 'object' ? String(v.text ?? '') : String(v ?? ''));
export const captionSay = (v) => (v && typeof v === 'object' && v.say !== undefined ? String(v.say) : captionText(v));
// board: interactive diagrams (balance, machine, graph…); maths is its old name and still works.
export const PLAYGROUND_KINDS = ['turtle', 'python', 'microstudio', 'p5', 'sql', 'dom', 'html', 'board', 'maths', 'microbit', 'arcade', 'science', 'appbuilder'];
const isBoard = (pg) => ['board', 'maths', 'science'].includes(pg);
/** What a board check can expect from a board's report: the board (balance, machine), and the science board (done: the widget's task is finished). Newer boards use when: conditions. */
export const BOARD_KEYS = ['balanced', 'solved', 'x'];
export const SCIENCE_BOARD_KEYS = ['done'];
/** Width tiers (the XY Model): a step marked typical or wider adds contexts beyond the minimum path; students can widen, not narrow. */
export const TIERS = ['minimum', 'typical', 'wider'];
/** Playgrounds that host the MakeCode editor: students build with blocks, which always compile to MakeCode JavaScript (main.ts). */
export const MAKECODE_KINDS = ['microbit', 'arcade'];
/**
 * MakeCode extensions a lesson can name (frontmatter `extensions: [robot]`). Each is added to every step's project
 * (pxt.json dependencies) and to the blocks renderer, so the lesson's blocks and the extension's simulator both work.
 * Pin a released tag: a new version must not change lessons under students' feet.
 *   robot: Microsoft's microbit-robot (two-wheeled robots such as the Elecfreaks Cutebot), with its robot simulator.
 *   ml: micro:bit CreateAI's Machine Learning blocks, with practice actions (see below).
 * wide: the editor opens full screen (MakeCode hides extension simulators in a narrow window).
 * noSimPicture: skip "What it makes" pictures (render-pictures screenshots the micro:bit, not the extension's simulator).
 */
export const MAKECODE_EXTENSIONS = {
  robot: { name: 'microbit-robot', version: 'github:microsoft/microbit-robot#v2.7.4', target: 'microbit', wide: true, noSimPicture: true },
  // ml: micro:bit CreateAI's Machine Learning blocks with practice actions (still, walking, running, jumping, waving,
  // clapping) from this repo's makecode-ext/ml-events (a nested GitHub extension, pinned by the commit that last changed it: this sandbox can't push tags), so lessons can use the
  // blocks and the ML simulator panel without a trained model. It brings machine-learning in as its dependency.
  ml: { name: 'waypoints-ml-events', version: 'github:cggs-matthew-pham/tutorials/makecode-ext/ml-events#9d016cb3d6bbef4e344f9066d477a9f4fbcc4382', target: 'microbit', wide: true, noSimPicture: true },
};
/** The extension settings a lesson uses (known keys only). */
export const makecodeExtensions = (lesson) => (Array.isArray(lesson?.extensions) ? lesson.extensions : []).map((k) => MAKECODE_EXTENSIONS[k]).filter(Boolean);
/** A lesson's extensions as MakeCode's package string ("name=version,name=version"), or '' for none. */
export const makecodePackage = (lesson) => makecodeExtensions(lesson).map((e) => `${e.name}=${e.version}`).join(',');
/** Check types a smaller: lead-in may use (never code, predict or flag; board only with its own starter:). */
export const SMALLER_TYPES = ['question', 'number', 'trace', 'answer', 'board'];
export const CHECK_TYPES = ['reflect', 'question', 'code', 'number', 'bug', 'match', 'trace', 'parsons', 'predict', 'answer', 'board', 'sort', 'flag', 'working', 'reasoning'];
// What kind of fault an error item plants (bug, and error-based question or predict): see AUTHORING.md "Error tasks".
export const FAULTS = ['syntax', 'runtime', 'logic', 'design'];

/**
 * A trace table written as a small pipe table: first row is the header, cells in [brackets] are the blanks
 * students fill in (the bracket holds the answer). Returns { head: [..], rows: [[{v, blank}]] }.
 */
export function parseTrace(text) {
  const rows = String(text).split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()));
  if (rows.length < 2) throw new Error('needs a header row and at least one data row');
  const head = rows.shift();
  const body = rows.map((r) => {
    if (r.length !== head.length) throw new Error(`every row needs ${head.length} cells (found a row with ${r.length})`);
    return r.map((c) => { const m = c.match(/^\[(.*)\]$/); return m ? { v: m[1].trim(), blank: true } : { v: c, blank: false }; });
  });
  if (!body.some((r) => r.some((c) => c.blank))) throw new Error('needs at least one blank, written in [brackets] with its answer inside');
  return { head, rows: body };
}
export const CODE_RULES = ['defs', 'calls', 'loops', 'returns', 'params', 'imports', 'uses', 'contains', 'tags', 'inside', 'count'];
/** Code rules the HTML playground can check (HTML has no functions or loops). */
export const HTML_RULES = ['contains', 'tags'];
/** Code rules the MakeCode playgrounds can check (read from main.ts, the JavaScript the blocks compile to). */
/** Code rules the p5.js playground can check (JavaScript read from the student's text). */
export const P5_RULES = ['contains', 'defs', 'params', 'calls', 'loops', 'returns', 'uses'];
/** Code rules the SQL playground can check: the query text (contains) and the result table it makes (rows, columns, result). */
export const SQL_RULES = ['contains', 'rows', 'columns', 'result'];
/** Node only: lesson.mjs installs a function (dbName, query) => the result table as text, so a solution can be checked against the rows it makes. Absent in the browser (Create), where such checks are skipped. */
let sqlRunner = null;
export const setSqlRunner = (fn) => { sqlRunner = fn; };
// App Builder solutions are project JSON; the page's checks read the project as plain text. lesson.mjs sets the converter
// (playground-appbuilder/sheet-text.mjs); without it (Create in the browser) App Builder solutions are not checked here.
let appBuilderText = null;
export const setAppBuilderText = (fn) => { appBuilderText = fn; };
export const MAKECODE_RULES = ['contains', 'inside', 'count', 'defs', 'calls', 'params'];
export const APPBUILDER_RULES = ['contains', 'event', 'lacks']; // App Builder's project as plain text (evalRules, kind appbuilder)

// A rule about the student's own tests (App Builder's Tests tab: checkText adds `test: <name> (passes|fails|planned)`
// lines) in words a student can use. lacks: whether the rule is a lacks: one. Returns { label, fix } (what the check asks,
// and what to do when it isn't met), or null for any other rule. Self-contained: lesson-view.mjs puts its source in the page.
export function ownTestWords(frag, lacks, text) {
  var m = /^(?:test:\s*(.*?))?\s*(?:\((passes|fails|planned)\))?$/.exec(String(frag).trim());
  if (!m || (m[1] === undefined && !m[2])) return null;
  var name = m[1] || '', state = m[2] || '', q = function (n) { return '\u201C' + n + '\u201D'; };
  var own = String(text || '').split('\n').map(function (l) { return /^test: (.*) \((passes|fails|planned)\)$/.exec(l); }).filter(Boolean);
  var named = function (st) { return own.filter(function (t) { return t[2] === st; }).map(function (t) { return t[1]; }); };
  var fails = named('fails'), planned = named('planned');
  var check = ' Check your app first, then your test.', run = ' Record it, or type its steps and what should happen.';
  if (lacks) {
    if (name) return state === 'planned' ? { label: 'Your sketch has its own name', fix: 'Give your sketch a name of its own, in place of ' + q(name) + '.' } : null;
    if (state === 'fails') return { label: 'None of your tests fail', fix: (fails.length > 1 ? fails.length + ' of your tests fail.' : 'Your test ' + (fails.length ? q(fails[0]) + ' ' : '') + 'fails.') + check };
    if (state === 'planned') return { label: 'No tests are still sketches', fix: (planned.length > 1 ? planned.length + ' of your tests are still sketches. Record them, or type their steps and what should happen.' : (planned.length ? q(planned[0]) : 'Your test') + ' is still a sketch.' + run) };
    return null;
  }
  if (!name) {
    if (state === 'passes') return { label: 'At least one of your tests passes', fix: fails.length ? 'None of your tests pass yet.' + check : planned.length ? 'Your test is still a sketch.' + run : 'Add a test on the Tests tab: record it, or type its steps and what should happen.' };
    if (state) return null;
    return { label: 'A test on the Tests tab', fix: 'Add a test: press + Sketch on the Tests tab.' };
  }
  if (state === 'planned') return { label: 'A sketch called ' + q(name), fix: 'Add a sketch called ' + q(name) + ' on the Tests tab.' };
  if (state === 'passes') return { label: q(name) + ' runs and passes', fix: fails.indexOf(name) >= 0 ? q(name) + ' fails.' + check : planned.indexOf(name) >= 0 ? q(name) + ' is still a sketch.' + run : 'Add a test called ' + q(name) + ' on the Tests tab.' };
  return null;
}

/**
 * Evaluates a code check's rules against the student's code (all their files joined). Pure and
 * self-contained: the lesson page inlines this function's source, so it must not use anything outside itself.
 * Rules: defs (functions defined), calls (one of the student's functions called this many times, in the text),
 * loops (for/while lines), returns (return lines), params (one function with this many parameters),
 * imports (list of module names), uses (list of names that must appear, such as pencolor). Returns [{ label, ok }].
 */
// Check my work (9 Dec 2026, Matthew): an App Builder check's missing parts in plain words, from the same rules as
// evalRules and the app's sheet text. Self-contained: lesson-view.mjs puts its source in the page.
export function appMissing(rules, text) {
  var flat = function (x) { return String(x).toLowerCase().replace(/\s+/g, ''); };
  var all = flat(text), out = [];
  var lines = String(text).split('\n').filter(function (l) { return l.indexOf('event:') === 0; }).map(flat);
  (rules.contains || []).forEach(function (frag) {
    if (all.indexOf(flat(frag)) >= 0) return;
    var own = ownTestWords(frag, false, text);
    if (own) {
      // said once: a test that fails (or is still a sketch) is named by its own lacks: rule below
      var why = / fails\.|Check your app first/.test(own.fix) ? '(fails)' : /still a sketch/.test(own.fix) ? '(planned)' : '';
      if (!why || (rules.lacks || []).map(flat).indexOf(why) < 0) out.push(own.fix);
      return;
    }
    var f = String(frag), m = /^object (\S+) \(([^)]+)\)\s*(.*)$/.exec(f);
    if (m) {
      var kind = m[2].charAt(0).toUpperCase() + m[2].slice(1);
      out.push(all.indexOf(flat('object ' + m[1] + ' (')) >= 0 ? m[1] + ' is there, but check it has ' + (m[3] || 'the right settings') + '.' : 'Add a ' + kind + ' called ' + m[1] + (m[3] ? ' (' + m[3] + ')' : '') + '.');
      return;
    }
    if ((m = /^\(([^)]+)\)\s*(.*)$/.exec(f))) { out.push('Add a ' + m[1].charAt(0).toUpperCase() + m[1].slice(1) + (m[2] ? ' with ' + m[2] : '') + '.'); return; }
    if ((m = /^(variable|table|list) (\S+)/.exec(f))) { out.push(all.indexOf(flat(m[1] + ' ' + m[2])) >= 0 ? m[2] + ' is there, but check it: ' + f + '.' : 'Make a ' + m[1] + ' called ' + m[2] + '.'); return; }
    if (/^\(remembered\)$/.test(f.trim())) { out.push('Turn on \u{1F4BE} (remember between visits) where the step says.'); return; }
    out.push('Your app needs: ' + f + '.');
  });
  (rules.event || []).forEach(function (frags) {
    var fs = [].concat(frags);
    if (lines.some(function (l) { return fs.every(function (x) { return l.indexOf(flat(x)) >= 0; }); })) return;
    var best = null, bestN = 0;
    lines.forEach(function (l) { var n = fs.filter(function (x) { return l.indexOf(flat(x)) >= 0; }).length; if (n > bestN) { best = l; bestN = n; } });
    if (!best) { out.push('There\u2019s no event yet for \u201C' + fs[0].replace(/^when /, '') + '\u201D.'); return; }
    var has = fs.filter(function (x) { return best.indexOf(flat(x)) >= 0; })[0];
    var miss = fs.filter(function (x) { return best.indexOf(flat(x)) < 0; });
    out.push('Your event with \u201C' + has + '\u201D still needs: ' + miss.map(function (x) { return '\u201C' + x + '\u201D'; }).join(', then ') + '. Check the spelling and the order.');
  });
  (rules.lacks || []).forEach(function (frag) { if (all.indexOf(flat(frag)) < 0) return; var own = ownTestWords(frag, true, text); out.push(own ? own.fix : 'Take this out: ' + frag + '.'); });
  return out;
}

export function evalRules(rules, text, kind, output) {
  // kind 'sql': the query text and the result table. Case and spacing never matter; comments (-- and /* */) are ignored.
  //   contains: fragments the query must have   rows: how many rows come back   columns: the column names, in order
  //   result: the table the query must make (header line, then one line per row, values joined by " | ")
  if (kind === 'sql') {
    const src = String(text).replace(/\/\*[\s\S]*?\*\//g, '').replace(/--.*$/gm, '').toLowerCase().replace(/\s+/g, '');
    const lines = String(output || '').split('\n').filter((l) => l.trim() !== '');
    const norm = (s) => String(s).split('\n').map((l) => l.split('|').map((c) => c.trim().toLowerCase()).join('|')).filter((l) => l !== '').join('\n');
    const out = [];
    (rules.contains || []).forEach((frag) => out.push({ label: `Your query has ${frag}`, ok: src.includes(String(frag).toLowerCase().replace(/\s+/g, '')) }));
    if (rules.columns) out.push({ label: `The table has the columns ${rules.columns.join(', ')}`, ok: lines.length > 0 && norm(lines[0]) === rules.columns.map((c) => String(c).trim().toLowerCase()).join('|') });
    if (rules.rows !== undefined) out.push({ label: rules.rows === 0 ? 'The query finds no rows' : `The table has ${rules.rows} row${rules.rows === 1 ? '' : 's'}`, ok: Math.max(0, lines.length - 1) === rules.rows && (rules.rows > 0 || lines.length === 0 || lines.length === 1) });
    if (rules.result) out.push({ label: 'The table is the one asked for', ok: norm(output || '') === norm(rules.result) });
    return out;
  }
  // kind 'html': HTML and CSS (comments are <!-- --> and /* */; # is a colour or a link, not a comment; case does not matter).
  if (kind === 'html') {
    const src = String(text).replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '').toLowerCase();
    const out = [];
    (rules.tags || []).forEach((t) => out.push({ label: `Use <${t}>`, ok: new RegExp('<' + String(t).toLowerCase() + '[\\s>/]').test(src) }));
    const flatH = src.replace(/\s+/g, '');
    (rules.contains || []).forEach((frag) => out.push({ label: `Your code has ${frag}`, ok: flatH.includes(String(frag).toLowerCase().replace(/\s+/g, '')) }));
    return out;
  }
  // kind 'p5': JavaScript for p5.js. Comments are // and /* */ (quotes respected). defs/params/calls read the student's own
  // functions (`function name(a, b)`); p5's own hooks (setup, draw, mousePressed...) are not counted as theirs.
  if (kind === 'p5') {
    const HOOKS = ['setup', 'draw', 'preload', 'mousePressed', 'mouseReleased', 'mouseClicked', 'mouseMoved', 'mouseDragged', 'doubleClicked', 'mouseWheel', 'keyPressed', 'keyReleased', 'keyTyped', 'windowResized', 'touchStarted', 'touchEnded', 'touchMoved'];
    const noJs = (l) => { let q = null; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'" || c === '`') q = c; else if (c === '/' && l[i + 1] === '/') return l.slice(0, i); } return l; };
    const lines = String(text).replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map(noJs);
    const src = lines.join('\n');
    const fdefs = []; src.replace(/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/g, (m, n, ps) => { if (!HOOKS.includes(n)) fdefs.push({ name: n, params: ps.split(',').filter((x) => x.trim()).length }); return m; });
    const esc$ = (n) => String(n).replace(/\$/g, '\\$');
    const fcalls = (n) => (src.match(new RegExp('(^|[^\\w$.])' + esc$(n) + '\\s*\\(', 'g')) || []).length - (src.match(new RegExp('function\\s+' + esc$(n) + '\\s*\\(', 'g')) || []).length;
    const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    const out = [];
    if (rules.defs) out.push({ label: `Write at least ${plural(rules.defs, 'function')} of your own`, ok: fdefs.length >= rules.defs });
    if (rules.params) out.push({ label: `Write a function with at least ${plural(rules.params, 'parameter')}`, ok: fdefs.some((d) => d.params >= rules.params) });
    if (rules.calls) out.push({ label: rules.calls === 1 ? 'Call your function' : `Call one of your functions at least ${rules.calls} times`, ok: Math.max(0, ...fdefs.map((d) => fcalls(d.name))) >= rules.calls });
    if (rules.loops) out.push({ label: rules.loops === 1 ? 'Use a loop' : `Use at least ${rules.loops} loops`, ok: lines.filter((l) => /\b(for|while)\s*\(/.test(l)).length >= rules.loops });
    if (rules.returns) out.push({ label: 'Use return to give a value back', ok: lines.filter((l) => /\breturn\b/.test(l)).length >= rules.returns });
    (rules.uses || []).forEach((n) => out.push({ label: `Use ${n}`, ok: new RegExp('(^|[^\\w$])' + esc$(n) + '([^\\w$]|$)').test(src) }));
    const flatP = src.replace(/\s+/g, '');
    (rules.contains || []).forEach((frag) => out.push({ label: `Your code has ${frag}`, ok: flatP.includes(String(frag).replace(/\s+/g, '')) }));
    return out;
  }
  // kind 'microbit' / 'arcade': MakeCode JavaScript (main.ts). Comments are // and /* */; everything is compared with
  // spaces removed, so `basic.forever(function () {` and `basic.forever(function(){` match.
  //   inside: { "basic.forever": [fragments] }   fragments in the first { ... } block after each place the key appears
  //   count: { "basic.show": 3 }                 a fragment appears at least this many times
  //   defs / params / calls                      named functions (`function name (points: number)`); event blocks
  //                                              are anonymous `function ()`, so they never count as a definition
  // Labels are for teachers and the validator; students working in blocks see the check's own text instead.
  // kind 'appbuilder': App Builder's project as plain text, one line per event (playground-appbuilder/README.md):
  //   `event: when SaveButton is clicked > when BedBox text = "⬜" | do: Set BedBox text to "✅"; Add 1 to variable Glasses`
  //   contains: [fragments]          somewhere in the project (spaces ignored, as elsewhere)
  //   event: [[fragments], ...]      each list must all be on ONE event line (its conditions, its parents' and its actions)
  //   lacks: [fragments]             must not appear (for "the cap is not on the click event any more")
  // Labels are for teachers and the validator; students see the check's own text.
  if (kind === 'appbuilder') {
    const flatA = (s) => String(s).replace(/\s+/g, '');
    const lines = String(text).split('\n').filter((l) => l.startsWith('event:')).map(flatA);
    const all = flatA(text);
    const out = [];
    const own = (frag, lacks) => ownTestWords(frag, lacks, text)?.label; // about the student's own tests: in plain words
    (rules.contains || []).forEach((frag) => out.push({ label: own(frag, false) || `Has ${frag}`, ok: all.includes(flatA(frag)) }));
    (rules.event || []).forEach((frags) => { const fs = [].concat(frags); out.push({ label: `One event with ${fs.join(' + ')}`, ok: lines.some((l) => fs.every((f) => l.includes(flatA(f)))) }); });
    (rules.lacks || []).forEach((frag) => out.push({ label: own(frag, true) || `No ${frag}`, ok: !all.includes(flatA(frag)) }));
    return out;
  }
  if (kind === 'microbit' || kind === 'arcade') {
    const plain = String(text).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    const flatM = (s) => String(s).replace(/\s+/g, '');
    const fm = flatM(plain);
    const block = (key) => {
      const out = []; let i = 0; const k = flatM(key);
      while ((i = fm.indexOf(k, i)) >= 0) {
        const j = fm.indexOf('{', i + k.length); if (j < 0) break; let d = 0;
        for (let x = j; x < fm.length; x++) { if (fm[x] === '{') d++; else if (fm[x] === '}' && --d === 0) { out.push(fm.slice(j + 1, x)); break; } }
        i = j;
      }
      return out.join('|');
    };
    const fdefs = []; plain.replace(/function\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/g, (m, n, ps) => { fdefs.push({ name: n, params: ps.split(',').filter((x) => x.trim()).length }); return m; });
    const fcalls = (n) => (plain.match(new RegExp('\\b' + n + '\\s*\\(', 'g')) || []).length - 1;
    const out = [];
    (rules.contains || []).forEach((frag) => out.push({ label: `Has ${frag}`, ok: fm.includes(flatM(frag)) }));
    Object.keys(rules.inside || {}).forEach((key) => { const b = block(key); [].concat(rules.inside[key]).forEach((frag) => out.push({ label: `Inside ${key}: ${frag}`, ok: b.includes(flatM(frag)) })); });
    Object.keys(rules.count || {}).forEach((frag) => out.push({ label: `${frag} at least ${rules.count[frag]} times`, ok: fm.split(flatM(frag)).length - 1 >= rules.count[frag] }));
    if (rules.defs) out.push({ label: `At least ${rules.defs} function${rules.defs === 1 ? '' : 's'} of your own`, ok: fdefs.length >= rules.defs });
    if (rules.params) out.push({ label: `A function with at least ${rules.params} parameter${rules.params === 1 ? '' : 's'}`, ok: fdefs.some((d) => d.params >= rules.params) });
    if (rules.calls) out.push({ label: rules.calls === 1 ? 'Call your function' : `Call one of your functions at least ${rules.calls} times`, ok: Math.max(0, ...fdefs.map((d) => fcalls(d.name))) >= rules.calls });
    return out;
  }
  // Comments end at the line's end; a # inside quotes ("#" * 5, "#ff0000") is text, not a comment.
  const noComment = (l) => { let q = null; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '#') return l.slice(0, i); } return l; };
  const code = String(text).split('\n').map(noComment);
  const defs = [];
  code.forEach((l) => { const m = l.match(/^\s*def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/); if (m) defs.push({ name: m[1], params: m[2].split(',').filter((x) => x.trim()).length }); });
  const count = (re) => code.filter((l) => re.test(l)).length;
  const callsOf = (name) => code.filter((l) => !/^\s*def\s/.test(l)).reduce((n, l) => n + (l.match(new RegExp('\\b' + name + '\\s*\\(', 'g')) || []).length, 0);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const out = [];
  if (rules.defs) out.push({ label: `Define at least ${plural(rules.defs, 'function')} with def`, ok: defs.length >= rules.defs });
  if (rules.params) out.push({ label: `Write a function with at least ${plural(rules.params, 'parameter')}`, ok: defs.some((d) => d.params >= rules.params) });
  if (rules.calls) out.push({ label: rules.calls === 1 ? 'Call your function' : `Call one of your functions at least ${rules.calls} times`, ok: Math.max(0, ...defs.map((d) => callsOf(d.name))) >= rules.calls });
  if (rules.loops) out.push({ label: rules.loops === 1 ? 'Use a loop' : `Use at least ${rules.loops} loops`, ok: count(/^\s*(for|while)\b/) >= rules.loops });
  if (rules.returns) out.push({ label: 'Use return to give a value back', ok: count(/^\s*return\b/) >= rules.returns });
  (rules.uses || []).forEach((n) => out.push({ label: `Use ${n}`, ok: code.some((l) => new RegExp('\\b' + n + '\\b').test(l)) }));
  (rules.imports || []).forEach((m) => out.push({ label: `Import from ${m}`, ok: code.some((l) => new RegExp('^\\s*(from|import)\\s+' + m + '\\b').test(l)) }));
  // contains: code fragments that must appear somewhere (spaces ignored, comments skipped), shown as written.
  const flat = code.join('\n').replace(/\s+/g, '');
  (rules.contains || []).forEach((frag) => out.push({ label: `Your code has ${frag}`, ok: flat.includes(String(frag).replace(/\s+/g, '')) }));
  return out;
}

/** Playground features (not snippets) that a step can unlock for the turtle playground. */
export const FEATURES = [
  { id: 'save-as-button', label: 'Save selection as button', hint: 'Turn code the student selects (or a def) into their own button.' },
  { id: 'my-module', label: '+ module (own module file)', hint: 'Let the student write their own module file and import from it.' },
];

/** Stable id for a snippet, from its label: "for loop" -> "for-loop". */
export const snippetId = (label) => String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Which playground (and so which snippet list) a step's unlocks refer to. */
// The Python playground (Pyodide) shares the turtle playground's Python snippets, unlocks and code rules.
export const unlockKind = (lesson, step) => (['python', 'microstudio'].includes(step.config.try?.playground) ? 'turtle' : step.config.try?.playground === 'dom' ? 'html' : step.config.try?.playground) || (lesson.language === 'html' ? 'html' : lesson.language === 'javascript' ? 'p5' : lesson.language === 'sql' ? 'sql' : lesson.language === 'science' ? 'science' : 'turtle');

export const DEFAULT_PACING = {
  typeCps: 55,        // characters per second when code is "typed" into the stage's code panel
  keyDelayMs: 150,    // delay between keystrokes in app fields
  preRollMs: 700,     // hold before the first action
  postRollMs: 1800,   // hold after the last action
  cursorMs: 800,      // time the pointer takes to travel to a target
  afterActionMs: 450, // beat after each click/type
};


/** Read a code reference "file" or "file#region" via read(file). */
export function snippetFrom(read, ref) {
  const [file, region] = String(ref).split('#');
  let text = read(file);
  if (text === undefined || text === null) throw new Error(`code reference "${ref}": file not found`);
  if (file !== 'context.yml' && String(text).includes('{{')) {
    let c; try { c = read('context.yml'); } catch { c = undefined; }
    if (c) text = expandContext(text, contextFrom(c, file), file);
  }
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');
  const marker = /^\s*(?:#|\/\/|<!--|\/\*|%%)\s*(end)?region\b\s*:?\s*([\w-]*)/; // %%: Mermaid (diagrams.mmd)
  let out = lines;
  if (region) {
    let on = false;
    out = [];
    for (const line of lines) {
      const m = line.match(marker);
      if (m && !m[1] && m[2] === region) { on = true; continue; }
      if (m && m[1] && on) { on = false; break; }
      if (on) out.push(line);
    }
    if (!out.length) throw new Error(`code reference "${ref}": region "${region}" not found or empty`);
  }
  return out.filter((l) => !marker.test(l)).join('\n').replace(/^\n+|\s+$/g, '') + '\n';
}

/**
 * Split display code into files. A line "# file: name.py" (or "<!-- file: name -->", "// file: name")
 * starts a new file, so several programs show as separate panels and never as one file.
 * Returns [{ name, code }]; code with no marker is one file with name ''.
 */
export function splitFiles(code) {
  const mark = /^\s*(?:#|\/\/|<!--)\s*file:\s*([\w.\-/]+)\s*(?:-->)?\s*$/;
  const files = [];
  let cur = null;
  for (const line of String(code).replace(/\n$/, '').split('\n')) {
    const m = line.match(mark);
    if (m) { cur = { name: m[1], lines: [] }; files.push(cur); continue; }
    if (!cur) { cur = { name: '', lines: [] }; files.push(cur); }
    cur.lines.push(line);
  }
  return files
    .map((f) => ({ name: f.name, code: f.lines.join('\n').replace(/^\n+|\s+$/g, '') + '\n' }))
    .filter((f) => f.name || f.code.trim());
}

/** Bug answers as "line" (one file) or "file:line" (several files) keys, the same keys the page uses. */
export function bugKeys(answer) {
  return (Array.isArray(answer) ? answer : [answer]).map((a) => String(a).trim());
}

/** Parse lesson.md text into a lesson object (no files touched). */
// Option order (12 Oct 2026). Authors write the right option first; the page, guide, deck and worksheet show a fixed
// shuffle of it, so the answer is not always first. The order is seeded by the lesson and the question, so it is the
// same on every build. Options that are numbers are sorted instead. Catch-all options ("None of them", "Neither",
// "You cannot tell", ...) stay last. `shuffle: false` on a check keeps the authored order. `answer` and per-option
// `feedback` are remapped; `authoredAnswer` keeps the original index for messages that quote it.
const CATCH_ALL = /^(none|all|both|neither)( of (these|them|those|the above))?[.!]?$|^(you )?(can('|no)?t|cannot) tell|^not enough (information|to tell)|^it depends/i;
function seeded(text) {
  let h = 2166136261; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function () { h |= 0; h = h + 0x6D2B79F5 | 0; let x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
function optionValue(o) {
  const t = String(o).trim().replace(/[−–]/g, '-').replace(/,(?=\d{3}\b)/g, '').replace(/\s*(%|°|cm|m|km|kg|g|L|mL|s)$/, '');
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  const f = /^(-?\d+)\/(\d+)$/.exec(t); if (f && Number(f[2])) return Number(f[1]) / Number(f[2]);
  return null;
}
export function arrangeOptions(k, seed) {
  if (!k || typeof k !== 'object' || !['question', 'predict'].includes(k.type) || k.shuffle === false) return k;
  const opts = k.options;
  if (!Array.isArray(opts) || opts.length < 2 || !opts.every((o) => typeof o === 'string')) return k;
  if (k.type === 'question' && !(Number.isInteger(k.answer) && k.answer >= 0 && k.answer < opts.length)) return k;
  if (k.feedback !== undefined && !(Array.isArray(k.feedback) && k.feedback.length === opts.length)) return k;
  const idx = opts.map((_, i) => i);
  let order;
  const vals = opts.map(optionValue);
  if (vals.every((v) => v !== null)) order = idx.slice().sort((a, b) => vals[a] - vals[b]);
  else {
    const last = idx.filter((i) => CATCH_ALL.test(opts[i].trim())), rest = idx.filter((i) => !last.includes(i));
    const rnd = seeded(seed + '|' + String(k.q || '') + '|' + opts.join('|'));
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    order = rest.concat(last);
  }
  const out = { ...k, options: order.map((i) => opts[i]) };
  if (k.type === 'question') { out.answer = order.indexOf(k.answer); out.authoredAnswer = k.answer; }
  if (k.feedback !== undefined) out.feedback = order.map((i) => k.feedback[i]);
  return out;
}

/**
 * Code can live in lesson.md itself: a fenced block whose first line is "```code file#region" holds that region of
 * "file", which then needs no file of its own (the references `file#region` in steps, clips and checks are unchanged).
 * Returns { rest, inline }: the text with those blocks cut out, and { 'file': 'text with region markers' } for read().
 */
export function extractInlineCode(text) {
  const inline = {};
  const marks = (file, name) => /\.(html?|xml|svg|md)$/i.test(file) ? [`<!-- region: ${name} -->`, '<!-- endregion -->']
    : /\.css$/i.test(file) ? [`/* region: ${name} */`, '/* endregion */']
    : /\.(py|rb|sh|yml|yaml)$/i.test(file) ? [`# region: ${name}`, '# endregion']
    : /\.mmd$/i.test(file) ? [`%% region: ${name}`, '%% endregion'] : [`// region: ${name}`, '// endregion'];
  // A ```context block (tools/context-core.mjs) is readable as the file context.yml, so starters can expand {{ }} from it.
  text = text.replace(CONTEXT_RE, (_, body) => { inline['context.yml'] = body + '\n'; return ''; });
  const rest = text.replace(/^```code[ \t]+([\w.\-/]+)#([\w-]+)[ \t]*\n([\s\S]*?)\n```[ \t]*$\n?/gm, (_, file, name, body) => {
    const [open, close] = marks(file, name);
    inline[file] = (inline[file] ? inline[file] + '\n' : '') + `${open}\n${body}\n${close}\n`;
    return '';
  });
  return { rest, inline };
}

export function parseLessonText(raw, slug = 'lesson') {
  raw = raw.replace(/\r\n/g, '\n');
  // Swappable context: the block is cut out and every {{ expression }} in the lesson is replaced from its data.
  let context;
  const cm = raw.match(CONTEXT_RE);
  if (cm) { context = { ...contextFrom(cm[1], slug), text: cm[1] + '\n' }; raw = expandContext(raw.replace(CONTEXT_RE, ''), context, slug); }
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) throw new Error(`${slug}: lesson.md must start with --- frontmatter ---`);
  const meta = YAML.parse(fm[1]) || {};
  const ic = extractInlineCode(raw.slice(fm[0].length));
  let rest = ic.rest;
  // Teacher notes can live in the lesson: a ```teacher block (the fields of teacher.yml) is cut out here, so it never
  // reaches the student page. The last such block wins; a teacher.yml beside the lesson is read only when there is none.
  let teacher, classPlan;
  const tb = [...rest.matchAll(/^```teacher[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm)].pop();
  if (tb) {
    try { teacher = YAML.parse(tb[1]) || {}; } catch (e) { throw new Error(`${slug}: the teacher block is not valid YAML (${String(e.message).split('\n')[0]})`); }
    rest = rest.replace(/^```teacher[ \t]*\n[\s\S]*?\n```[ \t]*$\n?/gm, '');
    // `class:` inside the block holds the class plan (the fields of content/<course>/class/<lesson>.yml).
    if (teacher && typeof teacher === 'object' && teacher.class !== undefined) { classPlan = teacher.class || {}; delete teacher.class; }
  }
  // ```test blocks: behaviour tests for an App Builder step or task (the one whose text they sit in; before the first
  // ### task, the first task). Never shown; kept as text on the step's or task's config.tests for App Builder to run
  // (waypoints-tools app-builder/src/edu/behaviour-tests.js; Project doc claude/handoff-behaviour-tests.md).
  const takeTests = (text) => { const found = []; const out = text.replace(/^```test[ \t]*\n([\s\S]*?)\n```[ \t]*$\n?/gm, (_, b) => { found.push(b); return ''; }); return [out, found.join('\n\n')]; };
  const parts = rest.split(/^## /m);
  const intro = parts.shift().trim();
  const steps = parts.map((chunk, i) => {
    const nl = chunk.indexOf('\n');
    const title = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
    let body = nl === -1 ? '' : chunk.slice(nl + 1);
    let config = {};
    const m = body.match(/```step\n([\s\S]*?)\n```\n?/);
    // Only the first step block in a section is read; validate flags the rest (they would show as text).
    const extraSteps = Math.max(0, (body.match(/^```step[ \t]*$/gm) || []).length - 1);
    if (m) {
      config = YAML.parse(m[1]) || {};
      body = body.replace(m[0], '');
      // A smaller: lead-in's options are arranged like any check's (seeded shuffle, catch-alls last).
      const lead = (o) => (o?.smaller?.check ? { ...o, smaller: { ...o.smaller, check: arrangeOptions(o.smaller.check, slug + '~smaller') } } : o);
      if (config.check) config.check = arrangeOptions(config.check, slug);
      config = lead(config);
      if (Array.isArray(config.tasks)) config.tasks = config.tasks.map((t) => lead(t && typeof t === 'object' && t.check ? { ...t, check: arrangeOptions(t.check, slug) } : t));
    }
    // "### Heading" lines inside a step are its tasks (sub-pills). One or no heading: the step has a single task.
    const secs = body.split(/^### /m);
    let [lead, leadTests] = takeTests(secs.shift());
    let tasks = [];
    if (secs.length >= 2) {
      tasks = secs.map((t, n) => {
        const nl2 = t.indexOf('\n');
        const [tbody, tt] = takeTests(nl2 === -1 ? '' : t.slice(nl2 + 1));
        const tests = [n === 0 ? leadTests : '', tt].filter(Boolean).join('\n\n');
        const tconfig = (Array.isArray(config.tasks) && config.tasks[n] && typeof config.tasks[n] === 'object') ? config.tasks[n] : {};
        return { index: n + 1, id: `step-${i + 1}#t${n + 1}`, title: (nl2 === -1 ? t : t.slice(0, nl2)).trim(), body: tbody.trim(), config: tests ? { ...tconfig, tests } : tconfig };
      });
      body = lead;
    } else {
      const [b, tests] = takeTests(body);
      body = b;
      if (tests) config = { ...config, tests };
    }
    return { index: i + 1, id: `step-${i + 1}`, title, body: body.trim(), config, tasks, ...(extraSteps ? { extraSteps } : {}) };
  });
  if (context) ic.inline['context.yml'] = context.text;
  return {
    ...(context ? { context } : {}),
    ...(Object.keys(ic.inline).length ? { inline: ic.inline } : {}),
    ...(teacher ? { teacher } : {}),
    ...(classPlan ? { classPlan } : {}),
    slug,
    depth: slug.split('/').length,
    title: meta.title || slug,
    summary: meta.summary || '',
    author: meta.author ? String(meta.author) : '',
    order: Number.isFinite(Number(meta.order)) && meta.order !== null && meta.order !== '' ? Number(meta.order) : null,
    hook: meta.hook ? String(meta.hook).trim() : '',
    unit: meta.unit ? String(meta.unit) : '',          // the unit (group of lessons) in the course's index.md
    optional: meta.optional === true,                // an optional lesson: not needed to finish the course
    introduces: Array.isArray(meta.introduces) ? meta.introduces.map(String) : [],   // concept ids taught here (tools/concepts.mjs)
    assumes: Array.isArray(meta.assumes) ? meta.assumes.map(String) : [],         // concept ids taught in an earlier lesson
    recipes: Array.isArray(meta.recipes) ? meta.recipes.map(String) : [],         // on screen, labelled "copy this for now"
    node: meta.node == null ? [] : [].concat(meta.node).map(String),               // progression node(s) taught here (tools/progressions.mjs)
    uses: Array.isArray(meta.uses) ? meta.uses.map(String) : [],                  // descriptors or nodes relied on that the data does not record
    woven: meta.woven == null ? [] : [].concat(meta.woven).map(String),           // woven-strand descriptors practised here (science Human endeavour, Inquiry)
    teachers: meta.teachers ? String(meta.teachers).trim() : '',
    modules: Array.isArray(meta.modules) ? meta.modules.map(String) : [],
    language: meta.language || 'python',
    shape: ['design', '5e', 'primer', 'speech', 'build'].includes(meta.shape) ? meta.shape : '',  // build: build-along (Try the finished app, Build in short steps with a clip each, Check, Make it yours; App Builder apps); speech: a talk, any subject (Purpose and audience, Plan, Script, Cue cards, Rehearse, Present and check); design: a design-cycle project (Inquire, Develop, Create, Test, Evaluate); 5e: 5E words outside science (Digital systems); primer: one idea, any subject (Think first, The idea, Check, Apply)
    extensions: meta.extensions,                     // MakeCode extensions by key (MAKECODE_EXTENSIONS), e.g. [robot]
    app: meta.app || null,
    pacing: { ...DEFAULT_PACING, ...(meta.pacing || {}) },
    voice: meta.voice ?? null,                       // voiceover for this lesson's clips (see voiceSpec, AUTHORING.md)
    intro,
    steps,
    // explainClip (frontmatter): a captioned clip shown in the "Explain it to me" panel. It is recorded and validated
    // like a step's clip, as a pseudo-step with id "explain" (clips/explain.mp4).
    explainPicture: meta.explainPicture || null,   // a picture of a region's page in the Explain it to me panel (see pictureItems)
    explainDiagram: meta.explainDiagram ?? null,  // a Mermaid diagram in the Explain it to me panel (tools/diagram-core.mjs)
    explainStep: meta.explainClip && typeof meta.explainClip === 'object' && !Array.isArray(meta.explainClip)
      ? { index: 0, id: 'explain', title: 'Explain it to me', body: '', tasks: [], config: { stage: 'info', app: true, ...meta.explainClip } }
      : null,
  };
}

/** known (optional): { turtle: Set<snippet id>, html: Set<...> } to check `unlocks` ids against. */
/** A step video kept in the lesson's own folder: a bare file name (no folders), .mp4 or .webm. */
export const LOCAL_VIDEO = /^[\w-][\w.-]*\.(mp4|webm)$/i;
export function validateLessonCore(lesson, read, known, shared = {}) {
  // Modules this lesson offers: a file next to lesson.md wins over a shared one in modules/.
  const errs = [];
  const moduleSource = (name) => read(`${name}.py`) ?? shared[name];
  if (lesson.modules?.length) {
    known = { ...known };
    const ids = new Set(known.turtle || []);
    for (const f of FEATURES) ids.add(f.id);
    for (const name of lesson.modules) {
      const src = /^[a-z][a-z0-9_]*$/.test(name) ? moduleSource(name) : undefined;
      if (src === undefined) { errs.push(`${lesson.slug} › frontmatter: module "${name}" not found (add ${name}.py next to lesson.md or in modules/; names are lowercase letters, digits and _)`); continue; }
      for (const fn of scanModule(src)) ids.add(`${name}.${fn.name}`);
    }
    if (known.turtle) known.turtle = ids;
  }
  // Swappable context: the lesson's claims about its data (assert:) must hold for the data it carries.
  if (lesson.context) for (const m of failedAsserts(lesson.context, lesson.slug)) errs.push(m);
  const snip = (ref) => snippetFrom(read, ref);
  // expected: file#region whose page is shown (as a picture, no code) behind "Show the expected result". HTML playground only.
  // picture: a region's page shown beside the code (HTML lessons; not on Predict or Run, where it would give the answer away).
  const validatePicture = (v, where, stage) => {
    if (v === undefined) return;
    const sp = pictureSpec(v);
    if (!sp) return err(where, 'picture must be a code reference, such as page.html#combos, or { ref: page.html#combos, boxes: true }');
    if (lesson.language === 'makecode' && where === 'explainPicture') { try { snip(sp.ref); } catch (e) { err(where, `explainPicture: ${e.message}`); } return; } // shown as blocks
    if (usesBoardPictures(lesson)) {
      // A board setup, drawn as a picture by render-pictures (the board as students see it, without its controls).
      if (stage === 'predict' || stage === 'run') return err(where, 'picture would give the prediction away: use it on Investigate, Modify, Make or info steps');
      let setup = ''; try { setup = snip(sp.ref); } catch (e) { return err(where, `picture: ${e.message}`); }
      if (!/^\s*widget\s*:/m.test(setup)) err(where, `picture: ${sp.ref} is not a board setup (it needs a "widget:" line)`);
      return;
    }
    if (lesson.language !== 'html' && lesson.language !== 'javascript') return err(where, lesson.language === 'makecode' ? 'picture works in HTML lessons only (MakeCode lessons can use explainPicture, shown as blocks)' : 'picture works in HTML, p5.js, maths and science lessons only');
    if (stage === 'predict' || stage === 'run') return err(where, 'picture would give the prediction away: use it on Investigate, Modify, Make or info steps');
    try { snip(sp.ref); } catch (e) { err(where, `picture: ${e.message}`); }
  };
  // appPicture (21 Dec 2026): steps to do in the running solution app before its picture is taken (render-pictures'
  // appbuilder section, shown in App Builder's Hint panel), such as - click: SaveButton. Kept in step with
  // playground-appbuilder/app-steps.mjs (the same seven kinds); check-appbuilder checks the names against the solution.
  const validateAppPicture = (v, where, c, own) => {
    if (v === undefined) return;
    if (c.try?.playground !== 'appbuilder') return err(where, 'appPicture is for App Builder steps (try: { playground: appbuilder })');
    if ((Array.isArray(c.clip) && c.clip.length) || (Array.isArray(own?.clip) && own.clip.length)) return err(where, 'appPicture has no effect here: a step with a clip shows the clip\'s last frame instead');
    if (!Array.isArray(v) || !v.length) return err(where, 'appPicture must be a list of steps, such as - click: SaveButton');
    v.forEach((st, i) => {
      const keys = st && typeof st === 'object' && !Array.isArray(st) ? Object.keys(st) : [];
      const k = keys[0], x = st?.[k];
      if (keys.length !== 1 || !['click', 'type', 'choose', 'row', 'draw', 'key', 'wait'].includes(k)) return err(where, `appPicture step ${i + 1}: use one of click, type, choose, row, draw, key, wait (such as - click: SaveButton)`);
      if (k === 'draw' && !(typeof x === 'string' && x.trim())) err(where, `appPicture step ${i + 1}: draw needs an object name`);
      if (k === 'click' && !((typeof x === 'string' && x.trim()) || (Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && Number.isInteger(x[1]) && x[1] >= 0))) err(where, `appPicture step ${i + 1}: click needs an object name, or [name, copy from 0]`);
      if (k === 'type' && !(Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && x[1] != null)) err(where, `appPicture step ${i + 1}: type needs [object name, text]`);
      if (k === 'choose' && !(Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && x[1] != null)) err(where, `appPicture step ${i + 1}: choose needs [object name, option text]`);
      if (k === 'row' && !(Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && Number.isInteger(x[1]) && x[1] >= 0)) err(where, `appPicture step ${i + 1}: row needs [object name, position from 0]`);
      if (k === 'key' && !(typeof x === 'string' && x.trim())) err(where, `appPicture step ${i + 1}: key needs a key name, such as Space`);
      if (k === 'wait' && !(Number.isFinite(x) && x >= 0 && x <= 10000)) err(where, `appPicture step ${i + 1}: wait needs milliseconds, 0 to 10000`);
    });
  };
  validatePicture(lesson.explainPicture ?? undefined, 'explainPicture', 'info');
  const validateExpected = (v, where, c) => {
    if (v === undefined) return;
    if (typeof v !== 'string' || !v.trim()) return err(where, 'expected must be a code reference, such as page.html#sol-make');
    if (!c.try) return err(where, 'expected needs the step to have a try playground');
    if (((c.try.playground === 'dom' ? 'html' : c.try.playground) || (lesson.language === 'html' ? 'html' : 'turtle')) !== (lesson.language === 'javascript' ? 'p5' : 'html')) return err(where, 'expected works in the HTML playground only (for turtle, use an output-only clip: see AUTHORING.md)');
    try { snip(v); } catch (e) { err(where, `expected: ${e.message}`); }
  };
  const err = (where, msg) => errs.push(`${lesson.slug} › ${where}: ${msg}`);
  // Diagrams (Mermaid; tools/diagram-core.mjs): the field, its source region and where it may go.
  for (const d of diagramItems(lesson)) for (const m of diagramProblems(d.raw, { stage: d.stage, snip, explain: d.key === 'explain' || d.key.startsWith('class-') })) err(d.where, m);
  const hasClips = lesson.steps.some((s) => s.config.clip) || !!lesson.explainStep?.config.clip;

  if (!lesson.steps.length) err('lesson', 'no steps (each step starts with "## Title")');
  if (hasClips) {
    if (!lesson.app?.command) err('frontmatter', 'app.command is required when any step has a clip');
    if (!lesson.app?.url) err('frontmatter', 'app.url is required when any step has a clip');
  }
  if (lesson.voice !== null && lesson.voice !== undefined && lesson.voice !== false) {
    const vs = voiceSpec(lesson.voice);
    if (!vs) err('frontmatter', 'voice must be true, a voice name, or { name, speed }');
    else {
      if (!VOICES.includes(vs.name)) err('frontmatter', `voice: "${vs.name}" is not one of ${VOICES.join(', ')}`);
      if (!(vs.speed >= 0.7 && vs.speed <= 1.4)) err('frontmatter', 'voice.speed must be between 0.7 and 1.4');
    }
  }
  if (lesson.app?.layout && !LAYOUTS.includes(lesson.app.layout)) err('frontmatter', `app.layout must be one of ${LAYOUTS.join(', ')}`);
  if (lesson.extensions !== undefined) {
    if (lesson.language !== 'makecode') err('frontmatter', 'extensions works in MakeCode lessons only (language: makecode)');
    else if (!Array.isArray(lesson.extensions)) err('frontmatter', 'extensions must be a list, such as [robot]');
    else lesson.extensions.forEach((k) => {
      const e = MAKECODE_EXTENSIONS[k];
      if (!e) return err('frontmatter', `extensions: "${k}" is not one of ${Object.keys(MAKECODE_EXTENSIONS).join(', ')}`);
      lesson.steps.forEach((s) => { const pg = s.config.try?.playground; if (pg && MAKECODE_KINDS.includes(pg) && pg !== e.target) err(`step ${s.id}`, `the ${k} extension works in the ${e.target} playground only`); });
    });
  }

  // One check (a step's, or a task's). c is the step config, for what a check needs from the step (a playground).
  const validateCheck = (k, where, c) => {
    if (!k || typeof k !== 'object' || Array.isArray(k) || !CHECK_TYPES.includes(k.type)) return err(where, `check.type must be one of ${CHECK_TYPES.join(', ')}`);
    const str = (v) => typeof v === 'string' && v.trim();
    if (k.fault !== undefined && !FAULTS.includes(k.fault)) err(where, `check fault must be one of ${FAULTS.join(', ')}`);
    if (k.misconception !== undefined && !/^[a-z][a-z0-9-]*$/.test(String(k.misconception))) err(where, 'check misconception must be a concept id such as return-vs-print (lowercase, hyphens)');
    if (k.type === 'reflect') { if (!str(k.text)) err(where, 'check (reflect) needs text, e.g. "I can explain why the turtle turns"'); }
    else if (k.type === 'code') {
      if (!str(k.text)) err(where, 'check (code) needs text, e.g. "Write a function and call it"');
      const r = k.rules;
      if (!r || typeof r !== 'object' || Array.isArray(r)) err(where, `check (code) needs rules, a mapping using ${CODE_RULES.join(', ')}`);
      else {
        for (const key of Object.keys(r)) if (![...CODE_RULES, ...SQL_RULES, ...APPBUILDER_RULES].includes(key)) err(where, `unknown code rule "${key}" (use ${CODE_RULES.join(', ')})`);
        for (const key of ['defs', 'calls', 'loops', 'returns', 'params']) if (r[key] !== undefined && !(Number.isInteger(r[key]) && r[key] > 0)) err(where, `code rule ${key} must be a whole number above 0`);
        if (r.uses !== undefined && !(Array.isArray(r.uses) && r.uses.every((m) => /^\w+$/.test(String(m))))) err(where, 'code rule uses must be a list of names, such as [pencolor]');
        if (r.imports !== undefined && !(Array.isArray(r.imports) && r.imports.every((m) => /^\w+$/.test(String(m))))) err(where, 'code rule imports must be a list of module names');
        if (r.contains !== undefined && !(Array.isArray(r.contains) && r.contains.every((f) => typeof f === 'string' && f.trim()))) err(where, 'code rule contains must be a list of code fragments, such as ["inside(x, y"]');
        const frags = (v) => Array.isArray(v) ? v.every((f) => typeof f === 'string' && f.trim()) : typeof v === 'string' && v.trim();
        if (r.inside !== undefined && !(r.inside && typeof r.inside === 'object' && !Array.isArray(r.inside) && Object.keys(r.inside).length && Object.values(r.inside).every(frags))) err(where, 'code rule inside must map a block to code fragments, such as { "basic.forever": ["basic.pause("] }');
        if (r.count !== undefined && !(r.count && typeof r.count === 'object' && !Array.isArray(r.count) && Object.keys(r.count).length && Object.values(r.count).every((n) => Number.isInteger(n) && n > 0))) err(where, 'code rule count must map a code fragment to a whole number, such as { "basic.show": 3 }');
        if (r.rows !== undefined && !(Number.isInteger(r.rows) && r.rows >= 0)) err(where, 'code rule rows must be a whole number (0 or more)');
        if (r.columns !== undefined && !(Array.isArray(r.columns) && r.columns.length && r.columns.every((f) => typeof f === 'string' && f.trim()))) err(where, 'code rule columns must be a list of column names');
        if (r.result !== undefined && !(typeof r.result === 'string' && r.result.trim())) err(where, 'code rule result must be the expected table as text: a header line, then one line per row, values joined by " | "');
        if (!Object.keys(r).length) err(where, 'check (code) needs at least one rule');
      }
      const pk = c.try ? ({ python: 'turtle', dom: 'html' }[c.try.playground] || c.try.playground || (lesson.language === 'html' ? 'html' : lesson.language === 'javascript' ? 'p5' : lesson.language === 'sql' ? 'sql' : 'turtle')) : null;
      if (!pk || !['turtle', 'html', 'p5', 'sql', 'appbuilder', ...MAKECODE_KINDS].includes(pk)) err(where, 'a code check needs a playground on the step (try: { starter: ... })');
      else if (pk === 'appbuilder') {
        for (const key of Object.keys(r || {})) if (!APPBUILDER_RULES.includes(key)) err(where, `code rule ${key} does not work in App Builder (use ${APPBUILDER_RULES.join(', ')})`);
        if (r?.event !== undefined && !(Array.isArray(r.event) && r.event.every((e) => Array.isArray(e) && e.length && e.every((f) => typeof f === 'string' && f.trim())))) err(where, 'code rule event must be a list of fragment lists, such as [["when SaveButton is clicked", "Add 1 to variable Minutes"]]');
        if (r?.lacks !== undefined && !(Array.isArray(r.lacks) && r.lacks.every((f) => typeof f === 'string' && f.trim()))) err(where, 'code rule lacks must be a list of fragments');
      }
      else if (r && typeof r === 'object') {
        const allowedR = pk === 'sql' ? SQL_RULES : pk === 'html' ? HTML_RULES : pk === 'p5' ? P5_RULES : MAKECODE_KINDS.includes(pk) ? MAKECODE_RULES : CODE_RULES.filter((x) => !['tags', 'inside', 'count'].includes(x));
        const pname = pk === 'sql' ? 'SQL' : pk === 'html' ? 'HTML' : pk === 'p5' ? 'p5.js' : MAKECODE_KINDS.includes(pk) ? 'MakeCode' : 'turtle';
        for (const key of Object.keys(r)) if (CODE_RULES.includes(key) && !allowedR.includes(key)) err(where, `code rule ${key} does not work in the ${pname} playground (use ${allowedR.join(', ')})`);
        if (r.tags !== undefined && !(Array.isArray(r.tags) && r.tags.every((t) => /^[a-z][a-z0-9]*$/i.test(String(t))))) err(where, 'code rule tags must be a list of tag names without brackets, such as [ul, li]');
      }
    }
    else if (k.type === 'question') {
      if (!str(k.q)) err(where, 'check (question) needs q');
      if (!Array.isArray(k.options) || k.options.length < 2 || !k.options.every((o) => typeof o === 'string')) err(where, 'check (question) needs options: a list of at least two strings');
      else if (!Number.isInteger(k.answer) || k.answer < 0 || k.answer >= k.options.length) err(where, `check.answer must be the number (from 0) of the correct option, 0 to ${k.options.length - 1}`);
      // feedback: what to say for each wrong option (same order as options; null or "" for none), aimed at the misconception behind it.
      if (k.feedback !== undefined && !(Array.isArray(k.feedback) && Array.isArray(k.options) && k.feedback.length === k.options.length && k.feedback.every((f) => f === null || typeof f === 'string'))) err(where, 'check (question) feedback must be a list with one entry per option (text, or null for none)');
    }
    else if (k.type === 'sort') {
      // Sort items into groups: options are the groups, items are [text, group] pairs (a group can be used many times).
      if (!Array.isArray(k.options) || k.options.length < 2 || !k.options.every(str)) err(where, 'check (sort) needs options: the groups, a list of at least two strings');
      else if (!Array.isArray(k.items) || k.items.length < 2 || !k.items.every((it) => Array.isArray(it) && it.length >= 2 && it.length <= 3 && str(it[0]) && k.options.includes(it[1]) && (it[2] === undefined || str(it[2])))) err(where, 'check (sort) needs items: a list of at least two [text, group] or [text, group, why] entries, each group one of the options');
    }
    else if (k.type === 'number') {
      if (!str(k.q)) err(where, 'check (number) needs q');
      if (typeof k.answer !== 'number' || !Number.isFinite(k.answer)) err(where, 'check (number) needs answer: a number');
      if (k.tolerance !== undefined && !(typeof k.tolerance === 'number' && k.tolerance >= 0)) err(where, 'check (number) tolerance must be 0 or more');
      if (k.feedback !== undefined && !(Array.isArray(k.feedback) && k.feedback.every((f) => Array.isArray(f) && f.length === 2 && Number.isFinite(Number(f[0])) && String(f[0]).trim() !== '' && str(f[1])))) err(where, 'check (number) feedback must be a list of ["a wrong number", "what to say"]');
    }
    else if (k.type === 'flag') {
      // A typed secret (capture-the-flag): only the SHA-256 of "wp-flag:" + the lowercased, trimmed answer is stored. tools/flag-hash.mjs makes it.
      if (!str(k.q)) err(where, 'check (flag) needs q');
      if (typeof k.hash !== 'string' || !/^[0-9a-f]{64}$/.test(k.hash)) err(where, 'check (flag) needs hash: 64 hex digits from tools/flag-hash.mjs');
    }
    else if (k.type === 'bug' || k.type === 'parsons') {
      let code = '';
      if (!str(k.code)) err(where, `check (${k.type}) needs code: a file#region reference`);
      else { try { code = snip(k.code); } catch (e) { err(where, `check.code: ${e.message}`); } }
      const lines = code.replace(/\n$/, '').split('\n');
      if (k.type === 'bug') {
        const files = code ? splitFiles(code) : [];
        const multi = files.length > 1 || (files[0] && files[0].name);
        const keys = k.answer === undefined || k.answer === null ? [] : bugKeys(k.answer);
        if (!keys.length) err(where, 'check (bug) needs answer: a line number, or a list of line numbers (counting from 1)');
        else if (code) {
          for (const key of keys) {
            const m = key.match(/^(?:(.+):)?(\d+)$/);
            const f = m && (m[1] ? files.find((x) => x.name === m[1]) : (!multi ? files[0] : null));
            if (!m || Number(m[2]) < 1) err(where, `check (bug) answer "${key}" must be a line number${multi ? ' written as file:line, such as program_b.py:6' : ''}`);
            else if (!f) err(where, multi ? `check (bug) answer "${key}" must name one of the files: ${files.map((x) => x.name).join(', ')} (as file:line)` : `check (bug) answer "${key}" names a file, but the code has no "# file:" lines`);
            else if (Number(m[2]) > f.code.replace(/\n$/, '').split('\n').length) err(where, `check (bug) answer "${key}" is past the end of ${f.name || 'the code'}`);
          }
        }
        
      } else {
        if (code && lines.filter((l) => l.trim()).length < 3) err(where, 'check (parsons) needs at least 3 lines of code');
        if (k.extra !== undefined && !(Array.isArray(k.extra) && k.extra.every((l) => typeof l === 'string' && l.trim()))) err(where, 'check (parsons) extra must be a list of spare lines');
      }
    }
    else if (k.type === 'match') {
      if (!Array.isArray(k.pairs) || k.pairs.length < 2 || !k.pairs.every((p) => Array.isArray(p) && p.length === 2 && p.every(str))) err(where, 'check (match) needs pairs: a list of at least two [left, right] pairs');
      else if (new Set(k.pairs.map((p) => p[1].trim())).size !== k.pairs.length) err(where, 'check (match) every right-hand item must be different');
    }
    else if (k.type === 'predict') {
      if (!str(k.q)) err(where, 'check (predict) needs q, e.g. "How many sides will the shape have?"');
      if (k.kind !== undefined && !['text', 'number'].includes(k.kind)) err(where, 'check (predict) kind must be text or number');
      if (k.options !== undefined && !(Array.isArray(k.options) && k.options.length >= 2 && k.options.every((o) => typeof o === 'string' && o.trim()))) err(where, 'check (predict) options must be a list of at least two strings');
      if (k.actual !== undefined && !str(String(k.actual))) err(where, 'check (predict) actual must be text, shown after the Run step');
    }
    else if (k.type === 'answer') {
      // A typed maths answer: any equivalent form passes (answer), or any equation the given values make true (equation).
      if (!str(k.q)) err(where, 'check (answer) needs q');
      const hasA = k.answer !== undefined && k.answer !== null && String(k.answer).trim() !== '';
      if (hasA === (k.equation !== undefined)) err(where, 'check (answer) needs exactly one of answer: (an expression or number) or equation: (values, such as { x: 6 })');
      // form: (expanded, simplified, factorised, subject x) is marked by Numbas (tools/maths-forms.mjs); validate.mjs
      // checks its answer and feedback in Node, since a wrong-form feedback answer is equivalent on purpose.
      const formed = k.form !== undefined;
      if (formed && !(['expanded', 'simplified', 'factorised', 'simplest', 'decimal'].includes(String(k.form)) || /^subject [a-zA-Z]$/.test(String(k.form)))) err(where, 'check (answer) form must be expanded, simplified, factorised, simplest, decimal or subject x (a letter)');
      if (formed && !hasA) err(where, 'check (answer) with form needs answer: (the expected answer in that form)');
      if (hasA && !formed) { try { MATH.parse(String(k.answer)); } catch (e) { err(where, `check (answer) answer "${k.answer}": ${e.message}`); } }
      if (k.equation !== undefined && !(k.equation && typeof k.equation === 'object' && !Array.isArray(k.equation) && Object.entries(k.equation).length && Object.entries(k.equation).every(([n, v]) => /^[a-zA-Z]$/.test(n) && typeof v === 'number'))) err(where, 'check (answer) equation must map one-letter variables to numbers, such as { x: 6 }');
      if (k.feedback !== undefined) {
        if (!Array.isArray(k.feedback) || !k.feedback.every((f) => Array.isArray(f) && f.length === 2 && str(String(f[0])) && str(f[1]))) err(where, 'check (answer) feedback must be a list of [wrong answer, what to say] pairs');
        else if (!formed) for (const [w] of k.feedback) { try { MATH.parse(String(w)); if (hasA && MATH.equivalent(String(w), String(k.answer))) err(where, `check (answer) feedback "${w}" is the right answer`); } catch (e) { err(where, `check (answer) feedback "${w}": ${e.message}`); } }
      }
    }
    else if (k.type === 'working') {
      // Maths working, one step per line: each line equal to the one before (or, for equations, with the same
      // solutions), the last in form:. Marked by Numbas (tools/maths-forms.mjs); validate runs example: through it.
      if (!str(k.q)) err(where, 'check (working) needs q');
      if (!str(String(k.start ?? ''))) err(where, 'check (working) needs start (the expression or equation to work from)');
      if (!Array.isArray(k.example) || !k.example.length || !k.example.every((l) => str(String(l)))) err(where, 'check (working) needs example: a model solution, one line per step');
      if (k.form !== undefined && !(['expanded', 'simplified', 'factorised', 'simplest', 'decimal'].includes(String(k.form)) || /^subject [a-zA-Z]$/.test(String(k.form)))) err(where, 'check (working) form must be expanded, simplified, factorised or subject x (a letter)');
      if (k.wrong !== undefined && !(Array.isArray(k.wrong) && k.wrong.every((w) => Array.isArray(w) && w.every((l) => str(String(l)))))) err(where, 'check (working) wrong must be a list of planted wrong solutions, each a list of lines');
    }
    else if (k.type === 'reasoning') {
      // Reasoning students own: free working (never marked), then the marked parts (an optional final answer and a
      // reason picked at one or two key steps), then a model solution to compare with and a self-check.
      if (!str(k.q)) err(where, 'check (reasoning) needs q');
      const steps = k.steps;
      const models = k.models;
      if (models !== undefined && !(Array.isArray(models) && models.length && models.every((m) => str(typeof m === 'string' ? m : m?.text) && (typeof m === 'string' || m.title === undefined || str(String(m.title)))))) err(where, 'check (reasoning) models must be a list of model answers: text, or { title, text }');
      if (steps !== undefined || models === undefined) { if (!Array.isArray(steps) || !steps.length || !steps.every((st) => Array.isArray(st) && st.length === 2 && str(String(st[0])) && str(String(st[1])))) err(where, 'check (reasoning) needs steps: the model solution, each ["statement", "reason"] (or models: model answers to compare with)'); }
      const hasA = k.answer !== undefined && k.answer !== null && String(k.answer).trim() !== '';
      if (hasA) { try { MATH.parse(String(k.answer)); } catch (e) { err(where, `check (reasoning) answer "${k.answer}": ${e.message}`); } }
      if (k.feedback !== undefined) {
        if (!hasA) err(where, 'check (reasoning) feedback needs answer: (it is about the final answer)');
        else if (!Array.isArray(k.feedback) || !k.feedback.every((f) => Array.isArray(f) && f.length === 2 && str(String(f[0])) && str(f[1]))) err(where, 'check (reasoning) feedback must be a list of [wrong answer, what to say] pairs');
        else for (const [w] of k.feedback) { try { MATH.parse(String(w)); if (MATH.equivalent(String(w), String(k.answer))) err(where, `check (reasoning) feedback "${w}" is the right answer`); } catch (e) { err(where, `check (reasoning) feedback "${w}": ${e.message}`); } }
      }
      if (k.picks !== undefined) {
        if (!Array.isArray(k.picks) || !k.picks.length) err(where, 'check (reasoning) picks must be a list of { step, options, answer }');
        else k.picks.forEach((pk, i) => {
          const at = `check (reasoning) picks[${i + 1}]`;
          if (!pk || typeof pk !== 'object') return err(where, `${at} must be { step, options, answer }`);
          if (!Number.isInteger(pk.step) || !Array.isArray(steps) || pk.step < 1 || pk.step > steps.length) err(where, `${at} step must be a step number (1 to ${Array.isArray(steps) ? steps.length : '?'})`);
          if (!Array.isArray(pk.options) || pk.options.length < 2 || !pk.options.every((o) => str(String(o)))) err(where, `${at} needs at least two options (reasons to choose from)`);
          else if (!Number.isInteger(pk.answer) || pk.answer < 0 || pk.answer >= pk.options.length) err(where, `${at} answer must be the index of the right option (from 0)`);
          if (pk.feedback !== undefined && !(Array.isArray(pk.feedback) && Array.isArray(pk.options) && pk.feedback.length === pk.options.length)) err(where, `${at} feedback must have one entry per option (null for the right one)`);
        });
      }
      if (k.paper !== undefined && k.paper !== true) err(where, 'check (reasoning) paper must be true (working on paper, not typed) or left out');
      if (k.paper === true && k.placeholder !== undefined) err(where, 'check (reasoning) placeholder is for the typed working box; a paper check has none');
      // Neither answer nor picks: an unmarked reasoning check (write, then compare with the model answers and self-check).
      if (k.criteria !== undefined && !(Array.isArray(k.criteria) && k.criteria.length && k.criteria.every((c) => str(String(c))))) err(where, 'check (reasoning) criteria must be a list of self-check sentences');
    }
    else if (k.type === 'board') {
      if (!str(k.text)) err(where, 'check (board) needs text, e.g. "Find the value of x that balances the scale."');
      // expect: fields of the board's report; when: a condition on its scope (the board, not the science board),
      // such as "A on y = 2x + 1" or "m = 3 and c > 0". With both, both must hold.
      const sci = c.try?.playground === 'science', keys = sci ? SCIENCE_BOARD_KEYS : BOARD_KEYS;
      if (k.expect === undefined && (k.when === undefined || sci)) err(where, sci ? `check (board) needs expect: a mapping using ${keys.join(', ')}` : `check (board) needs when: (a condition, such as "A on y = 2x + 1") or expect: (using ${keys.join(', ')})`);
      if (k.expect !== undefined) {
        if (!k.expect || typeof k.expect !== 'object' || Array.isArray(k.expect) || !Object.keys(k.expect).length) err(where, `check (board) expect must be a mapping using ${keys.join(', ')}`);
        else for (const key of Object.keys(k.expect)) if (!keys.includes(key)) err(where, `check (board) cannot expect "${key}" (use ${keys.join(', ')})`);
      }
      if (k.when !== undefined) {
        if (sci) err(where, 'check (board) when: works on the board, not the science board (use expect: { done: true })');
        else { try { MATH.checkCondition(String(k.when)); } catch (e) { err(where, `check (board) when "${k.when}": ${e.message}`); } }
      }
      if (!c.try || !isBoard(c.try.playground)) err(where, 'a board check needs a board on the step (try: { playground: board or science, starter: ... })');
    }
    else if (k.type === 'trace') {
      if (!str(k.table)) err(where, 'check (trace) needs table: a pipe table with blanks in [brackets]');
      else { try { parseTrace(k.table); } catch (e) { err(where, `check (trace) table ${e.message}`); } }
    }
  };

  // smaller: a folded lead-in check beside hint: (roadmap/shared.md › support on demand; AUTHORING › Smaller step).
  // { check, code?, starter?, height? }: one easier check that does half the move, never counted; starter: gives it its own board.
  const validateSmaller = (v, where, c, owner) => {
    if (v === undefined) return;
    const w = `${where} smaller`;
    if (!v || typeof v !== 'object' || Array.isArray(v)) return err(w, 'smaller must be a mapping: { check: { type: question | number | trace | board, ... }, code?: file#region, starter?: file#region }');
    for (const k of Object.keys(v)) if (!['check', 'code', 'starter', 'height'].includes(k)) err(w, `unknown field "${k}" (use check, code, starter, height)`);
    // Board lead-ins: starter: is a region in this lesson, on a step whose playground is the board or the science board.
    if (v.starter !== undefined) {
      if (!['board', 'science'].includes(c.try?.playground)) err(w, 'starter: needs the step to have a board playground (try: { playground: board | science }); the lead-in gets its own board of that kind');
      if (typeof v.starter !== 'string') err(w, 'smaller.starter must be file#region, e.g. boards.yml#torch-1');
      else { try { snip(v.starter); } catch (e) { err(w, `starter: ${e.message}`); } }
    }
    if (v.height !== undefined && !(Number.isFinite(v.height) && v.height >= 200 && v.height <= 900)) err(w, 'smaller.height must be a number of pixels between 200 and 900');
    if (v.check?.type === 'board' && v.starter === undefined) err(w, 'a board lead-in needs its own starter: (never the step\'s board: it would wipe the student\'s work)');
    if (!owner?.check) err(w, 'a smaller step leads into a check: put it on a step or task that has one');
    const pred = c.stage === 'predict' || owner?.check?.type === 'predict';
    if (pred && !String(lesson.slug || '').startsWith('maths/')) err(w, 'no smaller step on a Predict: it would hand over the misconception the prediction is there to surface');
    const k = v.check;
    if (!k || !SMALLER_TYPES.includes(k.type)) return err(w, `smaller.check.type must be one of ${SMALLER_TYPES.join(', ')}`);
    if (k.type === 'answer' && lesson.language !== 'maths') err(w, 'an answer lead-in needs a maths-language lesson (Numbas); use number or question');
    if (v.code !== undefined && lesson.language === 'makecode') err(w, 'smaller.code in a MakeCode lesson is not built yet (it needs a blocks picture); leave code: out');
    if (v.code !== undefined) { if (typeof v.code !== 'string') err(w, 'smaller.code must be file#region'); else { try { snip(v.code); } catch (e) { err(w, `code: ${e.message}`); } } }
    validateCheck(k, w, c);
  };

  // refresher: a shared refresher block (data/refreshers/<id>.yml) folded above the hints (AUTHORING › Refreshers).
  // `rate`, or { block, part?, example? }. known.refreshers (id -> block) checks the id and part when the caller has them.
  const validateRefresherUse = (v, where) => {
    if (v === undefined) return;
    const w = `${where} refresher`;
    if (!(typeof v === 'string' || (v && typeof v === 'object' && !Array.isArray(v)))) return err(w, 'refresher must be a block id (refresher: rate) or { block, part?, example? }');
    if (typeof v === 'object') for (const k of Object.keys(v)) if (!['block', 'part', 'example'].includes(k)) err(w, `unknown field "${k}" (use block, part, example)`);
    const id = String(typeof v === 'string' ? v : v.block || '').trim();
    if (!id) return err(w, 'name the block: refresher: rate, or { block: rate }');
    const ex = typeof v === 'object' ? v.example : undefined;
    if (ex !== undefined && !(typeof ex === 'string' && ex.trim() && !ex.includes('\n') && ex.length <= 200)) err(w, 'example must be one line (200 characters at most): the lesson\'s own example beside the block, e.g. "Here, time is in minutes and up the side is temperature."');
    const b = known?.refreshers?.[id];
    if (known?.refreshers && !b) return err(w, `no refresher block "${id}" (data/refreshers/ has ${Object.keys(known.refreshers).join(', ') || 'none'})`);
    const part = typeof v === 'object' ? v.part : undefined;
    if (part !== undefined) {
      const ps = [].concat(part);
      if (!ps.every((p) => typeof p === 'string' && p)) err(w, 'part must be a part id, or a list of them');
      else if (b) for (const p of ps) if (!b.parts?.[p]) err(w, `block "${id}" has no part "${p}"${Object.keys(b.parts || {}).length ? ` (it has ${Object.keys(b.parts).join(', ')})` : ' (it has no parts)'}`);
    }
  };

  for (const s of [...lesson.steps, ...(lesson.explainStep ? [lesson.explainStep] : [])]) {
    const where = `${s.id} "${s.title}"`;
    if (s.extraSteps) err(where, `${s.extraSteps + 1} step blocks under one ## heading: only the first is used and the others show as text. Give each its own ## heading, or make them tasks`);
    const c = s.config;
    if (!STAGES.includes(c.stage)) err(where, `stage must be one of ${STAGES.join(', ')} (got "${c.stage}")`);
    if (c.tier !== undefined && !TIERS.slice(1).includes(c.tier)) err(where, 'tier must be typical or wider (leave it out for the minimum path)');
    validateExpected(c.expected, where, c);
    validatePicture(c.picture, where, c.stage);
    validateAppPicture(c.appPicture, where, c, null);
    if (c.code) {
      try { snip(c.code); } catch (e) { err(where, e.message); }
    }
    if (c.pacing !== undefined && (typeof c.pacing !== 'object' || Array.isArray(c.pacing))) err(where, 'pacing must be a mapping, e.g. { keyDelayMs: 40 }');
    if (c.query !== undefined) {
      if (typeof c.query !== 'object' || Array.isArray(c.query)) err(where, 'query must be a mapping of URL parameters');
      else for (const [k, v] of Object.entries(c.query)) {
        if (typeof v === 'string' && v.startsWith('@')) { try { snip(v.slice(1)); } catch (e) { err(where, `query.${k}: ${e.message}`); } }
      }
    }
    const str = (v) => typeof v === 'string' && v.trim();
    // prompt: a copyable AI prompt card (AI courses; students use it only if their teacher says they can).
    if (c.prompt !== undefined) {
      const pr = typeof c.prompt === 'string' ? { text: c.prompt } : c.prompt;
      if (!pr || typeof pr !== 'object' || !str(pr.text)) err(where, 'prompt must be text, or { title, text }');
      else if (pr.title !== undefined && !str(String(pr.title))) err(where, 'prompt title must be text');
    }
    // video: a video hosted elsewhere (a file URL, or a YouTube or Vimeo link), or a short .mp4/.webm beside lesson.md
    // (site lessons; tools/lesson.mjs checks the file is there and small), shown in the step.
    if (c.video !== undefined) {
      const v = typeof c.video === 'string' ? { url: c.video } : c.video;
      if (!v || typeof v !== 'object' || !(/^https:\/\/\S+$/.test(String(v.url || '')) || LOCAL_VIDEO.test(String(v.url || '')))) err(where, 'video must be an https:// address, a .mp4 or .webm file beside lesson.md, or { url, caption }');
    }
    if (c.try !== undefined) {
      if (typeof c.try !== 'object' || Array.isArray(c.try)) err(where, 'try must be a mapping: { starter: file#region, height: 460 }');
      else if (c.try.playground && !PLAYGROUND_KINDS.includes(c.try.playground)) err(where, `try.playground must be one of ${PLAYGROUND_KINDS.join(', ')}`);
      else {
        // files: data files a Python playground step puts in the student's files (paths from the lesson folder).
        if (c.try.files !== undefined) {
          if (c.try.playground !== 'python' || !Array.isArray(c.try.files) || !c.try.files.length || !c.try.files.every((f) => typeof f === 'string' && f.trim())) err(where, 'try.files is a list of data files for the Python playground (paths from the lesson folder, such as ../sets/music.csv), with playground: python');
          else for (const f of c.try.files.filter((x) => read(x) === undefined)) err(where, `try.files: ${f} not found (paths are from the lesson folder)`);
        }
        if (c.try.starter) { try { snip(c.try.starter); } catch (e) { err(where, `try.starter: ${e.message}`); } }
        // A board starter without #region loads the whole file, so every setup in it (the explain region too) is added together.
        if (c.try.starter && isBoard(c.try.playground) && !String(c.try.starter).includes('#') && /^\s*(#|\/\/)\s*region:/m.test(read(c.try.starter) || '')) err(where, `try.starter: ${c.try.starter} has regions, so loading the whole file adds them all together; name one (${c.try.starter}#name)`);
        else if (!c.try.starter && !c.code) err(where, 'try needs a starter (file#region) or a step-level code reference to start from');
      }
    }
    if (c.clip !== undefined) {
      if (!Array.isArray(c.clip) || !c.clip.length) { err(where, 'clip must be a non-empty list of actions'); continue; }
      c.clip.forEach((a, i) => {
        const w = `${where} clip[${i + 1}]`;
        const keys = a && typeof a === 'object' ? Object.keys(a) : [];
        if (keys.length !== 1) return err(w, 'each action must have exactly one verb key');
        const verb = keys[0];
        const v = a[verb];
        if (!VERBS.includes(verb)) return err(w, `unknown verb "${verb}" (use ${VERBS.join(', ')})`);
        if (verb === 'show') { try { snip(v); } catch (e) { err(w, e.message); } }
        if (verb === 'caption' && !(typeof v === 'string' || (v && typeof v === 'object' && !Array.isArray(v) && typeof v.text === 'string' && (v.say === undefined || typeof v.say === 'string'))))
          err(w, 'caption needs a text, or { text, say } (say: the fuller line the voice speaks)');
        if (verb === 'type' && !(v && v.text !== undefined && (v.into || v.selector))) err(w, 'type needs {into|selector, text}');
        if (verb === 'expect' && !(v && (v.field || v.selector) && (v.value !== undefined || v.contains !== undefined))) err(w, 'expect needs {field|selector, value|contains}');
        if (verb === 'click' && !(typeof v === 'string' || (v && v.selector))) err(w, 'click needs a label string or {selector}');
        if (verb === 'click' && v && typeof v === 'object' && v.at !== undefined && !(Array.isArray(v.at) && v.at.length === 2 && v.at.every(Number.isFinite))) err(w, 'click.at needs turtle coordinates [x, y]');
        if (verb === 'wait' && typeof v !== 'number') err(w, 'wait needs milliseconds');
        if (verb === 'type' && v && typeof v.text === 'string' && v.text.startsWith('@')) {
          try { snip(v.text.slice(1)); } catch (e) { err(w, `type.text: ${e.message}`); }
        }
      });
    }
    if (c.check !== undefined) {
      if (s.tasks.length) err(where, 'this step has tasks (### headings): put each check on its task, under tasks:');
      else validateCheck(c.check, where, c);
    }
    const tasksHaveChecks = s.tasks.some((t) => t.config.check);
    if (c.unlocks !== undefined) {
      if (!Array.isArray(c.unlocks) || !c.unlocks.every((u) => typeof u === 'string')) err(where, 'unlocks must be a list of snippet ids');
      else {
        if (!c.check && !tasksHaveChecks) err(where, 'unlocks needs a check (what the student does to earn them)');
        const ids = known?.[unlockKind(lesson, s)];
        if (ids) for (const u of c.unlocks) if (!ids.has(u)) err(where, `unknown snippet id "${u}" (see the reference page for ids)`);
      }
    }
    if (c.insight !== undefined && !(typeof c.insight === 'string' && c.insight.trim())) err(where, 'insight must be a short text: what this step should help students see');
    // App Builder guided tutorials (2 Dec 2026): how the guide leads this step; on a step or a task
    const guideOk = (g, w) => { if (g !== undefined && !['locked', 'guided', 'open'].includes(g)) err(w, 'guide must be locked (the highlight leads it all, only it works), guided (locked while the clip leads, then the student\'s turn) or open (one instruction at a time, Show me on request)'); };
    guideOk(c.guide, where);
    // every App Builder build step with a code check says how it's guided (Matthew, 3 Dec 2026: not set is a fallback only)
    if (c.try?.playground === 'appbuilder' && c.try.keep && c.guide === undefined) {
      const coded = (x) => x?.check?.type === 'code' || (Array.isArray(x?.check) && x.check.some((k) => k?.type === 'code'));
      if (coded(c) || (Array.isArray(c.tasks) && c.tasks.some((t) => coded(t) && t.guide === undefined))) err(where, 'App Builder build step without guide: say locked, guided or open (AUTHORING › guide:)');
    }
    if (c.guide !== undefined && c.try?.playground !== 'appbuilder') err(where, 'guide is for App Builder steps (try: { playground: appbuilder })');
    if (c.tasks !== undefined) {
      if (!Array.isArray(c.tasks)) err(where, 'tasks must be a list, one entry per ### heading in the step');
      else if (c.tasks.length !== s.tasks.length) err(where, `tasks has ${c.tasks.length} entries but the step has ${s.tasks.length} ### headings (they must match, in order)`);
    }
    s.tasks.forEach((t) => {
      const tw = `${where} task ${t.index} "${t.title}"`;
      const tc = t.config;
      if (tc.hint !== undefined) {
        const hs = Array.isArray(tc.hint) ? tc.hint : [tc.hint];
        if (hs.length > 3 || !hs.every((h) => typeof h === 'string' && h.trim())) err(tw, 'hint must be a short text, or a list of up to 3 texts');
      }
      if (tc.starter !== undefined) {
        if (!c.try) err(tw, 'a task starter needs the step to have a try playground');
        else { try { snip(tc.starter); } catch (e) { err(tw, `starter: ${e.message}`); } }
      }
      if (tc.insight !== undefined && !(typeof tc.insight === 'string' && tc.insight.trim())) err(tw, 'insight must be a short text');
      guideOk(tc.guide, tw);
      validateExpected(tc.expected, tw, c);
      validatePicture(tc.picture, tw, c.stage);
      validateAppPicture(tc.appPicture, tw, c, tc);
      if (tc.check !== undefined) validateCheck(tc.check, tw, c);
      validateSmaller(tc.smaller, tw, c, tc);
      validateRefresherUse(tc.refresher, tw);
      if (tc.unlocks !== undefined) {
        if (!Array.isArray(tc.unlocks) || !tc.unlocks.every((u) => typeof u === 'string')) err(tw, 'unlocks must be a list of snippet ids');
        else {
          if (!tc.check) err(tw, 'unlocks needs a check on this task');
          const ids = known?.[unlockKind(lesson, s)];
          if (ids) for (const u of tc.unlocks) if (!ids.has(u)) err(tw, `unknown snippet id "${u}"`);
        }
      }
    });
    if (c.hint !== undefined) {
      const hs = Array.isArray(c.hint) ? c.hint : [c.hint];
      if (hs.length > 3 || !hs.every((h) => typeof h === 'string' && h.trim())) err(where, 'hint must be a short text, or a list of up to 3 texts (nudges, not answers)');
    }
    if (c.smaller !== undefined) {
      if (s.tasks.length) err(where, 'this step has tasks (### headings): put smaller: on the task it leads into, under tasks:');
      else validateSmaller(c.smaller, where, c, c);
    }
    if (c.refresher !== undefined) {
      if (s.tasks.length) err(where, 'this step has tasks (### headings): put refresher: on the task that needs it, under tasks:');
      else validateRefresherUse(c.refresher, where);
    }
    if (c.reveal !== undefined && typeof c.reveal !== 'boolean' && !(typeof c.reveal === 'string' && c.reveal.trim())) err(where, 'reveal must be true, or the text of the button, e.g. "Show the expected result"');
    if (c.reveal && !c.clip) err(where, '"reveal" only makes sense on a step with a clip');
    if (c.say !== undefined) {
      if (typeof c.say !== 'string') err(where, 'say must be a text: the line spoken over the opening caption');
      else if (!c.clip) err(where, '"say" only makes sense on a step with a clip');
    }
  }
  if (lesson.teacher) validateTeacher(lesson, snip, err);
  if (lesson.classPlan) validateClassPlan(lesson, err);
  return errs;
}

/** The fields of teacher.yml. Text fields are Markdown; see AUTHORING.md › Teacher notes. */
export const TEACHER_TEXT = ['summary', 'learning', 'before', 'struggle', 'stretch', 'support', 'leads', 'explain', 'timing'];

/** teacher.yml sources: [{ title, url, checked: 2026-10-12 }] -> [{ title, url, checked: '12 October 2026' or '' }]. */
export function sourceList(T) {
  const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return (Array.isArray(T?.sources) ? T.sources : []).filter((s) => s && s.title && s.url).map((s) => {
    const d = s.checked instanceof Date ? s.checked.toISOString().slice(0, 10) : String(s.checked || '');
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
    return { title: String(s.title), url: String(s.url), checked: m ? `${+m[3]} ${M[+m[2] - 1]} ${m[1]}` : '' };
  });
}

/** Steps and tasks a solution can be keyed by: "step-4" or "step-4#t2". */
/** picture: "page.html#x", { ref, boxes: true } (Boxes view) or { ref, inspect: ".card" } (Box model view pinned on that element) -> { ref, boxes, inspect, caption } (or null). caption: shown under a board picture (maths). */
export const pictureSpec = (v) => (typeof v === 'string' ? { ref: v, boxes: false, inspect: '' } : v && typeof v === 'object' && typeof v.ref === 'string' ? { ref: v.ref, boxes: !!v.boxes && !v.inspect, inspect: typeof v.inspect === 'string' ? v.inspect : '', caption: typeof v.caption === 'string' ? v.caption : '' } : null);

/** Lessons whose pictures are board setups: maths and science. pictureBoard says which board draws them: 'science'
 *  for a science lesson with any step on the science board (playground: science), otherwise 'board' (the shared board). */
export function usesBoardPictures(lesson) {
  return lesson.language === 'maths' || lesson.language === 'science';
}
export function pictureBoard(lesson) {
  const sci = lesson.language === 'science' && (lesson.steps || []).some((s) => s.config?.try?.playground === 'science' || (s.tasks || []).some((t) => t.config?.try?.playground === 'science'));
  return sci ? 'science' : 'board';
}

/** Every "what this code makes" picture in an HTML lesson: steps' and tasks' picture:, and explainPicture (key "explain"). */
export function pictureItems(lesson) {
  const out = [];
  for (const s of lesson.steps) {
    if (s.config.picture) out.push({ key: s.id, ...pictureSpec(s.config.picture) });
    for (const t of s.tasks) if (t.config.picture) out.push({ key: t.id.replace('#', '-'), ...pictureSpec(t.config.picture) });
  }
  if (lesson.explainPicture) out.push({ key: 'explain', ...pictureSpec(lesson.explainPicture) });
  return out.filter((x) => x.ref);
}

/** Every "Show the expected result" picture a lesson asks for: [{ key: 'step-4-t2', ref: 'page.html#sol-x' }]. */
export function expectedItems(lesson) {
  return lesson.steps.flatMap((s) => [
    ...(s.config.expected ? [{ key: s.id, ref: s.config.expected }] : []),
    ...s.tasks.filter((t) => t.config.expected).map((t) => ({ key: t.id.replace('#', '-'), ref: t.config.expected })),
  ]);
}

export function workItems(lesson) {
  return lesson.steps.flatMap((s) => (s.tasks.length ? s.tasks.map((t) => ({ id: t.id, step: s, task: t, check: t.config.check })) : [{ id: s.id, step: s, task: null, check: s.config.check }]))
    .filter((w) => ['modify', 'make'].includes(w.step.config.stage) && w.step.config.try);
}

/** Where a class activity or question goes in the deck: after the first step of that stage, or at the start or end. */
export const CLASS_AT = ['start', 'predict', 'run', 'investigate', 'modify', 'make', 'end'];
export const CLASS_KINDS = ['activity', 'discussion', 'check', 'info'];
/** Deck strategy inserts (27 Oct 2026, roadmap/learning.md): teach = NEMO-T slides, show = a think-aloud, nudge = one open question. */
export const STRATEGY_MODES = ['teach', 'show', 'nudge'];
export const CLASS_CHECKS = ['question', 'number', 'trace', 'match'];

/** content/<course>/class/<lesson>.yml: { 'self-regulation'?: { card, mode: teach|show|nudge, at, say?, task?, ask?, notes? }, inquiry: { q, prompts?, notes? }, activities: [{ at, title, do, notes?, kind?, minutes? }], questions: [{ at, title?, type, ...check }], staff?: { notes?, activities: [{ title, do, minutes? }] } } */
function validateClassPlan(lesson, err) {
  const c = lesson.classPlan, w = "class plan";
  if (typeof c !== 'object' || Array.isArray(c)) return err(w, 'must be a mapping with activities and/or questions');
  for (const k of Object.keys(c)) if (!['inquiry', 'activities', 'questions', 'staff', 'self-regulation'].includes(k)) err(w, `unknown field "${k}" (use inquiry, activities, questions, staff, self-regulation)`);
  if (c.staff !== undefined) {
    const S = c.staff;
    if (!S || typeof S !== 'object' || !Array.isArray(S.activities) || !S.activities.length) err(w, 'staff needs activities: what a staff committee does in this session');
    else {
      if (S.notes !== undefined && typeof S.notes !== 'string') err(w, 'staff.notes must be text');
      S.activities.forEach((a, i) => {
        if (!a || typeof a !== 'object' || typeof a.title !== 'string' || !a.title.trim() || typeof a.do !== 'string' || !a.do.trim()) err(w, `staff.activities[${i}] needs a title and do`);
        else if (a.minutes !== undefined && !(Number.isInteger(a.minutes) && a.minutes > 0)) err(w, `staff.activities[${i}].minutes must be a whole number`);
      });
    }
  }
  if (c.inquiry !== undefined) {
    const q = c.inquiry;
    if (!q || typeof q !== 'object' || typeof q.q !== 'string' || !q.q.trim()) err(w, 'inquiry needs q: a question the class can disagree about');
    else {
      if (q.prompts !== undefined && !(Array.isArray(q.prompts) && q.prompts.every((x) => typeof x === 'string'))) err(w, 'inquiry.prompts must be a list of text');
      if (q.notes !== undefined && typeof q.notes !== 'string') err(w, 'inquiry.notes must be text');
    }
  }
  if (c['self-regulation'] !== undefined) {
    const S = c['self-regulation'], ok = S && typeof S === 'object' && !Array.isArray(S);
    if (!ok) err(w, 'self-regulation must be a mapping: card, mode, at (say for show)');
    else {
      for (const k of Object.keys(S)) if (!['card', 'mode', 'at', 'say', 'task', 'ask', 'notes'].includes(k)) err(w, `self-regulation: unknown field "${k}" (use card, mode, at, say, task, ask, notes)`);
      if (typeof S.card !== 'string' || !S.card.trim()) err(w, 'self-regulation needs card: the id of a strategy card (learning/how-you-learn/cards.yml)');
      if (!STRATEGY_MODES.includes(S.mode)) err(w, `self-regulation.mode must be one of ${STRATEGY_MODES.join(', ')}`);
      if (!CLASS_AT.includes(S.at) || (!['start', 'end'].includes(S.at) && !lesson.steps.some((x) => x.config.stage === S.at))) err(w, `self-regulation.at must be a stage this lesson has, or start or end`);
      if (S.mode === 'show' && !(typeof S.say === 'string' && S.say.trim())) err(w, 'self-regulation mode show needs say: what you say aloud as you use the strategy on this step (the think-aloud)');
      for (const k of ['say', 'task', 'ask', 'notes']) if (S[k] !== undefined && typeof S[k] !== 'string') err(w, `self-regulation.${k} must be text`);
    }
  }
  const stages = new Set(lesson.steps.map((s) => s.config.stage));
  const where = (x, i, list) => {
    if (!CLASS_AT.includes(x.at)) err(w, `${list}[${i}].at must be one of ${CLASS_AT.join(', ')}`);
    else if (!['start', 'end'].includes(x.at) && !stages.has(x.at)) err(w, `${list}[${i}].at is ${x.at}, but the lesson has no ${x.at} step`);
  };
  (c.activities || []).forEach((a, i) => {
    if (!a || typeof a !== 'object') return err(w, `activities[${i}] must be a mapping`);
    where(a, i, 'activities');
    if (typeof a.title !== 'string' || !a.title.trim()) err(w, `activities[${i}] needs a title`);
    if (typeof a.do !== 'string' || !a.do.trim()) err(w, `activities[${i}] needs do: what students do (shown on the slide)`);
    if (a.notes !== undefined && typeof a.notes !== 'string') err(w, `activities[${i}].notes must be text`);
    if (a.kind !== undefined && !CLASS_KINDS.includes(a.kind)) err(w, `activities[${i}].kind must be one of ${CLASS_KINDS.join(', ')}`);
    if (a.minutes !== undefined && !(Number.isInteger(a.minutes) && a.minutes > 0)) err(w, `activities[${i}].minutes must be a whole number`);
  });
  (c.questions || []).forEach((q, i) => {
    if (!q || typeof q !== 'object') return err(w, `questions[${i}] must be a mapping`);
    where(q, i, 'questions');
    if (!CLASS_CHECKS.includes(q.type)) err(w, `questions[${i}].type must be one of ${CLASS_CHECKS.join(', ')}`);
    if (q.type !== 'trace' && typeof q.q !== 'string') err(w, `questions[${i}] needs q`);
  });
}

function validateTeacher(lesson, snip, err) {
  const t = lesson.teacher, w = 'teacher notes';
  if (typeof t !== 'object' || Array.isArray(t)) return err(w, 'must be a mapping of fields');
  const allowed = [...TEACHER_TEXT, 'time', 'goals', 'running', 'stuck', 'exit', 'solutions', 'sources', 'design'];
  // design: the teacher's own design decisions (Create asks for them): the one idea, the misconception, the opening move,
  // what the checks should catch, and what any video is for. Shown in Create's review beside the lesson.
  if (t.design !== undefined) {
    const D = ['idea', 'misconception', 'opening', 'checks', 'video'];
    if (!t.design || typeof t.design !== 'object' || Array.isArray(t.design)) err(w, `design must be a mapping of ${D.join(', ')}`);
    else for (const [k, v] of Object.entries(t.design)) { if (!D.includes(k)) err(w, `design: unknown field "${k}" (use ${D.join(', ')})`); else if (typeof v !== 'string') err(w, `design: ${k} must be text`); }
  }
  for (const k of Object.keys(t)) if (!allowed.includes(k)) err(w, `unknown field "${k}" (use ${allowed.join(', ')})`);
  for (const k of TEACHER_TEXT) if (t[k] !== undefined && typeof t[k] !== 'string') err(w, `${k} must be text`);
  if (t.time !== undefined && !(Number.isInteger(t.time) && t.time > 0)) err(w, 'time must be the lesson length in minutes, such as 50');
  if (t.sources !== undefined) {
    if (!Array.isArray(t.sources) || !t.sources.length) err(w, 'sources must be a list of { title, url, checked }');
    else t.sources.forEach((s, i) => {
      const at = `${w} sources ${i + 1}`;
      if (!s || typeof s !== 'object' || Array.isArray(s)) return err(at, 'must be { title, url, checked }');
      for (const k of Object.keys(s)) if (!['title', 'url', 'checked'].includes(k)) err(at, `unknown field "${k}" (use title, url, checked)`);
      if (typeof s.title !== 'string' || !s.title.trim()) err(at, 'needs a title');
      if (typeof s.url !== 'string' || !/^https:\/\/[^\s]+\.[^\s]+$/.test(s.url)) err(at, 'url must be a full https:// address');
      const ck = s.checked instanceof Date ? s.checked.toISOString().slice(0, 10) : s.checked;
      if (ck !== undefined && !(typeof ck === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(ck))) err(at, 'checked must be a date written YYYY-MM-DD');
    });
  }
  for (const k of ['goals', 'running']) if (t[k] !== undefined && !(Array.isArray(t[k]) && t[k].every((x) => typeof x === 'string' && x.trim()))) err(w, `${k} must be a list of sentences`);
  if (t.goals && !t.goals.every((g) => /^I can\b/.test(g))) err(w, 'each goal starts "I can"');
  if (t.stuck !== undefined && !(Array.isArray(t.stuck) && t.stuck.every((x) => x && ['see', 'ask', 'fix'].every((f) => typeof x[f] === 'string' && x[f].trim())))) err(w, 'stuck must be a list of { see, ask, fix }');
  if (t.exit !== undefined && !(t.exit && typeof t.exit.q === 'string' && typeof t.exit.a === 'string')) err(w, 'exit must be { q, a }: one question and its answer');
  if (t.solutions !== undefined) {
    if (typeof t.solutions !== 'object' || Array.isArray(t.solutions)) return err(w, 'solutions must map a step or task id ("step-4" or "step-4#t2") to file#region');
    const items = workItems(lesson);
    for (const [id, ref] of Object.entries(t.solutions)) {
      const item = items.find((i) => i.id === id);
      if (!item) { err(w, `solutions: "${id}" is not a Modify or Make step or task with a playground (${items.map((i) => i.id).join(', ')})`); continue; }
      let code;
      try { code = snip(ref); } catch (e) { err(w, `solutions.${id}: ${e.message}`); continue; }
      // A solution must pass the check it answers.
      if (item.check?.type === 'code' && item.check.rules) {
        const uk = unlockKind(lesson, item.step);
        if (uk === 'sql' && !sqlRunner) continue;
        if (uk === 'appbuilder') { if (!appBuilderText) continue; try { code = appBuilderText(code); } catch (e) { err(w, `solutions.${id}: not an App Builder project: ${e.message}`); continue; } }
        let out; if (uk === 'sql') { try { out = sqlRunner(item.step.config.try?.db, code); } catch (e) { err(w, `solutions.${id}: the query fails: ${e.message}`); continue; } }
        const failed = evalRules(item.check.rules, code, uk, out).filter((r) => !r.ok).map((r) => r.label);
        if (failed.length) err(w, `solutions.${id} fails its own check: ${failed.join('; ')}`);
      }
    }
  }
}
