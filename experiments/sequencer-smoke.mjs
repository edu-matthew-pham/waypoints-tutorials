// Notes on a grid (code/dom/notes-grid): every board check ticks when played as a student would, and a key change
// relabels the rows. Run after a build: node experiments/sequencer-smoke.mjs
import { chromium } from 'playwright-core';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join } from 'path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = createServer(async (q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  try { const b = await readFile(join('dist', p)); r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end('nf'); } }).listen(8786);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const pg = await b.newPage({ viewport: { width: 1200, height: 900 } });
const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
await pg.goto('http://127.0.0.1:8786/code/dom/notes-grid/');
const done = (k) => pg.$eval(`.check[data-key="code/dom/notes-grid/${k}"]`, (c) => c.classList.contains('done'));
async function board(step) { const fr = await pg.$(`#${step} iframe`); await fr.scrollIntoViewIfNeeded(); const f = await fr.contentFrame(); await f.waitForSelector('.sqcell'); return f; }
const playStop = async (f) => { await f.click('.sqbar2 button'); await pg.waitForTimeout(500); await f.click('.sqbar2 button'); await pg.waitForTimeout(300); };
let f = await board('step-2');
await playStop(f); console.log('run t1', await done('step-2#t1'));
await pg.click('#step-2 .tp[data-i="1"]'); await pg.waitForTimeout(500); f = await board('step-2');
await f.$eval('.sqbar2 input[type=range]', (r) => { r.value = 60; r.dispatchEvent(new Event('input')); });
await playStop(f); await playStop(f); console.log('run t2', await done('step-2#t2'));
f = await board('step-3');
for (const lab of ['C4 (note 60), beat 1', 'E4 (note 64), beat 1', 'G4 (note 67), beat 1']) await f.click(`[aria-label="${lab}"]`);
await playStop(f); console.log('chord', await done('step-3#t1'));
await f.selectOption('.sqbar2 select[aria-label^="Key"]', '67');
console.log('key G bottom row', await f.$eval('.sqlab[data-row="0"]', (e) => e.textContent));
f = await board('step-4');
for (const x of [0, 4]) await f.click(`[aria-label="Kick drum, beat ${x + 1}"]`);
for (const x of [2, 6]) await f.click(`[aria-label="Snare, beat ${x + 1}"]`);
const N = ['C4 (note 60)', 'D4 (note 62)', 'E4 (note 64)', 'F4 (note 65)', 'G4 (note 67)', 'A4 (note 69)', 'B4 (note 71)'];
for (let x = 0; x < 7; x++) await f.click(`[aria-label="${N[x]}, beat ${x + 1}"]`);
await f.click('[aria-label="G4 (note 67), beat 1"]');
await playStop(f); console.log('make', await done('step-4'));
console.log('errors', errs);
if (errs.length) process.exitCode = 1;
await b.close(); srv.close();
