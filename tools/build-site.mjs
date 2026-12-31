import './check-shared-components.mjs';
// `npm run build`: content/**/lesson.md -> static site in dist/ (URL path = path under content/).
//   dist/index.html                      all subjects
//   dist/<subject>/index.html            collections in a subject        (e.g. /code/)
//   dist/<subject>/<collection>/...      lessons in a collection         (e.g. /code/python-foundations/)
//   dist/<subject>/<collection>/<lesson>/index.html
//   dist/_playground/                    the embeddable Python turtle playground
//   dist/_playground-html/               the embeddable HTML & CSS playground
// A step with a clip embeds clips/step-N.mp4 if it exists, otherwise a labelled placeholder,
// so lessons can be written, reviewed and published before any clip is rendered.
import { mkdirSync, writeFileSync, existsSync, copyFileSync, cpSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { Marked } from 'marked';
import { parse as YAMLparse } from 'yaml';
import { lessonSource } from './lesson-source.mjs';
import { subjectIcon } from './subject-icons.mjs';
import { shareMetadata, PREVIEW_PATH } from './share-metadata.mjs';
import { lessonPageHtml, tryEmbed, esc, titleCase, page, codeBlock, siteNav, NAV_CSS, NAV_JS, makecodeBlock } from './lesson-view.mjs';
import { readFileSync } from 'node:fs';
import { diagramSpec } from './diagram-core.mjs';
import { snippetFrom, snippetId, unlockKind, pictureSpec, usesBoardPictures, pictureBoard, makecodePackage, makecodeExtensions, captionText, voiceSpec, CLIP_VOICES, VOICE_LABELS } from './lesson-core.mjs';
import { loadLessons, validateLesson, getSnippet, loadDirMeta, loadSnippetFiles, loadSharedModules, CONTENT_ROOT, getRefreshers } from './lesson.mjs';
import { refresherPageBody, REFRESH_CSS, REFRESH_JS } from './refreshers.mjs';
import { buildPlayground, buildPyPlayground, buildMicrostudioPlayground, buildP5Playground, buildSqlPlayground, buildDomPlayground, buildHtmlPlayground, buildMathsPlayground, buildSciencePlayground, buildKatex, buildNumbas, buildMakecodePlayground, buildAppBuilderPlayground, buildPicosimPlayground, buildExplainStage } from './build-playground.mjs';
import { buildCreate } from './build-create.mjs';
import { layoutTrail, trailHtml, TRAIL_CSS, trailheadsHtml, TRAILHEADS_CSS } from './trail.mjs';
import { landOf, LANDS_CSS, worldCss, subjectTab } from './lands.mjs';
import { loadCurriculum, curriculumMapHtml, CMAP_CSS } from './curriculum-map.mjs';
import { buildPointerPages, POINTER_SUBJECTS } from './pointer-pages.mjs';
import { reviewSheet } from './review-sheet.mjs';
import { makeSearch, norm as normSearch } from './search-index.mjs';
import { loadCoverage, shortCode } from './coverage.mjs';
import { searchBoxHtml, SEARCH_HINTS, SEARCH_CSS } from './search-view.mjs';
import { purposesHtml } from './purposes-view.mjs';
import { coachPrompt } from './coach.mjs';
import { loadProjects, skillLabel } from './projects.mjs';
import { PROJECT_CSS, projectListBody, projectPageBody } from './project-view.mjs';
import { loadBriefs, briefNodes } from './briefs.mjs';
import { BRIEF_CSS, briefListBody, briefPageBody } from './briefs-view.mjs';
import { prerequisites, theoryLinks } from './concepts.mjs';
import { CONCEPTS, CORE_IDEAS, sameIdea } from './concepts-core.mjs';
import { ideasTable, ideasPageHtml } from './ideas-page.mjs';
import { threadsTable, threadsPageHtml } from './threads-page.mjs';
import { howtoBlocks, contextSwitch, HOWTO_CSS, HOWTO_JS, loadHowtos, courseHowtos } from './howto.mjs';
import { IDEAS, PATHWAY_IDEAS } from './ideas-map.mjs';
import { PRACTICE_JS } from './practice-core.mjs';
import { PRACTICE_CSS, PRACTICE_UI_JS, practiceBody } from './practice-view.mjs';
import { MATH_JS } from './math-expr.mjs';
import { forwardRules, forwardPage, notFoundScript } from './moved.mjs';
import { loadProgressions, parseRef } from './progressions.mjs';
import { priorLessons, challengeTest, crossLinks, lessonYearFn } from './prior-links.mjs';
import { markedMath, textWithMath, workedHtml } from './maths.mjs';
import { FORMS_JS, NUMBAS_VERSION } from './maths-forms.mjs';
import { loadCardsFile, ictCardsBody, ictCardText } from './ict-cards.mjs';
import { highlightConstructPage } from './construct-highlight.mjs';
import { loadAllMathsCards, mathsRefItem, mathsCheatBody, mathsCheatMd, MATHS_CARD_CSS } from './maths-cards.mjs';
import { deckFor, worksheetFor, cheatSheetFor, cheatSheetBody, unitSnippets, CHEAT_CSS, lessonGuideBody, teachPath, stepUrl, SITE_URL, prepareLink, TEACH_CSS, TEACH_JS, blocksId } from './teach.mjs';

const require = createRequire(import.meta.url);
const { highlightCode } = require('./highlight.cjs');
// Strategy cards (content/learning/how-you-learn/cards.yml) by id: class plans' `strategy:` lines draw deck slides from them.
const STRATEGY_CARDS = new Map(loadCardsFile(join(CONTENT_ROOT, 'learning/how-you-learn')).cards.map((c) => [c.id, c]));
// Code course guides point to the four Code strategy cards and the course behind them (27 Oct 2026, roadmap/learning.md).
const strategyGuide = (coursePath) => {
  const root = '../'.repeat(coursePath.split('/').length + 1) + 'learning/how-you-learn/';
  const card = (id) => { const c = STRATEGY_CARDS.get(id); return c ? `<a href="${root}reference/#${id}">${esc(c.title)}</a>` : ''; };
  return `<p><b>Strategies for getting unstuck:</b> ${['code-say-what-it-does', 'code-test-small', 'code-read-the-error', 'code-trace-it'].map(card).filter(Boolean).join(', ')}. A student who is stuck can try one before asking for a hint. The optional course <a href="${root}">How you learn best</a> introduces them, and a few lesson decks have a short teach, show or nudge slide for one. <span class="muted">(Each lesson page links to the cards from its first hint.)</span></p>`;
};
const OUT = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'dist';
// Only the public navigation/content pages get sharing tags; Create previews and playgrounds are unchanged.
const sharedPage = (path, summary, title, ...args) => shareMetadata(page(title, ...args), { path, title, summary });
// Course stamps share the trail's wp-stamps keys, but never count as lesson checks.
const stampCss = `<style>
.wpt-stamp-line{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:6px 0}
.wpt-stamp-line[hidden],.wpt-stamp-note[hidden]{display:none}
.wpt-stamp-line button{font:inherit;font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 12px;border:2px dashed color-mix(in srgb,var(--accent) 70%,var(--line));border-radius:99px;background:var(--card);color:var(--ink);cursor:pointer}
.wpt-stamp-line button[aria-pressed=true]{border-style:solid;background:color-mix(in srgb,var(--accent) 12%,var(--card))}
.wpt-stamp-line button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.wpt-stamp-line svg{width:20px;height:20px;flex-shrink:0}.wpt-stamp-note{font-size:13px;color:var(--muted)}
.wpt-unit-status{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:0 10px}.wpt-unit-status .wpt-stamp-line{margin:0}
@media(max-width:500px){.unit .uhead:has(.wpt-unit-status){grid-template-columns:1fr}.wpt-unit-status{justify-content:flex-start}}
@media print{.wpt-stamp-line{display:none!important}}
</style>`;
const studentCourse = (path) => path !== 'teachers' && !path.startsWith('teachers/');
const stampLine = (key, title) => `<span class="wpt-stamp-line" data-stamp="${esc(key)}" hidden><button type="button" aria-pressed="false" aria-label="I've done this: ${esc(title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>I've done this</button><small class="wpt-stamp-note" hidden>Your own mark</small></span>`;


// Never build a site whose clips speak with the flite test voice (render.mjs records each voiced clip's engine in
// clips/<id>.json; that covers its other voices' clips/<id>.<voice>.m4a files too, and an audio file with no record
// is refused as well). Record them with Kokoro, or silent with WP_VOICE_ENGINE=none. WP_ALLOW_TEST_VOICE=1 is for
// looking at a local build only.
{
  const { readdirSync, statSync } = await import('node:fs');
  const robotic = [];
  const walk = (d) => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.json') && d.endsWith('clips')) { try { if (JSON.parse(readFileSync(p, 'utf8')).voice === 'flite') robotic.push(p); } catch { /* not a clip record */ } }
    else if (f.endsWith('.m4a') && d.endsWith('clips')) { const rec = join(d, `${f.split('.')[0]}.json`); let v = null; try { v = JSON.parse(readFileSync(rec, 'utf8')).voice; } catch { /* no record */ } if (!v || v === 'flite') robotic.push(p); } } };
  walk(OUT);
  if (robotic.length && !process.env.WP_ALLOW_TEST_VOICE) {
    console.error(`✗ ${robotic.length} clip file(s) use the flite test voice, which must not be published (first: ${robotic[0]}).\n  Record them with Kokoro (the publish workflow) or silent (WP_VOICE_ENGINE=none node tools/render.mjs ...).\n  To look at a local test build anyway: WP_ALLOW_TEST_VOICE=1 npm run build`);
    process.exit(1);
  }
}

function clipHtml(lesson, step) {
  const c = step.config;
  if (!c.clip) return '';
  const file = join(OUT, lesson.slug, 'clips', `${step.id}.mp4`);
  const cap = c.caption ? captionText(c.caption) : step.title;
  let inner;
  if (existsSync(file)) {
    const poster = existsSync(join(OUT, lesson.slug, 'clips', `${step.id}.jpg`)) ? ` poster="clips/${step.id}.jpg"` : '';
    // A voiced clip has a transcript of what is said (clips/<id>.vtt): the CC button shows it. Clips start muted
    // either way (captions first: headphones are not guaranteed), so students unmute when they can listen.
    const vtt = existsSync(join(OUT, lesson.slug, 'clips', `${step.id}.vtt`)) ? `<track kind="captions" srclang="en" label="Transcript" src="clips/${step.id}.vtt">` : '';
    // Other voices (clips/<id>.<voice>.m4a, listed in clips/<id>.json): a picker under the clip; VOICE_JS in
    // lesson-view.mjs plays the chosen one in step with the muted video. The lesson's own voice is in the .mp4.
    let others = [];
    try { others = (JSON.parse(readFileSync(join(OUT, lesson.slug, 'clips', `${step.id}.json`), 'utf8')).voices || []).filter((v) => existsSync(join(OUT, lesson.slug, 'clips', `${step.id}.${v}.m4a`))); } catch { /* no record */ }
    const own = voiceSpec(lesson.voice)?.name;
    const choose = vtt && own && others.length ? [own, ...others].sort((a, b) => (CLIP_VOICES.indexOf(a) + 1 || 99) - (CLIP_VOICES.indexOf(b) + 1 || 99)) : [];
    const voiceAttrs = choose.length ? ` data-voice="${esc(own)}" data-voices="${esc(others.join(' '))}"` : '';
    const picker = choose.length ? ` <span class="vpick" role="group" aria-label="Voice" hidden>Voice: ${choose.map((v) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === own}">${esc(VOICE_LABELS[v] || v)}</button>`).join('')}</span>` : '';
    inner = `<figure class="clip${vtt ? ' voiced' : ''}"${voiceAttrs}><video controls loop muted playsinline preload="metadata"${poster}><source src="clips/${step.id}.mp4" type="video/mp4">${vtt}</video><figcaption>${esc(cap)}${vtt ? ' <span class="voiced-note">· Sound on for the voiceover</span>' : ''}${picker}</figcaption></figure>`;
  } else {
    inner = `<div class="placeholder"><b>Clip placeholder · ${esc(step.id)}</b><span>${esc(cap)}</span><span>Rendered automatically by the build.</span></div>`;
  }
  return c.reveal ? `<details class="reveal"><summary>${esc(typeof c.reveal === 'string' ? c.reveal : 'Reveal what happens')}</summary>${inner}</details>` : inner;
}


/** "Try it yourself": the playground embedded with the step's starter code; edits autosave per student. */
function tryHtml(lesson, step) {
  const t = step.config.try;
  if (!t) return '';
  // Modules a lesson offers: a file next to lesson.md overrides a shared one; shared ones the playground loads itself.
  const local = {};
  for (const name of lesson.modules) { const f = join(lesson.dir, `${name}.py`); if (existsSync(f)) local[name] = readFileSync(f, 'utf8'); }
  // Data files for the Python playground (try.files, paths from the lesson folder) are served from <lesson>/files/.
  if (Array.isArray(t.files)) { mkdirSync(join(OUT, lesson.slug, 'files'), { recursive: true }); for (const f of t.files) copyFileSync(join(lesson.dir, f), join(OUT, lesson.slug, 'files', f.split('/').pop())); }
  return tryEmbed(lesson, step, getSnippet(lesson.dir, t.starter || step.config.code), '../'.repeat(lesson.depth), '', { use: lesson.modules, local }, VERSIONS);
}

// "Show the expected result": pictures of solution pages (render-pictures), keyed "<slug>/<step-4-t2>".
let EXPECTED = null, P5SHOWN = null; // read on first use (readPics is defined further down)
function expectedHtml(lesson, cfg, key) {
  if (lesson.language === 'javascript') {   // p5: drawn by the p5 playground (render-pictures, p5shown)
    const p = cfg.expected && (P5SHOWN ||= readPics(['p5shown']))[`${lesson.slug}/exp-${key}`];
    if (!p) return '';
    return `<details class="reveal expected"><summary>Show the expected result</summary><figure><img src="${'../'.repeat(lesson.depth)}_pictures/p5shown/${esc(lesson.slug)}/exp-${esc(key)}.png?v=${esc(p.hash || '')}" alt="What the finished sketch looks like" width="${Math.round(p.w / (p.div || 2))}" height="${Math.round(p.h / (p.div || 2))}" loading="lazy"><figcaption>What it should look like. Yours can be a little different, as long as it follows the task.</figcaption></figure></details>`;
  }
  const pic = cfg.expected && (EXPECTED ||= readPics(['expected']))[`${lesson.slug}/${key}`];
  if (!pic) return '';
  return `<details class="reveal expected"><summary>Show the expected result</summary><figure><img src="${'../'.repeat(lesson.depth)}_pictures/expected/${esc(lesson.slug)}/${esc(key)}.png?v=${esc(pic.hash || '')}" alt="What the finished page looks like" width="${Math.round(pic.w / (pic.div || 2))}" height="${Math.round(pic.h / (pic.div || 2))}" loading="lazy"><figcaption>What it should look like. Your words can be different.</figcaption></figure></details>`;
}

// "What this code makes": picture: on steps and tasks, and explainPicture (render-pictures, _pictures/shown/<slug>/<key>.png).
let SHOWN = null, MKOUT = null, BOARDPICS = null, SCIPICS = null;
function pictureHtml(lesson, v, key) {
  const sp = pictureSpec(v);
  if (lesson.language === 'makecode' && sp) {
    let code = ''; try { code = getSnippet(lesson.dir, sp.ref); } catch { return ''; }
    const target = lesson.steps.map((s) => s.config.try?.playground).find((k) => k === 'microbit' || k === 'arcade') || 'microbit';
    // What the program makes, drawn by MakeCode's simulator at build time (render-pictures, makecode-out), beside the blocks.
    const out = makecodeExtensions(lesson).some((x) => x.noSimPicture) ? null : (MKOUT ||= readPics(['makecode-out']))[`${lesson.slug}/${key}`];
    const outFig = out ? `<figure class="mkout"><img src="${'../'.repeat(lesson.depth)}_pictures/makecode-out/${esc(lesson.slug)}/${esc(key)}.png?v=${esc(out.hash || '')}" alt="What this program shows in the ${target === 'arcade' ? 'game' : 'micro:bit'} simulator" width="${Math.round(out.w / (out.div || 2))}" height="${Math.round(out.h / (out.div || 2))}" loading="lazy"><figcaption>What it makes${target === 'arcade' ? ' (a moment from the game)' : ''}</figcaption></figure>` : '';
    return `<div class="mkpair${out ? ' has-out' : ''}"><figure class="shown mkshown">${makecodeBlock(highlightCode, code, '', target, blocksPic(code, '../'.repeat(lesson.depth)), makecodePackage(lesson))}<figcaption>The example, as blocks</figcaption></figure>${outFig}</div>`;
  }
  if (usesBoardPictures(lesson) && sp) {
    // A board setup drawn as students see it (render-pictures, board or science), with its caption.
    const kind = pictureBoard(lesson);
    const bp = (kind === 'science' ? (SCIPICS ||= readPics(['science'])) : (BOARDPICS ||= readPics(['board'])))[`${lesson.slug}/${key}`];
    if (!bp) return '';
    const cap = sp.caption ? (lesson.language === 'maths' ? textWithMath(sp.caption, esc) : esc(sp.caption)) : '';
    return `<figure class="shown boardpic"><img src="${'../'.repeat(lesson.depth)}_pictures/${kind}/${esc(lesson.slug)}/${esc(key)}.png?v=${esc(bp.hash || '')}" alt="${esc(sp.caption ? sp.caption.replace(/\$/g, '') : 'The board')}" width="${Math.round(bp.w / (bp.div || 2))}" height="${Math.round(bp.h / (bp.div || 2))}" loading="lazy">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  }
  if (lesson.language === 'javascript' && sp) {
    const p = (P5SHOWN ||= readPics(['p5shown']))[`${lesson.slug}/${key}`];
    if (!p) return '';
    return `<figure class="shown"><img src="${'../'.repeat(lesson.depth)}_pictures/p5shown/${esc(lesson.slug)}/${esc(key)}.png?v=${esc(p.hash || '')}" alt="What this sketch draws" width="${Math.round(p.w / (p.div || 2))}" height="${Math.round(p.h / (p.div || 2))}" loading="lazy"><figcaption>What this code makes</figcaption></figure>`;
  }
  const pic = sp && (SHOWN ||= readPics(['shown']))[`${lesson.slug}/${key}`];
  if (!pic) return '';
  return `<figure class="shown"><img src="${'../'.repeat(lesson.depth)}_pictures/shown/${esc(lesson.slug)}/${esc(key)}.png?v=${esc(pic.hash || '')}" alt="The page this code makes${sp.boxes ? ', with Boxes on' : sp.inspect ? ', with the Box model view on' : ''}" width="${Math.round(pic.w / (pic.div || 2))}" height="${Math.round(pic.h / (pic.div || 2))}" loading="lazy"><figcaption>What this code makes${sp.boxes ? ' (with Boxes on: each box is a tag)' : sp.inspect ? ' (Box model view: margin orange, border gold, padding green, content blue)' : ''}</figcaption></figure>`;
}

// Diagrams (Mermaid; tools/diagram-core.mjs): the SVG render-pictures drew (section diagrams), sized by its manifest.
// Its colours follow the reader's light or dark setting. Nothing is shown until it is drawn.
let DIAGRAMS = null;
function diagramPic(lesson, key, blank = false, root = '../'.repeat(lesson.depth)) {
  const id = `${lesson.slug}/${key}${blank ? '-blank' : ''}`;
  const d = (DIAGRAMS ||= readPics(['diagrams']))[id];
  return d ? { url: `${root}_pictures/diagrams/${id}.svg?v=${d.hash || ''}`, w: d.w, h: d.h } : null;
}
function diagramHtml(lesson, v, key) {
  const sp = diagramSpec(v), d = sp && diagramPic(lesson, key);
  if (!d) return '';
  return `<figure class="diagram${sp.role === 'misconception' ? ' dmis' : ''}"><img src="${esc(d.url)}" alt="${esc(sp.alt)}" width="${d.w}" height="${d.h}" loading="lazy">${sp.caption ? `<figcaption>${esc(sp.caption)}</figcaption>` : ''}</figure>`;
}

// Before Year 7 (26 Oct 2026, roadmap/before-year-7.md): short catch-up lessons in `maths/before-year-7` and
// `science/before-year-7`, tagged `node:` with the Year 3-6 standards they teach. A lesson that lists one of those nodes
// in `assumes:` gets a "What you should already know" link, and the catch-up lesson gets "Leads into" back.
const isCatchUp = (l) => /^(maths|science|history|hass)\/before-year-7\//.test(l.slug);
const refList = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => String(x).trim().replace(/\s+/g, ' '));
let CATCH = null;
function catchUpIndex() {
  if (CATCH) return CATCH;
  const taught = new Map(), first = new Map(), leads = new Map();
  for (const l of lessons.filter(isCatchUp)) for (const r of refList(l.node)) taught.set(r, [...(taught.get(r) || []), l]);
  const add = (m, k, v) => { const a = m.get(k) || []; if (!a.some((x) => x.slug === v.slug)) m.set(k, [...a, v]); };
  for (const l of lessons.filter((x) => !isCatchUp(x))) for (const r of refList(l.assumes)) for (const c of taught.get(r) || []) { add(first, l.slug, c); add(leads, c.slug, l); }
  return (CATCH = { first, leads });
}

// "Builds on" and "Put to work in": lessons linked by a theory concept (tools/concepts-core.mjs THEORY), across subjects;
// plus "What you should already know" and "Leads into" for Before Year 7 lessons (by assumed node).
let THEORY_LINKS = null, PRIOR = null, CROSS = null;
function conceptLinks(lesson) {
  const tl = (THEORY_LINKS ||= theoryLinks(lessons)).get(lesson.slug) || { on: [], in: [] };
  const up = '../'.repeat(lesson.depth), bySlug = (s) => lessons.find((x) => x.slug === s);
  const where = (slug) => { const c = slug.split('/').slice(0, -1).join('/'); return `${dirNode(slug.split('/')[0]).title} › ${dirNode(c).title}`; };
  // A brief description of what the linked lesson covers: a hand-written line in data/link-blurbs.json when the first sentence of its summary is long, else that sentence (about 130 characters at most).
  let BLURBS = {}; try { BLURBS = JSON.parse(readFileSync('data/link-blurbs.json', 'utf8')); } catch { BLURBS = {}; }
  const brief = (l) => { if (BLURBS[l.slug]) return BLURBS[l.slug]; const t = String(l.summary || '').replace(/\s+/g, ' ').trim(), first = t.split(/(?<=[.!?])\s/)[0] || ''; return first.length > 130 ? first.slice(0, 127).replace(/[\s,;:(]+\S*$/, '') + '…' : first; };
  const one = ({ slug, label }) => { const l = bySlug(slug); if (!l) return null;
    return { href: `${up}${slug}/`, title: l.title, where: where(slug), label, reason: brief(l), kind: 'summary' }; };
  const on = tl.on.map(one).filter(Boolean), used = tl.in.map(one).filter(Boolean);
  const ci = catchUpIndex();
  const plain = (l) => ({ href: `${up}${l.slug}/`, title: l.title, where: where(l.slug), label: l.title, reason: brief(l), kind: 'summary' });
  const catchUp = (ci.first.get(lesson.slug) || []).map(plain), leads = (ci.leads.get(lesson.slug) || []).map(plain);
  // Same-subject lessons this one relies on (tools/prior-links.mjs): after catch-up and theory links in the same row.
  PRIOR ||= priorLessons(lessons, { data: loadProgressions(), prereqs: prerequisites(loadDirMeta, CONTENT_ROOT), read: getSnippet, isChallenge: challengeTest(loadDirMeta, CONTENT_ROOT) });
  const prior = (PRIOR.get(lesson.slug) || []).map((p) => { const o = one(p); // Why linked: the idea or node names without their code examples, at most two.
    const names = p.labels.map((t) => t.replace(/\s*\([^)]*\)/g, '').trim()), shown = names.slice(0, 2).join(', ') + (names.length > 2 ? ' …' : '');
    // The page shows the linked lesson's own summary sentence; why it was linked (node or idea) goes in the hover text.
    return o && { ...o, why: (p.kind === 'idea' ? 'idea: ' : 'node: ') + shown }; }).filter(Boolean);
  // Other subjects' lessons this one relies on (tools/prior-links.mjs › crossLinks): earlier years only, at most two,
  // labelled with subject and year, at the lightest level there is (short refresher page, recap card, then the lesson).
  CROSS ||= crossLinks(lessons, { data: loadProgressions(), lessonYear, refreshers: REFRESHERS, isChallenge: challengeTest(loadDirMeta, CONTENT_ROOT) }).links;
  const tag = (subj, y) => `${dirNode(subj).title}, ${y === 0 ? 'Foundation' : `Year ${y}`}`;
  const cross = (CROSS.get(lesson.slug) || []).map((x) => {
    if (x.kind === 'refresh') { const b = REFRESHERS[x.block];
      return { href: `${up}refresh/${b.id}/?from=${lessonYear(lesson)}`, title: b.title, where: tag(b.from || 'maths', x.year), level: 'quick refresher', reason: b.summary, why: `uses: ${x.ref}`, kind: 'summary' }; }
    const l = bySlug(x.slug); if (!l) return null;
    const rc = recapTarget(l);
    return { href: `${up}${rc || `${l.slug}/`}`, title: l.title, where: tag(l.slug.split('/')[0], x.year), level: rc ? 'recap' : '', reason: brief(l), why: `uses: ${x.ref}`, kind: 'summary' };
  }).filter(Boolean);
  return on.length || used.length || catchUp.length || leads.length || prior.length || cross.length ? { on, in: used, catchUp, leads, prior, cross } : null;
}

let PROGS = null;
function checkInFor(lesson, parentTitle, course, cl) {
  const parts = lesson.slug.split('/');
  if (parts[0] === 'teachers' || dirNode(parts[0])?.meta?.audience === 'teachers') return null;
  const parentPath = parts.slice(0, -1).join('/');
  const unitMeta = lesson.unit ? (dirNode(parentPath)?.meta?.units || []).find((u) => u.id === lesson.unit) : null;
  const unitKey = `unit:tutorials/${parentPath}${lesson.unit ? `/${lesson.unit}` : ''}`;
  const unitTitle = unitMeta ? `${parentTitle}: ${unitMeta.title}` : parentTitle;
  const goals = (lesson.teacher?.goals || []).map((g) => String(g).trim()).filter(Boolean);
  const refs = (Array.isArray(lesson.node) ? lesson.node : lesson.node ? [lesson.node] : []).map(parseRef).filter(Boolean);
  PROGS ||= loadProgressions();
  const aims = refs.length
    ? refs.slice(0, 4).map((r, idx) => {
        const d = PROGS.get(r.code);
        const n = r.n ? d?.nodes?.find((x) => x.n === r.n) : null;
        return {
          key: `node:${r.code}${r.n ? `.${r.n}` : ''}`,
          text: n?.title || d?.title || lesson.title,
          ican: idx === 0 && goals.length ? goals : (n?.criteria || []),
        };
      })
    : [{ key: `lesson:tutorials/${lesson.slug}#1`, text: lesson.title, ican: goals }];
  const firstKnow = cl ? [...(cl.catchUp || []), ...(cl.on || []), ...(cl.prior || []), ...(cl.cross || [])][0] : null;
  return {
    fromName: `Waypoints tutorials › ${parentTitle}`,
    unit: { key: unitKey, title: unitTitle },
    lessonKey: `lesson:tutorials/${lesson.slug}`,
    lessonTitle: lesson.title,
    aims,
    check: course?.practice || '',
    buildup: firstKnow?.href || '',
  };
}

function buildLesson(lesson, parentTitle, course) {
  const dir = join(OUT, lesson.slug);
  mkdirSync(dir, { recursive: true });
  // A lesson's own pictures (screenshots, photos) sit beside lesson.md and are linked by name: ![alt](event-sheet.png).
  // Not in source.json (text only), so Create's copy of the lesson shows the alt text instead.
  // Construct starter projects (.c3p) are copied the same way and linked as downloads: [file](dodge-and-catch-part-1.c3p).
  for (const name of readdirSync(lesson.dir)) if (/\.(png|jpe?g|webp|gif|svg|mp4|webm|c3p)$/i.test(name)) copyFileSync(join(lesson.dir, name), join(dir, name));
  // Pico simulator starting programs: each region of the lesson's pico.py becomes <lesson>/pico/<region>.py, which the
  // midi board's "Run your code here" (sim:, simcode:) loads into the simulator (playground-picosim/README.md).
  if (existsSync(join(lesson.dir, 'pico.py'))) {
    const src = readFileSync(join(lesson.dir, 'pico.py'), 'utf8');
    mkdirSync(join(dir, 'pico'), { recursive: true });
    for (const [, name] of src.matchAll(/^# region: ([\w-]+)\s*$/gm)) writeFileSync(join(dir, 'pico', name + '.py'), snippetFrom(() => src, 'pico.py#' + name).replace(/\n*$/, '\n'));
  }
  writeFileSync(join(dir, 'source.json'), JSON.stringify(lessonSource(lesson))); // Make your own version (opens in Create)
  const pageHtml = (h) => shareMetadata(/^code\/(construct|apps\/)/.test(lesson.slug) ? highlightConstructPage(h) : h,
    { path: lesson.slug, title: lesson.title, summary: lesson.summary });   // Construct expressions coloured (tools/construct-highlight.mjs)
  const cl = conceptLinks(lesson);
  writeFileSync(join(dir, 'index.html'), pageHtml(lessonPageHtml(lesson, {
    Marked, highlightCode,
    snippet: (ref) => getSnippet(lesson.dir, ref),
    clipHtml: (s) => clipHtml(lesson, s),
    tryHtml: (s) => tryHtml(lesson, s),
    expectedHtml: (cfg, key) => expectedHtml(lesson, cfg, key),
    pictureHtml: (v, key) => pictureHtml(lesson, v, key),
    diagramHtml: (v, key) => diagramHtml(lesson, v, key),
    blocksPicture: (code) => blocksPic(code, '../'.repeat(lesson.depth)),
    snippetNames,
    crumb: { href: '../', title: parentTitle },
    course,
    siteRoot: '../'.repeat(lesson.depth),
    conceptLinks: cl,
    checkIn: checkInFor(lesson, parentTitle, course, cl),
    refreshers: REFRESHERS,
    year: lessonYear(lesson),
    source: `content/${lesson.slug}/lesson.md`,
    createHref: `${'../'.repeat(lesson.depth)}code/create/?open=${lesson.slug}`,
    teacherGuide: lesson.teacher ? `${'../'.repeat(lesson.depth)}${teachPath(lesson)}` : '',
    siteNavHtml: navFor(lesson.slug, 'lesson', lesson.slug.split('/').slice(0, -1).join('/')),
    maths: lesson.language === 'maths' ? { markedMath, textWithMath, workedHtml, forms: { js: FORMS_JS, src: `_numbas/numbas-jme.min.js?v=${NUMBAS_VERSION()}` } } : null,
  })));
}

const PLAYGROUND_PAGE_CSS = `:root{--bg:#fbfaf8;--ink:#1d2430;--line:#e4e1da;--card:#fff;--accent:#c2570a}
@media(prefers-color-scheme:dark){:root{--bg:#0f141a;--ink:#e6edf3;--line:#26303c;--card:#161d26;--accent:#ff9d3d}}
html,body{height:100%;margin:0}body{display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.pgbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:4px 14px;border-bottom:1px solid var(--line);font-size:14px}
.pgbar a,.pgbar button{font:inherit;font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;background:none;border:1px solid transparent;border-radius:8px;padding:5px 8px;cursor:pointer}
.pgbar a:hover,.pgbar button:hover{background:var(--card);border-color:var(--line)}.pgbar button{font-weight:500;color:inherit;opacity:.85}.grow{flex:1}
iframe{flex:1;width:100%;border:0;min-height:0}`;

// ---------- build ----------
const orderOf = (l) => (l.order ?? Infinity);
const lessons = loadLessons().sort((a, b) => (a.slug.split('/').slice(0, -1).join('/')).localeCompare(b.slug.split('/').slice(0, -1).join('/')) || orderOf(a) - orderOf(b) || a.slug.localeCompare(b.slug));
// Shared refresher blocks (data/refreshers/, tools/refreshers.mjs): folds in lessons and short pages at /refresh/<id>/.
const { blocks: REFRESHERS, errors: REFRESHER_ERRORS } = getRefreshers();
if (REFRESHER_ERRORS.length) throw new Error(`refresher blocks:\n${REFRESHER_ERRORS.join('\n')}`);
// A lesson's year, for "never link forward": its earliest curriculum node, else the first year of its course's `years:`.
const lessonYear = lessonYearFn(loadDirMeta, CONTENT_ROOT);
const snippetFiles = loadSnippetFiles();
// microStudio cards are read on their own (not in loadSnippetFiles), so their ids never shadow turtle cards of the same name.
const MS_SNIPS = JSON.parse(readFileSync(join('snippets', 'microstudio.json'), 'utf8'));
// kind -> { snippet id -> label } so a check can say what it unlocked by name
const snippetNames = Object.fromEntries(Object.entries(snippetFiles).map(([k, d]) => [k, Object.fromEntries(d.groups.flatMap((g) => g.items.map((i) => [snippetId(i.label), i.label])))]));
let bad = 0;
for (const l of lessons) { const e = validateLesson(l); e.forEach((m) => console.error('✗ ' + m)); bad += e.length; }
if (bad) process.exit(1);

mkdirSync(OUT, { recursive: true });
copyFileSync(join('media', PREVIEW_PATH), join(OUT, PREVIEW_PATH));
buildPlayground(OUT);
buildPyPlayground(OUT);
buildMicrostudioPlayground(OUT);
buildP5Playground(OUT);
buildSqlPlayground(OUT);
buildDomPlayground(OUT);
buildHtmlPlayground(OUT);
await buildMathsPlayground(OUT);
buildSciencePlayground(OUT);
buildKatex(OUT);
buildNumbas(OUT);
buildMakecodePlayground(OUT);
buildAppBuilderPlayground(OUT);
buildPicosimPlayground(OUT);
buildExplainStage(OUT);
// Each playground's build stamp, added to the iframe URLs so a deploy is picked up at once.
const VERSIONS = Object.fromEntries(['_playground', '_playground-py', '_playground-microstudio', '_playground-p5', '_playground-sql', '_playground-dom', '_playground-html', '_playground-board', '_playground-makecode', '_playground-science', '_playground-appbuilder'].map((d) => [d, readFileSync(join(OUT, d, 'version.txt'), 'utf8').trim()]));
await buildCreate(OUT);

// Which lesson step unlocks which snippet: the playgrounds lock exactly these until the check is passed.
const claimsByKind = {};
for (const [kind, dir] of [['turtle', '_playground'], ['html', '_playground-html']]) {
  // The Python playground uses the turtle playground's snippets and unlocks (one Python Reference).
  const claims = claimsByKind[kind] = {};
  for (const l of lessons) for (const s of l.steps) {
    if (unlockKind(l, s) !== kind) continue;
    const stepTitle = s.title.replace(/^(Predict|Run|Investigate|Modify|Make|Info):\s*/i, '');
    for (const id of s.config.unlocks || []) claims[id] = { lesson: l.title, slug: l.slug, step: stepTitle };
    for (const t of s.tasks) for (const id of t.config.unlocks || []) claims[id] = { lesson: l.title, slug: l.slug, step: `${stepTitle} › ${t.title}` };
  }
  writeFileSync(join(OUT, dir, 'unlocks.json'), JSON.stringify(claims));
  if (kind === 'turtle') writeFileSync(join(OUT, '_playground-py', 'unlocks.json'), JSON.stringify(claims));
}

// directory tree: path ('' = root) -> { title, summary, kids: [{name, kind, title, summary}] }
const dirs = new Map();
const dirNode = (path) => {
  if (!dirs.has(path)) {
    const meta = loadDirMeta(join(CONTENT_ROOT, path));
    const name = path.split('/').pop() || 'Lessons';
    dirs.set(path, { path, title: meta.title || titleCase(name), summary: meta.summary || '', order: Number.isFinite(Number(meta.order)) && meta.order != null ? Number(meta.order) : null, kids: new Map(), meta });
  }
  return dirs.get(path);
};
for (const l of lessons) {
  const segs = l.slug.split('/');
  for (let i = 0; i < segs.length; i++) {
    const parent = dirNode(segs.slice(0, i).join('/'));
    if (i === segs.length - 1) parent.kids.set(segs[i], { kind: 'lesson', title: l.title, summary: l.summary, order: l.order });
    else if (!parent.kids.has(segs[i])) {
      const child = dirNode(segs.slice(0, i + 1).join('/'));
      parent.kids.set(segs[i], { kind: 'dir', title: child.title, summary: child.summary, order: child.order, audience: child.meta?.audience });
    }
  }
}

// A course of Open projects only (playground: external, no lessons) is still a course: its index.md, a course page with a Projects chip.
for (const set of loadProjects(CONTENT_ROOT, () => 'turtle')) {
  if (lessons.some((l) => l.slug.startsWith(`${set.course}/`))) continue;
  const segs = set.course.split('/');
  for (let i = 0; i < segs.length; i++) {
    const parent = dirNode(segs.slice(0, i).join('/')), child = dirNode(segs.slice(0, i + 1).join('/'));
    if (!parent.kids.has(segs[i])) parent.kids.set(segs[i], { kind: 'dir', title: child.title, summary: child.summary, order: child.order, audience: child.meta?.audience });
  }
}

// Coach prompts (tools/coach.mjs) for courses with `coach: true` in their index.md: on the recap page behind ?coach=1, and in the teacher guide.
{
  const prog = loadProgressions();
  for (const l of lessons) if (dirNode(l.slug.split('/').slice(0, -1).join('/')).meta?.coach === true) l.coach = coachPrompt(l, prog);
}

// Paths with a playground, and reference (cheat sheet) pages generated from the snippet files the playgrounds use.
const PLAY = { 'code/python-foundations': { kind: 'turtle', dir: '_playground', label: 'Python' }, 'code/python-functions': { kind: 'turtle', dir: '_playground', label: 'Python' }, 'code/html': { kind: 'html', dir: '_playground-html', label: 'HTML and CSS' }, 'code/css': { kind: 'html', dir: '_playground-html', label: 'HTML and CSS' }, 'code/microbit': { kind: 'microbit', dir: '_playground-makecode', label: 'micro:bit' }, 'code/microbit-play': { kind: 'microbit', dir: '_playground-makecode', label: 'micro:bit' }, 'code/arcade': { kind: 'arcade', dir: '_playground-makecode', label: 'Arcade' }, 'code/arcade-advanced': { kind: 'arcade', dir: '_playground-makecode', label: 'Arcade' }, 'code/robotics': { kind: 'microbit', dir: '_playground-makecode', label: 'Robot', pkg: makecodePackage({ extensions: ['robot'] }) }, 'code/microbit-computer': { kind: 'microbit', dir: '_playground-makecode', label: 'micro:bit' }, 'code/microbit-security': { kind: 'microbit', dir: '_playground-makecode', label: 'micro:bit' }, 'code/ai-robots': { kind: 'microbit', dir: '_playground-makecode', label: 'Robot', pkg: makecodePackage({ extensions: ['robot'] }) },
  // Build an instrument: the midi board with everything on (a pretend Pico with a keypad and joystick, sound, record),
  // for playing and recording outside a lesson (10 Dec 2026).
  'engineering/instrument': { kind: 'board', dir: '_playground-board', label: 'Instrument', id: 'free/instrument', code: 'widget: midi\ntools: sound, record, pretend\npretend: keypad\nkeys: C4-E6\nnotes: 60 62 64 65 67 69 71 72 74 76 77 79 81 83 84 86\n' },
  // The console bridge: the turtle playground with its own saved program; a starter with no turtle opens it in console mode.
  'code/console': { kind: 'turtle', dir: '_playground', label: 'Python console', id: 'free/console', code: 'name = input("What is your name? ")\nprint("Hello, " + name + "!")\n' },
  'code/objects': { kind: 'turtle', dir: '_playground', label: 'Python', id: 'free/objects' },
  'code/dom': { kind: 'dom', dir: '_playground-dom', label: 'DOM and console', id: 'free/dom', code: '<h1 id="title">Hello</h1>\n<button id="go">Click me</button>\n\n<script>\n  const go = document.querySelector("#go");\n  go.addEventListener("click", function () {\n    document.querySelector("#title").textContent = "Clicked!";\n    console.log("clicked");\n  });\n</script>\n' },
  // Bootstrap: the HTML playground, starting from a page that links Bootstrap's stylesheet (vendor/web, served beside the page).
  'code/bootstrap': { kind: 'html', dir: '_playground-html', label: 'HTML and Bootstrap', id: 'free/bootstrap', code: '<link rel="stylesheet" href="bootstrap.min.css">\n\n<div class="container mt-3">\n  <h1>Hello</h1>\n  <button class="btn btn-primary">Click me</button>\n</div>\n' },
  // Your site, for real: the HTML playground, for any page a student brings.
  'code/site': { kind: 'html', dir: '_playground-html', label: 'HTML', id: 'free/site', code: '<h1>My page</h1>\n<p>Paste a page you have made here.</p>\n' },
  // Vue: the DOM playground, starting from a small Vue app (vue.js is served beside the page).
  'code/vue': { kind: 'dom', dir: '_playground-dom', label: 'Vue', id: 'free/vue', code: '<div id="app">\n  <p>Clicks: {{ count }}</p>\n  <button @click="count++">Click me</button>\n</div>\n\n<script src="vue.js"></script>\n<script>\n  const { createApp, ref } = Vue;\n  createApp({\n    setup() {\n      const count = ref(0);\n      return { count };\n    }\n  }).mount("#app");\n</script>\n' },
  // Games with microStudio: the game player with an editor beside it (edit.html), for trying ideas when microstudio.dev is not open.
  'code/games': { kind: 'microstudio', dir: '_playground-microstudio', page: 'edit.html', label: 'Python game', id: 'free/games' },
  'code/sql': { kind: 'sql', dir: '_playground-sql', label: 'SQL', id: 'free/sql', code: 'SELECT 1 + 1;\n' },
  'code/p5': { kind: 'p5', dir: '_playground-p5', label: 'p5.js', id: 'free/p5', code: 'function setup() {\n  createCanvas(400, 300);\n  background(240);\n  circle(200, 150, 100);\n}\n' },
  'code/flask': { kind: 'turtle', dir: '_playground-py', label: 'Python', id: 'free/flask', code: 'from flask import Flask\n\napp = Flask(__name__)\n\n\n@app.route("/")\ndef home():\n    return "<h1>Hello</h1>"\n\n\napp.run()\n' },
  'code/gradio': { kind: 'turtle', dir: '_playground-py', label: 'Python', id: 'free/gradio', code: 'import gradio as gr\n\n\ndef shout(text):\n    return text.upper() + "!"\n\n\ngr.Interface(fn=shout, inputs="text", outputs="text").launch()\n' },
  'code/ml': { kind: 'turtle', dir: '_playground-py', label: 'Python', id: 'free/ml', code: 'import pandas as pd\n\npenguins = pd.read_csv("penguins.csv")\nprint(penguins.head())\n' },
  'code/data': { kind: 'turtle', dir: '_playground-py', label: 'Python', id: 'free/data', code: 'import csv\n\nwith open("music.csv") as f:\n    songs = list(csv.DictReader(f))\n\nprint(songs[0])\n' },
  'code/deeper': { kind: 'turtle', dir: '_playground-py', label: 'Python', id: 'free/deeper', code: 'words = input("What do you do? ").strip().lower().split()\nprint(words)\n' } };
// Maths cards (snippets/maths-<course>.json, one per course): a Reference page and cheat sheets for the course each names.
const MATHS_CARDS = loadAllMathsCards();
const REFS = [{ file: 'turtle', path: 'code/python-foundations/reference' }, { file: 'turtle', path: 'code/python-functions/reference' }, { file: 'html', path: 'code/html/reference' }, { file: 'html', path: 'code/css/reference' }, { file: 'microbit', path: 'code/microbit/reference' }, { file: 'microbit', path: 'code/microbit-play/reference' }, { file: 'arcade', path: 'code/arcade/reference' }, { file: 'arcade', path: 'code/arcade-advanced/reference' }, { file: 'robot', path: 'code/robotics/reference' },
  { file: 'p5', path: 'code/p5/reference' }, { file: 'sql', path: 'code/sql/reference' }, { file: 'microstudio', path: 'code/games/reference' }, { file: 'microbit', path: 'code/microbit-computer/reference' }, { file: 'microbit', path: 'code/microbit-security/reference' },
  // groups: only these groups of the file; title and summary: shown instead of the file's own.
  { file: 'turtle', path: 'code/console/reference', groups: ['Text in and out', 'Code structure'], title: 'Python console reference', summary: 'The commands from the console bridge, with what each one does.' },
  { file: 'turtle', path: 'code/deeper/reference', groups: ['Text in and out', 'Text and collections', 'Files', 'Code structure', 'Objects'], title: 'Python console reference', summary: 'Text, lists, dictionaries and files in the console, with what each command does.' },
  { file: 'turtle', path: 'code/flask/reference', groups: ['Web apps', 'Data', 'Files', 'Text and collections', 'Code structure'], title: 'Web apps reference', summary: 'Routes, templates, forms, saving to a file and JSON in Flask, and routes in FastAPI.' },
  { file: 'turtle', path: 'code/gradio/reference', groups: ['Data', 'Text and collections', 'Objects', 'Code structure'], title: 'Apps with Gradio reference', summary: 'Gradio apps, quiz questions as data, and the Python they use.' },
  { file: 'turtle', path: 'code/ml/reference', groups: ['Machine learning', 'Data', 'Text and collections', 'Code structure'], title: 'Machine learning reference', summary: 'Testing, training and using models, by hand and with scikit-learn and Gradio.' },
  { file: 'turtle', path: 'code/data/reference', groups: ['Data', 'Text and collections', 'Code structure'], title: 'Data detective reference', summary: 'Reading, counting, charting, cleaning and testing data in Python, then pandas and Gradio.' },
  { file: 'html', path: 'code/bootstrap/reference', groups: ['Bootstrap', 'Other CSS frameworks'], title: 'Bootstrap reference', summary: "Bootstrap's class names for buttons, the navbar, cards, the grid, forms and spacing, with what each one does." },
  { file: 'html', path: 'code/vue/reference', groups: ['Vue', 'Frameworks'], title: 'Vue reference', summary: 'Vue apps, data, lists, events, computed values and components, and the same ideas in Preact and Svelte.' },
  { file: 'html', path: 'code/site/reference', groups: ['A page for everyone, online', 'Forms'], title: 'Your site reference', summary: 'Alt text, headings, labels, a whole page and relative paths: what a page needs before it goes online.' },
  { file: 'html', path: 'code/dom/reference', groups: ['JavaScript (recipes)', 'Fetch and JSON'], title: 'DOM and JavaScript reference', summary: 'Finding and changing elements, events, and loading data with fetch.' },
  { file: 'turtle', path: 'code/objects/reference', title: 'Python turtle and objects reference', summary: 'Turtle commands, and the objects, dictionaries and classes from Objects with turtles.' }, ...MATHS_CARDS.map((m) => ({ file: m.file, path: `${m.course}/reference` }))];

// The site navbar: Learning Waypoints, Tutorials, then one menu per subject (a top-level folder, such as Code)
// listing its pathways (from its index.md); a pathway page is <subject>/paths/<id>/. navFor(pagePath, here,
// coursePath) builds it for a page at pagePath ('' is the site root); here says which kind of page it is (see siteNav).
// links: in a top-level folder's index.md: extra menu items, each { title, href, summary } with href from the site root
// (a course in the folder, or a plain page such as maths-teachers/). audience: teachers puts the menu last and keeps
// the folder off the home page's subject list (content/teachers/: Make a lesson and the teacher pages).
const linksOf = (path) => (Array.isArray(dirNode(path).meta?.links) ? dirNode(path).meta.links : []).map((l, i) => {
  if (!l || typeof l.title !== 'string' || typeof l.href !== 'string' || !/^[a-z0-9][a-z0-9/-]*\/$/.test(l.href)) throw new Error(`${path}/index.md: links[${i + 1}] needs title and href (a site path ending in /, such as maths-teachers/)`);
  return l;
});
const COURSES = [...new Set(lessons.map((l) => l.slug.split('/').slice(0, -1).join('/')))]
  .map((path) => ({ path, title: dirNode(path).title, order: dirNode(path).order }))
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title));
const SUBJECTS = [...dirNode('').kids.entries()].filter(([, k]) => k.kind === 'dir')
  .map(([name, k]) => ({ path: name, title: k.title, order: k.order, group: typeof dirNode(name).meta?.group === 'string' ? dirNode(name).meta.group : undefined, pathways: Array.isArray(dirNode(name).meta?.pathways) ? dirNode(name).meta.pathways : [], map: dirNode(name).meta?.map === true && !!loadCurriculum(name), links: linksOf(name), teachers: k.audience === 'teachers' }))
  .sort((a, b) => a.teachers - b.teachers || (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title));
// A course's student tagline: its own index.md, else its entry in the subject's pathways (shown on trails and as the
// course page's lede in student view, 20 Nov 2026).
const taglineOf = (coursePath) => { const hit = pathwayOf(coursePath); return dirs.get(coursePath)?.meta?.tagline || (hit?.pw.courses || []).find((c) => c.path === coursePath)?.tagline || ''; };
const pathwayOf = (coursePath) => { for (const sub of SUBJECTS) for (const pw of sub.pathways) if ((pw.courses || []).some((c) => c.path === coursePath)) return { sub, pw }; return null; };
// Subjects menu order (25 Oct 2026): the order of the `order:` in each subject's index.md; the home page uses it too.
const navFor = (pagePath, here, coursePath = null, rootAt = null) => {
  const c = coursePath && COURSES.find((x) => x.path === coursePath);
  const at = (p) => pagePath === p || pagePath.startsWith(p + '/');
  const inPw = coursePath ? pathwayOf(coursePath) : null;
  const subjectOn = (sub) => at(sub.path) || inPw?.sub === sub || sub.links.some((l) => at(l.href.slice(0, -1)));
  const tsub = SUBJECTS.find((x) => x.teachers);
  return siteNav({
    root: rootAt ?? '../'.repeat(pagePath ? pagePath.split('/').length : 0), here, homeOn: pagePath === '', aboutOn: at('about') || at('approach') || at('behind-the-scenes'),
    subjects: SUBJECTS.filter((x) => !x.teachers).map((sub) => ({ title: sub.title, href: `${sub.path}/`, on: subjectOn(sub), group: sub.group,
      // Each pathway with a built course, linking to its trail map (one click from anywhere, for students).
      pathways: sub.pathways.filter((pw) => pw.id && (pw.courses || []).some((c) => c.path)).map((pw) => ({ title: pw.title, href: `${sub.path}/paths/${pw.id}/`, on: at(`${sub.path}/paths/${pw.id}`) || inPw?.pw === pw })) })),
    teachers: tsub ? { title: tsub.title, href: `${tsub.path}/`, on: subjectOn(tsub), items: tsub.links.map((l) => ({ title: l.title, href: l.href, group: l.group, on: at(l.href.slice(0, -1)) || coursePath === l.href.slice(0, -1) })) } : null,
    current: c ? { href: `${c.path}/`, playground: !!PLAY[c.path], reference: REFS.some((r) => r.path === `${c.path}/reference`) || ICT_CARDS.has(c.path) } : null,
  });
};
// Pictures of what snippet examples draw (tools/render-pictures.mjs, run by `npm run render`): { id: { w, h, hash } }.
// Turtle pictures sit in _pictures/, HTML ones in _pictures/html/, maths boards in _pictures/maths/ (ids can repeat across kinds). div: device px per printed px.
const readPics = (sub) => { const f = join(OUT, '_pictures', ...sub, 'pictures.json'); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}; };
const PICS = { python: { pics: readPics([]), dir: '_pictures/' }, html: { pics: readPics(['html']), dir: '_pictures/html/' }, maths: { pics: readPics(['maths']), dir: '_pictures/maths/' }, makecode: { pics: readPics(['makecode']), dir: '_pictures/makecode/' } };
// Arcade blocks share the MakeCode manifest; render-pictures draws its snippet blocks as arcade/<snippet id>.png,
// because Arcade and micro:bit snippets can share a label (if, pause).
PICS.javascript = { pics: readPics(['p5']), dir: '_pictures/p5/' };
PICS.sql = { pics: {}, dir: '_pictures/sql/' };   // no pictures yet: SQL cards show the query, and never borrow a turtle picture by id
PICS.microstudio = { pics: readPics(['microstudio']), dir: '_pictures/microstudio/' };   // drawn by the microStudio player (render-pictures)   // its own folder: p5 cards never borrow turtle pictures by id
PICS.arcade = { pics: Object.fromEntries(Object.entries(PICS.makecode.pics).filter(([k]) => k.startsWith('arcade/')).map(([k, v]) => [k.slice(7), v])), dir: '_pictures/makecode/arcade/' };
// A MakeCode program's blocks picture (drawn by render-pictures), as { url, w, h } from base (the site root), or null.
const blocksPic = (code, base) => { const id = blocksId(code), p = PICS.makecode.pics[id]; return p ? { url: `${base}_pictures/makecode/${id}.png?v=${p.hash || ''}`, w: p.w, h: p.h } : null; };
const picsFor = (lang) => PICS[lang] || PICS.python;
// A Reference card: the code, then (when the snippet has one) its example program and a picture of what it draws.
function refItem(i, lang, depth, picKey = lang) {
  const plain = (t) => String(t).split('‹').join('').split('›').join('');
  const id = snippetId(i.label), P = picsFor(picKey), pic = P.pics[id], div = pic?.div || 5.2;
  const ex = i.example ? `<p class="ref-ex">Example</p>${codeBlock(highlightCode, plain(i.example).replace(/\n+$/, '') + '\n', lang, '')}` : '';
  const img = pic ? `<figure class="ref-pic"><img src="${'../'.repeat(depth)}${P.dir}${esc(id)}.png?v=${esc(pic.hash || '')}" alt="${lang === 'makecode' ? 'The block' : 'What the example draws'}" width="${Math.round(pic.w / div)}" height="${Math.round(pic.h / div)}" loading="lazy">${i.shows ? `<figcaption>${esc(i.shows)}</figcaption>` : ''}</figure>` : '';
  return `<div class="ref-item" data-text="${esc([i.label, i.hint || '', plain(i.code), i.shows || ''].join(' ').toLowerCase())}"><div>${codeBlock(highlightCode, plain(i.code).replace(/\n$/, '') + '\n', lang, '')}${ex}</div><div><b>${esc(i.label)}</b><p>${esc(i.hint || '')}</p>${img}<p class="ref-id">id: <code>${id}</code></p></div></div>`;
}
for (const r of REFS) {
  const data = JSON.parse(readFileSync(join('snippets', `${r.file}.json`), 'utf8'));
  const parent = r.path.split('/').slice(0, -1).join('/');
  const plain = (t) => String(t).split('‹').join('').split('›').join('');
  const search = `<input type="search" id="ref-search" class="ref-search" placeholder="Search: a name, or what it does" aria-label="Search the reference"><p id="ref-none" class="lede" hidden></p>`;
  // Same search as the playground drawer: every word must appear in the name, hint or code.
  const script = `<script>(function(){var q=document.getElementById('ref-search'),none=document.getElementById('ref-none');q.addEventListener('input',function(){var w=q.value.toLowerCase().split(/\\s+/).filter(Boolean),n=0;document.querySelectorAll('.ref-section').forEach(function(sec){var any=false;sec.querySelectorAll('.ref-item').forEach(function(it){var t=it.dataset.text,hit=w.every(function(x){return t.indexOf(x)>=0});it.hidden=!hit;if(hit){any=true;n++}});sec.hidden=!any});none.hidden=n>0;none.textContent=n?'':'Nothing matches "'+q.value.trim()+'".'})})();</script>`;
  const depth = r.path.split('/').length;
  const units = Array.isArray(dirs.get(parent)?.meta?.units) && dirs.get(parent).meta.units.length;
  const isM = data.language === 'maths';
  const printLink = units ? `<p class="ref-print"><a href="print/">Print a cheat sheet</a> <span class="muted">(the whole course or one unit, ${isM ? 'with board pictures' : `with a picture of ${data.language === 'makecode' ? 'each block' : 'what each command draws'}`})</span></p>` : '';
  const item = isM ? (i) => mathsRefItem({ ...i, id: `maths-${snippetId(i.label)}` }, { pictures: PICS.maths.pics, depth, esc }) : (i) => refItem(i, data.language, depth, data.target === 'arcade' || data.target === 'microstudio' ? data.target : data.language);
  const body = (isM ? `<link rel="stylesheet" href="${'../'.repeat(depth)}_katex/katex.min.css"><style>${MATHS_CARD_CSS}</style>` : '') + printLink + search + data.groups.filter((g) => !r.groups || r.groups.includes(g.name)).map((g) => `<section class="ref-section"><h2 class="ref-group">${esc(g.name)}</h2>` + g.items.map(item).join('') + '</section>').join('') + script;
  mkdirSync(join(OUT, r.path), { recursive: true });
  writeFileSync(join(OUT, r.path, 'index.html'), page(r.title || data.title,
    `<header class="top"><a class="crumb" href="../">← ${esc(dirs.get(parent)?.title || titleCase(parent.split('/').pop()))}</a><h1>${esc(r.title || data.title)}</h1><p class="lede">${esc(r.summary || data.summary)}</p></header>${body}`, '', navFor(r.path, 'reference', parent)));
}

// Blocks and event text (App Builder's guide): built and published with App Builder itself (waypoints-tools
// app-builder/guide/, 14 Dec 2026), so it stands alone beside App Builder, like robotsim. Drafted here first
// (13–14 Dec 2026, roadmap/code.md › App Builder event text guide); its old address forwards there. Linked from both App
// Builder courses' Reference pages and found by search.
const ETG_PATH = 'code/apps/event-text', ETG_COURSES = ['code/apps', 'code/data-apps'];
const ETG_URL = 'https://tools.learningwaypoints.com/app-builder/guide/';

// ICT cards (26 Oct 2026): content/ict/<course>/cards.yml makes <course>/reference/ (tools/ict-cards.mjs). Code courses may have cards too (24 Nov 2026: Construct apps).
// Learning skills (27 Oct 2026) uses the same cards for its strategy cards, with its own `groups`, `lede` and `more`.
const ICT_CARDS = new Map();
for (const path of [...new Set(lessons.map((l) => l.slug.split('/').slice(0, -1).join('/')))].filter((p) => /^(ict|learning|code)\/[^/]+$/.test(p))) {
  const node = dirNode(path);
  if ( !existsSync(join(CONTENT_ROOT, path, 'cards.yml'))) continue;
  const file = loadCardsFile(join(CONTENT_ROOT, path)), cards = file.cards;
  if (!cards.length) continue;
  ICT_CARDS.set(path, cards);
  const lessonTitle = (f) => lessons.find((l) => l.slug === `${path}/${f}`)?.title || f;
  const lede = file.lede || 'One screen for each skill, to look up when you need it. Each card says what to do in any app, then where to find it in the common ones, and links to the lesson that teaches it.';
  mkdirSync(join(OUT, path, 'reference'), { recursive: true });
  // App Builder courses point to the event text guide (13 Dec 2026)
  const etLink = ETG_COURSES.includes(path) ? `<p class="wpt-et-link"><b>Blocks and event text:</b> <a href="${ETG_URL}" target="_blank" rel="noopener">every block in words and as event text ↗</a>.</p>` : '';
  writeFileSync(join(OUT, path, 'reference', 'index.html'), page(`${node.title}: cards`,
    `<header class="top"><a class="crumb" href="../">← ${esc(node.title)}</a><h1>${esc(node.title)}: cards</h1><p class="lede">${esc(lede)}</p>${etLink}</header>` +
    ictCardsBody({ cards, units: file.groups || node.meta?.units || [], lessonTitle, ...(file.search ? { placeholder: file.search } : {}), ...(file.more != null ? { more: file.more } : {}) }), '', navFor(`${path}/reference`, 'reference', path)));
}

// the event text guide's old address forwards to App Builder's own guide (keeping a #block)
mkdirSync(join(OUT, ETG_PATH), { recursive: true });
writeFileSync(join(OUT, ETG_PATH, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Blocks and event text</title><meta name="robots" content="noindex"><link rel="canonical" href="${ETG_URL}"><meta http-equiv="refresh" content="0; url=${ETG_URL}"><script>location.replace(${JSON.stringify(ETG_URL)} + location.hash)</script></head><body><p>Blocks and event text is now beside App Builder: <a href="${ETG_URL}">${ETG_URL}</a></p></body></html>\n`);

// Playground pages live beside Reference on the paths that have a playground (PLAY is defined above).
// One segment per check, in lesson order: its progress key, the step anchor and a label (for the course page).
const segmentsOf = (l) => l.steps.filter((s) => !s.config.tier).flatMap((s) => {
  const bare = s.title.replace(/^(Predict|Run|Investigate|Modify|Make|Info):\s*/i, '');
  const step = bare.charAt(0).toUpperCase() + bare.slice(1);
  const stage = s.config.stage || 'info';
  return s.tasks.length
    ? s.tasks.filter((t) => t.config.check).map((t) => ({ key: `${l.slug}/${t.id}`, href: `#${s.id}`, label: s.tasks.length > 1 ? `${step} › ${t.title}` : step, stage }))
    : s.config.check ? [{ key: `${l.slug}/${s.id}`, href: `#${s.id}`, label: step, stage }] : [];
});
function recapAfter(coursePath, depth) {
  const subj = coursePath.split('/')[0], ly = (dirs.get(subj)?.meta?.lookback || []).find((e) => (e.courses || []).includes(coursePath));
  if (ly) return { href: `${'../'.repeat(depth)}${subj}/recap/year-${ly.year}/`, title: `Year ${ly.year} ${dirs.get(subj).title.toLowerCase()} recap`, year: true };
  const cl = lessons.filter((x) => x.slug.split('/').slice(0, -1).join('/') === coursePath);
  const on = dirs.get(coursePath)?.meta?.recap !== false && dirs.get(subj)?.meta?.audience !== 'teachers' && cl.some((x) => !x.optional && (x.teacher?.exit?.q || x.teacher?.explain));
  return on ? { href: '../recap/', title: `${dirs.get(coursePath)?.title || 'Course'} recap`, year: false } : null;
}
// Steps with a width tier (typical, wider) are extra contexts: their checks are not needed to finish a lesson.
const checkKeys = (l) => l.steps.filter((s) => !s.config.tier).flatMap((s) => s.tasks.length ? s.tasks.filter((t) => t.config.check).map((t) => `${l.slug}/${t.id}`) : s.config.check ? [`${l.slug}/${s.id}`] : []);
for (const l of lessons) {
  const parentPath = l.slug.split('/').slice(0, -1).join('/');
  const sibs = lessons.filter((x) => x.slug.split('/').slice(0, -1).join('/') === parentPath);
  const i = sibs.indexOf(l);
  const link = (x) => ({ href: `../${x.slug.split('/').pop()}/`, title: x.title, order: x.order, summary: x.summary });
  buildLesson(l, dirNode(parentPath).title, {
    index: i + 1, total: sibs.length,
    prev: i > 0 ? link(sibs[i - 1]) : null, next: i < sibs.length - 1 ? link(sibs[i + 1]) : null,
    list: sibs.map((x) => ({ ...link(x), checks: checkKeys(x), current: x === l })),
    pathHref: '../', pathTitle: dirNode(parentPath).title,
    playground: PLAY[parentPath] ? '../playground/' : '',
    // A practice set for this lesson (content/<course>/practice/<lesson>.yml) gets a card at the end of the lesson.
    practice: existsSync(join(CONTENT_ROOT, parentPath, 'practice', `${l.slug.split('/').pop()}.yml`)) ? `../practice/?skill=${l.slug.split('/').pop()}` : '',
    // The last lesson of a course also points to a recap (20 Nov 2026, roadmap/student-nav.md Q4): the year's recap when
    // the course is in its subject's lookback:, else the course's own recap page. "Back to the trail" stays beside it.
    recap: i === sibs.length - 1 ? recapAfter(parentPath, l.slug.split('/').length) : null,
  });
}

// progress-manifest.json: every path's lessons, checks and lesson-claimed snippets, for the "My progress" dialog.
const manifest = { paths: [] };
for (const path of [...new Set(lessons.map((l) => l.slug.split('/').slice(0, -1).join('/')))]) {
  const ls = lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === path);
  const kind = PLAY[path]?.kind || null;
  const claims = (kind && claimsByKind[kind]) || {};
  manifest.paths.push({
    title: dirNode(path).title, href: `${path}/`, kind,
    lessons: ls.map((l) => ({ title: l.title, order: l.order, href: `${l.slug}/`, checks: checkKeys(l), optional: l.optional, unit: l.unit || null })),
    snippets: Object.entries(claims).map(([id, c]) => ({ id, label: snippetNames[kind]?.[id] || id, lesson: c.lesson, step: c.step })),
  });
}
writeFileSync(join(OUT, 'progress-manifest.json'), JSON.stringify(manifest));
copyFileSync(join('site', 'progress.js'), join(OUT, 'progress.js'));
copyFileSync(join('site', 'trail.js'), join(OUT, 'trail.js')); // the trail map on pathway pages (tools/trail.mjs)
copyFileSync(join('site', 'progress-link.js'), join(OUT, 'progress-link.js')); // My progress's link contract (Check in links on land trails)
copyFileSync(join('site', 'trailheads.js'), join(OUT, 'trailheads.js')); // the trailheads on a subject page (tools/trail.mjs)
copyFileSync(join('site', 'curriculum-map.js'), join(OUT, 'curriculum-map.js')); // the curriculum map (tools/curriculum-map.mjs)
copyFileSync(join('site', 'my-path.js'), join(OUT, 'my-path.js')); // My path (content/my-path.md)
copyFileSync(join('site', 'check.js'), join(OUT, 'check.js')); // the Check your school page (content/check.md)
// Search (25 Oct 2026): the index is built here from the same data the pages use; site/search.js searches it in the browser.
const COVERAGE = loadCoverage('.', COURSES.map((c) => c.path).filter((p) => p.startsWith('code/')));
for (const e of COVERAGE.std.values()) for (const p of [...e.focus, ...e.touches]) if (!COURSES.some((c) => c.path === p)) throw new Error(`data/curriculum/code-coverage.yml: ${e.code} names "${p}", which is not a course`);
const HOWTOS = loadHowtos(CONTENT_ROOT, { readdirSync, readFileSync, existsSync, join, YAMLparse });   // how-to pages, listed on the courses they name (tools/howto.mjs)
// A course with `hidden: true` in its index.md (a fork being tried before it goes on a pathway) builds at its own address
// but is left out of search, so only people given the link find it.
const HIDDEN = new Set(COURSES.filter((c) => dirNode(c.path)?.meta?.hidden).map((c) => c.path));
const shown = (path) => ![...HIDDEN].some((h) => path === h || path.startsWith(h + '/'));
const SEARCH = makeSearch({ lessons: lessons.filter((l) => shown(l.slug)), dirNode, courses: [...COURSES.filter((c) => shown(c.path)), ...loadProjects(CONTENT_ROOT, () => 'turtle').filter((st) => !COURSES.some((c) => c.path === st.course)).map((st) => ({ path: st.course, title: dirNode(st.course).title, order: dirNode(st.course).order }))], subjects: SUBJECTS, pathwayOf, play: PLAY, coverage: COVERAGE });
// ICT cards are found by search too, beside their lessons.
for (const [path, cards] of ICT_CARDS) for (const c of cards) SEARCH.entries.push({ t: c.title, u: `${path}/reference/#${c.id}`, s: dirNode(path.split('/')[0]).title, sp: path.split('/')[0], c: dirNode(path).title, y: '', ty: 'card', d: c.idea.length > 150 ? c.idea.slice(0, 147).replace(/\s+\S*$/, '') + '…' : c.idea, k: normSearch(ictCardText(c)) });
// How-tos (3 Nov 2026): one entry each, plus the /howto/ index as a teacher page; found by title, summary and the words of their courses.
SEARCH.entries.push({ t: 'Blocks and event text', u: `${ETG_PATH}/`, s: dirNode('code').title, sp: 'code', c: dirNode('code/apps').title, y: '', ty: 'page', d: 'Every App Builder block, by what you want to do: what it does, as a block and as event text, with a Try it app.', k: normSearch('blocks and event text app builder guide reference text view conditions actions triggers events sub-events else variables lists tables repeat functions return screens pictures sounds') });
SEARCH.entries.push({ t: 'Project how-tos', u: 'howto/', s: 'Teachers', sp: 'teachers', c: '', y: '', ty: 'page', d: 'Recipes for students\' own projects, by course: live data, extra pages, several pictures and more.', k: normSearch('project how-tos how to recipes faq teacher teachers') });
for (const h of HOWTOS) { const cs = h.courses.filter((c) => dirs.has(c)); SEARCH.entries.push({ t: h.title || h.name, u: `howto/${h.name}/`, s: cs.length ? dirNode(cs[0].split('/')[0]).title : 'Tutorials', sp: cs.length ? cs[0].split('/')[0] : '', c: cs.map((c) => dirNode(c).title).join(', '), y: '', ty: 'howto', d: h.summary || '', k: normSearch(`${h.title} ${h.summary || ''} ${h.keywords || ''} how to project ${cs.map((c) => dirNode(c).title).join(' ')} ${(h.contexts || []).map((x) => x.label).join(' ')}`) }); }
// Short refresher pages (10 Nov 2026): one entry each, plus the /refresh/ index as a teacher page.
{ const paged = Object.values(REFRESHERS).filter((b) => b.page !== false);
  if (paged.length) SEARCH.entries.push({ t: 'Quick refreshers', u: 'refresh/', s: 'Teachers', sp: 'teachers', c: '', y: '', ty: 'page', d: 'One idea from an earlier year or another subject, in a minute or two: rates, percentages, reading a graph over time.', k: normSearch('quick refreshers refresher build up to it prior knowledge what you need to know teacher teachers') });
  for (const b of paged) SEARCH.entries.push({ t: b.title, u: `refresh/${b.id}/`, s: b.from ? titleCase(b.from) : 'Tutorials', sp: b.from || '', c: 'Quick refreshers', y: '', ty: 'refresher', d: b.summary, k: normSearch(`${b.title} ${b.summary} ${b.keywords} refresher what you need to know`) }); }
// Recap pages in search (20 Nov 2026, roadmap/student-nav.md): each course recap and each year recap, as kind "recap",
// so "recap", "revision" and "year 8 recap" find them. Same rule as the pages themselves (writeRecap, writeYearRecap).
for (const c of COURSES) {
  const cl = lessons.filter((x) => x.slug.split('/').slice(0, -1).join('/') === c.path);
  if (!(dirs.get(c.path)?.meta?.recap !== false && dirs.get(c.path.split('/')[0])?.meta?.audience !== 'teachers' && cl.some((x) => !x.optional && (x.teacher?.exit?.q || x.teacher?.explain)))) continue;
  const ce = SEARCH.entries.find((e) => e.ty === 'course' && e.u === `${c.path}/`);
  SEARCH.entries.push({ t: `${dirs.get(c.path).title}: recap`, u: `${c.path}/recap/`, s: ce?.s || '', sp: c.path.split('/')[0], c: dirs.get(c.path).title, y: ce?.y || '', ty: 'recap', d: 'Every idea in the course in one place: try each question, then check it. Nothing is marked.', k: normSearch(`${dirs.get(c.path).title} recap revision revise review check ${ce?.k || ''}`) });
}
for (const sub of SUBJECTS) for (const e of (dirs.get(sub.path)?.meta?.lookback || [])) {
  const y = String(e.year);
  SEARCH.entries.push({ t: `Year ${y} ${sub.title.toLowerCase()}: recap`, u: `${sub.path}/recap/year-${y}/`, s: sub.title, sp: sub.path, c: '', y: `Year ${y}`, ty: 'recap', d: `Every idea from Year ${y} ${sub.title.toLowerCase()} in one place, for after the year. Nothing is marked.`, k: normSearch(`year ${y} ${sub.title} recap revision revise review exam check`) });
}
writeFileSync(join(OUT, 'search-index.json'), JSON.stringify(SEARCH.entries.filter((e) => shown(String(e.u).split('/').slice(0, 2).join('/')))));
copyFileSync(join('site', 'search.js'), join(OUT, 'search.js'));
// App Builder's Tutorials ▾ menu (27 Nov 2026, waypoints-tools 1.8): every lesson with an App Builder try box, by course
// in pathway order, then lesson order. Generated from the lessons, so a new lesson joins the list by itself. App Builder
// opens each with ?lesson=<slug> (guided mode reads <slug>/source.json). Fields: v (format), courses [{ path, title, units, lessons }].
{
  const ab = (x) => JSON.stringify(x.steps || []).includes('"appbuilder"');
  const list = [];
  for (const c of COURSES) {
    if (!shown(c.path)) continue;
    const cl = lessons.filter((x) => x.slug.split('/').slice(0, -1).join('/') === c.path && ab(x));
    if (!cl.length) continue;
    const meta = dirs.get(c.path)?.meta || {};
    list.push({ path: c.path, title: dirs.get(c.path).title, units: (meta.units || []).map((u) => ({ id: u.id, title: u.title })),
      lessons: cl.map((x) => ({ slug: x.slug, title: x.title, summary: x.summary || '', unit: x.unit || '', optional: !!x.optional })) });
  }
  writeFileSync(join(OUT, 'appbuilder-tutorials.json'), JSON.stringify({ v: 1, site: 'https://tutorials.learningwaypoints.com/', courses: list }, null, 1));
}
// Course names a course's pathway says to do first (its `after:`), for the teacher strip on a course page.
const afterOf = (coursePath) => {
  const hit = pathwayOf(coursePath); if (!hit) return null;
  const all = SUBJECTS.flatMap((sub) => sub.pathways.flatMap((pw) => pw.courses || []));
  const me = (hit.pw.courses || []).find((c) => c.path === coursePath);
  return (me?.after || []).map((ref) => { const cr = ref.split('#')[0], c = all.find((x) => x.path === cr || x.id === cr); return c ? (c.path ? dirs.get(c.path)?.title || c.path : c.title) : null; }).filter(Boolean);
};
copyFileSync(join('site', 'project.js'), join(OUT, 'project.js')); // project pages (tools/project-view.mjs)
copyFileSync(join('tools', 'concepts-core.mjs'), join(OUT, 'concepts-core.js')); // the concept scan, for project pages

const sharedModuleNames = Object.keys(loadSharedModules());
for (const [path, pg] of Object.entries(PLAY)) {
  const depth = path.split('/').length + 1; // .../playground/ -> site root
  const up = '../'.repeat(depth);
  const mkPg = pg.kind === 'microbit' || pg.kind === 'arcade' || pg.kind === 'p5' || pg.kind === 'microstudio';
  const noSnippets = mkPg || pg.kind === 'board'; // the board has no snippets to unlock
  const src = `${up}${pg.dir}/${pg.page || 'index.html'}?id=${pg.id || (mkPg ? `free/${pg.pkg ? path.split('/').pop() : pg.kind}` : 'free')}&free=1${pg.code ? `&code=${encodeURIComponent(pg.code)}` : ''}&v=${VERSIONS[pg.dir]}${mkPg && pg.kind !== 'microstudio' ? `&target=${pg.kind}` : ''}${pg.pkg ? `&pkg=${encodeURIComponent(pg.pkg)}` : ''}${pg.kind === 'turtle' && sharedModuleNames.length ? `&use=${sharedModuleNames.join(',')}` : ''}`;
  mkdirSync(join(OUT, path, 'playground'), { recursive: true });
  writeFileSync(join(OUT, path, 'playground', 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(pg.label)} playground</title><style>${PLAYGROUND_PAGE_CSS}${NAV_CSS}</style></head><body>
${navFor(`${path}/playground`, 'playground', path)}
<header class="pgbar"><b>${esc(pg.label)} playground</b><span class="grow"></span>
<button type="button" id="unlock" aria-pressed="false" title="Some snippets are for things you haven't learned yet."${noSnippets ? ' hidden' : ''}>Unlock all snippets (use this if your progress was lost)</button>${mkPg ? '<span>Your program is saved in this browser.</span>' : pg.kind === 'board' ? '<span>Plug in your instrument and Connect, or play the pretend one. Recordings stay in this browser until you download them.</span>' : ''}</header>
<iframe title="${esc(pg.label)} playground" src="${esc(src)}"></iframe>
<script>
(function(){var KEY='wp-progress',b=document.getElementById('unlock');
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function paint(){var on=!!load().free;b.setAttribute('aria-pressed',String(on));b.textContent=on?'Re-lock snippets':'Unlock all snippets (use this if your progress was lost)'}
b.addEventListener('click',function(){var p=load();p.free=!p.free;try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}paint();
var f=document.querySelector('iframe');try{f.contentWindow.dispatchEvent(new StorageEvent('storage',{key:KEY}))}catch(e){}});
paint()})();
${NAV_JS}
</script></body></html>`);
}

// Recap page for a course: one card per required lesson, grouped by unit. Each card asks the lesson's exit
// question first ("Try first"); the answer, the Explain-it-to-me text, its picture and its clip open only after.
// Short on purpose: retrieval first, then the explanation students already met in the lesson.
const RECAP_CSS = `
.wpt-lbbefore{margin:6px 0 0;font-size:15px}
.rcunit{margin:28px 0 8px}.rcunit h2{font-size:1.15rem;margin:0 0 4px}.rcunit>p{margin:0 0 10px;color:var(--muted);font-size:15px}
.rc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 18px;margin:10px 0}
.rc:target{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}.rc{scroll-margin-top:calc(var(--nav,0px) + 12px)}.rcrev{margin:10px 0;padding:8px 12px;border-left:3px solid var(--accent)}.rcrev ul{margin:.3em 0;padding-left:20px}
.rc h3{margin:0 0 6px;font-size:1.05rem}.rc h3 a{color:inherit;text-decoration:none}.rcunit h2 a{color:inherit;text-decoration:none}.rcunit h2 a:hover{color:var(--accent)}.rc h3 a:hover{text-decoration:underline}
.rcq{margin:0;font-size:16px}.rcq b{color:var(--predict,#7c3aed);font-size:13px;letter-spacing:.04em;text-transform:uppercase;margin-right:6px}
.rc details{margin-top:8px}.rc summary{cursor:pointer;font-weight:600;color:var(--investigate);padding:4px 0}
.rca{margin:6px 0 10px;padding:8px 12px;border-left:4px solid var(--run);background:color-mix(in srgb,var(--run) 8%,var(--card));border-radius:6px}
.rcx{font-size:15.5px}.rcx p{margin:6px 0}.rc figure{margin:10px 0}.rc img,.rc video{max-width:100%;height:auto;border-radius:8px}
.rcgo{display:inline-block;margin-top:6px;font-size:14px;font-weight:600}
.rccoach{margin:12px 0 0;padding:10px 14px;border:1px dashed var(--line);border-radius:10px;font-size:14.5px}.rccoach p{margin:0 0 6px}
.rccoach button{font:inherit;font-size:14px;padding:4px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);cursor:pointer}
.rccoach textarea{width:100%;min-height:9em;margin-top:8px;font:13px/1.4 ui-monospace,monospace}
`;
// ?coach=1 (a teacher's link) shows the coach prompt boxes; Copy puts the prompt on the clipboard, or shows it to copy by hand.
const RECAP_COACH_JS = `if(/[?&]coach=1(&|$)/.test(location.search))document.querySelectorAll('.rccoach').forEach(function(b){b.hidden=false});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.rccoach button');if(!b)return;var box=b.closest('.rccoach'),t=box.querySelector('textarea'),done=function(){b.textContent='Copied. Paste it into the AI tool your school allows.'};
if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(done,function(){t.hidden=false;t.select()});else{t.hidden=false;t.select()}});`;
// Practice page (<course>/practice/): question templates in content/<course>/practice/<lesson>.yml (tools/practice-core.mjs),
// kept outside the lesson folders so adding practice never re-records a lesson's clips.
function practiceSkills(node, courseLessons) {
  const dir = join(CONTENT_ROOT, node.path, 'practice');
  if (!existsSync(dir)) return [];
  return courseLessons.filter((l) => !l.optional || existsSync(join(dir, `${l.slug.split('/').pop()}.yml`))).map((l) => {
    const f = join(dir, `${l.slug.split('/').pop()}.yml`);
    if (!existsSync(f)) return null;
    const d = YAMLparse(readFileSync(f, 'utf8')) || {};
    return { slug: l.slug, title: d.skill || l.title, unit: l.unit, templates: d.templates || [] };
  }).filter((x) => x && x.templates.length);
}
function writePractice(node, skills) {
  const units = Array.isArray(node.meta?.units) ? node.meta.units : [];
  const pp = `${node.path}/practice`;
  // Expanded, factorised and simplified answers are judged by the form checker (Numbas), loaded only where used.
  const forms = skills.some((s) => s.templates.some((t) => ['expanded', 'factorised', 'simplified'].includes(t.form)));
  mkdirSync(join(OUT, pp), { recursive: true });
  const data = JSON.stringify({ title: node.title, course: node.path, skills, board: `${'../'.repeat(pp.split('/').length)}_playground-board/index.html?v=${VERSIONS['_playground-board']}` }).replace(/</g, '\\u003c');
  writeFileSync(join(OUT, pp, 'index.html'), page(`Practice: ${node.title}`,
    `<style>${PRACTICE_CSS}</style><header class="top"><a class="crumb" href="../">← ${esc(node.title)}</a><h1>${esc(node.title)}: practice</h1>` +
    `<p class="lede">New numbers every time. Get 3 right in a row to mark a skill as practised.</p></header>` +
    practiceBody(node.title, units, skills, esc) + `<script type="application/json" id="wpp-data">${data}</script>`,
    `<script>${MATH_JS}${PRACTICE_JS}${PRACTICE_UI_JS}</script>` + (forms ? `<script src="${'../'.repeat(pp.split('/').length)}_numbas/numbas-jme.min.js?v=${NUMBAS_VERSION()}" defer></script><script>${FORMS_JS}</script>` : ''), navFor(pp, 'course', node.path)));
}

// The lesson's revision summary: the list after a "**Revision summary**" line in its steps (science's Evaluate step,
// 104 lessons on 10 Nov 2026), shown on its recap card so a "Build up to this" link lands on the clip and the summary together.
function revisionOf(l) {
  for (const st of l.steps || []) {
    const i = String(st.body || '').indexOf('**Revision summary**');
    if (i < 0) continue;
    const rest = st.body.slice(i + '**Revision summary**'.length).replace(/^\s*\n/, '');
    const block = rest.split(/\n\s*\n/)[0].trim();
    if (block) return block;
  }
  return '';
}

// Where a link can land on a lesson's recap (level 3 of the four ways to handle a leap): its card on the course's recap
// page, `<course>/recap/#<lesson>`, or '' when there is none (an optional lesson, or a card with nothing on it).
function recapTarget(l) {
  const c = l.slug.split('/').slice(0, -1).join('/'), meta = dirs.get(c)?.meta || {};
  if (l.optional || meta.recap === false || dirs.get(c.split('/')[0])?.meta?.audience === 'teachers' || !(l.teacher?.exit?.q || l.teacher?.explain)) return '';
  return `${c}/recap/#${l.slug.split('/').pop()}`;
}

// One recap card: the lesson's exit question, then its explanation, revision summary, picture and clip behind "Check your answer".
// `to` is the lesson's folder relative to the page (the page must sit at the lesson's own depth, for pictures);
// `id` the card's anchor; `numbered` shows the lesson's order before its title.
// Maths lessons (`language: maths`) write $...$ in their exit and explain text: render it as on the lesson page (19 Nov 2026).
let RECAP_MMD;
const recapMaths = (l) => l.language === 'maths';
const recapKatex = (ls, up) => ls.some(recapMaths) ? `<link rel="stylesheet" href="${up}_katex/katex.min.css">` : '';
function recapCard(l, to, id, mdp, numbered = true) {
  const T = l.teacher || {};
  if (recapMaths(l)) mdp = RECAP_MMD ||= new Marked().use(markedMath);
  const tx = (t) => recapMaths(l) ? textWithMath(t, esc) : esc(t);
  if (!T.exit?.q && !T.explain) return '';
  const st = l.explainStep;
  const hasClip = st?.config.clip && existsSync(join(OUT, l.slug, 'clips', `${st.id}.mp4`));
  // The clip's files sit with the lesson; from the page that is <to>clips/.
  const clip = hasClip ? clipHtml(l, st).replace(/(src|poster)="clips\//g, `$1="${to}clips/`).replace('preload="metadata"', 'preload="none"') : '';
  const pic = l.explainPicture ? pictureHtml(l, l.explainPicture, 'explain') : '';
  const dia = l.explainDiagram ? diagramHtml(l, l.explainDiagram, 'explain') : '';
  const rev = revisionOf(l);
  const body = (T.exit?.a ? `<p class="rca">${tx(T.exit.a)}</p>` : '') + (T.explain ? `<div class="rcx">${mdp.parse(String(T.explain))}</div>` : '') + (rev ? `<div class="rcrev"><b>Revision summary</b>${mdp.parse(rev)}</div>` : '') + dia + pic + clip +
    `<a class="rcgo" href="${esc(to)}">Open the lesson →</a>` +
    (l.coach ? `<div class="rccoach" hidden><p><b>Still stuck?</b> Try the lesson again first. Then, if your teacher has said you can, copy a coach prompt into the AI tool your school allows. It asks you questions; it won't give you the answers.</p><button type="button">Copy a coach prompt</button><textarea readonly hidden>${esc(l.coach)}</textarea></div>` : '');
  return `<article class="rc" id="${esc(id)}"><h3><a href="${esc(to)}">${numbered && l.order != null ? `${l.order}. ` : ''}${esc(l.title)}</a></h3>` +
    (T.exit?.q ? `<p class="rcq"><b>Try first</b>${tx(T.exit.q)}</p><details><summary>Check your answer</summary>${body}</details>` : `<details><summary>Show the explanation</summary>${body}</details>`) +
    `</article>`;
}

// Year recap pages (29 Oct 2026; called look-back pages and served at <subject>/look-back/year-<n>/ until 19 Nov 2026,
// which now forwards): a subject's `lookback:` list in its index.md, each { year, courses: [paths] }, makes
// <subject>/recap/year-<n>/: the recap cards of every required lesson in those courses, course by course.
// A free extra for looking back over a year: nothing is marked and it never counts towards Done.
function writeYearRecap(node, entry, courseOf) {
  const mdp = new Marked();
  const yp = `${node.path}/recap/year-${entry.year}`, up = '../'.repeat(yp.split('/').length);
  // Year recaps are for after a year. To get ready for a year, point back (never forward): the year before's recap,
  // or for the first year, the subject's Before Year 7 recap when there is one.
  const prev = (node.meta.lookback || []).find((e) => String(e.year) === String(Number(entry.year) - 1));
  const b7 = `${node.path}/before-year-7`;
  const before = prev ? { href: `${node.path}/recap/year-${prev.year}/`, label: `the Year ${prev.year} recap` }
    : dirs.has(b7) && existsSync(join(CONTENT_ROOT, b7)) ? { href: `${b7}/recap/`, label: 'the Before Year 7 recap' } : null;
  const sections = (entry.courses || []).map((c) => {
    if (!dirs.has(c)) throw new Error(`${node.path}/index.md: lookback year ${entry.year} names no course "${c}"`);
    const ls = courseOf(c).filter((l) => !l.optional);
    const cards = ls.map((l) => recapCard(l, `${up}${l.slug}/`, l.slug.replace(/\//g, '-'), mdp, false)).join('');
    return cards ? `<section class="rcunit" id="c-${esc(c.split('/').pop())}"><h2><a href="${up}${esc(c)}/">${esc(dirs.get(c).title)}</a></h2>${cards}</section>` : '';
  }).join('');
  // A contents row (20 Nov 2026): one jump link per course, since a year recap can run to sixty cards.
  const contents = (entry.courses || []).filter((c) => courseOf(c).some((l) => !l.optional)).map((c) => `<a href="#c-${esc(c.split('/').pop())}">${esc(dirs.get(c).title)}</a>`).join('');
  mkdirSync(join(OUT, yp), { recursive: true });
  writeFileSync(join(OUT, yp, 'index.html'), page(`Year ${entry.year} ${node.title.toLowerCase()}: recap`,
    `${recapKatex((entry.courses || []).flatMap((c) => courseOf(c)), up)}<style>${RECAP_CSS}</style><header class="top"><a class="crumb" href="${up}${esc(node.path)}/">← ${esc(node.title)}</a><h1>Year ${esc(String(entry.year))} ${esc(node.title.toLowerCase())}: recap</h1>` +
    `<p class="lede">Every idea from Year ${esc(String(entry.year))} ${esc(node.title.toLowerCase())} in one place, for after you've done the year (or part of it). Answer each question in your head or on paper first, then check it. Nothing here is marked. If one is shaky, open the lesson and go over it again.</p>` +
    (before ? `<p class="wpt-lbbefore">Getting ready for Year ${esc(String(entry.year))}? Start with <a href="${up}${esc(before.href)}">${esc(before.label)}</a>.</p>` : '') +
    (contents ? `<style>.wpt-rcjump{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}.wpt-rcjump a{border:1px solid var(--line);border-radius:99px;padding:4px 12px;font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;background:var(--card)}.wpt-rcjump a:hover{border-color:var(--accent)}.rcunit{scroll-margin-top:calc(var(--nav,0px) + 12px)}</style><nav class="wpt-rcjump" aria-label="Courses on this page">${contents}</nav>` : '') + `</header>` +
    sections + (sections.includes('rccoach') ? `<script>${RECAP_COACH_JS}</script>` : ''),
    '', navFor(yp, 'home')));
}

function writeRecap(node, courseLessons) {
  const units = Array.isArray(node.meta?.units) ? node.meta.units : [];
  const mdp = new Marked();
  const card = (l) => { const name = l.slug.split('/').pop(); return recapCard(l, `../${name}/`, name, mdp); };
  const required = courseLessons.filter((l) => !l.optional);
  const groups = units.map((u) => ({ u, ls: required.filter((l) => l.unit === u.id) })).filter((g) => g.ls.length);
  const loose = required.filter((l) => !units.some((u) => u.id === l.unit));
  if (loose.length) groups.push({ u: { title: units.length ? 'More lessons' : '' }, ls: loose });
  const rp = `${node.path}/recap`, rup = '../'.repeat(rp.split('/').length);
  const subj = dirs.get(node.path.split('/')[0]);
  const yearOf = (Array.isArray(subj?.meta?.lookback) ? subj.meta.lookback : []).find((e) => (e.courses || []).includes(node.path));
  mkdirSync(join(OUT, rp), { recursive: true });
  writeFileSync(join(OUT, rp, 'index.html'), page(`Recap: ${node.title}`,
    `${recapKatex(courseLessons, rup)}<style>${RECAP_CSS}</style><header class="top"><a class="crumb" href="../">← ${esc(node.title)}</a><h1>${esc(node.title)}: recap</h1>` +
    `<p class="lede">For after the lessons: one card per lesson, to check what you remember. Answer each question in your head or on paper first, then check it. Nothing here is marked.</p>` +
    (yearOf ? `<p class="wpt-lbbefore">Looking back over the whole year? See <a href="${rup}${esc(subj.path)}/recap/year-${esc(String(yearOf.year))}/">the Year ${esc(String(yearOf.year))} recap</a>.</p>` : '') + `</header>` +
    (existsSync(join(CONTENT_ROOT, node.path, 'recap.md')) ? `<section class="rcunit rc-synthesis">${mdp.parse(readFileSync(join(CONTENT_ROOT, node.path, 'recap.md'), 'utf8'))}</section>` : '') +
    groups.map((g) => `<section class="rcunit">${g.u.title ? `<h2>${esc(g.u.title)}</h2>` : ''}${g.ls.map(card).join('')}</section>`).join('') +
    (courseLessons.some((l) => l.coach) ? `<script>${RECAP_COACH_JS}</script>` : ''),
    '', navFor(rp, 'course', node.path)));
}

// Open projects (tools/projects.mjs): <course>/projects/ lists the course's briefs, <course>/projects/<id>/ is one brief
// with its playground(s). Each "You'll use" chip links to where the skill was taught: the course's recap card, or the lesson.
const PROJECTS = new Map(loadProjects(CONTENT_ROOT, (c) => PLAY[c]?.kind || 'turtle').map((s) => [s.course, s]));
const PREREQS = prerequisites(loadDirMeta, CONTENT_ROOT);
// Project briefs without code (tools/briefs.mjs): <course>/briefs/ lists them, <course>/briefs/<id>/ is a printable task sheet.
const BRIEFS = new Map(loadBriefs(CONTENT_ROOT).map((s) => [s.course, s]));
function resolveBriefLesson(coursePath, item, fromRoot) {
  if (item && typeof item === 'object' && item.soon === true) return { label: String(item.title || ''), soon: true };
  const ref = typeof item === 'string' ? item : String(item.slug || '');
  const note = item && typeof item === 'object' && item.note ? String(item.note) : '';
  const slug = ref.includes('/') ? ref : `${coursePath}/${ref}`;
  const l = lessons.find((x) => x.slug === slug);
  if (!l) return { label: ref, href: `${fromRoot}${slug}/`, note };
  const own = slug.startsWith(`${coursePath}/`);
  const cPath = slug.split('/').slice(0, -1).join('/'), sPath = slug.split('/')[0];
  const label = own ? l.title : `${dirNode(sPath).title} › ${dirNode(cPath).title}: ${l.title}`;
  return { label, href: `${fromRoot}${slug}/`, note };
}
function writeBriefs(node, set) {
  const bp = `${node.path}/briefs`, isSkel = set.kind === 'skeleton';
  const lessonByName = (n) => lessons.find((l) => l.slug === `${node.path}/${n}`);
  const afterText = (b) => {
    if (b.kind === 'skeleton') return `${b.subject || ''}${(b.stages || []).length ? ` · ${b.stages.length} stages` : ''}`;
    const l = lessonByName(b.after);
    return l ? `${l.order != null ? `lesson ${l.order}: ` : ''}${l.title}` : String(b.after);
  };
  const mdb = new Marked();
  mkdirSync(join(OUT, bp), { recursive: true });
  const cards = set.briefs.map((b) => ({ id: b.id, title: b.title, after: afterText(b), goalText: firstSentence(String(b.goal || '').replace(/[*_`#]/g, '').split('\n')[0]) }));
  writeFileSync(join(OUT, bp, 'index.html'), page(`${isSkel ? 'Inquiry skeletons' : 'Project briefs'}: ${node.title}`, `<style>${BRIEF_CSS}</style>` + briefListBody({ esc, title: node.title, cards, kind: set.kind }), '', navFor(bp, 'course', node.path)));
  for (const b of set.briefs) {
    const dp = `${bp}/${b.id}`, dup = '../'.repeat(dp.split('/').length);
    mkdirSync(join(OUT, dp), { recursive: true });
    const stages = b.kind === 'skeleton' ? (b.stages || []).map((st) => ({
      ...st,
      nodes: briefNodes(st, loadCurriculum, st.student_nodes ? 'student_nodes' : 'nodes'),
      lessons: (st.lessons || []).map((it) => resolveBriefLesson(node.path, it, dup)),
    })) : [];
    writeFileSync(join(OUT, dp, 'index.html'), page(`${b.title}: ${b.kind === 'skeleton' ? 'an inquiry skeleton' : 'a project brief'}`, `<style>${BRIEF_CSS}</style>` +
      briefPageBody({ esc, md: (t) => mdb.parse(t), courseTitle: node.title, b, after: afterText(b), nodes: briefNodes(b, loadCurriculum), stages }), '', navFor(dp, 'course', node.path)));
  }
}
let PROJPICS = null;
const PLAY_EXT = { python: 'py', html: 'html', makecode: 'ts', javascript: 'js', sql: 'sql' };
// Basics nearly every program uses: never listed under "You also used".
const ALSO_SKIP = new Set(['import-star', 'import-from', 'variable', 'arithmetic', 'string', 'print', 'page-wrapper', 'heading', 'paragraph', 'attribute']);
function taughtWhere(course) {
  const courses = [course, ...PREREQS(course)];
  const where = new Map();
  for (const c of courses) for (const l of lessons.filter((x) => x.slug.split('/').slice(0, -1).join('/') === c).sort((a, b) => (a.order ?? 99) - (b.order ?? 99)))
    for (const id of l.introduces || []) if (!where.has(id)) where.set(id, l);
  return where;
}
const firstSentence = (t) => { const m = t.match(/^.{20,}?[.!?](?=\s|$)/); const s = m ? m[0] : t; return s.length > 170 ? s.slice(0, s.lastIndexOf(' ', 165)) + '…' : s; };
// A project whose app runs on the student's own computer (playground: external): links to the tools, and an optional paste box.
function externalBox(x, i) {
  return `<div class="pjbox pjext"><h3>Where you'll work</h3><p>This project runs on your own computer, not in this page.</p><ul>${x.links.map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>${l.note ? ` <span>· ${esc(l.note)}</span>` : ''}</li>`).join('')}</ul>` +
    `<details><summary>Optional: paste your code to light up the skills it uses</summary><textarea class="pjpaste" data-part="${i}" spellcheck="false" aria-label="Paste your code here"></textarea><small>Nothing is sent anywhere. It stays in this browser, and Download my code saves it.</small></details></div>`;
}
function writeProjects(node, set) {
  const pp = `${node.path}/projects`, up = '../'.repeat(pp.split('/').length + 1);
  const where = taughtWhere(node.path);
  const lessonByName = (n) => lessons.find((l) => l.slug === `${node.path}/${n}`);
  const afterText = (p) => { if (!p.after) return ''; const l = lessonByName(p.after); return l ? `${l.order != null ? `lesson ${l.order}: ` : ''}${l.title}` : String(p.after); };
  const href = (id, from) => {
    const l = where.get(id); if (!l) return '';
    const c = l.slug.split('/').slice(0, -1).join('/'), name = l.slug.split('/').pop();
    return dirNode(c).meta?.recap === true && !l.optional ? `${from}${c}/recap/#${name}` : `${from}${l.slug}/`;
  };
  const picOf = (p, from) => {
    // Python and HTML examples: _pictures/projects/; MakeCode ones are drawn by its simulator into _pictures/makecode-out/projects/.
    PROJPICS ||= { ...readPics(['projects']), ...Object.fromEntries(Object.entries(readPics(['makecode-out'])).filter(([k]) => k.startsWith('projects/')).map(([k, v]) => [k.slice(9), { ...v, mk: true }])) };
    const keyOf = (i) => `${node.path}/${p.id}${p.parts.length > 1 ? `-${i + 1}` : ''}`;
    const have = p.parts.map((_, i) => i).filter((i) => PROJPICS[keyOf(i)]);
    const i = have.find((n) => !PROJPICS[keyOf(n)].mk) ?? have[0] ?? -1;   // a crossover shows its page rather than the board
    if (i < 0) return null;
    const k = `${node.path}/${p.id}${p.parts.length > 1 ? `-${i + 1}` : ''}`, r = PROJPICS[k];
    return { src: `${from}_pictures/${r.mk ? 'makecode-out/projects' : 'projects'}/${k}.png?v=${r.hash || ''}`, w: Math.round(r.w / (r.div || 2)), h: Math.round(r.h / (r.div || 2)) };
  };
  const benchOf = (p, from) => (p.benchmark || []).map((b, n) => {
    if (b.image) { // a screenshot of a finished app: copied as it is; its size is in the PNG header (taken at 2x)
      const buf = readFileSync(b.path), dest = join(OUT, '_pictures', 'projects', node.path);
      mkdirSync(dest, { recursive: true }); writeFileSync(join(dest, `${p.id}-bench-${n + 1}.png`), buf);
      return { src: `${from}_pictures/projects/${node.path}/${p.id}-bench-${n + 1}.png`, w: Math.round(buf.readUInt32BE(16) / 2), h: Math.round(buf.readUInt32BE(20) / 2), caption: b.caption };
    }
    const r = PROJPICS[`${node.path}/${p.id}-bench-${n + 1}`];
    return r ? { src: `${from}_pictures/projects/${node.path}/${p.id}-bench-${n + 1}.png?v=${r.hash || ''}`, w: Math.round(r.w / (r.div || 2)), h: Math.round(r.h / (r.div || 2)), caption: b.caption } : null;
  }).filter(Boolean);
  const mdp = new Marked();
  mkdirSync(join(OUT, pp), { recursive: true });
  const lup = '../'.repeat(pp.split('/').length);
  const cards = set.projects.map((p) => ({ id: p.id, title: p.title, after: afterText(p), goalText: firstSentence(String(p.goal || '').replace(/[*_`#]/g, '').split('\n')[0]), pic: picOf(p, lup), tags: p.parts.flatMap((x) => x.uses.map((u) => skillLabel(x.language, u).replace(/\s*\(.*\)$/, ''))) }));
  writeFileSync(join(OUT, pp, 'index.html'), page(`Projects: ${node.title}`, `<style>${PROJECT_CSS}</style>` + projectListBody({ esc, course: node.path, title: node.title, cards }),
    `<script type="module" src="${lup}project.js"></script>`, navFor(pp, 'course', node.path)));
  for (const p of set.projects) {
    const dp = `${pp}/${p.id}`, dup = '../'.repeat(dp.split('/').length);
    const parts = p.parts.map((x, i) => {
      const fake = { slug: dp, modules: [], language: x.language, extensions: x.playground === 'microbit' && PLAY[node.path]?.pkg ? ['robot'] : [] };
      const step = { id: `part-${i + 1}`, config: { try: { playground: x.playground, height: x.height || (x.playground === 'microbit' || x.playground === 'arcade' ? 640 : 520) } } };
      const starter = x.starter ?? ((PLAY[node.path]?.kind === x.playground && PLAY[node.path]?.code) || (x.language === 'python' ? 'from turtle import *\n\n' : ''));
      const known = [...where.keys()].filter((id) => !ALSO_SKIP.has(id) && (CONCEPTS[x.language] || []).some((c) => c.id === id)).map((id) => ({ id, label: skillLabel(x.language, { id }) }));
      return { title: x.title, external: x.playground === 'external', language: x.language, play: `${dp}/part-${i + 1}`, ext: PLAY_EXT[x.language] || 'txt', known,
        uses: x.uses.map((u) => ({ id: u.id, label: skillLabel(x.language, u), href: href(u.id, dup) })),
        embed: x.playground === 'external' ? externalBox(x, i) : tryEmbed(fake, step, starter || '', dup, '', null, VERSIONS) };
    });
    const data = { key: `${node.path}/${p.id}`, id: p.id, milestones: p.milestones || [], hints: (p.msx || []).map((m) => m.hints || []), reveal: p.reveal === true, parts: parts.map(({ embed, title, ...rest }) => rest) };
    mkdirSync(join(OUT, dp), { recursive: true });
    writeFileSync(join(OUT, dp, 'index.html'), page(`${p.title}: a project`, `<style>${PROJECT_CSS}</style>` +
      projectPageBody({ esc, md: (t) => mdp.parse(t), course: node.path, courseTitle: node.title, p, after: afterText(p), pic: picOf(p, dup), bench: benchOf(p, dup), parts, data }),
      `<script type="module" src="${dup}project.js"></script>`, navFor(dp, 'course', node.path)));
  }
}

for (const node of dirs.values()) {
  const isRoot = node.path === '';
  const parentPath = node.path.split('/').slice(0, -1).join('/');
  const crumb = isRoot ? '' : `<a class="crumb" href="../">← ${esc(dirNode(parentPath).title)}</a>`;
  const ref = REFS.find((r) => r.path === `${node.path}/reference`);
  const conceptualRef = existsSync(join(CONTENT_ROOT, node.path, 'reference.md'));
  const play = PLAY[node.path];
  const up = '../'.repeat(node.path ? node.path.split('/').length : 0);
  const items = (play ? `<li><a href="playground/"><b>Playground</b><span>Free play: write and run your own ${esc(play.label)} code.</span></a></li>` : '') + (ref || conceptualRef ? `<li><a href="reference/"><b>Reference</b><span>${conceptualRef ? 'Key concepts, evidence and questions for this course.' : 'Every command and tag in the playground, with what it does.'}</span></a></li>` : '') + (node.path === 'code' ? `<li><a href="create/"><b>Create a lesson</b><span>Write or paste a lesson, preview it with a live playground, and download it.</span></a></li>` : '') + (!isRoot && node.path.split('/').length === 1 ? linksOf(node.path) : []).map((l) => { const d = dirs.get(l.href.slice(0, -1)); return `<li><a href="${esc(up + l.href)}"><b>${esc(l.title)}</b>${(l.summary || d?.summary) ? `<span>${esc(l.summary || d.summary)}</span>` : ''}</a></li>`; }).join('')
    + [...node.kids.entries()].filter(([name, k]) => !(isRoot && k.audience === 'teachers') && !(!isRoot && node.path.split('/').length === 1 && linksOf(node.path).some((l) => l.href === `${node.path}/${name}/`))).sort(([an, a], [bn, b]) => (a.order ?? Infinity) - (b.order ?? Infinity) || an.localeCompare(bn)).map(([name, k]) => `<li><a href="${esc(name)}/"><b>${k.kind === 'lesson' && k.order != null ? `${k.order}. ` : ''}${esc(k.title)}</b>${k.summary ? `<span>${esc(k.summary)}</span>` : ''}</a></li>`).join('');
  const outDir = join(OUT, node.path);
  mkdirSync(outDir, { recursive: true });
  const courseLessons = lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === node.path);
  if (courseLessons.length && !isRoot) {
    // A course page: progress first. Continue card, one compact row per lesson with a segment per check
    // (filled from this browser's progress by progress.js), and the playground and reference as small links.
    // recap: true in a course's index.md: a short recap page at <course>/recap/ (recapHtml, below), linked as a chip.
    // Recap pages are on by default (10 Nov 2026, Matthew): wherever a required lesson has an exit question or explain text,
    // so a "Build up to this" link can land on that lesson's card. `recap: false` in the course index.md turns it off.
    // Not for teacher courses (a folder with audience: teachers), which are for teachers, not revision.
    const recap = node.meta?.recap !== false && dirs.get(node.path.split('/')[0])?.meta?.audience !== 'teachers' && courseLessons.some((l) => !l.optional && (l.teacher?.exit?.q || l.teacher?.explain));
    const practice = practiceSkills(node, courseLessons);
    // Playground and Reference are in the navbar on every page of the course (navFor), so the chips leave them out
    // (20 Nov 2026, roadmap/student-nav.md Q3); a reference the navbar doesn't know about keeps its chip.
    const navRef = REFS.some((r) => r.path === `${node.path}/reference`) || ICT_CARDS.has(node.path);
    const tools = ((ref || conceptualRef) && !navRef ? `<a class="chip" href="reference/">Reference</a>` : '') + (recap ? `<a class="chip" href="recap/">Recap</a>` : '') + (practice.length ? `<a class="chip" href="practice/">Practise</a>` : '') + (PROJECTS.has(node.path) ? `<a class="chip" href="projects/" data-projects="${esc(node.path)}">Projects</a>` : '') + (BRIEFS.has(node.path) ? `<a class="chip" href="briefs/">${BRIEFS.get(node.path).kind === 'skeleton' ? 'Inquiry skeletons' : 'Project briefs'}</a>` : '');
    if (recap) writeRecap(node, courseLessons);
    if (conceptualRef && !ref) {
      const refDir = `${node.path}/reference`;
      mkdirSync(join(OUT, refDir), { recursive: true });
      const refSource = readFileSync(join(CONTENT_ROOT, node.path, 'reference.md'), 'utf8').replace(/\r\n/g, '\n');
      const fm = refSource.match(/^---\n([\s\S]*?)\n---\n?/);
      const meta = fm ? (YAMLparse(fm[1]) || {}) : {};
      const refBody = fm ? refSource.slice(fm[0].length) : refSource;
      const refTitle = meta.title || `${node.title}: reference`;
      // {{break}} on its own line: a page break when printed (Prepare Print reads the same marker).
      const refWeb = refBody.replace(/^\{\{break\}\}$/gm, '<div class="wpt-break"></div>');
      // One authored reference supplies both the web page and Prepare Print. Absolute links
      // keep working when Print loads the Markdown from this different address.
      const refUrl = `${SITE_URL}/${refDir}/reference.md`;
      const printBody = refBody.replace(/(\]\()([^):\s]+)(\))/g, (all, open, href, close) => {
        if (href.startsWith('#')) return all;
        return `${open}${new URL(href, `${SITE_URL}/${refDir}/`).href}${close}`;
      });
      writeFileSync(join(OUT, refDir, 'reference.md'), `${/^# /m.test(printBody) ? '' : `# ${refTitle}\n\n`}${printBody}`);
      const refCss = `<style>.wpt-ref-actions{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:16px 0}.wpt-ref-actions button{font:inherit;cursor:pointer}.wpt-break{border-top:1px dashed #bbb;margin:24px 0}.wpt-reference img{display:block;max-width:min(100%,420px);height:auto;border:1px solid #ddd;border-radius:6px}.wpt-reference{line-height:1.5}.wpt-reference table{width:100%;border-collapse:collapse;font-size:.95em}.wpt-reference th,.wpt-reference td{padding:7px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);overflow-wrap:anywhere}.wpt-reference h2{margin:1.2em 0 .4em}.wpt-reference p{margin:.7em 0}.wpt-reference li{margin:.25em 0}@media(max-width:640px){.wpt-reference table{font-size:.8em}.wpt-reference th,.wpt-reference td{padding:5px}}@media print{@page{size:A4;margin:12mm}body{background:white!important;color:black!important;font-size:11pt;line-height:1.3}.wrap{max-width:none;padding:0}.wpt-ref-actions,.top .crumb{display:none}.top{margin:0 0 10pt}.top h1{font-size:18pt;line-height:1.15;margin:0}.wpt-reference{line-height:1.3}.wpt-reference h2{font-size:12pt;margin:10pt 0 4pt;break-after:avoid}.wpt-reference p{margin:5pt 0}.wpt-reference table{font-size:10pt;break-inside:avoid}.wpt-reference th:last-child,.wpt-reference td:last-child{width:32%}.wpt-reference td:last-child a{font-size:9pt;white-space:nowrap}.wpt-reference th,.wpt-reference td{padding:4pt;border-color:#aaa}.wpt-reference ul,.wpt-reference ol{padding-left:18pt;margin:5pt 0}.wpt-reference li{margin:2pt 0}.wpt-reference a{color:inherit;text-decoration:underline}.wpt-break{break-before:page;border:0;margin:0}.wpt-reference img{float:right;width:72mm;max-width:72mm;margin:2pt 0 6pt 10pt;break-inside:avoid}.wpt-reference h2{clear:both}}</style>`;
      writeFileSync(join(OUT, refDir, 'index.html'), page(`Reference: ${node.title}`,
        `${refCss}<header class="top"><a class="crumb" href="../">← ${esc(node.title)}</a><h1>${esc(refTitle)}</h1></header><div class="wpt-ref-actions"><button type="button" onclick="window.print()">Print this reference</button><a href="${esc(prepareLink('print', refUrl))}" target="_blank" rel="noopener">Open in Prepare Print</a><a href="reference.md" download>Download Markdown</a></div><div class="content wpt-reference">${new Marked().parse(refWeb)}</div>`, '', navFor(refDir, 'course', node.path)));
    }
    if (PROJECTS.has(node.path)) writeProjects(node, PROJECTS.get(node.path));
    if (BRIEFS.has(node.path)) writeBriefs(node, BRIEFS.get(node.path));
    if (practice.length) writePractice(node, practice);
    // One collapsed row per lesson: the whole sequence is visible; opening a row shows its steps.
    const row = (l) => {
      const segs = segmentsOf(l), name = l.slug.split('/').pop();
      const mini = segs.length ? `<span class="segs" aria-hidden="true">${segs.map((g) => `<i class="seg" data-key="${esc(g.key)}" style="--c:var(--${esc(g.stage)})"></i>`).join('')}</span>` : '';
      const steps = segs.length ? `<ol class="csteps">${segs.map((g) => `<li><a href="${esc(name)}/${g.href}"><i class="sdot" data-key="${esc(g.key)}" style="--c:var(--${esc(g.stage)})"></i>${esc(g.label)}</a></li>`).join('')}</ol>` : '';
      return `<details class="crow" data-keys="${esc(segs.map((g) => g.key).join('|'))}" data-hrefs="${esc(segs.map((g) => `${name}/${g.href}`).join('|'))}" data-labels="${esc(segs.map((g) => g.label).join('|'))}" data-href="${esc(name)}/" data-title="${esc(`${l.order != null ? `${l.order}. ` : ''}${l.title}`)}"${l.optional ? ' data-optional="1"' : ''}>` +
        `<summary><span class="cnum">${l.order ?? ''}</span><span class="ctitle">${esc(l.title.replace(/^Optional:\s*/, ''))}${l.optional ? ' <em class="opt">Optional</em>' : ''}</span>${mini}<span class="cstat">${segs.length ? 'Not started' : ''}</span></summary>` +
        `<div class="cbody">${l.summary ? `<p class="csum">${esc(l.summary)}</p>` : ''}${steps}<a class="cgo" href="${esc(name)}/">Start lesson</a></div></details>`;
    };
    // A planned item may carry `label:` (for example "Taught in class", 1 Nov 2026, Civics) in place of "Coming later";
    // labelled items are not counted as coming later. `teach:` (a site path) is linked from the teacher guide only.
    // A unit whose only items are planned and all carry the same label shows that label, not "Coming later" (History chat, 1 Nov 2026: Deep time Australia).
    const normPlanned = (u) => (Array.isArray(u?.planned) ? u.planned : []).map((p) => (typeof p === 'string' ? { title: p, summary: '' } : { title: String(p?.title || ''), summary: String(p?.summary || ''), label: p?.label ? String(p.label) : '' })).filter((p) => p.title);
    const plannedRow = (p) => `<div class="crow wpt-crow-soon"><div class="wpt-crow-head"><span class="cnum">·</span><span class="ctitle">${esc(p.title)}</span><span class="cstat">${esc(p.label || 'Coming later')}</span></div>${p.summary ? `<p class="csum">${esc(p.summary)}</p>` : ''}</div>`;
    // Units (from the course's index.md) group the lessons; lessons without a unit go last.
    const units = Array.isArray(node.meta?.units) ? node.meta.units : [];
    const groups = units.map((u) => ({ ...u, lessons: courseLessons.filter((l) => l.unit === u.id), planned: normPlanned(u) })).filter((g) => g.lessons.length || g.planned.length);
    const loose = courseLessons.filter((l) => !units.some((u) => u.id === l.unit));
    if (loose.length) groups.push({ id: '', title: units.length ? 'More lessons' : '', lessons: loose, planned: [] });
    const norm = (t) => String(t).toLowerCase().replace(/^optional:\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const showStamps = studentCourse(node.path);
    // The trail stays at course level if fewer than two required units can be opened.
    const courseStamp = showStamps && groups.filter((g) => g.id && g.lessons.some((l) => !l.optional)).length < 2
      ? stampLine(node.path, node.title) : '';
    const rows = groups.map((g) => {
      const stamp = showStamps && g.id && (g.lessons.length || g.planned.some((p) => p.label)) ? stampLine(node.path + '#' + g.id, g.title) : '';
      const heading = g.title && !(g.lessons.length === 1 && !g.planned.length && norm(g.title) === norm(g.lessons[0].title));
      const status = `<span class="ustat">${!g.lessons.length && g.planned.length ? (g.planned.every((p) => p.label && p.label === g.planned[0].label) ? esc(g.planned[0].label) : 'Coming later') : ''}</span>`;
      return `<section class="unit"${g.id ? ` id="unit-${esc(g.id)}" data-unit="${esc(g.id)}"` : ''}>` +
        // Keep the existing suppressed heading for a one-lesson unit, without hiding its stamp.
        (heading ? `<div class="uhead"><h2>${esc(g.title)}</h2>${stamp ? `<div class="wpt-unit-status">${status}${stamp}</div>` : status}${g.summary ? `<p>${esc(g.summary)}</p>` : ''}</div>` : stamp) +
        `<div class="urows">${g.lessons.map(row).join('')}${(g.planned || []).map(plannedRow).join('')}</div></section>`;
    }).join('');
    const challenge = node.meta?.challenge ? `<span class="badge" id="badge" data-unit="${esc(node.meta.challenge)}" hidden>★ Challenge complete</span>` : '';
    const hasChecks = courseLessons.some((l) => segmentsOf(l).length);
    // The teacher strip (25 Oct 2026): what a teacher needs to choose this course, and a link to give students.
    // Years come from the standards its lessons are tagged to (and from "Year 8" in titles); the lesson count leaves out
    // optional lessons; "Do first" is the pathway's `after:`. Copying gives the course address only (no QR code: no phones).
    const strip = (() => {
      const [ylo, yhi] = SEARCH.yearsOfCourse(node.path), core = courseLessons.filter((l) => !l.optional).length, opt = courseLessons.length - core, first = afterOf(node.path);
      const plannedCount = groups.reduce((n, g) => n + (g.planned ? g.planned.filter((p) => !p.label).length : 0), 0);
      const facts = [ylo != null ? (SEARCH.typical(node.path) ? ['Usually', SEARCH.yearsLabel(ylo, yhi)] : ['For', SEARCH.yearsLabel(ylo, yhi)]) : null, ['Lessons', `${core}${opt ? ` (and ${opt} optional)` : ''}${plannedCount ? `, ${plannedCount} coming later` : ''}`],
        first ? ['Do first', first.length ? first.join(' and ') : 'No earlier course needed'] : null].filter(Boolean);
      const guide = courseLessons.some((l) => l.teacher) ? `<a href="${up}teach/${node.path}/">Teacher guide</a>` : '';
      const cov = COVERAGE.byCourse.get(node.path);
      const stdLinks = (list) => list.map((e) => `<a href="${up}teach/curriculum/digital-processes/${esc(e.code)}/">${esc(e.title)}</a> <small>(${esc(shortCode(e.code))})</small>`).join(', ');
      const stds = cov ? `<p class="cstd"><b>Standards, in general:</b> ${cov.focus.length ? `main focus: ${stdLinks(cov.focus.slice(0, 6))}${cov.focus.length > 6 ? ` and ${cov.focus.length - 6} more` : ''}` : ''}${cov.focus.length && cov.touches.length ? '; ' : ''}${cov.touches.length ? `touches on: ${stdLinks(cov.touches)}` : ''}. <a href="${up}about/#standards">What this means</a></p>` : '';
      // Before Year 7 (26 Oct 2026): a course whose lessons link to catch-up lessons says so, with a link to that course.
      const cuIdx = catchUpIndex(), cuSlugs = new Set(courseLessons.flatMap((l) => (cuIdx.first.get(l.slug) || []).map((c) => c.slug)));
      const cuCourse = [...cuSlugs][0]?.split('/').slice(0, -1).join('/');
      const catchCard = cuSlugs.size ? `<p class="wpt-catch"><b>Need a catch-up first?</b> ${cuSlugs.size === 1 ? 'One short Before Year 7 lesson leads' : `${cuSlugs.size} short Before Year 7 lessons lead`} into this course: <a href="${up}${cuCourse}/">Before Year 7 lessons</a>. Each lesson here links to its own catch-up lesson.</p>` : '';
      // Student view first (20 Nov 2026, roadmap/student-nav.md Q1): the strip is one closed "For teachers" line below the
      // Start card; teacher view opens it. The course summary (often written for teachers) goes inside when a tagline leads.
      const tsum = taglineOf(node.path) && node.summary ? `<p class="wpt-tsum">${esc(node.summary)}</p>` : '';
      const yf = facts.find(([k]) => k === 'Usually' || k === 'For');
      const line = [yf ? `${yf[0]} ${yf[1]}` : '', `${core} lesson${core === 1 ? '' : 's'}${opt ? ` (and ${opt} optional)` : ''}`].filter(Boolean).join(' · ');
      return `<style>.wpt-catch{flex-basis:100%;margin:0;color:var(--muted)}.wpt-catch a{color:var(--accent)}.cstd{flex-basis:100%;margin:0;color:var(--muted)}.cstd a{color:var(--accent)}.cstrip{display:flex;flex-wrap:wrap;gap:8px 22px;align-items:center;margin:12px 0 0;padding:10px 14px;background:var(--card);border:1px solid var(--line);border-radius:12px;font-size:14px}.cfacts{display:flex;flex-wrap:wrap;gap:4px 18px;list-style:none;margin:0;padding:0}.cfacts b{color:var(--muted);font-weight:600;margin-right:4px}.wpt-teach{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-left:auto}.wpt-teach a{color:var(--accent);font-weight:600}.copylink{font:inherit;font-weight:600;color:var(--ink);background:none;border:1px solid var(--line);border-radius:8px;padding:5px 10px;cursor:pointer}.copylink:hover{background:var(--bg)}.copymsg{color:var(--muted)}.wpt-crow-soon{padding:11px 16px;opacity:.78;cursor:default}.wpt-crow-head{display:flex;align-items:baseline;gap:10px}.wpt-crow-head .cnum{color:var(--muted);min-width:1.4em}.wpt-crow-head .ctitle{font-weight:600;color:var(--muted);flex:1}.wpt-crow-head .cstat{font-size:13px;color:var(--muted);font-style:italic}.wpt-crow-soon .csum{margin:4px 0 0 2.1em;font-size:14px;color:var(--muted)}.wpt-tline{margin:4px 0 18px;font-size:14px}.wpt-tline>summary{cursor:pointer;color:var(--muted);padding:6px 2px;list-style:revert}.wpt-tline>summary b{color:var(--ink);margin-right:4px}.wpt-tline .cstrip{margin-top:6px}.wpt-tsum{flex-basis:100%;margin:0;color:var(--ink)}.chips{flex-wrap:wrap}@media print{.cstrip,.wpt-tline{display:none}}</style>` +
        `<details class="wpt-tline"><summary><b>For teachers</b> <span>${esc(line)}</span></summary><div class="cstrip">${tsum}<ul class="cfacts">${facts.map(([k, v]) => `<li><b>${k}</b> ${esc(v)}</li>`).join('')}</ul><div class="wpt-teach">${guide}<button type="button" class="copylink" hidden>Copy link for students</button><span class="copymsg" role="status"></span></div>${catchCard}${stds}</div></details>`;
    })();
    const COPY_JS = `<script>(function(){var t=document.querySelector('.wpt-tline');function o(){if(t)t.open=!!(window.wptView&&window.wptView())}o();document.addEventListener('wpt-view',o)})();(function(){var b=document.querySelector('.copylink');if(!b)return;b.hidden=false;var m=document.querySelector('.copymsg');b.addEventListener('click',function(){var u=location.origin+location.pathname;function ok(){m.textContent='Link copied';setTimeout(function(){m.textContent=''},2000)}function fb(){var t=document.createElement('textarea');t.value=u;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){m.textContent=u}document.body.removeChild(t)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,fb);else fb()})})();</script>`;
    writeFileSync(join(outDir, 'index.html'), sharedPage(node.path, node.summary, node.title,
      (showStamps ? stampCss : '') + `<header class="top">${crumb}<div class="ctop"><h1>${esc(node.title)}</h1>${tools ? `<nav class="chips" aria-label="Tools">${tools}</nav>` : ''}</div>${taglineOf(node.path) || node.summary ? `<p class="lede">${esc(taglineOf(node.path) || node.summary)}</p>` : ''}${challenge}${courseStamp}</header>` +
      (hasChecks ? `<a class="continue" id="continue" href="${esc(courseLessons[0].slug.split('/').pop())}/"><span class="ck">Start</span><b>${esc(`${courseLessons[0].order != null ? `${courseLessons[0].order}. ` : ''}${courseLessons[0].title}`)}</b><span class="cstep"></span></a>` : '') + strip +
      `<div class="course" id="course" data-kind="${play?.kind || ''}">${rows}</div>` + courseHowtos(HOWTOS, node.path, up, esc) +
      (hasChecks ? `<p class="cfoot" id="cfoot">Progress is saved in this browser only. Nothing is sent anywhere.</p>` : '') +
      (courseLessons.some((l) => l.teacher) ? `<p class="ptools">For teachers: <a href="${up}teach/${node.path}/">Teacher guide</a> (notes, answers, solutions, slides and worksheets)</p>` : ''),
      `<script src="${up}progress.js" data-root="${up}" defer></script>` + (PROJECTS.has(node.path) ? `<script type="module" src="${up}project.js"></script>` : '') + COPY_JS, navFor(node.path, 'course', node.path)));
    continue;
  }
  if (!courseLessons.length && !isRoot && PROJECTS.has(node.path)) {
    // A course of Open projects only (playground: external): a small course page, the projects, and the teacher guide.
    writeProjects(node, PROJECTS.get(node.path));
    const pset = PROJECTS.get(node.path);
    writeFileSync(join(outDir, 'index.html'), sharedPage(node.path, node.summary, node.title,
      (studentCourse(node.path) ? stampCss : '') + `<header class="top">${crumb}<div class="ctop"><h1>${esc(node.title)}</h1><nav class="chips" aria-label="Tools"><a class="chip" href="projects/" data-projects="${esc(node.path)}">Projects</a></nav></div>${node.summary ? `<p class="lede">${esc(node.summary)}</p>` : ''}${studentCourse(node.path) ? stampLine(node.path, node.title) : ''}</header>` +
      `<ul class="lessons">${pset.projects.map((p) => `<li><a href="projects/${esc(p.id)}/"><b>${esc(p.title)}</b><span>${esc(firstSentence(String(p.goal || '').replace(/[*_`#]/g, '').split('\n')[0]))}</span></a></li>`).join('')}</ul>` +
      `<p class="cfoot">Badges are saved in this browser only. Nothing is sent anywhere.</p><p class="ptools">For teachers: <a href="${up}teach/${node.path}/">Teacher guide</a> (adapting the projects, marking points, the example solutions)</p>`,
      `<script src="${up}progress.js" data-root="${up}" defer></script><script type="module" src="${up}project.js"></script>`, navFor(node.path, 'course', node.path)));
    continue;
  }
  // A folder with pathways (code/index.md): each pathway lists its courses in order, foundations then
  // extensions; planned courses show as "Coming later" so the whole pathway is visible.
  const pathways = Array.isArray(node.meta?.pathways) ? node.meta.pathways : [];
  if (pathways.length) {
    // after: courses to do first, by path (built) or id (planned), shown on the card.
    const all = pathways.flatMap((pw) => pw.courses || []);
    // after: may name one unit of a course as <course>#<unit> (science trails); the list names the course and unit.
    const nameOf = (ref) => { const [cr, ur] = ref.split('#'); const c = all.find((x) => x.path === cr || x.id === cr); if (!c) throw new Error(`${node.path}/index.md: "after: ${ref}" names no course`); const t = c.path ? dirs.get(c.path)?.title || c.path : c.title; const u = ur && (dirs.get(c.path)?.meta?.units || []).find((x) => x.id === ur); return u ? `${t} (${u.title})` : t; };
    const after = (c) => (Array.isArray(c.after) && c.after.length ? `<small class="pafter">After: ${esc(c.after.map(nameOf).join(' and '))}</small>` : '');
    // up: from the page being written back to the site root, so course links work from any depth.
    const card = (c, up) => {
      if (c.path) {
        const d = dirs.get(c.path);
        if (!d) throw new Error(`${node.path}/index.md: pathway course "${c.path}" is not a folder of lessons`);
        const tag = d.meta?.tagline || c.tagline;
        return `<a class="pcard" href="${esc(up + c.path)}/"><b>${esc(d.title)}</b>${tag ? `<span class="ptag">${esc(tag)}</span>` : ''}${d.summary ? `<span>${esc(d.summary)}</span>` : ''}${after(c)}</a>`;
      }
      return `<div class="pcard soon"><b>${esc(c.title)}</b>${c.tagline ? `<span class="ptag">${esc(c.tagline)}</span>` : ''}${c.summary ? `<span>${esc(c.summary)}</span>` : ''}${after(c)}<em>Coming later</em></div>`;
    };
    const stage = (courses, name, label, up) => { const cs = courses.filter((c) => (c.stage || 'foundations') === name); return cs.length ? `<div class="pstage"><h3>${label}</h3><div class="pcards">${cs.map((c) => card(c, up)).join('')}</div></div>` : ''; };
    // Foundations / Extensions headings only when a pathway has both (maths and science run year to year, with no stages).
    const stages = (pw, up) => { const cs = pw.courses || [], both = cs.some((c) => c.stage === 'extensions') && cs.some((c) => (c.stage || 'foundations') === 'foundations');
      return both ? stage(cs, 'foundations', 'Foundations', up) + stage(cs, 'extensions', 'Extensions', up) : `<div class="pstage"><div class="pcards">${cs.map((c) => card(c, up)).join('')}</div></div>`; };
    const upHere = '../'.repeat(node.path ? node.path.split('/').length : 0);
    const body = pathways.map((pw) => `<section class="pathway" id="${esc(pw.id || '')}"><h2><a href="paths/${esc(pw.id)}/">${esc(pw.title)}</a></h2>${pw.summary ? `<p class="psum">${esc(pw.summary)}</p>` : ''}` +
      stages(pw, upHere) + `</section>`).join('');
    const create = node.path === 'code' ? `<p class="ptools">For teachers: <a href="create/">Create a lesson</a></p>` : '';
    // map: true in the subject's index.md, with data/curriculum/<subject>.json: a curriculum map at <subject>/map/
    // (tools/curriculum-map.mjs, site/curriculum-map.js).
    const cur = node.meta?.map === true ? loadCurriculum(node.path) : null;
    if (cur) {
      const mp = `${node.path}/map`, mup = '../'.repeat(mp.split('/').length);
      // The subject's own lessons, plus lessons elsewhere tagged with one of its descriptors (the HTML & CSS course
      // teaches Digital systems' AC9TDI10K02, for example); those show their subject before the course name.
      const codes = new Set(cur.descriptors.map((d) => d.code)), refs = (l) => [].concat(l.node || [], l.woven || []);
      const subjLessons = lessons.filter((l) => l.slug.startsWith(node.path + '/') || refs(l).some((r) => codes.has(String(r).split(/\s+/)[0])))
        .map((l) => { const c = dirNode(l.slug.split('/').slice(0, -1).join('/')).title, own = l.slug.startsWith(node.path + '/');
          return { slug: l.slug, title: l.title, node: l.node, woven: l.woven, course: own ? c : `${dirNode(l.slug.split('/')[0]).title} › ${c}` }; });
      mkdirSync(join(OUT, mp), { recursive: true });
      writeFileSync(join(OUT, mp, 'index.html'), page(`Curriculum map: ${node.title}`,
        `<style>${CMAP_CSS}</style><header class="top"><a class="crumb" href="../">← ${esc(node.title)}</a><h1>${esc(node.title)} curriculum map</h1>` +
        `<p class="lede">Every Years 7–10 content descriptor, by strand and year: its waypoints, which have lessons here, what it builds on and what it leads to.</p></header>` +
        curriculumMapHtml(node.path, cur, subjLessons, mup, esc),
        `<script src="${mup}progress.js" data-root="${mup}" defer></script><script src="${mup}curriculum-map.js" defer></script>`, navFor(mp, 'home')));
    }
    const mapLink = cur ? `<a class="pcard pmap" href="map/"><b>Curriculum map</b><span>Every Years 7–10 descriptor by strand and year: how they connect, and which have lessons.</span></a>` : '';
    // lookback: in the subject's index.md: one year recap page per year (writeYearRecap), linked under the map card.
    const lookback = Array.isArray(node.meta?.lookback) ? node.meta.lookback : [];
    for (const e of lookback) {   // the old look-back address forwards (renamed 19 Nov 2026)
      const from = `${node.path}/look-back/year-${e.year}`; mkdirSync(join(OUT, from), { recursive: true });
      writeFileSync(join(OUT, from, 'index.html'), forwardPage(`${node.path}/recap/year-${e.year}/`));
    }
    for (const e of lookback) writeYearRecap(node, e, (c) => lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === c).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)));
    const lookbackLinks = lookback.length ? `<style>.wpt-lookback{margin:18px 0 4px}.wpt-lookback h2{font-size:1.1rem;margin:0 0 2px}.wpt-lookback>p{color:var(--muted);font-size:14px;margin:0 0 8px}.wpt-lbrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.wpt-lbrow .pcard b::after{content:' →';color:var(--accent)}</style>` +
      `<section class="wpt-lookback"><h2>Year recaps</h2><p>For after a year: every idea from that year's courses on one page, to check what you remember. Nothing is marked. Getting ready for a new year? Use the recap of the year before.</p><div class="wpt-lbrow">${lookback.map((e) => `<a class="pcard" href="recap/year-${esc(String(e.year))}/"><b>Year ${esc(String(e.year))} recap</b><span>After Year ${esc(String(e.year))} · ${(e.courses || []).length} courses</span></a>`).join('')}</div></section>` : '';
    // trail: true: the subject page opens on trailheads (Continue, then a card per pathway with a picture of its
    // trail and a "Start here" line from the pathway's fit:), with today's list as "List for teachers".
    // trail: units makes each unit a stop (science: one standard per unit); trail: true keeps one stop per course.
    const lessonCount = (path, unit) => lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === path && !l.optional && (unit == null || l.unit === unit)).length;
    const trailOn = node.meta?.trail === true || node.meta?.trail === 'units';
    const trailOpts = { stops: node.meta?.trail === 'units' ? 'units' : 'courses' };
    // fog: false in a subject's index.md (22 Dec 2026, Maths and Science): lands show marks only, never fog.
    const fogOn = node.meta?.fog !== false;
    const heads = trailOn ? trailheadsHtml(pathways, pathways.map((pw) => layoutTrail(pw, pathways, dirs, lessonCount, { stops: 'courses' })), esc, { fog: fogOn }) : '';
    // List for teachers (25 Oct 2026): one screen per subject. Each pathway with its courses as plain links, years and
    // lesson counts; the full course cards are on each pathway's page.
    // List for teachers (25 Oct 2026; one pass over every subject 1 Nov 2026, roadmap/navigation.md): one screen per
    // subject. A row says only what tells it apart from its neighbours: "Year 8" under the Algebra heading, no title when
    // a pathway's one course shares its name. Under each row, the course's unit names (what it covers); its tagline is
    // the row's tooltip. Years show per row only where they differ: one shared year is said once above the list, and
    // Before Year 7 rows carry none. "After the foundations" divides a pathway only when it has both stages.
    const humanities = node.meta?.group === 'Humanities';
    const teacherStartLinks = (up) => `<p class="pmore wpt-teacher-start">New to Learning Waypoints? <a href="${up}teachers/getting-started/">Getting Started</a> · <a href="${up}teach/teachers/getting-started/">10-minute presentation</a>${humanities ? ` · <a href="${up}humanities-pilot/">Humanities pilot</a>` : ''}</p>`;
    const isCatchUp = (path) => /(^|\/)before-year-7$/.test(path || '');
    const yearsText = (path) => { const [lo, hi] = SEARCH.yearsOfCourse(path); return lo != null ? SEARCH.yearsLabel(lo, hi, SEARCH.typical(path)) : ''; };
    const rowLabel = (pw, c) => {
      const t = dirs.get(c.path)?.title || c.path, pt = String(pw.title || '').toLowerCase();
      const y = /^Year (\d+A?)\s+(.+)$/.exec(t);
      if (y && y[2].toLowerCase() === pt) return { label: `Year ${y[1]}`, year: true };
      if (t.toLowerCase() === pt || ((pw.courses || []).length === 1 && t.toLowerCase().startsWith(pt))) return { label: '', year: false };
      return { label: t, year: false };
    };
    const contentsOf = (c) => {
      const m = dirs.get(c.path)?.meta || {}, us = Array.isArray(m.units) ? m.units : [];
      const core = us.filter((u) => u.id !== m.challenge && !/^(warm-up|challenge)\b/i.test(String(u.title || '')));
      const pick = core.length ? core : us;
      return pick.length ? pick.map((u) => String(u.title || '').replace(/^(Warm-up|Challenge):\s*/i, '')).join(' · ') : (m.tagline || c.tagline || '');
    };
    const listed = pathways.flatMap((pw) => (pw.courses || []).filter((c) => c.path && !isCatchUp(c.path) && !rowLabel(pw, c).year));
    const listedYears = [...new Set(listed.map((c) => yearsText(c.path)))];
    const sharedYears = listed.length > 1 && listedYears.length === 1 && listedYears[0] ? listedYears[0] : '';
    const sharedLine = sharedYears ? `<p class="pmore wpt-pyears">Every course here is ${esc(sharedYears.replace(/^Usually /, 'usually ').replace(/^Year/, 'for Year'))}.</p>` : '';
    const pindex = `<style>.pindex{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:6px 28px;margin:6px 0 10px}.pindex h2{font-size:18px;margin:14px 0 4px}.pindex h2 a{color:var(--ink);text-decoration:none}.pindex h2 a:hover{color:var(--accent)}.pindex ul{list-style:none;margin:0;padding:0}.pindex li{padding:5px 0;border-bottom:1px solid var(--line);font-size:15px}.wpt-prow{display:flex;justify-content:space-between;gap:10px}.pindex li a{color:var(--ink)}.wpt-prow>span{color:var(--muted);font-size:13px;white-space:nowrap}.wpt-pcont{display:block;color:var(--muted);font-size:13px;line-height:1.35;margin-top:1px}.pindex li.pst{border:0;padding:8px 0 0;color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.04em}.pindex li.later{color:var(--muted)}.pmore{color:var(--muted);font-size:14px}</style>` +
      sharedLine + `<div class="pindex">` + pathways.map((pw) => {
        const row = (c) => {
          if (!c.path) return `<li class="later"><div class="wpt-prow">${esc(c.title || '')}<span>coming later</span></div></li>`;
          const n = lessonCount(c.path), { label, year } = rowLabel(pw, c), cont = contentsOf(c);
          const tip = dirs.get(c.path)?.meta?.tagline || c.tagline || '';
          const yrs = year || isCatchUp(c.path) || sharedYears ? '' : yearsText(c.path);
          const count = n === 0 && PROJECTS.get(c.path) ? `${PROJECTS.get(c.path).projects.length} project${PROJECTS.get(c.path).projects.length === 1 ? '' : 's'}` : `${n} lesson${n === 1 ? '' : 's'}`;
          const link = (txt) => `<a href="${up}${esc(c.path)}/"${tip ? ` title="${esc(tip)}"` : ''}>${esc(txt)}</a>`;
          return `<li><div class="wpt-prow">${link(label || cont || dirs.get(c.path)?.title || c.path)}<span>${yrs ? `${esc(yrs)} · ` : ''}${count}</span></div>${label && cont && cont.toLowerCase() !== label.toLowerCase() ? `<small class="wpt-pcont">${esc(cont)}</small>` : ''}</li>`;
        };
        const cs = pw.courses || [], f = cs.filter((c) => (c.stage || 'foundations') === 'foundations'), x = cs.filter((c) => c.stage === 'extensions');
        // Teacher view names the land students see (22 Dec 2026), so teachers know what "Browser Bay" means.
        const land = trailOn && landOf(pw, `${node.path}/index.md: `);
        return `<section><h2><a href="paths/${esc(pw.id)}/">${esc(pw.title)} <span aria-hidden="true">›</span></a>${land ? `<small class="wl-landname">Students see: ${esc(land.name)}</small>` : ''}</h2><ul>${f.map(row).join('')}${x.length ? `${f.length ? '<li class="pst">After the foundations</li>' : ''}${x.map(row).join('')}` : ''}</ul></section>`;
      }).join('') + `</div><p class="pmore">Each pathway's page has the full course descriptions, in order.</p>`;
    const viewToggle = `<script>(function(){var d=document.documentElement;d.classList.add('js-on');if(!d.classList.contains('wpt-tv'))d.classList.add('trail-on')})()</script>` +
      `<div class="ptoggle" role="group" aria-label="View"><button type="button" data-wpt-view="student">Student view</button><button type="button" data-wpt-view="teacher">Teacher view</button></div>`;
    // Find a lesson (25 Oct 2026): the search box limited to this subject, with the ways teachers also look beside it.
    const finders = [cur ? `<a href="map/">Curriculum map</a>` : '', node.path === 'code' ? `<a href="${up}teach/code/ideas/">How coding ideas build</a> · <a href="${up}teach/code/review/">Review sheet</a>` : ''].filter(Boolean);
    const subjSearch = searchBoxHtml({ root: up, subject: node.path, hint: SEARCH_HINTS[node.path] || SEARCH_HINTS[''], extra: finders.length ? `Or browse: ${finders.join(' · ')}` : '' });
    // A subject's `purposes:` (English): "What are you teaching?" cards under the search box (tools/purposes-view.mjs).
    const purposesBlock = Array.isArray(node.meta?.purposes) ? purposesHtml({ purposes: node.meta.purposes, start: node.meta.start,
      href: (p) => `${up}${p}/`, titleOf: (p) => { if (!dirs.has(p)) throw new Error(`${node.path}/index.md: purposes names no course "${p}"`); return dirs.get(p).title; } }) : '';
    writeFileSync(join(outDir, 'index.html'), sharedPage(node.path, node.summary, node.title,
      (heads ? `<style>${TRAIL_CSS}${TRAILHEADS_CSS}${pathways.some((pw) => pw.land) ? LANDS_CSS + worldCss(node.meta?.world, `${node.path}/index.md: `) : ''}</style>` : '') +
      // Student view (20 Nov 2026, roadmap/student-nav.md): one plain line; the summary, written for teachers, in teacher view.
      `<header class="top">${crumb}<h1>${heads && node.meta?.world ? subjectTab(node.meta.world) : ''}${esc(node.title)}</h1>${node.summary ? (heads ? `<p class="lede wpt-s-only">${esc(node.meta?.students || 'Find your lesson below, or pick a trail and follow it.')}</p><p class="lede wpt-t-only">${esc(node.summary)}</p>` : `<p class="lede">${esc(node.summary)}</p>`) : ''}</header>${subjSearch}${heads ? '' : purposesBlock + mapLink}` +
      // With trails, students start on the trailheads; the curriculum map card follows them (both views).
      (heads ? `${viewToggle}<div class="pview-map">${heads}</div><div class="pview-list">${teacherStartLinks(up)}${purposesBlock}${pindex}</div>${mapLink}${lookbackLinks}` : body + lookbackLinks) + create,
      `<script src="${up}progress.js" data-root="${up}" defer></script>` + (heads ? `<script src="${up}trailheads.js" data-root="${up}" defer></script>` : ''), navFor(node.path, 'home')));
    // One page per pathway: <subject>/paths/<id>/, with its courses in order and the planned ones as placeholders.
    for (const pw of pathways) {
      const pp = `${node.path}/paths/${pw.id}`, pup = '../'.repeat(pp.split('/').length);
      const built = (pw.courses || []).some((c) => c.path);
      const others = pathways.filter((x) => x !== pw).map((x) => `<a href="../${esc(x.id)}/">${esc(x.title)}</a>`).join(' · ');
      mkdirSync(join(OUT, pp), { recursive: true });
      // trail: true in the subject's index.md turns the map on (Code for now; maths and science later).
      const useTrail = trailOn;
      if (useTrail) for (const c of pw.courses || []) if (!(c.tagline || (c.path && dirs.get(c.path)?.meta?.tagline))) console.warn(`  ! ${node.path}/index.md: pathway ${pw.id}: ${c.path || c.id || c.title} has no tagline (the line students see on the trail map)`);
      // Trail map (students, the default) and list (teachers: about, what each course covers). The choice
      // is remembered per browser; without JavaScript the list shows. tools/trail.mjs, site/trail.js.
      // trail: units opens courses into their units on the map (one at a time); trailheads keep one dot per course.
      const trail = useTrail && trailHtml(layoutTrail(pw, pathways, dirs, lessonCount, { stops: trailOpts.stops === 'units' ? 'expand' : 'courses' }), pup, esc, { projects: (path) => PROJECTS.get(path)?.projects.length || 0, back: { href: '../../', label: `All ${node.title} pathways` }, land: landOf(pw, `${node.path}/index.md: `), fog: fogOn, pathway: pw.title });
      const view = `<script>(function(){var d=document.documentElement;d.classList.add('js-on');if(!d.classList.contains('wpt-tv'))d.classList.add('trail-on')})()</script>` +
        `<div class="ptoggle" role="group" aria-label="View"><button type="button" data-wpt-view="student">Student view</button><button type="button" data-wpt-view="teacher">Teacher view</button></div>`;
      writeFileSync(join(OUT, pp, 'index.html'), sharedPage(pp, pw.summary, `${pw.title}: ${node.title}`,
        (useTrail ? `<style>${TRAIL_CSS}${pw.land ? LANDS_CSS + worldCss(node.meta?.world, `${node.path}/index.md: `) : ''}</style>` : '') + `<style>.pswitch{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:2px 0 10px}.pswitch a{border:1px solid var(--line);border-radius:99px;padding:4px 12px;font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;background:var(--card)}.pswitch a:hover{border-color:var(--accent)}.pswitch a[aria-current]{background:var(--ink);color:var(--card);border-color:var(--ink)}.pswitch .pall{border-style:dashed}</style>` +
        `<header class="top"><nav class="pswitch" aria-label="Pathways in ${esc(node.title)}"><a class="pall" href="../../">← All ${esc(node.title)} pathways</a>${pathways.map((x) => `<a href="../${esc(x.id)}/"${x === pw ? ' aria-current="page"' : ''}>${esc(x.title)}</a>`).join('')}</nav>${(() => { const land = useTrail && landOf(pw);
          // A land (22 Dec 2026): students see the place name first, teachers the real name with "Students see".
          return land ? `<h1 class="wl-landh">${subjectTab(node.meta?.world)}<span class="wpt-s-only">${esc(land.name)} <small>${esc(pw.title)} pathway</small></span><span class="wpt-t-only">${esc(pw.title)} <small>Students see: ${esc(land.name)}</small></span></h1>` : `<h1>${esc(pw.title)}</h1>`; })()}${pw.summary ? `<p class="lede">${esc(pw.summary)}</p>` : ''}</header>` +
        (useTrail ? view + `<div class="pview-map">${trail}</div>` : '') + `<div class="pview-list">` +
        (pw.about ? `<div class="pabout">${new Marked().parse(String(pw.about))}</div>` : '') +
        // How coding ideas build › Part 2: this pathway's own ideas, linking to their section of the ideas page.
        (() => { const gs = node.path === 'code' ? PATHWAY_IDEAS.filter((g) => g.pathway === pw.id) : [];
          return gs.length ? `<div class="pabout wpt-pideas"><p><b>Ideas this pathway adds</b> to the ones every pathway shares: ${gs.map((g) => `${gs.length > 1 ? `${esc(g.title.replace(/^.*: /, ''))}: ` : ''}${g.ideas.map((x) => esc(x.label.toLowerCase())).join(', ')}`).join('; ')}. <a href="${pup}teach/code/ideas/#path-${esc(gs[0].id)}">See how they build on the shared ideas</a>.</p></div>` : ''; })() +
        (built ? '' : `<p class="pnote">Nothing to open here yet: these courses are being written. The other pathways teach the same big ideas, so you can start there.</p>`) +
        `<section class="pathway">${stages(pw, pup)}</section></div>` +
        '',
        `<script src="${pup}progress.js" data-root="${pup}" defer></script>` + (useTrail ? `<script src="${pup}trail.js" data-root="${pup}" defer></script>` : ''), navFor(pp, 'home')));
    }
    continue;
  }
  // The home page (25 Oct 2026) speaks to teachers first: find a lesson for your class (search), then the subjects. A
  // line for students on their own sits between. The About text lives on /about/ (content/about.md). Teachers' own page
  // gets the same search box. (A home page index.md can still carry an about: section.)
  // Home page subjects (30 Oct 2026): grouped as in the Subjects menu (`group:` in each index.md), short cards from `blurb:`
  // (else the summary), a small Preview tag for `preview: true`. The long summary stays on the subject's own page.
  const homeGroups = !isRoot ? '' : (() => {
    const gs = [];
    for (const [name, k] of [...node.kids.entries()].filter(([, k]) => k.kind === 'dir' && k.audience !== 'teachers').sort(([an, a], [bn, b]) => (a.order ?? Infinity) - (b.order ?? Infinity) || an.localeCompare(bn))) {
      const m = dirNode(name).meta || {}, g = typeof m.group === 'string' ? m.group : 'More';
      let e = gs.find((x) => x.name === g); if (!e) gs.push(e = { name: g, cards: [] });
      e.cards.push(`<li><a href="${esc(name)}/"><span class="wpt-hrow"><span class="wpt-ic">${subjectIcon(name)}</span>${m.preview === true ? '<em class="wpt-tag">Preview</em>' : ''}</span><b>${esc(k.title)}</b>${(m.blurb || k.summary) ? `<span class="wpt-bl">${esc(m.blurb || k.summary)}</span>` : ''}</a></li>`);
    }
    return `<style>.wpt-hgrp h3{font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:26px 0 8px}ul.lessons.wpt-hgrid{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-top:0}.wpt-hgrid a{padding:14px 16px!important;height:100%;box-sizing:border-box}.wpt-hrow{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px}ul.lessons .wpt-ic{color:var(--muted);display:flex;transition:color .15s}.wpt-hgrid a:hover .wpt-ic{color:var(--accent)}.wpt-hgrid b{font-size:1.05rem!important}.wpt-bl{display:block;font-size:13px;color:var(--muted);margin-top:2px;line-height:1.35}.wpt-tag{font-style:normal;font-size:11px;font-weight:600;color:var(--muted);border:1px solid var(--line);border-radius:99px;padding:1px 8px}</style>` +
      gs.map((g) => `<section class="wpt-hgrp"><h3>${esc(g.name)}</h3><ul class="lessons wpt-hgrid">${g.cards.join('')}</ul></section>`).join('');
  })();
  // Teachers page (30 Oct 2026): the same groups as the Teachers menu (`group:` on each link in content/teachers/index.md),
  // in the order the links are listed, as a two-column grid of cards that keep their short descriptions.
  const TEACHER_ICON = { 'code/create/': 'create', 'teachers/make-a-lesson/': 'lesson', 'my-path/': 'path', 'teachers/ai-and-your-tasks/': 'task', 'choosing-ai-tools/': 'compare', 'check/': 'device', 'humanities-teachers/': 'hass' };
  const teacherGroups = node.path !== 'teachers' ? '' : (() => {
    const gs = [];
    for (const l of linksOf('teachers')) {
      const g = l.group || 'More'; let e = gs.find((x) => x.name === g); if (!e) gs.push(e = { name: g, cards: [] });
      const sum = l.summary || dirs.get(l.href.slice(0, -1))?.summary || '';
      const ic = subjectIcon(TEACHER_ICON[l.href] || l.href.replace(/-teachers\/$/, '').replace(/\/$/, ''));
      e.cards.push(`<li><a href="${esc(up + l.href)}">${ic ? `<span class="wpt-hrow"><span class="wpt-ic">${ic}</span></span>` : ''}<b>${esc(l.title)}</b>${sum ? `<span class="wpt-bl">${esc(sum)}</span>` : ''}</a></li>`);
    }
    return `<style>.wpt-hgrp h3{font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:26px 0 8px}ul.lessons.wpt-tgrid{grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;margin-top:0}.wpt-tgrid a{padding:14px 18px!important;height:100%;box-sizing:border-box}.wpt-tgrid b{font-size:1.05rem!important}.wpt-hrow{display:flex;margin-bottom:8px}ul.lessons .wpt-ic{color:var(--muted);display:flex;transition:color .15s}.wpt-tgrid a:hover .wpt-ic{color:var(--accent)}.wpt-bl{display:block;font-size:13px;color:var(--muted);margin-top:2px;line-height:1.4}</style>` +
      gs.map((g) => `<section class="wpt-hgrp"><h3>${esc(g.name)}</h3><ul class="lessons wpt-tgrid">${g.cards.join('')}</ul></section>`).join('');
  })();
  const homeAbout = isRoot
    ? (node.meta?.about ? `<div class="pabout home-about">${new Marked().parse(String(node.meta.about))}</div>` : '') +
      searchBoxHtml({ root: up, label: 'Find a lesson for your class', hint: SEARCH_HINTS[''] }) +
      `<p class="home-own">Learning on your own? Pick a subject below and follow its trail map. There is nothing to install and no account to make, and your progress stays in this browser. <a href="about/">About these tutorials</a></p><h2 class="home-subjects" id="subjects">Choose a subject</h2>`
    : node.path === 'teachers' ? searchBoxHtml({ root: up, label: 'Find a guide or a lesson', hint: SEARCH_HINTS.teachers }) : '';
  writeFileSync(join(outDir, 'index.html'), sharedPage(node.path, node.summary, isRoot ? 'Waypoints tutorials' : node.title,
    `<style>.home-own{max-width:680px;color:var(--muted);margin:0 0 6px}.home-own a{color:var(--accent)}</style><header class="top">${crumb}<h1>${esc(isRoot ? 'Waypoints tutorials' : node.title)}</h1>${node.summary ? `<p class="lede">${esc(node.summary)}</p>` : ''}</header>${homeAbout}${isRoot ? homeGroups : node.path === 'teachers' ? teacherGroups : `<ul class="lessons">${items}</ul>`}`, `<script src="${up}progress.js" data-root="${up}" defer></script>`, navFor(node.path, 'home')));
}

// ---------- plain pages: content/<name>.md (besides index.md) becomes /<name>/ (approach, behind-the-scenes) ----------
for (const f of readdirSync(CONTENT_ROOT).filter((n) => n.endsWith('.md') && n !== 'index.md')) {
  const name = f.replace(/\.md$/, '');
  const raw = readFileSync(join(CONTENT_ROOT, f), 'utf8').replace(/\r\n/g, '\n');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = fm ? (YAMLparse(fm[1]) || {}) : {};
  const title = meta.title || titleCase(name);
  const body = new Marked().parse(fm ? raw.slice(fm[0].length) : raw).replace('<!--wpt-search-css-->', `<style>${SEARCH_CSS}</style>`);
  mkdirSync(join(OUT, name), { recursive: true });
  writeFileSync(join(OUT, name, 'index.html'), sharedPage(name, meta.summary, title,
    `<style>.approach table{display:block;max-width:100%;overflow-x:auto}</style><header class="top"><a class="crumb" href="../">← Tutorials</a><h1>${esc(title)}</h1>${meta.summary ? `<p class="lede">${esc(meta.summary)}</p>` : ''}</header><div class="pabout approach">${body}</div>`,
    '', navFor(name, 'home')));
}

// ---------- how-to pages: content/howto/<name>.md becomes /howto/<name>/ (tools/howto.mjs; unlisted, noindex) ----------
// The /howto/ index (3 Nov 2026): every how-to, grouped by the courses it names; linked from the Teachers menu.
if (HOWTOS.length) {
  const groups = new Map();
  for (const h of HOWTOS) for (const c of (h.courses.filter((x) => dirs.has(x)).length ? h.courses.filter((x) => dirs.has(x)) : [''])) { if (!groups.has(c)) groups.set(c, []); groups.get(c).push(h); }
  const item = (h) => `<li><a href="${esc(h.name)}/">${esc(h.title || h.name)}</a>${h.summary ? ` <small>${esc(h.summary)}</small>` : ''}</li>`;
  const sections = [...groups.entries()].sort(([a], [b]) => (a ? dirNode(a).title : 'zzz').localeCompare(b ? dirNode(b).title : 'zzz'))
    .map(([c, list]) => `<section class="wpt-howtos"><h2>${c ? `<a href="../${c}/">${esc(dirNode(c).title)}</a>` : 'Any project'}</h2><ul>${list.map(item).join('')}</ul></section>`).join('');
  mkdirSync(join(OUT, 'howto'), { recursive: true });
  writeFileSync(join(OUT, 'howto', 'index.html'), page('Project how-tos',
    `<style>.wpt-howtos{margin:18px 0;padding:14px 20px;background:var(--card);border:1px solid var(--line);border-radius:14px}.wpt-howtos h2{font-size:1.1rem;margin:0 0 6px}.wpt-howtos h2 a{color:var(--ink)}.wpt-howtos ul{margin:0;padding-left:20px}.wpt-howtos li{margin:5px 0}.wpt-howtos li a{color:var(--accent);font-weight:600}.wpt-howtos small{color:var(--muted)}</style>` +
    `<header class="top"><a class="crumb" href="../teachers/">← Teachers</a><h1>Project how-tos</h1><p class="lede">Recipes for a student partway through their own project, not lessons: nothing is checked or counted. Send a student the one they need; many have a choice at the top (their project or what they've learnt) that you can set in the link.</p></header>${sections}`,
    '', navFor('howto', 'home'), '<meta name="robots" content="noindex">'));
}
for (const h of HOWTOS) {
  const path = `howto/${h.name}`, title = h.title || titleCase(h.name);
  // A folder beside the page (content/howto/<name>/) holds its pictures and files, copied next to it.
  if (existsSync(join(CONTENT_ROOT, 'howto', h.name))) cpSync(join(CONTENT_ROOT, 'howto', h.name), join(OUT, path), { recursive: true });
  const body = new Marked().parse(howtoBlocks(h.body));
  // Crumb: back to its course when it names one (where teachers and students find it); with several, the home page.
  const named = h.courses.filter((c) => dirs.has(c)), course = named.length === 1 ? named[0] : null;
  const crumb = course ? `<a class="crumb" href="../../${course}/#howtos">← ${esc(dirNode(course).title)}</a>` : '<a class="crumb" href="../../">← Tutorials</a>';
  mkdirSync(join(OUT, path), { recursive: true });
  writeFileSync(join(OUT, path, 'index.html'), page(title,
    `<style>${HOWTO_CSS}</style><header class="top">${crumb}<h1>${esc(title)}</h1>${h.summary ? `<p class="lede">${esc(h.summary)}</p>` : ''}</header>${contextSwitch(h.contexts, h.switch, h.default)}<div class="pabout wpt-ht">${body}</div>`,
    `<script>${HOWTO_JS}</script>`, navFor(path, 'home', course || null), '<meta name="robots" content="noindex">'));
}

// ---------- short refresher pages: data/refreshers/<id>.yml becomes /refresh/<id>/ (tools/refreshers.mjs) ----------
// Level 2 of the four ways to handle a leap: one idea, a minute or two, with the earlier lesson's recap card and the
// full lesson a click further. Like how-tos: in site search and on an index under Teachers, not on trails; noindex.
{
  const rmd = new Marked();
  const subjectYear = (l) => { const y = lessonYear(l); return `${dirNode(l.slug.split('/')[0]).title}${y != null ? `, ${y === 0 ? 'Foundation' : `Year ${y}`}` : ''}`; };
  const paged = Object.values(REFRESHERS).filter((b) => b.page !== false);
  for (const b of paged) {
    const links = b.lessons.map((slug) => lessons.find((l) => l.slug === slug)).filter(Boolean)
      .map((l) => ({ title: l.title, href: `${l.slug}/`, year: lessonYear(l), label: subjectYear(l), recap: recapTarget(l) }));
    const path = `refresh/${b.id}`;
    mkdirSync(join(OUT, path), { recursive: true });
    writeFileSync(join(OUT, path, 'index.html'), page(b.title,
      `<style>${REFRESH_CSS}</style><header class="top"><a class="crumb" href="../">← Quick refreshers</a><h1>${esc(b.title)}</h1><p class="lede">${esc(b.summary)}</p></header>` +
      refresherPageBody(b, { md: (t) => rmd.parse(t), links, up: '../../' }),
      `<script>${REFRESH_JS}</script>`, navFor(path, 'home'), '<meta name="robots" content="noindex">'));
  }
  if (paged.length) {
    mkdirSync(join(OUT, 'refresh'), { recursive: true });
    writeFileSync(join(OUT, 'refresh', 'index.html'), page('Quick refreshers',
      `<style>${REFRESH_CSS}</style><header class="top"><a class="crumb" href="../teachers/">← Teachers</a><h1>Quick refreshers</h1><p class="lede">One idea from an earlier year or another subject, in a minute or two: what a student needs before a lesson that uses it, with the full lesson a click further. The same words appear in the "Build up to it" folds inside lessons.</p></header>` +
      `<section class="wpt-rf-list"><ul>${paged.map((b) => `<li><a href="${esc(b.id)}/">${esc(b.title)}</a> <small>${esc(b.from ? `From ${b.from}. ` : '')}${esc(b.summary)}</small></li>`).join('')}</ul></section>`,
      '', navFor('refresh', 'home'), '<meta name="robots" content="noindex">'));
  }
}

// ---------- teacher guide: /teach/<course>/ and /teach/<lesson>/ with decks, worksheets and cheat sheets ----------
const tmd = new Marked();
const md = (t) => tmd.parse(String(t || ''));
// Maths lessons' guides render $...$ like the lesson page does (text and markdown both).
const mmd = new Marked().use(markedMath);
const mathsGuide = { md: (t) => mmd.parse(String(t || '')), esc: (t) => textWithMath(t, esc) };
const snippetById = new Map(Object.values(snippetFiles).flatMap((d) => d.groups.flatMap((g) => g.items.map((i) => [snippetId(i.label), i]))));
const teachCourses = [...new Set([...lessons.filter((l) => l.teacher).map((l) => l.slug.split('/').slice(0, -1).join('/')), ...[...PROJECTS.keys()].filter((c) => !lessons.some((l) => l.slug.startsWith(`${c}/`)))])];
const teachPage = (title, body, pagePath, coursePath) => sharedPage(pagePath, dirs.get(coursePath)?.summary, title, `<style>${TEACH_CSS}</style>${body}`, `<script>${TEACH_JS}</script>`, navFor(pagePath, 'home', coursePath));
// Ideas across pathways (tools/ideas-page.mjs): one teacher page per subject with pathways, each core idea against
// each pathway, linked to the lesson that introduces it. Linked from the teacher guide index and the subject's course guides.
const ideasPages = SUBJECTS.filter((sub) => sub.pathways.length > 1 && !sub.teachers).map((sub) => {
  const rows = ideasTable(sub.pathways, lessons, (p) => dirNode(p).title);
  if (!rows.some((r) => r.cells.filter(Boolean).length > 1)) return null;
  const dir = join(OUT, 'teach', sub.path, 'ideas');
  mkdirSync(dir, { recursive: true });
  const title = `${sub.title}: how the ideas build`;
  writeFileSync(join(dir, 'index.html'), teachPage(title, ideasPageHtml({ title, pathways: sub.pathways, rows, lessonHref: (slug) => `../../../${slug}/`, lessonInfo: (slug) => { const l = lessons.find((x) => x.slug === slug); return l && { title: l.title, course: dirNode(slug.split('/').slice(0, -1).join('/')).title }; } }), `teach/${sub.path}/ideas`, null));
  return { path: `${sub.path}/ideas/`, title };
}).filter(Boolean);
// Code review sheet (tools/review-sheet.mjs): our coverage and year guesses as a printable tick-sheet for teachers.
{
  const codeCourses = COURSES.map((c) => c.path).filter((p) => p.startsWith('code/') && !p.startsWith('code/create'));
  const rs = reviewSheet({ coverage: COVERAGE, courses: codeCourses, courseTitle: (p) => dirNode(p).title, yearsLabel: SEARCH.yearsLabel, yearsOf: SEARCH.yearsOfCourse,
    lessonCount: (p) => lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === p && !l.optional).length, afterOf });
  const dir = join(OUT, 'teach', 'code', 'review');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), teachPage('Code courses: which do you use?', rs.body, 'teach/code/review', null));
  writeFileSync(join(dir, 'review.md'), rs.md);
  ideasPages.push({ path: 'code/review/', title: 'Code courses: which do you use? (review sheet)' });
}
// How English skills grow (tools/threads-page.mjs): each thread from Foundation to Year 10, with the lessons that practise it.
if (existsSync('data/curriculum/english-triage.yml') && lessons.some((l) => l.slug.startsWith('english/'))) {
  const triage = YAMLparse(readFileSync('data/curriculum/english-triage.yml', 'utf8'));
  const dir = join(OUT, 'teach', 'english', 'threads');
  mkdirSync(dir, { recursive: true });
  const title = 'English: how skills grow';
  const table = threadsTable(triage, lessons.filter((l) => l.slug.startsWith('english/')));
  writeFileSync(join(dir, 'index.html'), teachPage(title, threadsPageHtml({ title, table, lessonHref: (slug) => `../../../${slug}/`, courseTitle: (slug) => dirNode(slug.split('/').slice(0, -1).join('/')).title }), 'teach/english/threads', null));
  ideasPages.push({ path: 'english/threads/', title, blurb: 'Each English thread from Foundation to Year 10: what ACARA intends at each stage in plain words, and the lessons here that practise it.' });
}
for (const coursePath of teachCourses) {
  const node = dirNode(coursePath);
  const ls = lessons.filter((l) => l.slug.split('/').slice(0, -1).join('/') === coursePath);
  const units = Array.isArray(node.meta?.units) ? node.meta.units : [];
  const unitOf = (l) => units.find((u) => u.id === l.unit);
  const courseDir = join(OUT, 'teach', coursePath);
  mkdirSync(courseDir, { recursive: true });
  for (const l of ls.filter((x) => x.teacher)) {
    const dir = join(OUT, teachPath(l));
    mkdirSync(dir, { recursive: true });
    const snip = (ref) => getSnippet(l.dir, ref);
    const ctx = { course: node.title, unit: unitOf(l)?.title || '', snip, strategyCard: (id) => STRATEGY_CARDS.get(id) || null, blocks: (code) => blocksPic(code, `${SITE_URL}/`), diagram: (key, blank) => diagramPic(l, key, blank, `${SITE_URL}/`) };
    writeFileSync(join(dir, 'deck.md'), deckFor(l, ctx));
    writeFileSync(join(dir, 'worksheet.md'), worksheetFor(l, ctx));
    const files = [
      { label: 'Slides', app: 'prepare', href: 'deck.md', url: `${SITE_URL}/${teachPath(l)}deck.md`, note: 'Present from the browser, or export to PowerPoint or PDF.' },
      { label: 'Worksheet', app: 'print', href: 'worksheet.md', url: `${SITE_URL}/${teachPath(l)}worksheet.md`, note: 'Print the student copy; the Teacher edition has the answers.' },
    ];
    const isM = l.language === 'maths';
    const body = lessonGuideBody(l, { esc: isM ? mathsGuide.esc : esc, md: isM ? mathsGuide.md : md, snip, highlightCode, codeBlock, studentHref: `${'../'.repeat(l.depth + 1)}${l.slug}/`, course: node.title, unit: ctx.unit, files, blocks: (code) => blocksPic(code, '../'.repeat(teachPath(l).split('/').filter(Boolean).length)), diagram: (key, blank) => diagramPic(l, key, blank, '../'.repeat(teachPath(l).split('/').filter(Boolean).length)) });
    const katexCss = isM ? `<link rel="stylesheet" href="${'../'.repeat(l.depth + 1)}_katex/katex.min.css">` : '';
    // How coding ideas build: the core ideas this lesson introduces, each with what it needs, linked to the ideas page.
    const ideasSub = l.slug.split('/')[0], ideasHere = ideasPages.some((x) => x.path === `${ideasSub}/ideas/`)
      ? [...new Set((l.introduces || []).map((id) => sameIdea(l.language, id)))].filter((id) => IDEAS[id]) : [];
    const ideaLabel = (id) => (CORE_IDEAS.find((c) => c.id === id)?.label || id).replace(/\s*\(.*\)$/, '');
    const ideasHref = `${'../'.repeat(teachPath(l).split('/').filter(Boolean).length - 2)}ideas/`;
    const ideaChips = ideasHere.length ? `<p class="wpi-lessonideas"><b>Core ideas this lesson introduces:</b> ${ideasHere.map((id) => `<a href="${ideasHref}#idea-${esc(id)}">${esc(ideaLabel(id))}</a>${IDEAS[id].hinge ? ' (a hinge idea)' : ''}${IDEAS[id].needs.length ? ` <span class="muted">needs ${esc(IDEAS[id].needs.map(ideaLabel).join(', '))}</span>` : ''}`).join('; ')}. <a href="${ideasHref}">How the ideas build</a></p>` : '';
    const pathHere = ideasPages.some((x) => x.path === `${ideasSub}/ideas/`) ? PATHWAY_IDEAS.flatMap((g) => g.ideas).filter((x) => x.lesson === l.slug) : [];
    const pathChips = pathHere.length ? `<p class="wpi-lessonideas"><b>Pathway idea first taught here:</b> ${pathHere.map((x) => `<a href="${ideasHref}#idea-${esc(x.id)}">${esc(x.label)}</a>${x.hinge ? ' (a hinge idea)' : ''}`).join('; ')}.</p>` : '';
    const bodyWithIdeas = (ideaChips || pathChips) ? body.replace('</header>', `</header>${ideaChips}${pathChips}`) : body;
    writeFileSync(join(dir, 'index.html'), teachPage(`Teacher guide: ${l.title}`, katexCss + bodyWithIdeas, `teach/${l.slug}`, coursePath));
  }
  // Printable cheat sheets: one per unit, and one for the whole course.
  // Snippets for this course's language only, and the code students see in each lesson.
  const mathsCourse = ls.some((l) => l.language === 'maths');
  // Science courses have no commands to list, so no cheat sheets (the primers carry the key ideas).
  const sheets = units.length && !ls.some((l) => l.language === 'science');
  // MakeCode courses: the kind is the playground the lessons use (a Predict step has none).
  const kind = !ls[0] ? 'turtle' : ls[0].language === 'makecode'
    ? (ls.flatMap((l) => l.steps).map((s) => s.config.try?.playground).find((k) => k === 'microbit' || k === 'arcade') || 'microbit')
    : unlockKind(ls[0], ls[0].steps[0] || { config: {} });
  // Pictures of this course's snippets: Arcade blocks sit apart from micro:bit ones (PICS.arcade).
  // Games with microStudio: its own cards (snippets/microstudio.json) and pictures, not the turtle ones.
  const msCourse = ls.some((l) => l.steps.some((s) => s.config.try?.playground === 'microstudio'));
  const picKey = msCourse ? 'microstudio' : kind === 'arcade' ? 'arcade' : (ls[0]?.language || 'python');
  // Robot lessons use the robot blocks (snippets/robot.json) first, then the micro:bit ones they build on.
  const robotCourse = ls.some((l) => makecodeExtensions(l).some((e) => e.name === 'microbit-robot'));
  const courseSnips = new Map((msCourse ? [MS_SNIPS] : [...(robotCourse ? [snippetFiles.robot] : []), snippetFiles[kind]]).flatMap((f) => f?.groups || []).flatMap((g) => g.items.map((i) => [snippetId(i.label), i])));
  // MakeCode lessons ask students to add blocks their starters do not have yet (show leds, a parameter), so their
  // solutions count too: a cheat sheet lists blocks, never a task's answer.
  const codeOf = (l) => [...l.steps.flatMap((s) => [s.config.code, s.config.try?.starter, ...s.tasks.flatMap((t) => [t.config.code, t.config.starter, t.config.try?.starter])]),
    ...(l.language === 'makecode' ? Object.values(l.teacher?.solutions || {}) : [])]
    .filter((r) => typeof r === 'string').map((r) => { try { return getSnippet(l.dir, r); } catch { return ''; } });
  const unitSeen = new Set();
  const unitItems = Object.fromEntries(units.map((u) => [u.id, mathsCourse
    ? (MATHS_CARDS.find((m) => m.course === coursePath)?.cards.filter((c) => c.unit === u.id) || [])
    : unitSnippets(ls.filter((l) => l.unit === u.id), courseSnips, unitSeen, codeOf)]));
  // dir is relative to OUT. Teacher copies sit in /teach/ with Prepare links; student copies sit under the
  // course's Reference (reference/print/) and link only back to it, so students are never one click from answers.
  const cheatPage = ({ dir, title, sections, back, backLabel, mdName = '', mdUrl = '', nav = '', here = 'home' }) => {
    mkdirSync(join(OUT, dir), { recursive: true });
    const up = '../'.repeat(dir.split('/').length);
    const body = mathsCourse
      ? `<link rel="stylesheet" href="${up}_katex/katex.min.css">` + mathsCheatBody({ title, course: node.title, sections, pictures: PICS.maths.pics, picBase: `${up}${PICS.maths.dir}`, esc, back, backLabel, md: mdName, mdUrl, nav })
      : cheatSheetBody({ title, course: node.title, sections, pictures: picsFor(picKey).pics, picBase: `${up}${picsFor(picKey).dir}`, esc, highlightCode, back, backLabel, md: mdName, mdUrl, nav, lang: ls[0]?.language || 'python' });
    writeFileSync(join(OUT, dir, 'index.html'), page(title, `<style>${TEACH_CSS}${CHEAT_CSS}${mathsCourse ? MATHS_CARD_CSS : ''}</style>${body}`, `<script>${TEACH_JS}</script>`, navFor(dir, here, coursePath)));
  };
  // A row of links between the whole-course sheet and each unit's (base: the folder holding them).
  const sheetNav = (base, current) => units.length ? `<nav class="cs-nav" aria-label="Cheat sheets">${[['', 'Whole course'], ...units.map((u) => [u.id, u.title])].map(([id, t]) => {
    const href = `${base}${id ? `${id}/` : ''}`;
    return id === current ? `<b>${esc(t)}</b>` : `<a href="${esc(href)}">${esc(t)}</a>`;
  }).join(' · ')}</nav>` : '';
  if (sheets) {
    const all = units.map((u) => ({ title: u.title, items: unitItems[u.id] }));
    cheatPage({ dir: `teach/${coursePath}/cheatsheet`, title: `${node.title}: cheat sheet`, sections: all, back: '../', backLabel: 'Teacher guide' });
    if (REFS.some((r) => r.path === `${coursePath}/reference`)) {
      const base = `${coursePath}/reference/print`;
      cheatPage({ dir: base, title: `${node.title}: cheat sheet`, sections: all, back: '../', backLabel: 'Reference', nav: sheetNav('./', ''), here: 'reference' });
      for (const u of units) cheatPage({ dir: `${base}/${u.id}`, title: `${u.title}: cheat sheet`, sections: [{ title: u.title, items: unitItems[u.id] }], back: '../../', backLabel: 'Reference', nav: sheetNav('../', u.id), here: 'reference' });
    }
  }
  // Course guide: how to use it, then each unit with its primer, cheat sheet and lessons. A maths course renders $...$ in primers.
  const unitBlocks = (units.length ? units : [{ id: '', title: 'Lessons' }]).map((u) => {
    const mine = ls.filter((l) => (u.id ? l.unit === u.id : true));
    const planned = (Array.isArray(u?.planned) ? u.planned : []).map((p) => (typeof p === 'string' ? { title: p, summary: '' } : { title: String(p?.title || ''), summary: String(p?.summary || ''), label: p?.label ? String(p.label) : '', teach: p?.teach ? String(p.teach).replace(/^\/+/, '') : '' })).filter((p) => p.title);
    if (!mine.length && !planned.length) return '';
    let primer = '';
    const pf = join(CONTENT_ROOT, coursePath, 'primers', `${u.id}.md`);
    if (u.id && existsSync(pf)) {
      const raw = readFileSync(pf, 'utf8').replace(/\r\n/g, '\n');
      const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
      const title = m ? (m[1].match(/^title:\s*(.*)$/m) || [])[1] : '';
      primer = `<details class="primer"><summary><b>${esc(title || `${u.title}: primer`)}</b> (read before teaching this unit)</summary>${(mathsCourse ? mathsGuide.md : md)(m ? raw.slice(m[0].length) : raw)}</details>`;
    }
    let cheat = '';
    if (u.id && sheets) {
      const sheet = mathsCourse ? mathsCheatMd({ course: node.title, unit: u, items: unitItems[u.id] }) : cheatSheetFor({ course: node.title, unit: u, items: unitItems[u.id], lang: ls[0]?.language || 'python', picture: (id) => (ls[0]?.language === 'makecode' && picsFor(picKey).pics[id] ? `${SITE_URL}/${picsFor(picKey).dir}${id}.png?v=${picsFor(picKey).pics[id].hash || ''}` : null) });
      writeFileSync(join(courseDir, `cheatsheet-${u.id}.md`), sheet);
      const url = `${SITE_URL}/teach/${coursePath}/cheatsheet-${u.id}.md`;
      cheatPage({ dir: `teach/${coursePath}/cheatsheet-${u.id}`, title: `${u.title}: cheat sheet`, sections: [{ title: u.title, items: unitItems[u.id] }], back: '../', backLabel: 'Teacher guide', mdName: `../cheatsheet-${u.id}.md`, mdUrl: url });
      cheat = `<p>Cheat sheet: <a href="cheatsheet-${esc(u.id)}/">Open to print</a> <span class="muted">(A4, ${mathsCourse ? 'with board pictures' : 'with a picture of what each command draws'})</span> · <a href="${esc(prepareLink('print', url))}" target="_blank" rel="noopener">Open in Print</a> · <a href="cheatsheet-${esc(u.id)}.md" download>Markdown</a> <button type="button" class="copyurl" data-url="${esc(url)}">Copy address for Prepare</button></p>`;
    }
    const rows = mine.map((l) => l.teacher
      ? `<li><a href="${esc(l.slug.split('/').pop())}/">${esc(`${l.order != null ? `${l.order}. ` : ''}${l.title}`)}</a>${l.optional ? ' <span class="muted">(optional)</span>' : ''} <span class="muted">· <a href="${esc(prepareLink('prepare', `${SITE_URL}/${teachPath(l)}deck.md`))}" target="_blank" rel="noopener" title="Open the slides in Prepare">slides</a> · <a href="${esc(prepareLink('print', `${SITE_URL}/${teachPath(l)}worksheet.md`))}" target="_blank" rel="noopener" title="Open the worksheet in Print">worksheet</a></span></li>`
      : `<li>${esc(l.title)} <span class="muted">(teacher notes coming)</span></li>`).join('') +
      planned.map((p) => `<li>${p.teach ? `<a href="${'../'.repeat(coursePath.split('/').length + 1)}${esc(p.teach)}">${esc(p.title)}</a>` : esc(p.title)} <span class="muted">(${esc((p.label || 'coming later').toLowerCase())}${p.summary ? ` — ${esc(p.summary)}` : ''})</span></li>`).join('');
    return `<section class="tunit"><h2>${esc(u.title)}</h2>${u.summary ? `<p class="muted">${esc(u.summary)}</p>` : ''}${primer}${cheat}<ul>${rows}</ul></section>`;
  }).join('');
  // Open projects (tools/projects.mjs): each brief, its notes and one possible solution (its example), for the teacher.
  const pset = PROJECTS.get(coursePath);
  const HL = { python: 'python', html: 'html', makecode: 'typescript', javascript: 'javascript', sql: 'sql' };
  const projectsGuide = pset ? `<section class="tunit" id="projects"><h2>Open projects</h2><p class="muted">Self-paced briefs students can pick up (after the lesson named on each, where one is named). Students tick their own milestones and claim a badge; the page lights the skills their code uses. Badges stay in the student's browser: ask them to press Show your teacher. <a href="${'../'.repeat(coursePath.split('/').length + 1)}${coursePath}/projects/">Open the projects page</a></p>` +
    pset.projects.map((p) => `<details class="primer"><summary><b>${esc(p.title)}</b> <span class="muted">(${p.after ? `after ${esc(p.after)}; ` : ''}${esc(p.parts.flatMap((x) => x.uses.map((u) => skillLabel(x.language, u))).join(', '))})</span></summary>${md(p.goal)}` +
      `<p><b>Milestones:</b></p><ul>${(p.msx || []).map((m) => `<li>${esc(m.text)}${(m.hints || []).length ? `<ol class="muted">${m.hints.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>` : ''}${m.way ? `<div class="muted">Students can earn this piece (reveal on): <code>${esc(m.way).replace(/\n/g, '<br>')}</code></div>` : ''}</li>`).join('')}</ul>` + (p.teacher ? md(p.teacher) : '') +
      p.parts.filter((x) => x.exampleCode).map((x) => codeBlock(highlightCode, x.exampleCode, HL[x.language] || 'python', `One possible solution${x.title ? `: ${x.title}` : ''}`)).join('') + `</details>`).join('') + `</section>` : '';
  // Project briefs or Inquiry skeletons (tools/briefs.mjs): each brief's teacher notes and the criteria it evidences, for the teacher.
  const bset = BRIEFS.get(coursePath), bFromRoot = '../'.repeat(coursePath.split('/').length + 1);
  const skeletonPrintMd = (b) => {
    const yStr = (s) => JSON.stringify(String(s || ''));
    const tnote = (t) => (t && t.trim() ? `\n\n:::teacher-note\n\n${t.trim()}\n\n:::\n` : '');
    const out = [
      `---\ntitle: ${yStr(b.title)}\nsubtitle: ${yStr(`${node.title} · ${b.subject || 'Inquiry skeleton'}`)}\n---\n\n# ${b.title}\n\n**Name:** {{field-24}} **Date:** {{field-15}} **Class:** {{field-15}}\n\n${String(b.goal || '').trim()}\n\n**Topic set by my teacher:** {{field-30}}\n\n**My key inquiry question:**\n\n{{lines-2}}`,
    ];
    if (b.teacher) out.push(tnote(String(b.teacher)));
    for (const st of b.stages || []) {
      const sNodes = briefNodes(st, loadCurriculum, st.student_nodes ? 'student_nodes' : 'nodes').filter((n) => !n.missing);
      const crit = sNodes.map((n) => `**${n.label}**\n\n${(n.criteria || []).map((c) => `☐ ${c}`).join('\n\n')}`).join('\n\n');
      const tries = (st.lessons || []).map((it) => resolveBriefLesson(coursePath, it, '')).map((l) => `- ${l.label}${l.soon ? ' *(Coming later)*' : l.note ? ` *(${l.note})*` : ''}`).join('\n');
      out.push(`## ${st.title}\n\n**You will:** ${st.you_will}${crit ? `\n\n### Good looks like\n\n${crit}` : ''}${tries ? `\n\n**Need help? Try…**\n\n${tries}` : ''}` + tnote(st.teacher || ''));
    }
    if ((b.handin || []).length) out.push(`## Hand in\n\n${b.handin.map((h) => `☐ ${h}`).join('\n\n')}`);
    return out.join('\n\n') + '\n';
  };
  const briefsGuide = bset ? (bset.kind === 'skeleton'
    ? `<section class="tunit" id="briefs"><h2>Inquiry templates</h2><p class="muted">Outlines for a full class investigation in each humanities subject. Where a stage covers many waypoints, the student page shows 2 to 3 culminating waypoints so it stays concise; the full waypoint list for every stage is shown below so no curriculum coverage is hidden. <a href="${bFromRoot}${coursePath}/briefs/">Open the inquiry skeletons page</a></p>` +
      bset.briefs.map((b) => {
        const mdName = `skeleton-${b.id}.md`, mdUrl = `${SITE_URL}/teach/${coursePath}/${mdName}`;
        writeFileSync(join(courseDir, mdName), skeletonPrintMd(b));
        return `<details class="primer"><summary><b>${esc(b.title)}</b> <span class="muted">(${esc(b.subject || '')} · ${(b.stages || []).length} stages)</span></summary>` +
          `<p><b>Printable sheet:</b> <a href="${esc(prepareLink('print', mdUrl))}" target="_blank" rel="noopener">Open in Print</a> · <a href="${esc(mdName)}" download>Markdown</a> <button type="button" class="copyurl" data-url="${esc(mdUrl)}">Copy address for Prepare</button> · <a href="${bFromRoot}${coursePath}/briefs/${esc(b.id)}/">Student page</a></p>` +
          `${md(String(b.goal || ''))}<p><b>Hand in:</b></p><ul>${(b.handin || []).map((m) => `<li>${esc(m)}</li>`).join('')}</ul>` +
          (b.stages || []).map((st) => {
            const shownSet = st.student_nodes ? new Set(st.student_nodes.map(String)) : null;
            const fullNodes = briefNodes(st, loadCurriculum).filter((n) => !n.missing);
            const tries = (st.lessons || []).map((it) => resolveBriefLesson(coursePath, it, bFromRoot));
            return `<h3>${esc(st.title)}</h3><p><b>Students will:</b> ${esc(st.you_will)}</p>` +
              `<p><b>Evidences (${fullNodes.length} waypoint${fullNodes.length === 1 ? '' : 's'}):</b></p><ul>${fullNodes.map((n) => `<li><b>${esc(n.label)}</b> <span class="muted">(${esc(n.code)} node ${n.n}${shownSet ? (shownSet.has(`${n.code} n${n.n}`) ? ' · printed on student sheet' : ' · teacher guide') : ''})</span>: ${esc(n.criteria.join('; '))}</li>`).join('')}</ul>` +
              (tries.length ? `<p><b>Need help? Try…</b> ${tries.map((l) => l.soon ? `<span class="muted">${esc(l.label)} (Coming later)</span>` : `<a href="${esc(l.href)}">${esc(l.label)}</a>${l.note ? ` <span class="muted">(${esc(l.note)})</span>` : ''}`).join(' · ')}</p>` : '') +
              (st.teacher ? `<p><b>Stage note:</b> ${esc(st.teacher)}</p>` : '');
          }).join('') +
          (b.teacher ? md(String(b.teacher)) : '') + `</details>`;
      }).join('') + `</section>`
    : `<section class="tunit" id="briefs"><h2>Project briefs</h2><p class="muted">Printable task sheets for assessment or extension: students make something, hand it in and explain their choices. The success criteria are the curriculum nodes' own. <a href="${bFromRoot}${coursePath}/briefs/">Open the briefs page</a></p>` +
      bset.briefs.map((b) => `<details class="primer"><summary><b>${esc(b.title)}</b> <span class="muted">(after ${esc(b.after)})</span></summary>${md(String(b.goal || ''))}<p><b>Hand in:</b></p><ul>${(b.handin || []).map((m) => `<li>${esc(m)}</li>`).join('')}</ul>` +
        `<p><b>Evidences:</b></p><ul>${briefNodes(b, loadCurriculum).filter((n) => !n.missing).map((n) => `<li>${esc(n.label)} <span class="muted">(${esc(n.code)} node ${n.n})</span>: ${esc(n.criteria.join('; '))}</li>`).join('')}</ul>` + (b.teacher ? md(String(b.teacher)) : '') + `</details>`).join('') + `</section>`) : '';
  // Optional course-wide teacher guidance is authored as Markdown alongside index.md.
  // Unit-specific guidance already lives in primers/<unit-id>.md, shown above.
  const courseNotesFile = join(CONTENT_ROOT, coursePath, 'teacher.md');
  const coursePresentationFile = join(CONTENT_ROOT, coursePath, 'presentation.md');
  if (existsSync(coursePresentationFile)) {
    writeFileSync(join(courseDir, 'course-deck.md'), readFileSync(coursePresentationFile, 'utf8'));
    // Authored decks may carry authentic screenshot fallbacks alongside their source.
    const assets = join(CONTENT_ROOT, coursePath, 'presentation-assets');
    if (existsSync(assets)) cpSync(assets, join(courseDir, 'presentation-assets'), { recursive: true });
  }
  const studentCourseUrl = `${'../'.repeat(coursePath.split('/').length + 1)}${coursePath}/`;
  const resources = [
    ...(existsSync(join(CONTENT_ROOT, coursePath, 'reference.md')) ? [`<a href="${studentCourseUrl}reference/">Concept reference</a>`] : []),
    ...(node.meta?.recap === true ? [`<a href="${studentCourseUrl}recap/">Recap</a>`] : []),
    ...(existsSync(coursePresentationFile) ? [`<a href="${esc(prepareLink('prepare', `${SITE_URL}/teach/${coursePath}/course-deck.md`))}" target="_blank" rel="noopener">Open course presentation in Prepare</a>`, '<a href="course-deck.md" download>Opening and closing slides (Markdown)</a>'] : []),
  ];
  const courseResources = resources.length ? `<p><b>Course resources:</b> ${resources.join(' · ')}</p>` : '';
  const courseNotes = existsSync(courseNotesFile)
    ? `<section class="tunit"><h2>Course teaching guidance</h2>${(mathsCourse ? mathsGuide.md : md)(readFileSync(courseNotesFile, 'utf8'))}</section>`
    : '';
  const intro = `<p>Each lesson works two ways. Students can work through the online tutorial at their own pace (it checks their answers and saves their progress in their browser), or you can teach it to the whole class from the slides, then send students into the tutorial for the Modify and Make steps.</p><p>Every lesson guide has plain-language notes, the answers to every check, a solution for every task, and slides and a worksheet for <a href="https://prepare.learningwaypoints.com/" target="_blank" rel="noopener">Waypoints Prepare</a>. These guide pages are not linked from student pages, but they are not secret either: keep printed Teacher editions for answers you do not want students to find.</p>`;
  writeFileSync(join(courseDir, 'index.html'), teachPage(`Teacher guide: ${node.title}`, `${mathsCourse ? `<link rel="stylesheet" href="${'../'.repeat(coursePath.split('/').length + 1)}_katex/katex.min.css">` : ''}<header class="top"><a class="crumb" href="${'../'.repeat(coursePath.split('/').length)}">← Teacher guides</a><h1>Teacher guide: ${esc(node.title)}</h1><p class="lede">${esc(node.summary)}</p><p class="tmeta"><a href="${'../'.repeat(coursePath.split('/').length + 1)}${coursePath}/">Open the student course</a>${ideasPages.some((x) => coursePath.startsWith(x.path.split('/')[0] + '/')) ? ` · <a href="${'../'.repeat(coursePath.split('/').length)}${coursePath.split('/')[0]}/ideas/">How the ideas build</a>` : ''}</p></header>${intro}${courseResources}${courseNotes}${coursePath.startsWith('code/') ? strategyGuide(coursePath) : ''}${sheets ? `<p><b>Whole-course cheat sheet:</b> <a href="cheatsheet/">Open to print</a> <span class="muted">(every command, grouped by unit: a handout for the final challenge)</span></p>` : ''}${unitBlocks}${projectsGuide}${briefsGuide}`, `teach/${coursePath}`, coursePath));
}
mkdirSync(join(OUT, 'teach'), { recursive: true });
// Curriculum pointer pages (tools/pointer-pages.mjs): teacher-facing, linked only from here, draft and noindex until reviewed.
const pointers = POINTER_SUBJECTS.filter((sub) => existsSync(join('data', 'curriculum', `${sub}.json`))).map((sub) => buildPointerPages(sub, { OUT, page, navFor, esc, lessons, coverage: COVERAGE, courseTitle: (p) => dirNode(p).title }));
const pointerList = pointers.length ? `<h2>Curriculum pointers</h2><p class="muted">One page per curriculum waypoint, with a button to make a primer lesson for it in Create. Not linked for students.</p><ul class="lessons">${pointers.map((p) => `<li><a href="${esc(p.path.slice('teach/'.length))}"><b>${esc(p.label)}</b><span>${p.count} waypoints, ${esc(p.span)}${p.draft ? ' (draft, from Waypoints Kit)' : ''}</span></a></li>`).join('')}</ul>` : '';
writeFileSync(join(OUT, 'teach', 'index.html'), teachPage('Teacher guides', `<header class="top"><h1>Teacher guides</h1><p class="lede">Notes, answers, solutions, slides and worksheets for each course.</p></header><ul class="lessons">${teachCourses.map((c) => `<li><a href="${esc(c)}/"><b>${esc(dirNode(c).title)}</b><span>${esc(dirNode(c).summary)}</span></a></li>`).join('')}</ul>${ideasPages.length ? `<h2>Across pathways</h2><ul class="lessons">${ideasPages.map((x) => `<li><a href="${esc(x.path)}"><b>${esc(x.title)}</b><span>${x.blurb || (x.path.endsWith('review/') ? 'A printable tick-sheet: our course years and standards coverage, for you to correct.' : 'Which coding ideas need which first, in plain words, how each looks in each pathway and where it is first taught.')}</span></a></li>`).join('')}</ul>` : ''}${pointerList}`, 'teach', null));

// Moved courses and lessons (tools/moved.mjs): a forwarding page at each old address, and a 404 page that forwards
// anything else under one (recap, practice, reference, cheat sheets).
const FORWARDS = forwardRules(lessons.map((l) => l.slug));
for (const [from, to] of FORWARDS) {
  if (existsSync(join(OUT, from, 'index.html'))) continue;   // never cover a real page
  mkdirSync(join(OUT, from), { recursive: true });
  writeFileSync(join(OUT, from, 'index.html'), forwardPage(to));
}
// 404 (20 Nov 2026, roadmap/student-nav.md): forwards old addresses first; else the navbar, a search box with the last
// word of the address filled in, and a link home. Links are from the site root, since the page answers at any depth.
writeFileSync(join(OUT, '404.html'), page('Page not found',
  `<header class="top"><h1>Page not found</h1><p class="lede">This page doesn't exist, or it has moved. Search for the lesson below, or <a href="/">go to the home page</a>.</p></header>` +
  searchBoxHtml({ root: '/', hint: SEARCH_HINTS[''] }) + `<script>(function(){var w=location.pathname.split('/').filter(Boolean).pop()||'';w=decodeURIComponent(w).replace(/[-_]+/g,' ').replace(/\.html?$/,'');var i=document.querySelector('.wp-search input');if(i&&w&&!/^index$/.test(w)&&!new URLSearchParams(location.search).get('q'))i.value=w})()</script>`,
  '', navFor('', 'home', null, '/'), notFoundScript(FORWARDS) + '<meta name="robots" content="noindex">'));
writeFileSync(join(OUT, '.nojekyll'), '');
// Pages keeps its custom domain only while the published branch has this file, and a rebuild publish replaces the branch.
writeFileSync(join(OUT, 'CNAME'), 'tutorials.learningwaypoints.com\n');

const missing = lessons.flatMap((l) => l.steps.filter((s) => s.config.clip && !existsSync(join(OUT, l.slug, 'clips', `${s.id}.mp4`))).map((s) => `${l.slug}/${s.id}`));
console.log(`Built ${lessons.length} lesson(s) into ${OUT}/` + (missing.length ? `; ${missing.length} clip placeholder(s): ${missing.join(', ')}` : '; all clips present'));
