// Guarda la app en el celular para que abra sin señal en el campo
const C="vagosbet-pro-v20",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
// Al instalar, baja todo directo del servidor (sin copias viejas del navegador)
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Primero la red, siempre preguntando al servidor si hay versión nueva; sin señal, la copia guardada
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q.url,{cache:"no-cache"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}).catch(()=>caches.match(q).then(m=>m||caches.match("index.html"))))});
