const CACHE="nls-platform-v32";
const IMAGE_CACHE="nls-product-images-v1";
const CORE=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./assets/icon.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("nls-platform-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin){
  if(event.request.destination!=="image")return;
  event.respondWith(caches.open(IMAGE_CACHE).then(async cache=>{
   const cached=await cache.match(event.request);
   if(cached)return cached;
   try{
    const response=await fetch(event.request);
    if(response.ok||response.type==="opaque"){
     await cache.put(event.request,response.clone());
     const keys=await cache.keys();
     if(keys.length>120)await cache.delete(keys[0]);
    }
    return response;
   }catch(error){
    return new Response("",{status:504,statusText:"Image unavailable offline"});
   }
  }));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 }).catch(()=>caches.match("./index.html"))));
});
