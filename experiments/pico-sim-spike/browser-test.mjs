import { chromium } from '/home/claude/spike/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
const dir=process.argv[2];
const srv=http.createServer((q,s)=>{const f=path.join(dir,q.url==='/'?'index.html':q.url); s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'}); s.end(fs.readFileSync(f));}).listen(8791);
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args:['--no-sandbox']});
const p=await b.newPage(); await p.goto('http://localhost:8791/');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
await wait(16000);
for (const [label,m] of [['key 0,0 down',{key:'0,0',down:true}],['key 0,0 up',{key:'0,0',down:false}],['stick X right',{adc:[0,4095]}],['key 3,3 down',{key:'3,3',down:true}],['key 3,3 up',{key:'3,3',down:false}]]) { await p.evaluate(l=>window.lines.push('>> '+l),label); await p.evaluate(m=>window.act(m),m); await wait(1500); }
console.log((await p.evaluate(()=>window.lines)).join('\n')); await b.close(); srv.close();
