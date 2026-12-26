// verze edcbd2af: online se bere nová stránka, bez signálu uložená
const C='denik-edcbd2af',F=['./','manifest.webmanifest','archivo.woff2','archivo-ext.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('denik-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./'),net=fetch(r).then(x=>{if(x.ok&&!x.redirected)c.put('./',x.clone());return x.ok||!old?x:old});
if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})());return}
e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
