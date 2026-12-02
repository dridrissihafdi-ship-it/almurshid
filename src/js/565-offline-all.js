/* ---------- everything the app can keep is downloaded once and kept on the phone, so it opens and works without internet:
   pictures, dhikr recordings and guidance voices (in the reader's language), the films, the whole Mushaf, the lessons.
   On Wi-Fi it starts by itself; on a phone plan only after the seeker taps «نزّل كل شيء». */
const MEDIA_ALL=/*@mediaall*/[],AUDIO_ALL=/*@audioall*/[];
const DL_LANGS=['en','fr','es','ru','ur'];
/* the voices of the other languages are not needed: keep only Arabic and the reader's language */
const dlMedia=()=>MEDIA_ALL.filter(f=>{const m=f.match(/^bwv\/([a-z]{2})\//);return !m||m[1]===LANG});
const dlHref=f=>new URL(f.split('/').map(encodeURIComponent).join('/'),location.href).href;
let dlRun=null;
const dlWifi=()=>{const c=navigator.connection;return !c||!(c.saveData||c.type==='cellular'||/2g|3g/.test(c.effectiveType||''))};
async function dlCount(){const r={media:0,audio:0};try{if(!window.caches)return r;
  const m=await caches.open('murshid-media-v1'),ks=new Set((await m.keys()).map(x=>x.url));r.media=dlMedia().filter(f=>ks.has(dlHref(f))).length;
  const a=await caches.open('murshid-audio-v1'),ka=new Set((await a.keys()).map(x=>new URL(x.url).pathname));r.audio=AUDIO_ALL.filter(f=>ka.has(new URL(dlHref(f)).pathname)).length}catch(e){}return r}
async function dlFiles(list,cache,key){const c=await caches.open(cache);let miss=0;
  for(const f of list){if(!dlRun||!navigator.onLine)return false;const u=dlHref(f),k=key(u);if(await c.match(k)){dlRun.n++;continue}
    try{const r=await fetch(u);if(r.status===200){await c.put(k,r)}else miss++}catch(e){miss++}dlRun.n++;dlTick();await new Promise(ok=>setTimeout(ok,60))}
  return !miss}
function dlTick(){const b=document.querySelector('[data-dlall]');if(b&&dlRun)b.textContent=Tx('جارٍ التنزيل…')+' '+Math.round(dlRun.n/dlRun.tot*100)+'%'}
async function dlAll(force){if(dlRun||!window.caches||!navigator.onLine)return;if(!force&&!S.dlAll&&!dlWifi())return;
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  const M=dlMedia();dlRun={n:0,tot:M.length+AUDIO_ALL.length+1};dlTick();
  try{await prefetchImgs(true)}catch(e){}
  await dlFiles(M,'murshid-media-v1',u=>u);
  try{if(OFFST&&OFFST.quran<60&&!(mshDl&&mshDl.on)&&typeof mushafDownload==='function')await mushafDownload()}catch(e){}
  await dlFiles(AUDIO_ALL,'murshid-audio-v1',u=>new URL(u).pathname);
  dlRun=null;try{localStorage.setItem('murshid-dlall',APP_VER)}catch(e){}checkOffline()}
setTimeout(()=>dlAll(false),9000);addEventListener('online',()=>setTimeout(()=>dlAll(false),4000));
document.addEventListener('click',e=>{const b=e.target.closest('[data-dlall]');if(!b)return;e.preventDefault();e.stopPropagation();S.dlAll=true;S.imgAll=true;save();dlAll(true);dlTick()},true);
