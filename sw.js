// Si cambias algún archivo de la lista, sube el número de versión.
const V='rodillo-v1',LOCAL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(LOCAL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const red=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})
      .catch(()=>hit||(r.mode==='navigate'?c.match('index.html'):null)||Response.error());
    e.waitUntil(red);
    return hit||red;
  }));
});
