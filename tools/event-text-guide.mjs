// Blocks and event text (13 Dec 2026, roadmap/code.md › App Builder event text guide): every App Builder block in both
// its forms, the block as the editor draws it (its English wording, values in code type) and its event text (the short,
// code-shaped line App Builder's Text view prints), with a Try it app each. 14 Dec 2026 (Matthew: context for beginners):
// organised by what you want to do (sections, each with a short intro and an example), a Start here, a plain sentence per
// block and a Watch out where students slip, a side menu; in teacher view, the lesson that first uses each block.
// Blocks: data/appbuilder-blocks.json, written by App Builder's own exporter (waypoints-tools app-builder/tools/export-blocks.mjs),
// so the page can't say something App Builder doesn't print. Words: data/appbuilder-guide.yml (the guide's own, editable).
// Pure, so a test can use it; build-site writes it to /code/apps/event-text/.

// Try it opens the example's small app in App Builder (the live one, whose Text view prints these lines) as the
// student's own copy; the whole app is in the link (App Builder's share link), so nothing is sent anywhere.
export const TRY_BASE = 'https://tools.learningwaypoints.com/app-builder/';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** One block as the editor draws it: amber for a condition (⚡ when it's a trigger), blue with an arrow for an action. */
export function blockHtml(kind, trigger, parts) {
  const words = parts.map((p) => (p.value ? `<code>${esc(p.text)}</code>` : esc(p.text))).join('');
  return `<div class="wpt-blk wpt-blk-${kind === 'cond' ? 'cond' : 'act'}${trigger ? ' wpt-trig' : ''}">${kind === 'act' ? '<span class="wpt-arrow" aria-hidden="true">→</span> ' : trigger ? '<span aria-hidden="true">⚡</span> ' : ''}${words}</div>`;
}

// Small line icons for the side menu and section headings (14 Dec 2026): one colour (currentColor, so they follow
// light and dark mode), drawn on a 24-unit grid like the "How coding ideas build" drawings, not emoji. Keyed by
// section id in data/appbuilder-guide.yml (start and read are the page's own); a section without one gets none.
const ICON_PATHS = {
  start: '<path d="M6 21V4"/><path d="M6 4h11l-2.5 4L17 12H6"/>',
  read: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  happen: '<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>',
  screen: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18.5h4"/><path d="M9 7h6M9 10.5h4"/>',
  remember: '<path d="M4 8h16v12H4z"/><path d="M3 4.5h18V8H3z"/><path d="M10 12h4"/>',
  decide: '<path d="M12 21v-7"/><path d="M12 14 6 6.5"/><path d="M12 14l6-7.5"/><path d="M5 11V5.5h5.5"/><path d="M19 11V5.5h-5.5"/>',
  lists: '<circle cx="5" cy="6" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="18" r="1.2" fill="currentColor"/><path d="M9 6h11M9 12h11M9 18h11"/>',
  tables: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 15h18M10 4v16"/>',
  repeat: '<path d="M4 11a8 8 0 0 1 14-4.5L20 9"/><path d="M20 4v5h-5"/><path d="M20 13a8 8 0 0 1-14 4.5L4 15"/><path d="M4 20v-5h5"/>',
  media: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.8"/><path d="m3 17 5-5 4 4 3-3 6 6"/>',
  functions: '<path d="M8.5 3C5 3 6.5 10 3.5 12c3 2 1.5 9 5 9"/><path d="M15.5 3c3.5 0 2 7 5 9-3 2-1.5 9-5 9"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  screens: '<rect x="2.5" y="5" width="11" height="14" rx="2"/><rect x="10.5" y="3" width="11" height="14" rx="2"/><path d="M15 21h5m-2-2 2 2-2 2"/>',
};
const icon = (id) => (ICON_PATHS[id] ? `<svg class="wpt-et-ic" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[id]}</svg>` : '');

const textOf = (b, w = {}) => [b.label, b.template, b.help, w.what, w.watch, ...b.examples.flatMap((x) => [x.text, x.english.map((p) => p.text).join('')])].join(' ').toLowerCase();

function blockRow(b, w = {}, first) {
  const draw = (x) => (x.nest === 'sub' ? `<div class="wpt-et-subdraw">${blockHtml(b.kind, false, x.english)}</div>`
    : x.nest === 'always' ? '<div class="wpt-blk wpt-blk-else wpt-et-always">(always)</div>'
    : x.else ? `<div class="wpt-et-elsepair wpt-et-elsebar"><div class="wpt-blk wpt-blk-else">Else</div>${x.english.length ? blockHtml(b.kind, false, x.english) : ''}</div>` : blockHtml(b.kind, b.trigger, x.english));
  const rows = b.examples.map((x) => `<div class="wpt-et-pair"><div class="wpt-et-b">${draw(x)}</div><div class="wpt-et-t"><code>${esc(x.text)}</code></div>` +
    (x.open ? `<a class="wpt-et-try" href="${TRY_BASE}#open=${esc(x.open)}" target="_blank" rel="noopener" aria-label="Try it: ${esc(x.text)}">Try it ›</a>` : '<span></span>') + `</div>`).join('');
  const kindWord = b.examples[0]?.nest ? 'Event' : b.examples[0]?.else ? 'Else' : b.trigger ? '⚡ Trigger' : b.kind === 'cond' ? (['repeat', 'forEach', 'forEachRow'].includes(b.type) ? 'Loop' : 'Check') : 'Action';
  const meta = [kindWord, `From Level ${b.level}`].join(' · ');
  return `<article class="ref-item wpt-et-item" id="${esc(b.type)}" data-text="${esc(textOf(b, w))}">` +
    (w.what ? `<p class="wpt-et-what">${esc(w.what)}</p>` : '') + rows +
    (w.watch ? `<p class="wpt-et-watch"><b>Watch out:</b> ${esc(w.watch)}</p>` : '') +
    `<p class="wpt-et-meta">${meta}<span class="wpt-t-only"> · ${first ? `First used in <a href="${esc(first.href)}">${esc(first.title)}</a>` : 'Not in a lesson yet'}</span></p>` +
    (b.help ? `<details class="wpt-et-more"><summary>More</summary><p>${esc(b.help)}</p></details>` : '') + `</article>`;
}

// The same small app both ways (as App Builder prints it).
const EXAMPLE_BLOCKS = [
  ['', [blockHtml('cond', true, [{ text: 'AddBtn', value: 'target' }, { text: ' is clicked' }])], [blockHtml('act', false, [{ text: 'Add ' }, { text: '10', value: 'value' }, { text: ' to variable ' }, { text: 'minutes', value: 'var' }])]],
  ['wpt-sub', [blockHtml('cond', false, [{ text: 'Variable ' }, { text: 'minutes', value: 'var' }, { text: ' ' }, { text: '≥', value: 'op' }, { text: ' ' }, { text: 'goal', value: 'value' }])],
    [blockHtml('act', false, [{ text: 'Set ' }, { text: 'Msg', value: 'target' }, { text: ' text to ' }, { text: '"Goal reached!"', value: 'value' }]), blockHtml('act', false, [{ text: 'Show', value: 'visible' }, { text: ' ' }, { text: 'Star', value: 'target' }])]],
  ['wpt-sub wpt-else', ['<div class="wpt-blk wpt-blk-else">Else</div>'], [blockHtml('act', false, [{ text: 'Set ' }, { text: 'Msg', value: 'target' }, { text: ' text to ' }, { text: '"{goal - minutes} minutes to go"', value: 'value' }])]],
];
const EXAMPLE_TEXT = `## AddBtn clicked
- minutes += 10
### minutes >= goal
- Msg.text = "Goal reached!"
- Show Star
### Else
- Msg.text = "{goal - minutes} minutes to go"`;

const RULES = [
  ['A heading is an event', '<code>## SaveButton clicked</code>. A sub-event has one more <code>#</code>: <code>### minutes &gt;= goal</code>. <code>### Else</code> runs when the event above didn\'t; <code>### Else if Minutes &gt;= 20</code> is an Else with its own check.'],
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
.wpt-et-sheet{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px}.wpt-et-ev{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px;padding:6px 0;border-top:1px dashed var(--line)}.wpt-et-ev:first-child{border-top:0}.wpt-et-ev.wpt-sub{margin-left:28px;padding-left:12px;border-left:2px solid var(--line)}.wpt-et-ev.wpt-else{box-shadow:inset 3px 0 #7c3aed}.wpt-et-ev>div{display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.wpt-et-md{margin:0;background:var(--code);color:var(--codeink);border-radius:10px;padding:12px 14px;font-size:14px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.wpt-blk{display:inline-block;font-size:14px;line-height:1.45;padding:4px 10px;border-radius:6px;border-left:3px solid;max-width:100%;overflow-wrap:anywhere}
.wpt-blk code,.wpt-et-t code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;font-weight:600}
.wpt-blk code{background:rgba(255,255,255,.7);border-radius:4px;padding:0 4px;color:#1d2430}
.wpt-blk-cond{background:#f4f6fa;border-color:#c3cad8;color:#1d2430}.wpt-blk-cond.wpt-trig{background:#fff3d6;border-color:#e0a100}
.wpt-blk-act{background:#e8f0fe;border-color:#2f6fdd;color:#1d2430}.wpt-blk-act .wpt-arrow{color:#2f6fdd;font-weight:700}
.wpt-blk-else{background:#f1eafe;border:0;color:#7c3aed;font-weight:700;font-size:12px;padding:2px 10px;border-radius:99px;align-self:center}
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
.wpt-et-wrap{display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;align-items:start}@media(min-width:1240px){.wpt-et-wrap{margin-left:-232px}}
.wpt-et-nav{position:sticky;top:calc(var(--nav,56px) + 16px);display:flex;flex-direction:column;gap:2px;font-size:14px;max-height:calc(100vh - var(--nav,56px) - 32px);overflow:auto}
.wpt-et-nav b{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin-bottom:6px}
.wpt-et-nav a{color:var(--ink);text-decoration:none;padding:4px 8px;border-left:2px solid var(--line);display:flex;gap:8px;align-items:flex-start}.wpt-et-nav .wpt-et-ic{flex:none;margin-top:1px;color:var(--muted)}.wpt-et-nav a:hover .wpt-et-ic,.wpt-et-nav a.wpt-on .wpt-et-ic{color:var(--accent)}
.wpt-et-h{display:flex;align-items:center;gap:10px}.wpt-et-h .wpt-et-ic{width:24px;height:24px;color:var(--accent);flex:none}.wpt-et-nav a:hover,.wpt-et-nav a.wpt-on{border-left-color:var(--accent);color:var(--accent)}
.wpt-et-jump{display:none}
.wpt-et-top,.wpt-et-sec{scroll-margin-top:calc(var(--nav,56px) + 12px)}.wpt-et-item{scroll-margin-top:calc(var(--nav,56px) + 12px)}
.wpt-et-sec{margin-top:34px}.wpt-et-sec>h2{margin-bottom:4px}
.wpt-et-intro{margin:0 0 12px}.wpt-et-intro>p{margin:0 0 12px}
.wpt-et-app{display:grid;grid-template-columns:minmax(0,240px) minmax(0,1fr);gap:18px;align-items:start;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px}
.wpt-et-app figure{margin:0}.wpt-et-app img{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:10px}.wpt-et-app figcaption{font-size:13px;color:var(--muted);margin-top:6px}
.wpt-et-app pre{margin:0 0 10px}.wpt-et-app .wpt-et-sheet{margin:0 0 10px;padding:8px}
.wpt-et-tabs{display:inline-flex;gap:4px;margin:0 0 8px;font-size:13px}.wpt-et-tabs button{font:inherit;padding:3px 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}.wpt-et-tabs button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--card)}
.wpt-et-exv[data-v=b] .wpt-et-vt,.wpt-et-exv[data-v=t] .wpt-et-vb{display:none}
.wpt-et-kids{margin-left:28px;padding-left:12px;border-left:2px solid var(--line)}
.wpt-et-fn{font-size:13px;color:var(--muted);margin:10px 0 2px;padding-top:8px;border-top:1px dashed var(--line)}.wpt-et-fn b{color:var(--ink)}.wpt-et-app .wpt-et-try{display:inline-block}
.wpt-et-small{font-size:13px;padding:8px 12px}
.ref-item p.wpt-et-what{margin:0 0 6px;color:var(--ink);font-size:16px}
.ref-item p.wpt-et-watch{margin:6px 0 0;color:var(--ink);background:color-mix(in srgb,#e0a100 14%,transparent);border-radius:6px;padding:4px 10px}.ref-item .wpt-et-watch b{display:inline;margin:0}
.wpt-et-meta a{color:var(--accent)}.wpt-et-subdraw{margin-left:20px;padding-left:12px;border-left:2px solid var(--line)}.wpt-et-elsebar{padding-left:10px;box-shadow:inset 3px 0 #7c3aed}.wpt-blk-else.wpt-et-always{background:#f4f6fa;color:#5b6474;font-weight:400;font-style:italic;font-size:14px;padding:4px 10px;border-radius:6px}.wpt-et-elsepair{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.wpt-et-more{margin-top:4px;font-size:.9em;color:var(--muted)}.wpt-et-more summary{cursor:pointer}.wpt-et-more p{margin:4px 0 0}
.wpt-et-list{list-style:none;padding:0;margin:10px 0 18px;display:flex;flex-direction:column;gap:10px}.wpt-et-list li b{margin-right:4px}.wpt-et-list li{padding-left:12px;border-left:3px solid var(--accent)}
#wpt-et-list.wpt-et-searching .wpt-et-intro{display:none}
@media(max-width:900px){.wpt-et-wrap{grid-template-columns:1fr}.wpt-et-nav{display:none}.wpt-et-jump{display:block;position:sticky;top:var(--nav,56px);z-index:5;width:100%;font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink);margin:0 0 12px;box-shadow:0 -8px 0 8px var(--bg,#faf8f5)}}
.wpt-et-ev .wpt-blk-else{align-self:flex-start}
@media(max-width:700px){.wpt-et-ev>div+div{padding-left:18px}.wpt-et-app{grid-template-columns:1fr}.wpt-et-app figure{max-width:280px}.wpt-et-intro,.wpt-et-ex,.wpt-et-pair,.wpt-et-ev{grid-template-columns:1fr}.wpt-et-try{justify-self:start}.wpt-et-head{display:none}.wpt-et-pair{gap:4px;margin:8px 0}}`;

const SCRIPT = `<script>(function(){
var q=document.getElementById('ref-search'),none=document.getElementById('ref-none'),root=document.getElementById('wpt-et-list');
q.addEventListener('input',function(){var w=q.value.toLowerCase().split(/\\s+/).filter(Boolean),n=0;root.querySelectorAll('.ref-section').forEach(function(sec){var any=false;sec.querySelectorAll('.ref-item').forEach(function(it){var t=it.dataset.text,hit=w.every(function(x){return t.indexOf(x)>=0});it.hidden=!hit;if(hit){any=true;n++}});sec.hidden=!any});none.hidden=n>0;none.textContent=n?'':'Nothing matches "'+q.value.trim()+'".';root.classList.toggle('wpt-et-searching',w.length>0)});
var j=document.querySelector('.wpt-et-jump');j.addEventListener('change',function(){if(j.value){location.hash=j.value;j.value=''}});
var links=[].slice.call(document.querySelectorAll('.wpt-et-nav a'));if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('wpt-on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-30% 0px -60% 0px'});document.querySelectorAll('.wpt-et-top,.wpt-et-sec').forEach(function(x){io.observe(x)})}
function exv(box,v){box.dataset.v=v;box.querySelectorAll('.wpt-et-tabs button').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.v===v))})}
document.querySelectorAll('.wpt-et-exv').forEach(function(box){box.querySelectorAll('.wpt-et-tabs button').forEach(function(x){x.addEventListener('click',function(){exv(box,x.dataset.v)})})});
var bs=document.querySelectorAll('.wpt-et-view button');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});document.querySelectorAll('.wpt-et-exv').forEach(function(box){exv(box,b.dataset.v==='t'?'t':'b')});root.classList.toggle('wpt-et-hide-t',b.dataset.v==='b');root.classList.toggle('wpt-et-hide-b',b.dataset.v==='t')})});
root.addEventListener('click',function(e){var c=e.target.closest('.wpt-et-hide-b .wpt-et-b,.wpt-et-hide-t .wpt-et-t');if(c){c.style.visibility='visible';c.style.background='none';[].forEach.call(c.children,function(k){k.style.visibility='visible'})}});
})();</script>`;

// A section's example: a real small app (App Builder's src/core/guide-apps.js), as a picture taken after its button
// was pressed, beside its events, which a Blocks | Text switch shows as blocks (first: what students build with) or as
// event text; the page's Show switch flips them all. Then Try this app. Pictures sit beside the page (build-site
// copies them). Blocks are drawn as the editor draws them: sub-events stepped in with a joining line, Else in purple.
function sheetHtml(events, inFunction = false) {
  return events.map((e) => {
    const conds = e.conds.map((c) => blockHtml('cond', c.trigger, c.english)).join('');
    const left = (e.else ? '<div class="wpt-blk wpt-blk-else">Else</div>' : '') + conds +
      (!e.else && !e.conds.length && !inFunction ? '<div class="wpt-blk wpt-blk-else wpt-et-always">(always)</div>' : '');
    const row = `<div class="wpt-et-ev${e.else ? ' wpt-else' : ''}"><div>${left}</div><div>${e.acts.map((a) => blockHtml('act', false, a)).join('')}</div></div>`;
    return row + (e.children ? `<div class="wpt-et-kids">${sheetHtml(e.children)}</div>` : '');
  }).join('');
}
function exampleHtml(a) {
  if (!a) return '';
  const fns = (a.blocks?.functions || []).map((f) => `<div class="wpt-et-fn">Function <b>${esc(f.name)}</b>(${esc(f.params.join(', '))})</div>${sheetHtml(f.events, true)}`).join('');
  const blocks = a.blocks ? `<div class="wpt-et-sheet wpt-et-v wpt-et-vb">${sheetHtml(a.blocks.events)}${fns}</div>` : '';
  return `<div class="wpt-et-app"><figure><img src="${esc(a.picture)}" alt="The app ${esc(a.after.toLowerCase())}" loading="lazy"><figcaption>${esc(a.after)}</figcaption></figure>` +
    `<div class="wpt-et-exv" data-v="b"><div class="wpt-et-tabs" role="group" aria-label="Show this app as"><button type="button" data-v="b" aria-pressed="true">Blocks</button><button type="button" data-v="t" aria-pressed="false">Text</button></div>` +
    blocks + `<pre class="wpt-et-md wpt-et-small wpt-et-v wpt-et-vt" aria-label="Its events, as event text">${esc(a.text)}</pre>` +
    `<a class="wpt-et-try" href="${TRY_BASE}#open=${esc(a.open)}" target="_blank" rel="noopener">Try this app ›</a></div></div>`;
}

/**
 * Every block in exactly one section of the guide's words, or the build stops (a new App Builder block needs a home).
 * Returns the problems as text, [] when all is well.
 */
export function guideProblems(data, guide) {
  const seen = new Map();
  for (const sec of guide.sections || []) for (const w of sec.blocks || []) seen.set(w.type, (seen.get(w.type) || 0) + 1);
  const known = new Set(data.blocks.map((b) => b.type));
  return [
    ...data.blocks.filter((b) => !seen.has(b.type)).map((b) => `${b.type}: in no section of data/appbuilder-guide.yml`),
    ...[...seen].filter(([t, n]) => n > 1).map(([t]) => `${t}: in more than one section`),
    ...[...seen.keys()].filter((t) => !known.has(t)).map((t) => `${t}: not an App Builder block`),
    ...(guide.sections || []).filter((x) => !(data.sections || []).some((a) => a.id === x.id)).map((x) => `${x.id}: no section app in App Builder's src/core/guide-apps.js`),
  ];
}

/**
 * The page body (header included). data: data/appbuilder-blocks.json; guide: data/appbuilder-guide.yml;
 * firstUse: { type: { title, href } } (teacher view); courseHref, courseTitle: the App Builder course page.
 */
export function eventTextGuideHtml(data, guide, { courseHref = '../', courseTitle = 'App Builder apps', firstUse = {} } = {}) {
  const byType = new Map(data.blocks.map((b) => [b.type, b]));
  const sections = guide.sections.map((sec) => {
    const items = sec.blocks.map((w) => byType.get(w.type) && blockRow(byType.get(w.type), w, firstUse[w.type])).filter(Boolean).join('');
    return `<section class="ref-section wpt-et-sec" id="s-${esc(sec.id)}"><h2 class="ref-group wpt-et-h">${icon(sec.id)}${esc(sec.title)}</h2>` +
      `<div class="wpt-et-intro"><p>${esc(sec.intro)}</p>${exampleHtml((data.sections || []).find((a) => a.id === sec.id))}</div>` +
      `<div class="wpt-et-head"><span>Block</span><span>Event text</span><span></span></div>${items}</section>`;
  }).join('');
  const ex = EXAMPLE_BLOCKS.map(([cls, c, a]) => `<div class="wpt-et-ev ${cls}"><div>${c.join('')}</div><div>${a.join('')}</div></div>`).join('');
  const menu = [['start', 'Start here', 'start'], ['read', 'Reading event text', 'read'], ...guide.sections.map((x) => [`s-${x.id}`, x.title, x.id])];
  const nav = `<nav class="wpt-et-nav" aria-label="On this page"><b>On this page</b>${menu.map(([id, t, ic]) => `<a href="#${esc(id)}">${icon(ic)}<span>${esc(t)}</span></a>`).join('')}</nav>` +
    `<select class="wpt-et-jump" aria-label="Jump to"><option value="">Jump to…</option>${menu.map(([id, t]) => `<option value="${esc(id)}">${esc(t)}</option>`).join('')}</select>`;
  const start = `<section id="start" class="wpt-et-top"><h2 class="wpt-et-h">${icon('start')}Start here</h2><ul class="wpt-et-list">${guide.start.map((x) => `<li><b>${esc(x.title)}.</b> ${esc(x.text)}</li>`).join('')}</ul>` +
    `<h3>The same app, two ways</h3><p>On the Events tab, <b>Blocks / Text</b> shows the same app as text (at Level 4). It's how your app would look written as code. You build with blocks; the text is for reading, and to get used to code.</p>` +
    `<div class="wpt-et-ex"><div class="wpt-et-sheet" aria-label="As blocks">${ex}</div><pre class="wpt-et-md" aria-label="As event text">${esc(EXAMPLE_TEXT)}</pre></div></section>` +
    `<section id="read" class="wpt-et-top"><h2 class="wpt-et-h">${icon('read')}Reading event text</h2><ul class="wpt-et-list">${RULES.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ul></section>`;
  return `<header class="top"><a class="crumb" href="${esc(courseHref)}">← ${esc(courseTitle)}</a><h1>Blocks and event text</h1>` +
    `<p class="lede">Every App Builder block: what it does, how it looks as a block and as event text, and a <b>Try it</b> app to play with. Event text is how the Text view shows your app: a step closer to code.</p></header>` +
    `<div class="wpt-et-wrap">${nav}<div class="wpt-et-main">${start}` +
    `<h2 class="wpt-et-all">Every block</h2><p>Grouped by what you want to do. <b>Try it</b> opens a small working app that uses the block in App Builder, as your own copy to run and change. To test yourself, hide one side and say what it should be, then click to check.</p>` +
    `<input type="search" id="ref-search" class="ref-search" placeholder="Search: a block, a word or a sign, such as clicked, list or +=" aria-label="Search the blocks">` +
    `<div class="wpt-et-view" role="group" aria-label="Show"><span>Show:</span><button type="button" data-v="both" aria-pressed="true">Both</button><button type="button" data-v="b" aria-pressed="false">Blocks only</button><button type="button" data-v="t" aria-pressed="false">Event text only</button></div>` +
    `<p id="ref-none" class="lede" hidden></p><div id="wpt-et-list">${sections}</div>` +
    `<p class="wpt-et-foot">The blocks, their event text and the Try it apps come from App Builder ${esc(data.appBuilder)} itself (event text "${esc(data.eventText)}"), so they show exactly what App Builder does.</p></div></div>` +
    `<style>${EVENT_TEXT_GUIDE_CSS}</style>${SCRIPT}`;
}

/** Words for the site search: every block's wording and line. */
export function eventTextGuideSearchWords(data, guide) {
  const words = new Map(guide.sections.flatMap((x) => x.blocks).map((w) => [w.type, w]));
  return data.blocks.map((b) => textOf(b, words.get(b.type))).join(' ') + ' ' + guide.sections.map((x) => `${x.title} ${x.intro}`).join(' ').toLowerCase();
}
