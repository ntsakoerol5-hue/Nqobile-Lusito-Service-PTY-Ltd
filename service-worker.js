const CACHE="nls-platform-v41";
const IMAGE_CACHE="nls-product-images-v1";
const CORE=["./","./index.html","./styles.css","./app.js?v=36","./manifest.webmanifest","./assets/icon.svg"];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE);
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith("nls-platform-")&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin){
  if(request.destination!=="image")return;
  event.respondWith((async()=>{
   const cache=await caches.open(IMAGE_CACHE);
   const cached=await cache.match(request);
   if(cached)return cached;
   try{
    const response=await fetch(request);
    if(response.ok||response.type==="opaque"){
     await cache.put(request,response.clone());
     const keys=await cache.keys();
     while(keys.length>180){await cache.delete(keys.shift());}
    }
    return response;
   }catch(error){return new Response("",{status:504,statusText:"Image not saved for offline use"});}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response.ok&&request.destination!=="document")cache.put(request,response.clone());
   return response;
  }catch(error){
   if(request.mode==="navigate")return (await cache.match("./index.html"))||new Response("You are offline. Reconnect once to load this page.",{status:503,headers:{"Content-Type":"text/plain"}});
   return new Response("This resource is not available offline yet. Reconnect to load it once.",{status:503,headers:{"Content-Type":"text/plain"}});
  }
 })());
});
