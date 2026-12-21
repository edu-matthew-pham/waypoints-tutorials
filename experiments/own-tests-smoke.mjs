// Smoke test for the student's own test in the "On your own" lessons (reading tracker, team cards, playlist your way): after
// `npm run build`, sketch a test in step 2, record it in step 8, and check that each step ticks (and that the sketch still
// ticks once it's runnable).
//   node experiments/own-tests-smoke.mjs [folder for screenshots]
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import assert from 'node:assert/strict';

const shots = process.argv[2];
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = createServer((q, r) => {
  let p = join('dist', decodeURIComponent(q.url.split('?')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p));
}).listen(0);
const base = `http://127.0.0.1:${srv.address().port}`;
const exe = existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : '/usr/bin/google-chrome';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });

const open = async (slug, step) => {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 1100 } })).newPage();
  page.setDefaultTimeout(15000);
  page.errs = []; page.on('pageerror', (e) => page.errs.push(e.message));
  await page.goto(`${base}/${slug}/`);
  const s = page.locator('#' + step);
  await s.scrollIntoViewIfNeeded();
  const f = s.frameLocator('iframe').first();
  await f.locator('[data-ab="tests-sketch"]').waitFor();
  const done = async () => { await page.waitForTimeout(1500); return s.locator('.check').first().evaluate((el) => el.classList.contains('done')); };
  return { page, s, f, done };
};
const type = async (o, text) => { const ed = o.f.locator('[data-ab="tests-editor"] .cm-content'); await ed.click(); await o.page.keyboard.press('Control+A'); await o.page.keyboard.insertText(text); };

const LESSONS = {
  'code/apps/reading-tracker': { play: async (app) => { await app.locator('input').first().fill('30'); await app.getByText('Add pages').click(); await app.getByText('Reset', { exact: true }).click(); }, tick: ['Pages == 0'] },
  'code/apps/team-cards': { play: async (app) => { await app.locator('[data-ab="widget:Player"]').nth(1).click(); }, tick: ['The screen is Details'] },
  'code/data-apps/playlist-your-way': { play: async (app) => { await app.locator('[data-ab="widget:SearchInput"] input').fill('Kai'); await app.getByText('By artist').click(); }, tick: ['count(Results) == 2'] },
};
for (const [slug, L] of Object.entries(LESSONS)) {
  // step 2: nothing ticked at first; a sketch in the student's own words ticks it; so does a runnable test
  let o = await open(slug, 'step-2');
  assert.equal(await o.done(), false, slug + ' step 2 starts unticked');
  await o.f.locator('[data-ab="tests-sketch"]').click();
  assert.equal(await o.done(), false, slug + ' step 2: the + Sketch template on its own doesn\'t tick');
  await type(o, 'Test: My own idea\nI use the app and it should work.');
  assert.equal(await o.done(), true, slug + ' step 2 ticks for a sketch');
  if (shots) await o.s.screenshot({ path: join(shots, slug.split('/').pop() + '-sketch.png') });
  // the sketch travels to step 8 with the student's app (one kept project)
  const later = o.page.locator('#step-8'); await later.scrollIntoViewIfNeeded();
  await later.frameLocator('iframe').first().locator('[data-ab="tests-sketch:My own idea"]').waitFor();
  assert.deepEqual(o.page.errs, []);
  await o.page.context().close();

  // step 8 with a passing and a failing test: no tick (in a fresh browser: the page keeps a tick once it's earned)
  o = await open(slug, 'step-8');
  await type(o, 'Test: Right\n- Wait 1 second\nExpect:\n- 1 == 1\n\nTest: Wrong\n- Wait 1 second\nExpect:\n- 1 == 2');
  assert.equal(await o.done(), false, slug + ' step 8 doesn\'t tick while a test fails');
  await o.s.getByText('Check my work').first().click();
  const says = await o.s.locator('.check').first().innerText();
  assert.match(says, /None of your tests fail/); assert.match(says, /Your test “Wrong” fails\. Check your app first, then your test\./);
  assert.doesNotMatch(says, /Take this out|\(fails\)|\(passes\)|your events/, 'the check is in plain words: ' + says);
  if (shots) await o.s.locator('.check').first().screenshot({ path: join(shots, slug.split('/').pop() + '-fail.png') });
  await o.page.context().close();

  // step 8: a sketch alone doesn't tick it; recording it does; an extra sketch doesn't matter
  o = await open(slug, 'step-8');
  assert.equal(await o.done(), false, slug + ' step 8 starts unticked');
  await o.f.locator('[data-ab="tests-record"]').click();
  await o.f.locator('[data-ab="tests-rec-stop"]').waitFor();
  if (process.env.DUMP) console.log((await o.f.locator('[data-ab="tests-recorder"]').innerHTML()).slice(0, 5000));
  await L.play(o.f.locator('[data-ab="tests-recorder"]'));
  console.log('  recorded:', JSON.stringify(await o.f.locator('[data-ab="tests-rec-steps"]').innerText()));
  await o.f.locator('[data-ab="tests-rec-stop"]').click();
  const sel = o.f.locator('[data-ab="tests-rec-for"]');
  console.log('  for:', JSON.stringify(await sel.locator('option').allInnerTexts()));
  await sel.selectOption({ index: (await sel.locator('option').allInnerTexts()).findIndex((t) => /Sketch/.test(t)) });
  for (const t of L.tick) await o.f.locator(`[data-ab="tests-rec-expect:${t}"]`).check();
  await o.f.locator('[data-ab="tests-rec-add"]').click();
  assert.equal(await o.done(), true, slug + ' step 8 ticks for a recorded test');
  if (shots) await o.s.screenshot({ path: join(shots, slug.split('/').pop() + '-test.png') });
  const good = await o.f.locator('.cm-content').innerText();
  await type(o, good + '\n\nTest: Later\nAnother idea.');
  assert.equal(await o.done(), true, slug + ' step 8 stays ticked with a leftover sketch');
  assert.deepEqual(o.page.errs, []);
  // links in the new hints go somewhere
  for (const h of await o.page.locator('#step-2 a[href*="test-water"], #step-8 a[href*="test-water"]').evaluateAll((as) => as.map((a) => a.href))) { const r = await o.page.request.get(h.split('#')[0]); assert.equal(r.status(), 200, h); }
  await o.page.context().close();
  console.log('ok', slug);
}
await browser.close(); srv.close();
