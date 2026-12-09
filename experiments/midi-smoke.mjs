// The midi board (playground-board/widgets/midi.js): a pretend Web MIDI input stands in for a Pico, then the pretend
// instrument, recording, the .mid download and the values checks read (needs a built board: node -e "import('./tools/
// build-playground.mjs').then(m=>m.buildMathsPlayground('dist'))"; CHROME_PATH for Chromium).
import http from 'node:http'; import { readFileSync, existsSync, statSync, writeFileSync, rmSync } from 'node:fs'; import { join, extname } from 'node:path';
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };
writeFileSync('dist/_midi-smoke.html', '<!doctype html><iframe id="f" style="width:900px;height:640px;border:0"></iframe><script>window.vars=null;' +
  "addEventListener('message',e=>{if(e.data&&e.data.wp==='run')window.vars=e.data.state.scope.vars});" +
  "f.src='_playground-board/index.html?id=t&fresh=1&code='+encodeURIComponent('widget: midi\\ntools: sound, record, pretend')</script>");
const srv = http.createServer((q, r) => { let p = join('dist', decodeURIComponent(q.url.split('?')[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html'); if (!existsSync(p)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', T[extname(p)] || 'application/octet-stream'); r.end(readFileSync(p)); }).listen(8613);
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ acceptDownloads: true });
await ctx.addInitScript(() => {
  if (window === top) return;
  const input = { name: 'CircuitPython usb_midi.ports[0]', state: 'connected', onmidimessage: null };
  window.__send = (d) => input.onmidimessage && input.onmidimessage({ data: new Uint8Array(d) });
  navigator.requestMIDIAccess = () => Promise.resolve({ inputs: new Map([['1', input]]), onstatechange: null });
});
const pg = await ctx.newPage(), errs = []; pg.on('pageerror', (e) => errs.push(e.message));
await pg.goto('http://localhost:8613/_midi-smoke.html');
const f = pg.frameLocator('#f');
await f.locator('text=Connect an instrument').click(); await f.locator('text=Listening to:').waitFor();
const fr = pg.frames().find((x) => /_playground-board/.test(x.url()));
await f.locator('button.rec').click();
for (const n of [60, 62, 64]) { await fr.evaluate((n) => window.__send([0x90, n, 100]), n); await pg.waitForTimeout(60); await fr.evaluate((n) => window.__send([0x80, n, 0]), n); }
await fr.evaluate(() => { window.__send([0xe0, 0x7f, 0x7f]); window.__send([0xb0, 1, 120]); window.__send([0x91, 67, 90]); window.__send([0x91, 67, 0]); });
await f.locator('.mdbtns button').first().dispatchEvent('pointerdown', { pointerId: 1 }); await f.locator('.mdbtns button').first().dispatchEvent('pointerup', { pointerId: 1 });
await f.locator('button.rec').click();
const [dl] = await Promise.all([pg.waitForEvent('download'), f.locator('text=Download MIDI').click()]);
const mid = readFileSync(await dl.path()); assert.equal(mid.slice(0, 4).toString(), 'MThd'); assert.equal(mid.slice(14, 18).toString(), 'MTrk');
await pg.waitForTimeout(200);
const v = await pg.evaluate(() => window.vars);
assert.equal(v.connected, 1); assert.equal(v.n_device, 10); assert.equal(v.n_pretend, 2);
assert.equal(v.note_60, 2); assert.equal(v.note_67, 1); assert.equal(v.n_notes, 4); assert.equal(v.held, 0);
assert.equal(v.max_bend, 1); assert.equal(v.max_cc_1, 120); assert.equal(v.n_channels, 2); assert.equal(v.rec_notes, 5); assert.equal(v.n_saved, 1);
assert.deepEqual(errs, []);
await b.close(); srv.close(); rmSync('dist/_midi-smoke.html'); console.log('midi-smoke: pass');
