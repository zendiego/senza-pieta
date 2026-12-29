/* the page: newest first, the stored one without a net. Everything else: stored one first */
const C='senza-pieta';self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.headers.has('range')||!q.url.startsWith(self.registration.scope))return;const page=q.mode==='navigate',key=page?self.registration.scope:q;
const net=async()=>{const r=await fetch(q);if(r.ok&&r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)).catch(()=>{}))}return r};
e.respondWith((async()=>{const old=await caches.match(key);if(page)return net().catch(x=>{if(old)return old;throw x});return old||net()})())});
