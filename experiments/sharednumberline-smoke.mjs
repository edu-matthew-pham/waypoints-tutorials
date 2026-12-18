// Browser integration: npm run build, then node experiments/sharednumberline-smoke.mjs.
// Exercise the real lesson and the optional shared component without altering the rich number-line widget.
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
    await page.goto(origin + '/maths/number-7/comparing-integers/');
    const step = page.locator('section.step[data-title*="basement levels"]');
    assert.equal(await step.isVisible(), false);
    await page.locator('.widthbar button[data-w="wider"]').click();
    await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
    const board=step.frameLocator('iframe').first(), line=board.locator('wp-number-line'), slider=line.getByRole('slider',{name:'P'}), check=step.locator('.check[data-when]');
    await slider.waitFor();assert.equal(await line.evaluate(e=>e.value),1);
    assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    await slider.fill('-4');assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    if(width===390) await slider.press('ArrowRight'); else await slider.fill('-2');
    await page.waitForFunction(()=>document.querySelector('section.step[data-title*="basement levels"] .check[data-when]').classList.contains('done'));
    assert.deepEqual(await line.evaluate(e=>e.points),[{label:'A',value:-4},{label:'B',value:-1}]);
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    // Switch to a rich board on the same frame and confirm the shared element is removed.
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: numberline\nrange: -10, 10\nslider a: -10, 10, 0\npoint A: a'},location.origin));
    await board.locator('#sl-a').waitFor();assert.equal(await line.count(),0);assert.deepEqual(errors,[]);
    console.log('✓ '+width+'px: optional number line, wrong/correct check, existing board restored');
    await context.close();await browser.close();browser=null;
  }
} finally { await browser?.close(); srv.close(); }
