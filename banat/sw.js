const C='byn-girls-v1';
const A=['./','./index.html','./manifest.json','./logo.png','./mark.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(u.indexOf('script.google.com')>-1||u.indexOf('googleusercontent.com')>-1)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(e.request.method==='GET'&&r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});}
    return r;
  }).catch(()=>caches.match(e.request)));
});
