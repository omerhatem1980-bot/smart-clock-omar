const V="flitik-v4",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const put=(r,n)=>{if(n&&(n.ok||n.type==="opaque")){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n};
  if(e.request.mode==="navigate")e.respondWith(fetch(e.request).then(n=>put(e.request,n)).catch(()=>caches.match("index.html")));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>put(e.request,n)).catch(()=>caches.match("index.html"))));
});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():clients.openWindow("./")))});
