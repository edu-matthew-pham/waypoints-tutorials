// Browser integration: npm run build, then node experiments/sharedsheet-smoke.mjs.
// Exercise the real lesson and the optional shared component without altering the existing sheet widget.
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
    await page.goto(origin + '/ict/data/a-formula-keeps-up/');
    const step=page.locator('section.step[data-title*="a materials order"]');
    assert.equal(await step.isVisible(),false);
    await page.locator('.widthbar button[data-w="wider"]').click();
    await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
    const board=step.frameLocator('iframe').first(),widget=board.locator('wp-sheet-grid'),check=step.locator('.check[data-when]');
    const cell=k=>widget.locator('button[data-cell="'+k+'"]'),field=widget.getByRole('textbox');
    await cell('D2').waitFor();
    assert.equal(await cell('D2').textContent(),'10');
    const edit=async(k,value)=>{
      if(width===390)await cell(k).press('Enter');else await cell(k).click();
      assert.equal(await cell(k).getAttribute('aria-pressed'),'true');
      await field.fill(value);await field.press('Enter');
    };
    await edit('B3','6'); await edit('D3','12');
    assert.equal(await cell('D4').textContent(),'22');
    assert.equal(await check.evaluate(el=>el.classList.contains('done')),false);
    await edit('D3','=D3');assert.equal(await cell('D4').textContent(),'#CIRC!');
    assert.equal(await check.evaluate(el=>el.classList.contains('done')),false);
    await edit('D3','=B3*C3');
    await page.waitForFunction(()=>document.querySelector('section.step[data-title*="a materials order"] .check[data-when]').classList.contains('done'));
    assert.equal(await cell('D4').textContent(),'22');
    await edit('B3','5');assert.equal(await cell('D4').textContent(),'20');
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: sheet\ncell A1: 1\ncell A2: =A1*2'},location.origin));
    await board.locator('table.sh').waitFor();
    assert.equal(await widget.count(),0);
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    console.log('✓ '+width+'px: optional shared sheet, literal rejected, circular error, formula recovery, recalc and original board restored');
    await context.close();await browser.close();browser=null;
  }
} finally { await browser?.close(); srv.close(); }
