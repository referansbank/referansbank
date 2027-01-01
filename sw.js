// once internet, baglanti yoksa onbellek
const C="rb1";
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||u.pathname.includes("admin"))return;e.respondWith(fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(C).then(c=>c.put(r,k))}return y}).catch(()=>caches.match(r).then(m=>m||Response.error())))});
