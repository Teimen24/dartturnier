const C='dart-v2',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Sofort aus dem Speicher laden, im Hintergrund aktualisieren
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const net=fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(C)).put(e.request,r.clone());return r});
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(c=>c||net));
 e.waitUntil(net.catch(()=>{}));
});
