// Browser integration: npm run build, then node experiments/probabilitytrials-smoke.mjs.
// Exercise the real lesson and the optional shared component without altering the existing chance widget.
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
    await page.goto(origin + '/maths/probability-7/many-trials/');
    const step=page.locator('section.step[data-title*="even numbers on a die"]');
    assert.equal(await step.isVisible(),false);
    assert.match(await page.locator('section.step[data-title*="reviews on paper"]').textContent(),/Also used in/);
    assert.match(await step.locator('.check[data-when]').getAttribute('data-key'),/step-8$/);
    await page.locator('.widthbar button[data-w="wider"]').click();
    await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
    const board=step.frameLocator('iframe').first(), widget=board.locator('wp-probability-trials'), check=step.locator('.check[data-when]');
    await widget.getByRole('button',{name:'Run 10',exact:true}).waitFor();
    assert.deepEqual(await widget.evaluate(el=>el.state.target),['6']);
    const click=async el=>width===390?el.press('Space'):el.click();
    await click(widget.getByRole('checkbox',{name:'1',exact:true}));
    await click(widget.getByRole('checkbox',{name:'3',exact:true}));
    await click(widget.getByRole('button',{name:'Run 1,000',exact:true}));
    assert.equal(await widget.evaluate(el=>el.state.probability),0.5);
    assert.equal(await check.evaluate(el=>el.classList.contains('done')),false);
    await click(widget.getByRole('checkbox',{name:'1',exact:true}));
    await click(widget.getByRole('checkbox',{name:'3',exact:true}));
    await click(widget.getByRole('checkbox',{name:'2',exact:true}));
    await click(widget.getByRole('checkbox',{name:'4',exact:true}));
    assert.equal(await widget.evaluate(el=>el.state.trials),0);
    await click(widget.getByRole('button',{name:'Run 10',exact:true}));
    assert.equal(await check.evaluate(el=>el.classList.contains('done')),false);
    await click(widget.getByRole('button',{name:'Run 1,000',exact:true}));
    await page.waitForFunction(()=>document.querySelector('section.step[data-title*="even numbers on a die"] .check[data-when]').classList.contains('done'));
    assert.deepEqual(await widget.evaluate(el=>el.state.target),['2','4','6']);
    assert.equal(await widget.evaluate(el=>el.state.trials),1010);
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: chance\ndevice: coin'},location.origin));
    await board.locator('.ctally').waitFor();assert.equal(await widget.count(),0);
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    console.log('✓ '+width+'px: optional fair-event board, wrong event, reset, exact event check, original board restored');
    await context.close();await browser.close();browser=null;
  }
} finally { await browser?.close(); srv.close(); }
