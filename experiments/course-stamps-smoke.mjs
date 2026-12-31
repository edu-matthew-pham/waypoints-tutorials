// Course-page self-marks (31 Dec 2026): touch, keyboard, navigation and storage sharing.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import assert from 'node:assert/strict';

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const f = join('dist', url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname);
  if (existsSync(f) && statSync(f).isFile()) {
    res.writeHead(200, { 'Content-Type': mime[extname(f)] || 'application/octet-stream' });
    createReadStream(f).pipe(res);
  } else { res.writeHead(404); res.end(); }
});
await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + srv.address().port;
const chrome = process.env.CHROME_PATH || ['/usr/bin/chromium', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
try {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme: 'dark' });
  await ctx.route('**/*', (route) => route.request().url().startsWith(base) ? route.continue() : route.abort());
  const errors = [];
  const open = async (path) => {
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(base + path);
    return page;
  };
  const unitKey = 'code/python-foundations#drawing';
  const course = await open('/code/python-foundations/');
  const line = course.locator('[data-stamp="' + unitKey + '"]');
  const button = line.getByRole('button');
  await button.waitFor({ state: 'visible' });
  assert.equal(await button.getAttribute('aria-pressed'), 'false');
  const trail = await open('/code/paths/python/');
  const world = await open('/code/');
  const stop = trail.locator('.tnode[data-id="' + unitKey + '"]');
  await stop.waitFor({ state: 'visible' });
  await button.tap();
  await course.waitForFunction((key) => !!JSON.parse(localStorage.getItem('wp-stamps'))[key], unitKey);
  assert.equal(await button.getAttribute('aria-pressed'), 'true');
  assert.equal(await line.locator('.wpt-stamp-note').isVisible(), true);
  assert.equal(await course.locator('#unit-drawing .ustat').textContent(), '0 of 6 done');
  await trail.waitForFunction((key) => document.querySelector('.tnode[data-id="' + key + '"]').classList.contains('is-stamped'), unitKey);
  await world.waitForFunction(() => document.querySelector('.wpt-card[data-pw="python"] .wpt-prog').textContent.includes('1 topic marked by you'));
  await course.reload();
  await course.waitForFunction((key) => document.querySelector('[data-stamp="' + key + '"] button').getAttribute('aria-pressed') === 'true', unitKey);
  // Remove from the trail card, and verify both other tabs update.
  const trailButton = trail.locator('#tcard .tme button');
  await trailButton.waitFor({ state: 'visible' });
  assert.equal(await trailButton.getAttribute('aria-pressed'), 'true');
  await trailButton.tap();
  await course.waitForFunction((key) => document.querySelector('[data-stamp="' + key + '"] button').getAttribute('aria-pressed') === 'false', unitKey);
  await world.waitForFunction(() => document.querySelector('.wpt-card[data-pw="python"] .wpt-prog').hidden);
  await button.focus();
  await course.keyboard.press('Space');
  assert.equal(await button.getAttribute('aria-pressed'), 'true');
  await course.keyboard.press('Enter');
  assert.equal(await button.getAttribute('aria-pressed'), 'false');
  assert.equal(await course.evaluate(() => localStorage.getItem('wp-progress')), null);
  assert.equal(await course.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, 'mobile horizontal overflow');
  await course.emulateMedia({ media: 'print' });
  assert.equal(await line.isVisible(), false);
  await course.emulateMedia({ media: 'screen' });
  // Seed all required lesson checks, not optional ones; the stamp disappears without changing progress.
  await course.evaluate(() => {
    const rows = [...document.querySelectorAll('#unit-drawing .crow[data-keys]:not([data-optional="1"])')];
    localStorage.setItem('wp-progress', JSON.stringify({ done: Object.fromEntries(rows.flatMap(r => r.dataset.keys.split('|')).filter(Boolean).map(k => [k, true])) }));
  });
  await course.reload();
  await course.waitForFunction(() => document.querySelector('#unit-drawing .ustat').textContent === '6 of 6 done');
  assert.equal(await line.isVisible(), false);
  assert.equal(await course.locator('[data-stamp="code/python-foundations#choices"]').isVisible(), true);
  // Single-unit trail courses have a course-level stamp too; other subjects get stamps without lands.
  const single = await open('/code/pattern-detector/');
  const singleButton = single.locator('[data-stamp="code/pattern-detector"] button');
  await singleButton.tap();
  assert.equal(await singleButton.getAttribute('aria-pressed'), 'true');
  const english = await open('/english/cohesion/');
  assert.ok(await english.locator('[data-stamp]:visible').count() > 0);
  const teacher = await open('/teachers/getting-started/');
  assert.equal(await teacher.locator('[data-stamp]').count(), 0);
  assert.deepEqual(errors, []);
  console.log('PASS: touch, keyboard, reload, trail and world sync both ways, separate progress, required checks hide stamp, print, narrow dark view, non-land subject and teachers excluded.');
} finally {
  await browser.close();
  await new Promise((resolve) => srv.close(resolve));
}
