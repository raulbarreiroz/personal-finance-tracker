import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
await writeFile('dist/LICENSE',await readFile('LICENSE'));
const files=['index.html','LICENSE',...(await readdir('dist/assets')).sort().map(n=>'assets/'+n)];
const hash=createHash('sha256');
for(const file of files) hash.update(await readFile('dist/'+file));
hash.update(await readFile('scripts/offline.mjs'));
const cache='pft-shell-'+hash.digest('hex').slice(0,20);
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(cache)};\nconst FILES=${JSON.stringify(files)};\nconst urls=FILES.map(p=>new URL(p,self.registration.scope).href);\nself.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))));\nself.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim()})()));\nself.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin)return;if(e.request.mode==='navigate'&&url.href.startsWith(self.registration.scope)){e.respondWith(caches.open(CACHE).then(c=>c.match(urls[0],{ignoreVary:true})).then(r=>r?new Response(r.body,{status:r.status,headers:r.headers}):fetch(e.request)));return;}if(urls.includes(url.href))e.respondWith(caches.open(CACHE).then(c=>c.match(url.href,{ignoreVary:true})).then(r=>r||fetch(e.request)));});\n`);
