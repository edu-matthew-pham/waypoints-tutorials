// Blocks and event text (13 Dec 2026, roadmap/code.md › App Builder event text guide): every App Builder block in both
// its forms, the block as the editor draws it (its English wording, values in code type) and its event text (the short,
// code-shaped line App Builder's Text view prints), grouped like the add menus, with the rules first and a search box.
// Data: data/appbuilder-blocks.json, written by App Builder's own exporter (waypoints-tools app-builder/tools/export-blocks.mjs),
// so the page can't say something App Builder doesn't print. Pure, so a test can use it; build-site writes it to
// /code/apps/event-text/.

// Try it opens the example's small app in App Builder (the live one, whose Text view prints these lines) as the
// student's own copy; the whole app is in the link (App Builder's share link), so nothing is sent anywhere.
export const TRY_BASE = 'https://tools.learningwaypoints.com/app-builder/';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** One block as the editor draws it: amber for a condition (⚡ when it's a trigger), blue with an arrow for an action. */
export function blockHtml(kind, trigger, parts) {
  const words = parts.map((p) => (p.value ? `<code>${esc(p.text)}</code>` : esc(p.text))).join('');
  return `<div class="wpt-blk wpt-blk-${kind === 'cond' ? 'cond' : 'act'}${trigger ? ' wpt-trig' : ''}">${kind === 'act' ? '<span class="wpt-arrow" aria-hidden="true">→</span> ' : trigger ? '<span aria-hidden="true">⚡</span> ' : ''}${words}</div>`;
}

const textOf = (b) => [b.label, b.template, b.help, ...b.examples.flatMap((x) => [x.text, x.english.map((p) => p.text).join('')])].join(' ').toLowerCase();

function blockRow(b) {
  const rows = b.examples.map((x) => `<div class="wpt-et-pair"><div class="wpt-et-b">${blockHtml(b.kind, b.trigger, x.english)}</div><div class="wpt-et-t"><code>${esc(x.text)}</code></div>` +
    (x.open ? `<a class="wpt-et-try" href="${TRY_BASE}#open=${esc(x.open)}" target="_blank" rel="noopener" aria-label="Try it: ${esc(x.text)}">Try it ›</a>` : '<span></span>') + `</div>`).join('');
  const meta = [b.trigger ? '⚡ Trigger: runs the moment it happens' : b.kind === 'cond' ? 'Checked every tick' : '', `From Level ${b.level}`].filter(Boolean).join(' · ');
  return `<article class="ref-item wpt-et-item" id="${esc(b.type)}" data-text="${esc(textOf(b))}">${rows}` +
    (b.help ? `<p class="wpt-et-help">${esc(b.help)}</p>` : '') + `<p class="wpt-et-meta">${meta}</p></article>`;
}

// The same small app both ways (as App Builder prints it).
const EXAMPLE_BLOCKS = [
  ['', [blockHtml('cond', true, [{ text: 'AddBtn', value: 'target' }, { text: ' is clicked' }])], [blockHtml('act', false, [{ text: 'Add ' }, { text: '10', value: 'value' }, { text: ' to variable ' }, { text: 'minutes', value: 'var' }])]],
  ['wpt-sub', [blockHtml('cond', false, [{ text: 'Variable ' }, { text: 'minutes', value: 'var' }, { text: ' ' }, { text: '≥', value: 'op' }, { text: ' ' }, { text: 'goal', value: 'value' }])],
    [blockHtml('act', false, [{ text: 'Set ' }, { text: 'Msg', value: 'target' }, { text: ' text to ' }, { text: '"Goal reached!"', value: 'value' }]), blockHtml('act', false, [{ text: 'Show', value: 'visible' }, { text: ' ' }, { text: 'Star', value: 'target' }])]],
  ['wpt-sub', ['<div class="wpt-blk wpt-blk-else">Else</div>'], [blockHtml('act', false, [{ text: 'Set ' }, { text: 'Msg', value: 'target' }, { text: ' text to ' }, { text: '"{goal - minutes} minutes to go"', value: 'value' }])]],
];
const EXAMPLE_TEXT = `## AddBtn clicked
- minutes += 10
### minutes >= goal
- Msg.text = "Goal reached!"
- Show Star
### Else
- Msg.text = "{goal - minutes} minutes to go"`;

const RULES = [
  ['A heading is an event', '<code>## SaveButton clicked</code>. A sub-event has one more <code>#</code>: <code>### minutes &gt;= goal</code>. <code>### Else</code> runs when the event above didn\'t.'],
  ['A line starting <code>- </code> is an action', 'Actions run top to bottom, like the blocks on the right of an event.'],
  ['<code>=</code> changes a value', '<code>Dark = true</code>. <code>+=</code> adds and <code>-=</code> takes away: <code>minutes += 10</code>.'],
  ['<code>==</code> checks a value', '<code>Msg.text == ""</code>. Also <code>!=</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. One <code>=</code> changes; two check.'],
  ['A dot reads or sets a property', '<code>Msg.text</code>, <code>Card.width</code>, <code>Chore.done</code>, <code>Screen.background</code>.'],
  ['Positions in brackets start at 0', '<code>Journal[0]</code> is the first item, <code>Songs[2].title</code> the third song\'s title. The last is <code>Journal[count(Journal) - 1]</code>.'],
  ['Triggers say what happened', '⚡ <code>SaveButton clicked</code>, <code>Cheer finished</code>, <code>Key Space pressed</code>: no comparison. Every other condition is a check with one, so it reads like a question: <code>BedJob.on == true</code>.'],
  ['Words go in quotes, values in curly brackets', '<code>"{minutes} minutes"</code> shows the number inside the words. <code>true</code> and <code>false</code> are written in small letters.'],
  ['Pictures and sounds by name', '<code>Pictures.heart</code>, <code>Sounds.win</code>; a name with a space or from a variable goes in brackets: <code>Sounds[Choice]</code>.'],
];

export const EVENT_TEXT_GUIDE_CSS = `.wpt-et-rules{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:14px 0 22px;padding:0;list-style:none}
.wpt-et-rules li{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px}.wpt-et-rules b{display:block;margin-bottom:3px}
.wpt-et-ex{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:start;margin:10px 0 26px}
.wpt-et-sheet{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px}.wpt-et-ev{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px;padding:6px 0;border-top:1px dashed var(--line)}.wpt-et-ev:first-child{border-top:0}.wpt-et-ev.wpt-sub{margin-left:22px}.wpt-et-ev>div{display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.wpt-et-md{margin:0;background:var(--code);color:var(--codeink);border-radius:10px;padding:12px 14px;font-size:14px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.wpt-blk{display:inline-block;font-size:14px;line-height:1.45;padding:4px 10px;border-radius:6px;border-left:3px solid;max-width:100%;overflow-wrap:anywhere}
.wpt-blk code,.wpt-et-t code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;font-weight:600}
.wpt-blk code{background:rgba(255,255,255,.7);border-radius:4px;padding:0 4px;color:#1d2430}
.wpt-blk-cond{background:#f4f6fa;border-color:#c3cad8;color:#1d2430}.wpt-blk-cond.wpt-trig{background:#fff3d6;border-color:#e0a100}
.wpt-blk-act{background:#e8f0fe;border-color:#2f6fdd;color:#1d2430}.wpt-blk-act .wpt-arrow{color:#2f6fdd;font-weight:700}
.wpt-blk-else{background:#f4f6fa;border-color:#c3cad8;color:#1d2430;font-weight:600}
.wpt-et-item.ref-item{display:block;padding:12px 0;border-top:1px solid var(--line)}.wpt-et-item.ref-item[hidden]{display:none}
.wpt-et-sub{font-size:1rem;margin:18px 0 0;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.wpt-et-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 5.5em;gap:16px;align-items:center;margin:4px 0}
.wpt-et-try{justify-self:end;white-space:nowrap;font-size:14px;font-weight:600;padding:4px 12px;border-radius:999px;background:var(--accent);color:#fff;text-decoration:none}.wpt-et-try:hover{filter:brightness(1.1)}
.wpt-et-t code{display:inline-block;background:var(--code);color:var(--codeink);border-radius:6px;padding:4px 10px;overflow-wrap:anywhere}
.wpt-et-help{margin:6px 0 0;font-size:.95em}.wpt-et-meta{margin:4px 0 0;font-size:.85em;color:var(--muted)}
.wpt-et-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 5.5em;gap:16px;font-size:.85em;color:var(--muted);font-weight:600;margin-top:6px}
.wpt-et-view{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0 4px;font-size:14px}.wpt-et-view button{font:inherit;padding:4px 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}.wpt-et-view button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
.wpt-et-hide-b .wpt-et-b>*,.wpt-et-hide-t .wpt-et-t>*{visibility:hidden}.wpt-et-hide-b .wpt-et-b,.wpt-et-hide-t .wpt-et-t{background:repeating-linear-gradient(45deg,transparent 0 6px,var(--line) 6px 7px);border-radius:6px;min-height:28px;cursor:pointer}
.wpt-et-foot{margin-top:28px;font-size:.85em;color:var(--muted)}
@media(max-width:700px){.wpt-et-ex,.wpt-et-pair,.wpt-et-ev{grid-template-columns:1fr}.wpt-et-try{justify-self:start}.wpt-et-head{display:none}.wpt-et-pair{gap:4px;margin:8px 0}}`;

const SCRIPT = `<script>(function(){
var q=document.getElementById('ref-search'),none=document.getElementById('ref-none'),root=document.getElementById('wpt-et-list');
q.addEventListener('input',function(){var w=q.value.toLowerCase().split(/\\s+/).filter(Boolean),n=0;root.querySelectorAll('.ref-section').forEach(function(sec){var any=false;sec.querySelectorAll('.ref-item').forEach(function(it){var t=it.dataset.text,hit=w.every(function(x){return t.indexOf(x)>=0});it.hidden=!hit;if(hit){any=true;n++}});sec.hidden=!any});none.hidden=n>0;none.textContent=n?'':'Nothing matches "'+q.value.trim()+'".'});
var bs=document.querySelectorAll('.wpt-et-view button');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});root.classList.toggle('wpt-et-hide-t',b.dataset.v==='b');root.classList.toggle('wpt-et-hide-b',b.dataset.v==='t')})});
root.addEventListener('click',function(e){var c=e.target.closest('.wpt-et-hide-b .wpt-et-b,.wpt-et-hide-t .wpt-et-t');if(c){c.style.visibility='visible';c.style.background='none';[].forEach.call(c.children,function(k){k.style.visibility='visible'})}});
})();</script>`;

/** The page body (header included). data: data/appbuilder-blocks.json; courseHref: the App Builder course page. */
export function eventTextGuideHtml(data, { courseHref = '../', courseTitle = 'App Builder apps' } = {}) {
  const sections = data.groups.map((g) => {
    const list = data.blocks.filter((b) => b.group === g.id);
    const conds = list.filter((b) => b.kind === 'cond'), acts = list.filter((b) => b.kind === 'act');
    const part = (title, bs) => (bs.length ? `<h3 class="wpt-et-sub">${title}</h3><div class="wpt-et-head"><span>Block</span><span>Event text</span><span></span></div>` + bs.map(blockRow).join('') : '');
    return `<section class="ref-section"><h2 class="ref-group">${esc(g.title)}</h2>${part('Conditions', conds)}${part('Actions', acts)}</section>`;
  }).join('');
  const ex = EXAMPLE_BLOCKS.map(([cls, c, a]) => `<div class="wpt-et-ev ${cls}"><div>${c.join('')}</div><div>${a.join('')}</div></div>`).join('');
  return `<header class="top"><a class="crumb" href="${esc(courseHref)}">← ${esc(courseTitle)}</a><h1>Blocks and event text</h1>` +
    `<p class="lede">Every App Builder block two ways: as a block, in words, and as event text, the short lines the Text view shows. Event text is a step closer to code: what you learn here carries over to JavaScript, Python and Construct.</p></header>` +
    `<p>On the Events tab, <b>Blocks / Text</b> switches between them (at Level 4). Text is for reading and copying, such as into a question for your teacher; you still build with blocks.</p>` +
    `<h2>The same app, both ways</h2><div class="wpt-et-ex"><div class="wpt-et-sheet" aria-label="As blocks">${ex}</div><pre class="wpt-et-md" aria-label="As event text">${esc(EXAMPLE_TEXT)}</pre></div>` +
    `<h2>How to read event text</h2><ul class="wpt-et-rules">${RULES.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ul>` +
    `<h2>Every block</h2><p>Grouped like the add menus: first what isn't about one object, then each kind of object. <b>Try it</b> opens a small working app that uses the block in App Builder, as your own copy to run and change. To test yourself, hide one side and say what it should be, then click to check.</p>` +
    `<input type="search" id="ref-search" class="ref-search" placeholder="Search: a block, a word or a sign, such as clicked, list or +=" aria-label="Search the blocks">` +
    `<div class="wpt-et-view" role="group" aria-label="Show"><span>Show:</span><button type="button" data-v="both" aria-pressed="true">Both</button><button type="button" data-v="b" aria-pressed="false">Blocks only</button><button type="button" data-v="t" aria-pressed="false">Event text only</button></div>` +
    `<p id="ref-none" class="lede" hidden></p><div id="wpt-et-list">${sections}</div>` +
    `<p class="wpt-et-foot">Made from App Builder ${esc(data.appBuilder)}'s own blocks (event text "${esc(data.eventText)}"), so it shows exactly what App Builder prints.</p>` +
    `<style>${EVENT_TEXT_GUIDE_CSS}</style>${SCRIPT}`;
}

/** Words for the site search: every block's wording and line. */
export function eventTextGuideSearchWords(data) {
  return data.blocks.map(textOf).join(' ');
}
