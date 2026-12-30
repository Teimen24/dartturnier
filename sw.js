const C='dart-v3',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Alte Speicherstände der App-Dateien löschen (Namen und Ergebnisse bleiben)
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dart-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Zuerst das Internet fragen, ohne Netz oder nach 3 Sekunden den Speicher nehmen
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(e.request.url,r.clone());return r});
 const saved=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
 const slow=new Promise(res=>setTimeout(res,3000)).then(saved).then(r=>r||net);
 e.respondWith(Promise.race([net,slow]).catch(async()=>(await saved())||Response.error()));
 e.waitUntil(net.catch(()=>{}));
});
