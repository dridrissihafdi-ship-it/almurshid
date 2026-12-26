const CACHE='murshid-1798277800',LIB='murshid-lib-v1',MEDIA='murshid-media-v1',QURAN='murshid-quran-v2',IMG='murshid-img-v2',AUD='murshid-audio-v1',BOOKS='murshid-books-v1';
/* the books of «جبل الشروط» (books/<id>.<lang>.txt): the Arabic ones are saved at install, the reader's language with the interface */
const BOOK_IDS=['fiqh','aqida','tawba','mujahada'];
async function cacheBooks(l){try{const c=await caches.open(BOOKS);await Promise.all(BOOK_IDS.map(async id=>{const u=new URL('books/'+id+'.'+l+'.txt',self.registration.scope).href;try{const r=await fetch(u,{cache:'no-cache'});if(r.ok&&!/html/.test(r.headers.get('Content-Type')||''))await c.put(u,r)}catch(x){}}))}catch(x){}}
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png','maiya.jpg','maiya-wide.jpg','madina.jpg','bg-tazkiya.jpg','bg-aamal.jpg','bg-taammulat.jpg','bg-ruhi.jpg','bg-quran.jpg','bg-method.jpg','bg-about.jpg','heart.webp','rays.webp','roadmap3.webp','roadmap3-s.webp','data/tq.json','data/qa.json','data/rw/warsh.json','fonts/warsh.woff2','manifest.json','madina_fajr.webp','madina_dhuhr.webp','madina_asr.webp','madina_maghrib.webp','madina_isha.webp','munajat.jpg','muraqaba.jpg','umrah.jpg'];
const SDK='https://www.gstatic.com/firebasejs/10.12.2/';
const LIBS=[SDK+'firebase-app.js',SDK+'firebase-auth.js',SDK+'firebase-firestore.js',SDK+'firebase-messaging.js',
 'https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&family=Amiri&family=Amiri+Quran&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap'];
async function cacheMedia(){try{const c=await caches.open(MEDIA),u=new URL('hudur.mp3',self.registration.scope).href;if(!(await c.match(u))){const r=await fetch(u);if(r.ok)await c.put(u,r)}}catch(x){}}
async function cacheLibs(){try{const c=await caches.open(LIB);await Promise.all(LIBS.map(async l=>{if(await c.match(l))return;try{const r=await fetch(l,{mode:'cors'});if(r.ok)await c.put(l,r)}catch(x){}}))}catch(x){}}
/* install: the page itself must be saved; every other file is saved on its own, so one missing picture never stops the app from working offline */
const CORE=n=>n<2;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{const req=SHELL.map(u=>new Request(u,{cache:'reload'}));
  await c.addAll(req.filter((_,i)=>CORE(i)));
  await Promise.all(req.filter((_,i)=>!CORE(i)).map(r=>fetch(r).then(res=>{if(res.ok)return c.put(r,res)}).catch(()=>{})))}).then(cacheLibs).then(cacheMedia).then(()=>cacheBooks('ar')).then(()=>self.skipWaiting()))});
/* an update must not lose the reader's language: its files move from the old copy to the new one before the old is deleted */
async function keepLang(old){try{const n=await caches.open(CACHE);for(const k of old){const c=await caches.open(k);for(const r of await c.keys())if(/\/(i18n|ltr|l10n)\/[a-z]+\.json/.test(r.url)&&!(await n.match(r))){const res=await c.match(r);if(res)await n.put(r,res)}}}catch(x){}}
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(async ks=>{const old=ks.filter(k=>![CACHE,LIB,MEDIA,QURAN,IMG,AUD,BOOKS].includes(k));await keepLang(old.filter(k=>k.startsWith('murshid-')));return Promise.all(old.map(k=>caches.delete(k)))}).then(()=>self.clients.claim()).then(cacheLibs))});
/* a saved sound or film answered by parts, as players ask for them */
async function rangeOf(r,res){const range=r.headers.get('range');if(!range||res.status!==200)return res;
  const buf=await res.blob(),m=/bytes=(\d*)-(\d*)/.exec(range)||[],st=+m[1]||0,en=m[2]?Math.min(+m[2],buf.size-1):buf.size-1;
  return new Response(buf.slice(st,en+1),{status:206,headers:{'Content-Range':`bytes ${st}-${en}/${buf.size}`,'Content-Length':String(en-st+1),'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Accept-Ranges':'bytes'}})}
const pageFromCache=async()=>(await caches.match('index.html',{ignoreSearch:true}))||(await caches.match('./',{ignoreSearch:true}));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){ // fresh page when the network answers quickly; the saved copy when offline or the network is slow
    const net=fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put('index.html',c)))}return res});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{const saved=await pageFromCache();if(!saved)return net;
      return Promise.race([net.then(res=>res.ok?res:saved,()=>saved),new Promise(ok=>setTimeout(()=>ok(saved),3500))])})());return}
  if(u.origin===location.origin&&/\/[qm]\d\d\.bin$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(QURAN),hit=await c.match(u.pathname);if(hit)return hit;
    const res=await fetch(r);if(res.ok)await c.put(u.pathname,res.clone());return res})());return}
  if(u.origin===location.origin&&/\/il\/[^/]+\.webp$/.test(u.pathname)){ // pictures: show the saved copy, refresh it in the background, keep only real images
    const fresh=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok&&(res.headers.get('Content-Type')||'').startsWith('image/')){const c=await caches.open(IMG);await c.put(u.pathname,res.clone())}return res});
    e.waitUntil(fresh.catch(()=>{}));
    e.respondWith((async()=>{const c=await caches.open(IMG),hit=await c.match(u.pathname);return hit||fresh})());return}
  if(u.origin===location.origin&&/\/books\/[^/]+\.txt$/.test(u.pathname)){ // books: the saved copy at once, refreshed in the background
    const fresh=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok&&!/html/.test(res.headers.get('Content-Type')||'')){const c=await caches.open(BOOKS);await c.put(u.href,res.clone())}return res});
    e.waitUntil(fresh.catch(()=>{}));
    e.respondWith((async()=>{const c=await caches.open(BOOKS),hit=await c.match(u.href);return hit||fresh})());return}
  if(u.origin===location.origin&&(u.pathname.includes('/audio/')||u.pathname.includes('/video/'))){ // long lessons: the downloaded copy if there is one, otherwise straight from the network
    e.respondWith((async()=>{const c=await caches.open(AUD),hit=await c.match(u.pathname);if(!hit)return fetch(r);return rangeOf(r,hit)})());return}
  if(u.origin===location.origin&&/\.(mp4|mp3)$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(MEDIA);let res=await c.match(u.href);
    if(!res){try{res=await fetch(u.href);if(res.status===200)await c.put(u.href,res.clone())}catch(x){return new Response('',{status:504})}}
    return rangeOf(r,res)})());return}
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'))){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(u.origin===location.origin?CACHE:LIB).then(x=>x.put(r,c))}return res})))}
});

/* only the reader's language is kept on the phone: the page asks for it (and again when the language changes) */
self.addEventListener('message',e=>{const d=e.data||{};if(d.t!=='lang'||!/^(en|fr|es|ru|ur)$/.test(d.l||''))return;
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(['i18n/','ltr/','l10n/'].map(async p=>{const u=p+d.l+'.json';try{if(await c.match(u,{ignoreSearch:true}))return;const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r)}catch(x){}}))).then(()=>cacheBooks(d.l)))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
  const n=d.notification||{},v=d.data||d,tag=v.tag||'murshid',hud=tag==='murshid-hudur';
  const title=v.title||n.title||'المرشد',base={body:v.body||n.body||'',icon:'icon-192.png',tag,lang:'ar',dir:'rtl',data:{url:v.url||(hud?'./#hudur':'./')}};
  const ios=/iPhone|iPad|iPod|Macintosh/.test(self.navigator.userAgent||'');
  const rich=ios?base:Object.assign({badge:'icon-192.png'},base,hud?{image:v.image||'maiya-wide.jpg',renotify:true,vibrate:[200,120,200]}:{});
  e.waitUntil(self.registration.showNotification(title,rich).catch(()=>self.registration.showNotification(title,base)))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'./',hud=url.includes('#hudur');
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){if(hud)w.postMessage({t:'hudur'});else if(url.includes('#muhasaba'))w.postMessage({t:'go',s:'muhasaba'});else if(url.includes('#khalwa'))w.postMessage({t:'go',s:'khalwa'});else if(url.includes('#qa='))w.postMessage({t:'qa',n:+url.split('#qa=')[1]});return w.focus()}}return clients.openWindow(url)}))});
