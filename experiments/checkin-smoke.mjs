// Headless browser smoke test for My progress Check in links on lesson pages (Stage 2, 31 Dec 2026).
import { chromium } from 'playwright-core';
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { decode } from '../site/progress-link.js';

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((req, res) => {
  let u = req.url.split('?')[0];
  if (u.endsWith('/')) u += 'index.html';
  const f = join('dist', u);
  if (existsSync(f) && statSync(f).isFile()) {
    res.writeHead(200, { 'Content-Type': MIME[extname(f)] || 'application/octet-stream' });
    res.end(readFileSync(f));
  } else { res.writeHead(404); res.end('not found'); }
});

function assert(cond, msg) { if (!cond) throw new Error('FAIL: ' + msg); }
const CHROME = process.env.CHROME_PATH || [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((p) => existsSync(p));

await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const errors = [];

try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  // Block external navigation when testing the Check in click so the test stays offline.
  await ctx.route('https://tools.learningwaypoints.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>My progress stub</title>' }));
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));

  // 1. Science lesson with Kit node: check wording, link payload, finished steps, click & print hide.
  await page.goto(`${base}/science/chemistry-7/particle-model/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => {
    const a = document.querySelector('.wpt-ci-link');
    return a && a.href.includes('#c=');
  });
  const ciText = await page.locator('.nowcan .wpt-ci').textContent();
  assert(ciText.includes('How did this go?') && ciText.includes('Check in ↗') && ciText.includes('private, in your browser.'), `unexpected wording: ${ciText}`);

  const sciHref = await page.locator('.wpt-ci-link').getAttribute('href');
  const sciData = await decode(sciHref.split('#c=')[1]);
  assert(sciData.unit.key.startsWith('unit:tutorials/science/chemistry-7/'), `bad science unit key: ${sciData.unit.key}`);
  assert(sciData.lesson.key === 'lesson:tutorials/science/chemistry-7/particle-model', `bad science lesson key: ${sciData.lesson.key}`);
  assert(sciData.aims.length >= 1 && sciData.aims[0].key.startsWith('node:AC9S7U05.'), `bad science aim key: ${JSON.stringify(sciData.aims)}`);
  assert(sciData.aims[0].ican.length > 0, 'science aim missing ican lines');
  assert(sciData.finished.length === 0, `expected 0 finished steps initially, got ${sciData.finished.length}`);

  // Seed a completed step in wp-progress and verify finished[] updates and carries through on click.
  const seeded = await page.evaluate(() => {
    const step = [...document.querySelectorAll('section.step')].find((s) => s.querySelector('.check[data-key]'));
    const keys = [...step.querySelectorAll('.check[data-key]')].filter((c) => !c.dataset.key.includes('~')).map((c) => c.dataset.key);
    const done = Object.fromEntries(keys.map((k) => [k, true]));
    localStorage.setItem('wp-progress', JSON.stringify({ done }));
    return step.querySelector('h2').textContent.trim();
  });
  await page.locator('.wpt-ci-link').focus();
  await page.waitForFunction((prev) => document.querySelector('.wpt-ci-link').href !== prev, sciHref);

  const [popup] = await Promise.all([ctx.waitForEvent('page'), page.locator('.wpt-ci-link').click()]);
  await popup.waitForLoadState('domcontentloaded');
  const poppedUrl = popup.url();
  assert(poppedUrl.startsWith('https://tools.learningwaypoints.com/progress/#c='), `unexpected popup URL: ${poppedUrl}`);
  const poppedData = await decode(poppedUrl.split('#c=')[1]);
  assert(poppedData.finished.includes(seeded), `finished did not include "${seeded}": ${JSON.stringify(poppedData.finished)}`);
  await popup.close();

  // Print media hides .wpt-ci
  await page.emulateMedia({ media: 'print' });
  const printDisplay = await page.evaluate(() => getComputedStyle(document.querySelector('.wpt-ci')).display);
  assert(printDisplay === 'none', `expected .wpt-ci display:none in print, got ${printDisplay}`);
  await page.emulateMedia({ media: 'screen' });

  // 2. Code lesson without Kit node
  await page.goto(`${base}/code/apps/practice-tracker/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelector('.wpt-ci-link')?.href.includes('#c='));
  const codeData = await decode((await page.locator('.wpt-ci-link').getAttribute('href')).split('#c=')[1]);
  assert(codeData.aims[0].key === 'lesson:tutorials/code/apps/practice-tracker#1', `bad code aim key: ${codeData.aims[0].key}`);
  assert(codeData.unit.key.startsWith('unit:tutorials/code/apps/'), `bad code unit key: ${codeData.unit.key}`);

  // 3. Maths lesson with practice page and prior-knowledge link
  await page.goto(`${base}/maths/algebra-8/rearranging/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelector('.wpt-ci-link')?.href.includes('#c='));
  const mathsData = await decode((await page.locator('.wpt-ci-link').getAttribute('href')).split('#c=')[1]);
  assert(mathsData.aims[0].check.includes('/practice/?skill=rearranging'), `missing practice check url: ${mathsData.aims[0].check}`);
  assert(mathsData.aims[0].buildup.startsWith(base + '/'), `missing buildup url: ${mathsData.aims[0].buildup}`);

  // 4. Teacher lesson must NOT show .wpt-ci
  await page.goto(`${base}/teachers/make-a-lesson/first-primer/`, { waitUntil: 'networkidle' });
  const teacherCount = await page.locator('.wpt-ci').count();
  assert(teacherCount === 0, `expected 0 .wpt-ci on teacher lesson, got ${teacherCount}`);

  // 5. Phone width & dark mode check on Science lesson
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(`${base}/science/chemistry-7/particle-model/`, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  assert(!overflow, 'horizontal overflow at 390px');

  assert(errors.length === 0, `page errors: ${errors.join('; ')}`);
  console.log('✓ checkin-smoke passed (Science, Code, Maths, Teacher, click popup + decoded #c=, finished steps, print hide, 390px dark, 0 page errors)');
} finally {
  await browser.close();
  srv.close();
}
