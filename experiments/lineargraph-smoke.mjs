// Browser integration: npm run build, then node experiments/lineargraph-smoke.mjs.
// Exercise the real lesson and the optional shared component without altering the rich graph widget.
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
    await page.goto(origin + '/maths/algebra-8/gradient/');
    const step = page.locator('section.step[data-title*="starting below zero"]');
    assert.equal(await step.isVisible(), false);
    await page.locator('.widthbar button[data-w="wider"]').click();
    await step.waitFor({ state: 'visible' });
    await step.scrollIntoViewIfNeeded();
    const board = step.frameLocator('iframe').first();
    const graph = board.locator('wp-linear-graph');
    const slider = graph.getByRole('slider', { name: 'Slope' });
    const check = step.locator('.check[data-when]');
    await graph.locator('svg').first().waitFor();
    assert.equal(await graph.evaluate(el => el.intercept), -2);
    assert.equal(await check.evaluate(el => el.classList.contains('done')), false);
    assert.equal(await graph.evaluate(el => el.evaluate(0)), -2);
    await slider.fill('-2');
    assert.equal(await check.evaluate(el => el.classList.contains('done')), false);
    if (width === 390) await slider.press('End'); else await slider.fill('2');
    await page.waitForFunction(() => document.querySelector('section.step[data-title*="starting below zero"] .check[data-when]').classList.contains('done'));
    assert.equal(await graph.evaluate(el => el.evaluate(0)), -2);
    assert.ok(await graph.evaluate(el => el.slope > 0));
    assert.deepEqual(errors, []); assert.deepEqual(external, []); assert.deepEqual(blocked, []);
    // Switch from the shared graph back to the original widget in the same board frame.
    await step.locator('iframe').first().evaluate(f => f.contentWindow.postMessage({ wp: 'set-code', code: 'widget: graph\nx: -5, 5\ny: -5, 5\nslider m: -2, 2, 1\nplot: y = mx + 1' }, location.origin));
    await board.locator('#sl-m').waitFor();
    assert.equal(await graph.count(), 0);
    assert.equal(await board.locator('#board').getAttribute('role'), 'region');
    assert.deepEqual(errors, []);
    console.log('✓ ' + width + 'px: optional graph, slope check, fixed intercept, original board restored');
    await context.close(); await browser.close(); browser = null;
  }
} finally { await browser?.close(); srv.close(); }
