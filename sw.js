/* DiagnoX CAR — service worker (2-file build) */
var C="dx-car-v3";
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html']).catch(function(){})}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(function(m){
    return m||fetch(e.request).then(function(r){
      if(r&&r.status===200){var cl=r.clone();caches.open(C).then(function(c){c.put(e.request,cl)})}
      return r;
    }).catch(function(){return caches.match('./index.html')})
  }))
});
