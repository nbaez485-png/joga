const V='joga-v89',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','logo.png','style.css?v=20261128-59','app.js?v=20261128-59','matches.js?v=20261128-49','assets/banners/starter_banner.svg','assets/banners/elite_banner.svg','assets/banners/argentina_banner.svg','assets/banners/brazil_banner.svg','assets/banners/paraguay_banner.svg','assets/banners/boca_colors_banner.svg','assets/banners/river_colors_banner.svg','assets/banners/street_banner.svg','assets/banners/night_banner.svg','assets/banners/bronze_banner.svg','assets/banners/silver_banner.svg','assets/banners/gold_banner.svg','assets/banners/diamond_banner.svg','assets/banners/legend_banner.svg','assets/banners/creator_banner.svg','assets/banners/elite_banner.svg','assets/banners/prism_banner.svg','assets/rings/joga-static-ring.png?v=1'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const fallback=async()=>{
  const cached=await caches.match(e.request,{ignoreSearch:true});
  if(cached)return cached;
  if(e.request.mode==='navigate')return caches.match('./');
  return new Response('Sin conexión y recurso no disponible en caché.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 };
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}
  return fallback().then(cached=>cached||r);
 }).catch(fallback));
});