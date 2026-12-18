// Browser integration: npm run build, then node experiments/timeline-smoke.mjs.
// Exercises the actual History lesson and its optional local native timeline.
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
    await page.goto(origin+'/history/time-7/dates-and-timelines/');
    const step=page.locator('section.step[data-title*="order and time gaps"]');
    await page.locator('.widthbar button[data-w="minimum"]').click();assert.equal(await step.isVisible(),false);
    await page.locator('.widthbar button[data-w="wider"]').click();await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
    const board=step.frameLocator('iframe').first(),widget=board.locator('wp-timeline'),check=step.locator('.check[data-when]');
    await widget.getByRole('button',{name:'Next'}).waitFor();
    assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    await widget.getByRole('button',{name:'Next'}).press('Enter');
    await widget.getByRole('button',{name:'Next'}).press('Enter');
    assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    await widget.getByRole('button',{name:'Next'}).press('Enter');
    await page.waitForFunction(()=>document.querySelector('section.step[data-title*="order and time gaps"] .check[data-when]').classList.contains('done'));
    assert.equal(await widget.evaluate(e=>e.state.index),3);
    assert.equal(await widget.evaluate(e=>e.scrollWidth<=e.clientWidth),true);
    await step.getByRole('tab',{name:/Compare the gaps/}).click();
    const question=step.locator('.check').filter({hasText:'Which pair of neighbouring events'});
    await question.getByText('All three gaps are the same length',{exact:true}).click();
    await question.getByRole('button',{name:'Check answer'}).click();
    assert.equal(await question.evaluate(e=>e.classList.contains('done')),false);
    await question.getByText('The market opening and the bridge opening',{exact:true}).click();
    await question.getByRole('button',{name:'Check answer'}).click();
    await question.evaluate(e=>{if(!e.classList.contains('done'))throw Error('Correct option did not complete check');});
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: numberline\nrange: -10, 10\nslider a: -10, 10, 0\npoint A: a'},location.origin));
    await board.locator('#sl-a').waitFor();assert.equal(await widget.count(),0);
    console.log('✓ '+width+'px: optional width, visited records, wrong and correct chronology check, switch back to numberline');await context.close();await browser.close();browser=null;
  }
} finally {await browser?.close();srv.close();}
