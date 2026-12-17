// Browser integration test: npm run build, then node experiments/reading-smoke.mjs.
// Exercises the real lesson, the normal board check bridge, and the identical HAX widget in a sandbox.
import { chromium } from 'playwright-core';
import http from 'node:http';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer(async (req, res) => {
  let path = decodeURIComponent(req.url.split('?')[0]);
  if (path.endsWith('/')) path += 'index.html';
  try {
    const data = await readFile(join('dist', path));
    res.writeHead(200, { 'content-type': types[path.slice(path.lastIndexOf('.'))] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
await new Promise(resolve => srv.on('listening', resolve));
const origin = 'http://localhost:' + srv.address().port;
let executablePath = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium';
let args = ['--no-sandbox'];
if (!existsSync(executablePath)) {
  const { default: binary } = await import('@sparticuz/chromium');
  executablePath = await binary.executablePath();
  args = binary.args.filter(a => a !== '--disable-web-security' && a !== '--disable-site-isolation-trials');
}
let browser;
try {
  for (const width of [1280, 390]) {
    browser = await chromium.launch({ executablePath, args });
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [], external = [], blocked = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (/^https?:/.test(r.url()) && !r.url().startsWith(origin)) external.push(r.url()); });
    page.on('console', m => { if (m.type() === 'error' && m.text().includes('Content Security Policy')) blocked.push(m.text()); });
    await context.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
    await page.addInitScript(() => {
      window.readingReports = [];
      window.addEventListener('message', e => {
        if (e.origin === location.origin && e.data?.wp === 'run' && 'reading_correct' in (e.data.state?.scope?.vars || {})) window.readingReports.push(e.data);
      });
    });
    await page.goto(origin + '/english/persuade/judging-and-backing-up/');
    const step = page.locator('section.step[data-title*="choose evidence"]');
    assert.equal(await step.isVisible(), false);
    await page.locator('.widthbar button[data-w="wider"]').click();
    await step.waitFor({ state: 'visible' });
    await step.scrollIntoViewIfNeeded();
    const board = step.frameLocator('iframe').first();
    const widget = board.frameLocator('iframe[title="Reading evidence activity"]');
    const check = step.locator('.check[data-when]');
    const reading = widget.locator('reading-analysis');
    await reading.waitFor();
    await page.waitForFunction(() => readingReports.some(r => !r.moved && r.state.scope.vars.reading_correct === 0));
    assert.equal(await check.evaluate(el => el.classList.contains('done')), false);
    // A message from the lesson (not from the actual sandbox) cannot complete the board.
    await step.locator('iframe').first().evaluate(f => f.contentWindow.postMessage({ name: 'correct', value: true }, '*'));
    const wrong = widget.locator('.reading .ra-t').filter({ hasText: 'noticed a younger student' });
    if (width === 1280) await wrong.click(); else await wrong.press('Enter');
    await widget.locator('simple-toolbar-button#check').locator('button').press('Enter');
    await page.waitForFunction(() => readingReports.some(r => r.moved && r.state.scope.vars.reading_correct === 0 && r.state.scope.vars.n_attempts >= 1));
    assert.equal(await check.evaluate(el => el.classList.contains('done')), false);
    await widget.locator('simple-toolbar-button#reset').locator('button').press('Enter');
    const right = widget.locator('.reading .ra-t').filter({ hasText: 'She carried the box' });
    await widget.locator('.reading .ra-t[data-ti="1"]:not([aria-disabled="true"])').waitFor();
    await right.focus();
    await right.press('Enter');
    await widget.locator('simple-toolbar-button#check').locator('button').press('Enter');
    await check.locator('.msg.ok').waitFor();
    assert.equal(await check.evaluate(el => el.classList.contains('done')), true);
    const last = await page.evaluate(() => readingReports.at(-1));
    assert.deepEqual(Object.keys(last.state.scope.vars).sort(), ['n_attempts', 'reading_correct']);
    assert.equal(last.state.scope.vars.reading_correct, 1);
    assert.equal(await board.locator('iframe').getAttribute('sandbox'), 'allow-scripts');
    assert.deepEqual(await reading.evaluate(() => {
      let storageBlocked = false, parentBlocked = false;
      try { localStorage.setItem('probe', '1'); } catch { storageBlocked = true; }
      try { void parent.document.title; } catch { parentBlocked = true; }
      return { storageBlocked, parentBlocked };
    }), { storageBlocked: true, parentBlocked: true });
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    assert.deepEqual(blocked, []);
    console.log('✓ ' + width + 'px: wider step, wrong/correct checks, sandbox, no external requests');
    await browser.close();
    browser = null;
  }
} finally { await browser?.close(); srv.close(); }
