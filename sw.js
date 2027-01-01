/* ExpoVidya offline support: the app, chapter notes, diagrams and saved PDFs keep working without internet.
   Privacy rules: only GET requests for the site's own files and public fonts/libraries are cached.
   Never cached: Supabase (sign-in, accounts, progress, chat, photos), analytics, YouTube, audio/video,
   anything sent with an Authorization header, and responses marked no-store/private.
   Pages are cached under their plain path, so sign-in links (?code=, #access_token) never end up in the cache. */
const V='ev-v36';
const CORE=['./','index.html','offline.html','pwa.js','study-time.js','rotate.js','manifest.webmanifest','img/icon-96.png','img/icon-192.png','img/icon-512.png','img/icon-maskable-512.png','img/favicon-32.png','chemical-reactions-3d.html','chemical-reactions-3d-part2.html','lab-models-3d-part1.html','lab-models-3d-part2.html','m3-phone.css','m3-phone.js','science-games.html','stream-guide.html','degree/water-temperature-alarm.html','maths/lesson.html','maths/labs.js','english/index.html','english/data.js','english/part1.js','exo.css','content/help/index.json','content/help/important.json'];
const PUBLIC_CDN=/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/; // public fonts and libraries only
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ev-v')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const cacheable=res=>{if(!res||!(res.ok||res.type==='opaque'))return false;const cc=(res.headers&&res.headers.get('cache-control'))||'';return !/no-store|private/i.test(cc)};
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.headers.has('authorization')||r.headers.has('range'))return; // private requests and media seeking go straight to the network
 const u=new URL(r.url),same=u.origin===self.location.origin;
 if(!same&&!PUBLIC_CDN.test(u.hostname))return; // Supabase, YouTube, analytics and every other site: online only, never cached
 if(/\.(m4a|mp3|ogg|wav|mp4|webm|mov)$/i.test(u.pathname))return; // audio and video lessons stream straight from the network
 if(r.mode==='navigate'||(same&&u.pathname.endsWith('/index.html'))){ // newest app when online, saved copy when offline, offline page last
  const key=new Request(u.origin+u.pathname); // no query string: sign-in codes are never stored
  e.respondWith(fetch(r).then(res=>{if(cacheable(res)&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res})
   .catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||caches.match('index.html')).then(m=>m||caches.match('offline.html'))));return}
 const put=res=>{if(cacheable(res)){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
 // saved copy straight away (fast on slow internet), refreshed in the background so updates arrive on the next open
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const net=fetch(r).then(put).catch(()=>m);if(m){e.waitUntil(net.then(()=>{},()=>{}));return m}return net}));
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
