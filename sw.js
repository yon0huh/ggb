const V='gagyebu-v2',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(s=>{if(s.ok){const c=s.clone();caches.open(V).then(x=>x.put('index.html',c))}return s}).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
