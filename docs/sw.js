// Keeps the website usable without a connection after the first visit. Pages are fetched fresh when online,
// so an update always arrives; the kept copy is only used when the network fails.
const VERSION='7e9457f3f215',CACHE='luma-'+VERSION;
const SHELL=['./','./studio/','./settings.json','./manifest.webmanifest','./assets/icon.svg','./assets/icon-192.png',"./assets/studio.webp?v=1ee402cf9ae7","./assets/reed.webp?v=74d31e0c0b56","./assets/aura.webp?v=beb6eea4b92f","./assets/kite.webp?v=48f732b75357","./assets/dune.webp?v=dcf9ab613e9d","./assets/heart.webp?v=4d2fd89b915d","./assets/oval.webp?v=9a93e121c157","./assets/hex.webp?v=7bb2042ed3b7","./assets/luna.webp?v=4c3c8b7b5f68"];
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
