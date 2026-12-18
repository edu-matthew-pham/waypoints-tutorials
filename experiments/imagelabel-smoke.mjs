// Browser integration test: npm run build, then node experiments/imagelabel-smoke.mjs.
// Exercises the real lesson, the normal board check bridge, and the image labelling HAX widget in a sandbox.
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
    await page.goto(origin+'/engineering/mechanisms/levers/');
    const step=page.locator('section.step[data-title*="label the parts"]');
    await page.locator('.widthbar button[data-w="minimum"]').click();assert.equal(await step.isVisible(),false);await page.locator('.widthbar button[data-w="typical"]').click();await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
    const board=step.frameLocator('iframe').first(),frame=board.frameLocator('iframe[title="Image labelling activity"]'),activity=frame.locator('image-dropzone'),check=step.locator('.check[data-when]');
    const label=name=>frame.locator('button.dz-label').filter({hasText:name}),zone=name=>frame.locator('button.dz-zone').filter({hasText:name});
    const pick=async(name,where)=>{if(width===390){await label(name).press('Enter');await zone(where).press('Enter');}else{await label(name).click();await zone(where).click();}};
    await zone('Left arrow').waitFor();assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    // A parent-window message cannot masquerade as the sandbox's result.
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({name:'correct',value:true},'*'));
    await pick('Effort','Right block');await pick('Load','Left arrow');await pick('Pivot','Triangle support');
    await frame.locator('simple-toolbar-button#check').locator('button').press('Enter');
    await activity.evaluate(el=>el.updateComplete);assert.equal(await activity.evaluate(el=>el.isCorrect()),false);assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
    await frame.locator('simple-toolbar-button#reset').locator('button').press('Enter');
    for(const name of ['Right block','Left arrow']){const z=frame.locator('button.dz-zone:not([disabled])').filter({hasText:name});await z.waitFor();if(width===390)await z.press('Enter');else await z.click();}await pick('Effort','Left arrow');await pick('Load','Right block');
    await frame.locator('simple-toolbar-button#check').locator('button').press('Enter');
    await page.waitForFunction(()=>document.querySelector('section.step[data-title*="label the parts"] .check[data-when]').classList.contains('done'));
    assert.equal(await activity.evaluate(el=>el.isCorrect()),true);
    assert.deepEqual(await activity.evaluate(()=>{let storage=false,parentRead=false;try{localStorage.setItem('probe','1');storage=true}catch{}try{void parent.document;parentRead=true}catch{}return {storage,parentRead}}),{storage:false,parentRead:false});
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: numberline\nrange: -10, 10\nslider a: -10, 10, 0\npoint A: a'},location.origin));
    await board.locator('#sl-a').waitFor();assert.equal(await board.locator('iframe[title="Image labelling activity"]').count(),0);
    console.log('✓ '+width+'px: typical width, wrong/retry/correct, sandbox and switch');await context.close();await browser.close();browser=null;
  }
} finally {await browser?.close();srv.close();}
