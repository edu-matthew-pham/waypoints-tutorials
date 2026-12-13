// Pico simulator starting programs (playground-picosim/README.md): every region of a lesson's pico.py must match a
// program the lesson shows (a ```python block in its lesson.md, so the two can't drift apart), every board setup's
// simcode: and simwith: must name regions of that lesson's pico.py, and every link to the simulator must name a starter that exists.
//   npm run check-picosim
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { snippetFrom } from './lesson-core.mjs';

const problems = [];
let regions = 0, setups = 0, links = 0;
const lessonDirs = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === 'lesson.md') lessonDirs.push(d); } })('content');

const regionsOf = (dir) => {
  const f = join(dir, 'pico.py');
  if (!existsSync(f)) return null;
  const src = readFileSync(f, 'utf8');
  return Object.fromEntries([...src.matchAll(/^# region: ([\w-]+)\s*$/gm)].map(([, n]) => [n, snippetFrom(() => src, 'pico.py#' + n).trimEnd()]));
};
for (const dir of lessonDirs) {
  const md = readFileSync(join(dir, 'lesson.md'), 'utf8');
  const shown = [...md.matchAll(/^```python\n([\s\S]*?)^```/gm)].map((m) => m[1].trimEnd());
  const regs = regionsOf(dir);
  for (const [name, code] of Object.entries(regs || {})) {
    regions++;
    if (!shown.includes(code)) problems.push(`${dir}/pico.py#${name}: not the same as any program shown in lesson.md`);
  }
  for (const f of readdirSync(dir).filter((x) => /\.ya?ml$/.test(x))) {
    const text = readFileSync(join(dir, f), 'utf8');
    for (const [, other, code] of text.matchAll(/^simcode:\s*(?:([\w-]+):)?([\w-]+)/gm)) {
      setups++;
      const r = other ? regionsOf(join(dir, '..', other)) : regs;
      if (!r || !(code in r)) problems.push(`${dir}/${f}: simcode: ${other ? other + ':' : ''}${code} is not a region of ${other || "this lesson"}'s pico.py`);
    }
    for (const [, list] of text.matchAll(/^simwith:\s*(.+)$/gm)) for (const name of list.split(',').map((x) => x.trim()).filter(Boolean)) {
      if (!regs || !(name in regs)) problems.push(`${dir}/${f}: simwith: ${name} is not a region of this lesson's pico.py`);
    }
  }
  for (const [, starter] of md.matchAll(/_playground-picosim\/index\.html\?[^"]*?starter=([\w./-]+\.py)/g)) {
    links++;
    const m = /^(.*)\/pico\/([\w-]+)\.py$/.exec(starter);
    const regs2 = m && regionsOf(join('content', m[1]));
    if (!m || !regs2 || !(m[2] in regs2)) problems.push(`${dir}/lesson.md: simulator link starter=${starter} is not a region of ${m ? m[1] : '?'}/pico.py`);
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`check-picosim: ${regions} starting programs match their lessons, ${setups} board setups and ${links} links name one that exists.`);
