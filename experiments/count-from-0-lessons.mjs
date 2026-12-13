// One-off (13 Dec 2026): convert the hand-written App Builder lesson projects (app.json regions) to App Builder 2's
// forms: positions from 0 (Songs[0]), the clicked item on its list (Results.clickedItem), loop names item / row /
// index, project version 2. Uses App Builder's own converter, so lessons and saved apps change the same way.
// Generated projects are converted at their source instead (experiments/data-apps-projects.mjs and
// apps-ready-projects.mjs write version 2 directly), so files they made are skipped here.
//   node experiments/count-from-0-lessons.mjs <waypoints-tools checkout> [--write]
// Lists every block App Builder flags as "check this" (positionCheck); flags are removed from the lesson projects,
// since each flagged place is fixed by hand in the lesson.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

const [tools, flag] = process.argv.slice(2);
if (!tools) { console.error('usage: node experiments/count-from-0-lessons.mjs <waypoints-tools checkout> [--write]'); process.exit(1); }
const { countFromZero } = await import(pathToFileURL(join(tools, 'app-builder/src/core/count-from-0.js')).href);
const root = new URL('../content/', import.meta.url).pathname;

const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (n === 'app.json') files.push(p);
  }
})(root);

function* items(events, path = '') {
  for (const ev of events || []) {
    for (const x of [...(ev.conds || []), ...(ev.actions || [])]) yield [x, `${path}${ev.id}`];
    yield* items(ev.children, `${path}${ev.id} > `);
  }
}

let changed = 0;
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  if (/Made by experiments\//.test(text.split('\n')[0])) continue;
  const out = text.split('\n').map((line, i, all) => {
    if (!/^\/\/ region:/.test(all[i - 1] || '') || !line.trim().startsWith('{')) return line;
    const region = all[i - 1].replace('// region:', '').trim();
    const p = JSON.parse(line);
    countFromZero(p);
    const sheets = [...(p.screens || []).map((s) => [s.name, s.events]), ['All screens', p.allScreens?.events], ...(p.functions || []).map((fn) => [`function ${fn.name}`, fn.events])];
    for (const [where, events] of sheets) for (const [x, at] of items(events)) {
      if (!x.positionCheck) continue;
      console.log(`CHECK ${relative(root, f)}#${region} ${where} ${at}: ${JSON.stringify(x)}`);
      delete x.positionCheck;
    }
    return JSON.stringify(p);
  }).join('\n');
  if (out !== text) {
    changed++;
    console.log(`changed ${relative(root, f)}`);
    if (flag === '--write') writeFileSync(f, out);
  }
}
console.log(`${changed} file(s) ${flag === '--write' ? 'written' : 'would change'}`);
