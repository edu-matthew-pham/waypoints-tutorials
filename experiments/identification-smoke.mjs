// Browser integration: npm run build, then node experiments/identification-smoke.mjs.
// Exercises the actual Engineering, Maths and Code identification activities.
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
    const activities=[
      {slug:'engineering/circuits/loop',title:'find the open switches',kind:'image'},
      {slug:'maths/algebra-8/expanding',title:'spot the incorrect expansion',kind:'maths'},
      {slug:'code/python-foundations/turtle-variables',title:'find every use of a variable',kind:'code'},
    ];
    for(const {slug,title,kind} of activities){
      await page.goto(origin+'/'+slug+'/');
      const step=page.locator('section.step[data-title*="'+title+'"]');
      await page.locator('.widthbar button[data-w="minimum"]').click();assert.equal(await step.isVisible(),false);
      await page.locator('.widthbar button[data-w="wider"]').click();await step.waitFor({state:'visible'});await step.scrollIntoViewIfNeeded();
      const board=step.frameLocator('iframe').first(),inner=board.frameLocator('iframe'),check=step.locator('.check[data-when]');
      // A spoofed message from the host is not the inner frame's report.
      await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({name:'correct',value:true},'*'));
      assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
      if(kind==='image'){
        const stage=inner.locator('identify-hotspots').locator('#stage');await stage.waitFor();await stage.locator('img').evaluate(img=>img.decode());
        const pick=async(x,y)=>{const b=await stage.boundingBox();await stage.click({position:{x:b.width*x,y:b.height*y}});};
        await pick(.74,.26);await pick(.5,.5);
        assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
        await inner.locator('simple-toolbar-button#reset').locator('button').press('Enter');
        await stage.waitFor();await pick(.26,.26);await pick(.74,.73);
      }else{
        const widget=inner.locator('wp-text-identification');
        const wrong=widget.getByRole('button',{name:kind==='maths'?'3(x + 2) + 4':'100',exact:true});
        await wrong.press('Enter');await widget.getByRole('button',{name:'Check answer'}).press('Enter');
        assert.equal(await check.evaluate(e=>e.classList.contains('done')),false);
        await widget.getByRole('button',{name:'Try again'}).press('Enter');
        const right=widget.getByRole('button',{name:kind==='maths'?'3x + 2 + 4':'size',exact:true});
        for(const b of await right.all())await b.press('Enter');
        await widget.getByRole('button',{name:'Check answer'}).press('Enter');
      }
      await page.waitForFunction(title=>document.querySelector('section.step[data-title*="'+title+'"] .check[data-when]').classList.contains('done'),title);
      const widget=inner.locator(kind==='image'?'identify-hotspots':'wp-text-identification');
      assert.deepEqual(await widget.evaluate(()=>{let storage=false,parentRead=false;try{localStorage.setItem('probe','1');storage=true}catch{}try{void parent.document;parentRead=true}catch{}return {storage,parentRead}}),{storage:false,parentRead:false});
      await step.locator('iframe').first().evaluate(f=>f.contentWindow.postMessage({wp:'set-code',code:'widget: numberline\nrange: -10, 10\nslider a: -10, 10, 0\npoint A: a'},location.origin));
      await board.locator('#sl-a').waitFor();assert.equal(await board.locator('iframe').count(),0);
      console.log('✓ '+width+'px '+slug+': optional, wrong/retry/correct, sandbox, switch');
    }
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);assert.deepEqual(blocked,[]);
    await context.close();await browser.close();browser=null;
  }
} finally {await browser?.close();srv.close();}
