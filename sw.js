/* ExpoVidya offline support: the app, chapter notes, diagrams and downloaded PDFs keep working without internet. */
const V='ev-v10';
const CORE=['./','index.html','chemical-reactions-3d.html','chemical-reactions-3d-part2.html','lab-models-3d-part1.html','lab-models-3d-part2.html','science-games.html','maths/lesson.html','maths/labs.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ev-v')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(/supabase\.co$|youtube|ytimg|google\.com$|googletagmanager\.com$|google-analytics\.com$|doubleclick\.net$/.test(u.hostname))return; // live data, videos and analytics stay online-only (never cached)
 if(/\.(m4a|mp3|ogg|wav|mp4|webm|mov)$/i.test(u.pathname))return; // audio and video lessons stream straight from the network (seeking needs range requests)
 const put=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){ // newest app when online, saved copy when offline
  e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const net=fetch(r).then(put).catch(()=>m);return m||net}));
});

/* Phone notifications (Web Push): new friend messages, friend requests, accepted requests. */
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
 const title=d.title||'ExpoVidya';
 e.waitUntil(self.registration.showNotification(title,{body:d.body||'',icon:'img/icon-192.png',badge:'img/badge-96.png',tag:d.tag||undefined,renotify:!!d.tag,data:{url:d.url||'#notifications'}}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const hash=(e.notification.data&&e.notification.data.url)||'#notifications',target=self.registration.scope+hash;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const c=list.find(w=>w.url.startsWith(self.registration.scope));
  if(c){c.postMessage({go:hash});return c.focus()}
  return self.clients.openWindow(target);
 }));
});
