const N='shell',F=['./','loader.js','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.bin')||u.pathname.endsWith('sw.js'))return;const k=e.request.mode==='navigate'?'./':e.request;
e.respondWith((async()=>{const c=await caches.open(N);try{const r=await fetch(e.request);if(r.ok){await c.put(k,r.clone());return r}}catch{}return await c.match(k)||new Response('',{status:504})})())});
