const I18N_W={"صباحًا":["morning","matin","mañana","утро","صبح"],"مساءً":["evening","soir","tarde","вечер","شام"]};

/* (moved to i18n.json) */

const LIDX={en:0,fr:1,es:2,ru:3,ur:4};const RTL=()=>LANG==='ar'||LANG==='ur';
const LOC={ar:'ar-MA-u-nu-latn',en:'en-GB',fr:'fr-FR',es:'es-ES',ru:'ru-RU',ur:'ur-PK-u-nu-latn'};
const LANGS=[['ar','ع','العربية'],['en','EN','English'],['fr','FR','Français'],['es','ES','Español'],['ru','RU','Русский'],['ur','اردو','اردو']];
let LANG='ar';
const deDigits=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const hasAr=s=>/[؀-ۿ]/.test(s);
/* the translations live in i18n.json (built from I18N_D): Arabic readers never download them */
/* each language has its own small file (i18n/en.json …, about a third of the whole); the content editor loads the whole i18n.json */
let I18N_OK=false,I18N_L=null,I18N_ALL=false;
/* every language file read once is also kept on the phone (IndexedDB), so the app stays in its language with no internet,
   even right after an update emptied the saved copies; the network copy is used whenever it answers */
let I18N_DB=null;
function i18nDb(){return I18N_DB||(I18N_DB=new Promise((ok,no)=>{try{const r=indexedDB.open('murshid-lang',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}))}
function langKeep(k,v){i18nDb().then(d=>{d.transaction('f','readwrite').objectStore('f').put(v,k)}).catch(()=>{})}
function langKept(k){return i18nDb().then(d=>new Promise((ok,no)=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>q.result?ok(q.result):no(new Error('none'));q.onerror=()=>no(q.error)}))}
function langGet(u){return fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{langKeep(u,j);return j}).catch(e=>langKept(u).catch(()=>{throw e}))}
/* no translation yet (no internet at the first try): try again when the internet comes back or the app is opened again */
function langRetry(){if(LANG==='ar')return;if(!I18N_OK)i18nLoad().then(()=>{if(I18N_OK&&typeof render==='function')try{render()}catch(e){}});else if(L10N_L!==LANG)l10nLoad();
  if(typeof ltrLoad==='function')try{ltrLoad(LANG)}catch(e){}}
addEventListener('online',langRetry);document.addEventListener('visibilitychange',()=>{if(!document.hidden)langRetry()});
/* the long texts of the other languages (l10n/<lang>.json, made by the build): put into their objects, then drawn again */
let L10N_L=null,L10N_W=null;
function l10nLoad(){const lg=LANG;if(lg==='ar'||L10N_L===lg)return Promise.resolve();if(L10N_W&&L10N_W.lg===lg)return L10N_W.p;
  const pr=langGet('l10n/'+lg+'.json').then(j=>{for(const [n,o] of Object.entries(j)){try{(0,eval)(n)[lg]=o}catch(e){}}L10N_L=lg;L10N_W=null;if(LANG===lg&&typeof render==='function'&&typeof screen!=='undefined')try{render()}catch(e){}}).catch(()=>{L10N_W=null});
  L10N_W={lg,p:pr};return pr}
function i18nLoad(){l10nLoad();try{swLang()}catch(e){}if(LANG==='ar'||I18N_ALL||I18N_L===LANG){I18N_OK=true;return Promise.resolve()}I18N_OK=false;const lg=LANG,i=LIDX[lg];
  return langGet('i18n/'+lg+'.json').then(j=>{if(I18N_ALL)return;const D={};for(const k in j){const a=[];a[i]=j[k];D[k]=a}I18N_D=D;I18N_L=lg;I18N_OK=lg===LANG}).catch(()=>i18nLoadAll())}
function i18nLoadAll(){if(I18N_ALL)return Promise.resolve();return langGet('i18n.json').then(j=>{I18N_D=j;I18N_ALL=true;I18N_OK=true}).catch(e=>console.warn('i18n',e))}
function Tx(s){if(LANG==='ar')return s;const i=LIDX[LANG];let k=deDigits(s.trim());if(!I18N_D[k]&&k.normalize){const n=k.normalize('NFC');if(I18N_D[n])k=n}
  if(!I18N_D[k]&&/[\u064B-\u0652\u0670]/.test(k)){const k2=k.replace(/[\u064B-\u0652\u0670]/g,'');if(I18N_D[k2])k=k2}
  if(I18N_D[k])return I18N_D[k][i]||k;if(I18N_W[k])return I18N_W[k][i]||k;
  for(const [re,tr] of I18N_P){const m=k.match(re);if(m&&tr[i])return tr[i].replace(/\{(\d)(t|w)?\}/g,(_,n,f)=>{const g=m[n]||'';
    if(f==='t')return Tx(g);
    if(f==='w')return g.split('، ').map(p=>{const t=Tx(p);return t!==p.trim()||!hasAr(t)?t:p.split(' ').map(Tx).join(' ')}).join(LANG==='ur'?'، ':', ');
    return g})}
  return k}
/* Latin digits everywhere, also in what comes from outside (messages, edited texts); the Mushaf page keeps its own */
const LAT_RX=/[٠-٩]/;
function latDigits(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){const v=n.nodeValue;if(!LAT_RX.test(v))continue;const pe=n.parentElement;if(pe&&pe.closest('#mshPage,textarea,input,script,style'))continue;n.nodeValue=v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}}
const I18N_SKIP='.tq,.adh-t,.bas,.verse,.dr-text,.notr,input,textarea,script,style';
function i18nApply(root){if(LANG==='ar'||!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];let n;while(n=w.nextNode())nodes.push(n);
  nodes.forEach(n=>{const v=n.nodeValue;if(!/[؀-ۿ٠-٩]/.test(v))return;if(n.parentElement&&n.parentElement.closest(I18N_SKIP))return;
    const lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0];n.nodeValue=lead+Tx(v)+trail});
  [root,...root.querySelectorAll('[placeholder],[aria-label],[title]')].forEach(e=>{if(e.closest('.notr'))return;if(e.closest('.tq'))return;['placeholder','aria-label','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&/[؀-ۿ٠-٩]/.test(v))e.setAttribute(a,Tx(v))})})}
function computeHijri(){try{const f=new Intl.DateTimeFormat((LANG==='ar'?'ar-SA':LOC[LANG].replace(/-u-.*$/,''))+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'});
  hijriLabel=f.format(new Date());const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric'}).formatToParts(new Date()).find(x=>x.type==='day');hijriDay=p?+p.value:0}catch(e){}}

const KEY='murshid-v2';
let LAT=34.0331, LNG=-5.0003; // default: Fez
const CITIES=[["ma", "فاس", "Fez", 34.0331, -5.0003], ["ma", "الرباط", "Rabat", 34.0209, -6.8416], ["ma", "الدار البيضاء", "Casablanca", 33.5731, -7.5898], ["ma", "مراكش", "Marrakesh", 31.6295, -7.9811], ["ma", "طنجة", "Tangier", 35.7595, -5.834], ["ma", "مكناس", "Meknes", 33.8935, -5.5473], ["ma", "أكادير", "Agadir", 30.4278, -9.5981], ["ma", "وجدة", "Oujda", 34.6814, -1.9086], ["ma", "تطوان", "Tetouan", 35.5889, -5.3626], ["ma", "القنيطرة", "Kenitra", 34.261, -6.5802], ["ma", "سلا", "Salé", 34.0531, -6.7985], ["ma", "الجديدة", "El Jadida", 33.2316, -8.5007], ["ma", "آسفي", "Safi", 32.2994, -9.2372], ["ma", "بني ملال", "Beni Mellal", 32.3373, -6.3498], ["ma", "الناظور", "Nador", 35.1681, -2.9335], ["ma", "تازة", "Taza", 34.2133, -4.0103], ["ma", "الحسيمة", "Al Hoceima", 35.2517, -3.9372], ["ma", "إفران", "Ifrane", 33.5228, -5.1106], ["ma", "الرشيدية", "Errachidia", 31.9314, -4.4246], ["ma", "ورزازات", "Ouarzazate", 30.9189, -6.8934], ["ma", "العيون", "Laayoune", 27.1536, -13.2033], ["ma", "الداخلة", "Dakhla", 23.6848, -15.958], ["w", "مكة المكرمة", "Makkah", 21.4225, 39.8262], ["w", "المدينة المنورة", "Madinah", 24.4672, 39.6111], ["w", "القدس", "Jerusalem", 31.7683, 35.2137], ["w", "القاهرة", "Cairo", 30.0444, 31.2357], ["w", "تونس", "Tunis", 36.8065, 10.1815], ["w", "الجزائر", "Algiers", 36.7538, 3.0588], ["w", "نواكشوط", "Nouakchott", 18.0735, -15.9582], ["w", "الرياض", "Riyadh", 24.7136, 46.6753], ["w", "دبي", "Dubai", 25.2048, 55.2708], ["w", "الدوحة", "Doha", 25.2854, 51.531], ["w", "عمّان", "Amman", 31.9454, 35.9284], ["w", "إسطنبول", "Istanbul", 41.0082, 28.9784], ["w", "باريس", "Paris", 48.8566, 2.3522], ["w", "ليون", "Lyon", 45.764, 4.8357], ["w", "مرسيليا", "Marseille", 43.2965, 5.3698], ["w", "بروكسل", "Brussels", 50.8503, 4.3517], ["w", "أمستردام", "Amsterdam", 52.3676, 4.9041], ["w", "لندن", "London", 51.5074, -0.1278], ["w", "مدريد", "Madrid", 40.4168, -3.7038], ["w", "برشلونة", "Barcelona", 41.3874, 2.1686], ["w", "ميلانو", "Milan", 45.4642, 9.19], ["w", "روما", "Rome", 41.9028, 12.4964], ["w", "برلين", "Berlin", 52.52, 13.405], ["w", "فرانكفورت", "Frankfurt", 50.1109, 8.6821], ["w", "جنيف", "Geneva", 46.2044, 6.1432], ["w", "مونتريال", "Montreal", 45.5019, -73.5674], ["w", "تورونتو", "Toronto", 43.6532, -79.3832], ["w", "نيويورك", "New York", 40.7128, -74.006], ["w", "موسكو", "Moscow", 55.7558, 37.6173], ["w", "قازان", "Kazan", 55.7963, 49.1088]];
const cityName=L=>L?(RTL()?L.ar:L.lt):(RTL()?'فاس':'Fez');
function applyLoc(){if(S&&S.loc&&isFinite(S.loc.lat)&&isFinite(S.loc.lng)){LAT=S.loc.lat;LNG=S.loc.lng}else{LAT=34.0331;LNG=-5.0003}}
function nearestCity(lat,lng){let best=null,bd=1e9;CITIES.forEach(c=>{const dy=(c[3]-lat)*111,dx=(c[4]-lng)*111*Math.cos(lat*Math.PI/180),dd=Math.hypot(dx,dy);if(dd<bd){bd=dd;best=c}});return{c:best,km:bd}}

