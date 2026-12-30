// Keeps the website usable without a connection after the first visit. Pages are fetched fresh when online,
// so an update always arrives; the kept copy is only used when the network fails.
const VERSION='16b9de5d9210',CACHE='luma-'+VERSION;
const SHELL=['./','./studio/','./settings.json','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png','./assets/studio.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('luma-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const request=e.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==location.origin)return;
 const fresh=request.mode==='navigate'||url.pathname.endsWith('.json')||url.pathname.endsWith('.webmanifest');
 e.respondWith(caches.open(CACHE).then(async cache=>{
  const key=request.mode==='navigate'?url.origin+url.pathname:request;
  const kept=await cache.match(key);
  const network=fetch(request).then(answer=>{if(answer.ok)cache.put(key,answer.clone());return answer});
  if(fresh)return network.catch(()=>kept||Response.error());
  if(kept){network.catch(()=>{});return kept}
  return network
 }))
});
