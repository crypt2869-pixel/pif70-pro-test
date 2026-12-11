const CACHE='pif70-test-v1.1.1';
const ASSETS=['./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));if((await caches.keys()).includes('pif70-test-v1'))await self.skipWaiting();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pif70-test-v')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;const index=new URL('./index.html',self.registration.scope).href;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(index))||fetch(e.request)));return}if(ASSETS.some(p=>new URL(p,self.registration.scope).href===u.href))e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)))});
