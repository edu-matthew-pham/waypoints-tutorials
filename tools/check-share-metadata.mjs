import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { shareMetadata, PREVIEW_PATH } from './share-metadata.mjs';

const page = '<html><head><title>Example</title></head><body>Unchanged</body></html>';
const html = shareMetadata(page, { path: 'code/apps/example', title: 'Quotes " & <', summary: 'An\n example & test' });
assert.ok(html.includes('content="Quotes &quot; &amp; &lt;"'));
assert.ok(html.includes('content="An example &amp; test"'));
assert.ok(html.includes('content="https://tutorials.learningwaypoints.com/code/apps/example/"'));
assert.ok(html.includes('<title>Example</title></head><body>Unchanged</body>'));
assert.match(shareMetadata(page, { path: '', title: 'Home' }), /og:url" content="https:\/\/tutorials.learningwaypoints.com\/"/);
for (const route of ['', 'geography/', 'geography/water-7/', 'geography/water-7/resource-types/', 'about/', 'teach/geography/water-7/']) {
  const head = readFileSync(`dist/${route}index.html`, 'utf8').split('</head>')[0];
  for (const prop of ['og:title', 'og:type', 'og:description', 'og:url', 'og:image']) assert.match(head, new RegExp(`<meta property="${prop}" content="[^"<>]+">`));
  assert.ok(head.includes(`property="og:url" content="https://tutorials.learningwaypoints.com/${route}"`), route);
  assert.ok(head.includes(`property="og:image" content="https://tutorials.learningwaypoints.com/${PREVIEW_PATH}"`), route);
}
assert.equal(readFileSync(`dist/${PREVIEW_PATH}`).readUInt16BE(0), 0xffd8);
console.log('Sharing metadata: escaping, title/summary, six public routes and preview image passed.');
