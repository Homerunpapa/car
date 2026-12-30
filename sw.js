// 화면 파일만 저장한다. 운행 자료(구글 쪽 요청)는 저장하지 않는다.
var C='car-1',F=['./','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('car-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||e.request.url.indexOf(self.registration.scope)!==0)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){if(r.ok){var x=r.clone();caches.open(C).then(function(c){c.put(e.request,x)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||Response.error()})}));
});
