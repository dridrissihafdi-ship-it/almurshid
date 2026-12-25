function tabOf(s){if(s.startsWith('adh_')||['dhikr_run','khalwa','aamal'].includes(s))return 'aamal';
  if(['tazkiya','organ','method','tawba','mujahada','ikhlas','ikhl','ikhub','sirr'].includes(s))return 'tazkiya';if(['quran','mushaf'].includes(s))return 'quran';
  if(isMedia(s)||['qa','qalb','umrah','mutawwif','sira','qiyama','qissa','series','h_ruh','h_ilm','mraqib','munajat'].includes(s))return 'more';return 'home'}
/* the background follows the time of day: dawn, day, sunset, night */
function ptKind(){const n=new Date(),h=n.getHours()+n.getMinutes()/60,pt=prayerTimes(n);return h<pt.fajr?'isha':h<pt.sunrise+.5?'fajr':h<pt.asr?'dhuhr':h<pt.maghrib-.4?'asr':h<pt.isha?'maghrib':'isha'}
function skyKind(){const n=new Date(),h=n.getHours()+n.getMinutes()/60,pt=prayerTimes(n);
  return h>=pt.fajr&&h<pt.sunrise+.5?'fajr':h>=pt.sunrise+.5&&h<pt.maghrib-.6?'day':h>=pt.maghrib-.6&&h<pt.isha?'maghrib':'night'}
const themeNow=()=>S.theme==='light'||(S.theme==='auto'&&skyKind()==='day')?'light':'dark';
let navFrom=null;
function render(){
  document.documentElement.dataset.theme=themeNow();
  if(screen!=='mushaf'||!S.mshFocus)document.body.classList.remove('msh-focus','msh-show');
  if(navRestore&&!gated())navDoRestore();
  if(navRoute&&!gated()&&typeof VIEWS!=='undefined'){const r=navRoute;navRoute=null;if(VIEWS[r]&&r!==screen){setTimeout(()=>go(r),0)}}
  navSync();const app=document.getElementById('app'),nav0=document.querySelector('nav.tabs');
  if(gated()){document.documentElement.dataset.scr='home';document.documentElement.dataset.sky=skyKind();document.documentElement.dataset.pt=ptKind();app.innerHTML=AUTH.state==='out'&&!rhSeen()?viewRihlaStart():viewAuth();nav0.hidden=true;const rtl=RTL();app.dir=rtl?'rtl':'ltr';app.lang=LANG;document.documentElement.lang=LANG;document.documentElement.dir=rtl?'rtl':'ltr';i18nApply(app);return}
  if(needOnboard()){app.innerHTML=viewOnboard();nav0.hidden=true;const rtl=RTL();app.dir=rtl?'rtl':'ltr';app.lang=LANG;document.documentElement.lang=LANG;document.documentElement.dir=rtl?'rtl':'ltr';i18nApply(app);return}
  if(screen==='admin'&&!isAdmin())screen='home';
  const keepV=isMedia(screen)?document.getElementById('mqVideo'):null,keepU=screen==='umrah'?document.getElementById('umVideo'):null,keepF=(screen==='fiqh'||screen==='series')?document.getElementById('vdV'):null;
  app.innerHTML=screen==='home'?viewHome():heroSub(screen)+`<main class="sheet">${scrBan(screen)}${VIEWS[screen]()}</main>`;
  fzApply();
  const navKey=tabOf(screen);document.documentElement.dataset.sky=skyKind();document.documentElement.dataset.pt=ptKind();document.documentElement.dataset.scr=screen;document.documentElement.dataset.ph=['home','roadmap','me'].includes(screen)?'1':'';
  document.querySelectorAll('[data-nav]').forEach(b=>b.toggleAttribute('aria-current',b.dataset.nav===navKey)||b.dataset.nav===navKey&&b.setAttribute('aria-current','page'));
  /* the lit tab is the one you came from: the Quran opened from «الطريق» keeps «الطريق» lit */
  if(['home','roadmap','me'].includes(screen))navFrom=screen==='roadmap'?'tariq':screen;else if(screen==='rmap')navFrom='tariq';
  if(/^h_/.test(screen))navFrom='tariq'; // the sections (عبادات، التزكية، العلم) live in «الطريق»
  document.querySelectorAll('[data-nav]').forEach(b=>{const k=SIMPLE()?(navFrom||tabS(screen)):['home','aamal','tazkiya','quran'].includes(navKey)?navKey:'more';if(b.dataset.nav===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  const rtl=RTL(),nav=document.querySelector('nav.tabs');
  [app,nav].forEach(el=>{el.dir=rtl?'rtl':'ltr';el.lang=LANG});document.documentElement.lang=LANG;document.documentElement.dir=rtl?'rtl':'ltr';
  document.title=['المرشد','Al-Murshid','Al-Murshid','Al-Murshid','Аль-Муршид'][rtl?0:LIDX[LANG]+1];
  nav.querySelectorAll('[data-nav]').forEach(b=>{b.dataset.al=b.dataset.al||b.getAttribute('aria-label');b.setAttribute('aria-label',b.dataset.al)});
  nav.querySelectorAll('[data-nav] span').forEach(s=>{s.dataset.ar=s.dataset.ar||s.textContent;s.textContent=s.dataset.ar});
  edApply(app);edApply(nav);iconize(app);i18nApply(app);i18nApply(nav);if(LANG!=='ar')app.querySelectorAll('.btn-ic[title]').forEach(b=>b.title=b.getAttribute('aria-label'));edBar();
  nav.hidden=screen==='dhikr_run'||(screen==='mushaf'&&mshAuto);
  if(isMedia(screen)){const ph=document.getElementById('mqVideo');if(keepV&&ph&&keepV!==ph&&keepV.getAttribute('src')===ph.getAttribute('src'))ph.replaceWith(keepV);mqBind()}
  if(keepU){const ph=document.getElementById('umVideo');if(ph&&ph!==keepU)ph.replaceWith(keepU)}
  if(screen==='fiqh'||screen==='series'){const ph=document.getElementById('vdV');if(keepF&&ph&&keepF!==ph&&keepF.getAttribute('src')===ph.getAttribute('src'))ph.replaceWith(keepF);vdBind()}
  if(screen==='dhikr_run')paintRun();if(screen==='amrad')amBind();if(typeof p3Bind==='function')p3Bind();
  auUi();try{sndUi()}catch(e){}
  if(typeof deedPulse==='function')deedPulse();
  const bd=document.getElementById('badge');if(bd)bd.hidden=!notifCount();
  try{pmRefresh()}catch(e){}
}
/* «تابع من حيث توقفت»: remember the last content screen the seeker opened */
const CONT_OK=['method','wudu','salat','tazkiya','aql','qalbruh','jawarih','aqida','fiqh','tawba','mujahada','majalis','sira','qiyama','umrah','hifz','quran','uyub','ikhlas','munajat','mraqib','khalwa','ahdaf','g1','g2','g3','g4','qa','bawwaba','lesson'];
function contMark(s){if(!CONT_OK.includes(s))return;S.cont={s,at:Date.now()};try{save()}catch(e){}}
function go(s){if(s==='amrad')s='uyub';if(s==='khushu'){S.gTab=S.gTab||{};S.gTab.salat='kh';s='salat'}setTimeout(()=>contMark(screen),0);if(s==='path')s='rmap';if(s==='qalb'){s='uyub';uyF=null;uyProg=true}else if(s==='uyub'){uyF=null;uyProg=false}if(s==='ijtihad'){ruhiTab='week';wkOff=0;goRaw('ruhi');return}if(s==='sura'||s==='muraqabat'||s==='tahlil'){ruhiTab=s;s='ruhi'}if(s==='taammulat')s='h_ruh';if(s==='h_quran')s='quran';if(s==='khr'){khTab='mine';s='khushu'}if(s==='aql'){tzTab='aql';s='tazkiya'}if(/^g[1-4]$/.test(s)){ahTab=s;s='ahdaf'}if(s==='majalis'&&screen!=='majalis')majTab=null;if(s==='jawarih'){tzTab='jawarih';s='tazkiya'}if(s==='qalbruh'){tzTab='qalb';s='tazkiya'}goRaw(s)}
const NAVH=[];let navBack=false,navRoute=null,navRestore=null,navBkAt=0;
/* the page above each page (used by the back button and the swipe when there is no history,
   e.g. after the app reloaded itself): a page inside a section goes back to that section, never to «today» */
const NAV_UP={tools:'roadmap',v360:'h_ibadat',dhikrp:'h_ibadat',quran:'h_ibadat',duas:'h_ibadat',fatur:'h_ruh',qibla:'h_ibadat',subha:'h_ibadat',subhat:'h_ibadat',tasbih:'h_ibadat',mushaf:'quran',tasmi:'hifz',organ:'tazkiya',
 ikhub:'tazkiya',ikhlas:'ikhub',ikhl:'ikhub',sirr:'ikhub',adh_sabah:'aamal',adh_masa:'aamal',dhikr_run:'aamal',mutawwif:'umrah',
 profile:'me',about:'me',admin:'me',notif:'me',install:'me',muhasaba:'me',ruhi:'me',week:'me',taqyim:'me',audio:'me',search:'home',ahdaf:'roadmap',rmap:'roadmap',mail:'home',mailt:'mail',murshidi:'me',mrsd:'me',mrsds:'mrsd'};
function parentOf(s){if(NAV_UP[s])return NAV_UP[s];
  for(const k in HUBS)if(HUBS[k].includes(s))return k==='h_quran'?(s==='quran'?'roadmap':'quran'):k;
  if(/^h_/.test(s))return 'roadmap';const t=tabOf(s);return t==='more'||t===s?'home':t}
/* one back at a time: the phone's back gesture and the app's own swipe/button must not both go back */
function navBackOk(){const n=Date.now();if(n-navBkAt<450)return false;navBkAt=n;return true}
/* the place in the app survives a reload the app does by itself (new day, data from the account, update):
   the seeker stays on the page he was reading, with the same way back */
/* going back returns to the place where the seeker was on that page, not to its top */
const navY={};
function navScroll(s,moved){const y=navBack&&moved?(navY[s]||0):0;SCR().scrollTo(0,y);
  if(y){requestAnimationFrame(()=>{if(screen===s)SCR().scrollTo(0,y)});setTimeout(()=>{if(screen===s&&Math.abs(SCR().scrollTop-y)>4)SCR().scrollTo(0,y)},180)}}
const NAV_SS='murshid-nav',NOREST=['organ','dhikr_run','admin','install'];
function navSave(){try{navY[screen]=SCR().scrollTop}catch(e){}try{sessionStorage.setItem(NAV_SS,JSON.stringify({s:screen,h:NAVH.slice(-40),y:navY,at:Date.now()}))}catch(e){}}
window.addEventListener('pagehide',navSave);
function navHist(){try{const P=location.pathname+location.search;history.replaceState({s:'home'},'',P);NAVH.filter(k=>k!=='home').forEach(k=>history.pushState({s:k},'','#/'+k));if(screen!=='home')history.pushState({s:screen},'','#/'+screen)}catch(e){}}
function navDoRestore(){const x=navRestore;navRestore=null;if(!x||typeof VIEWS==='undefined')return;Object.assign(navY,x.y||{});
  const h=(x.h||[]).filter(k=>k==='home'||(VIEWS[k]&&!NOREST.includes(k)));let s=x.s;while(s&&(!VIEWS[s]||NOREST.includes(s)))s=h.pop();
  if(!s||s==='home')return;setTimeout(()=>{navBack=true;try{goRaw(s)}finally{navBack=false}NAVH.splice(0,NAVH.length,...h);navHist();navSave()},0)}
function navUrl(s){try{const u=s==='home'?location.pathname+location.search:'#/'+s;if(navBack||!history.state)history.replaceState({s},'',u);else history.pushState({s},'',u)}catch(e){}}
/* the app always opens on the home page (a link to a screen, such as an icon shortcut #/aamal, still opens that screen) */
try{localStorage.removeItem('murshid-last')}catch(e){}
(function(){const m=/^#\/([a-z_0-9]+)$/.exec(location.hash);if(m)navRoute=m[1];
  try{const x=JSON.parse(sessionStorage.getItem(NAV_SS)||'null');if(x&&x.s&&Date.now()-x.at<12*3600e3){navRestore=x;navRoute=null}}catch(e){}
  try{history.replaceState({s:'home'},'',m||!location.hash?location.pathname+location.search:location.href)}catch(e){}})();
window.addEventListener('popstate',()=>{if(gated())return;const o=document.getElementById('bsheet');if(o&&!o.hidden){sheetClose();try{history.pushState({s:screen},'',screen==='home'?location.pathname:'#/'+screen)}catch(e){}return}
  if(screen==='home'&&!NAVH.length)return;if(!navBackOk())return;
  let prev=null;while(NAVH.length){const x=NAVH.pop();if(x&&x!==screen){prev=x;break}}if(!prev&&screen==='home')return;navBack=true;try{go(prev||parentOf(screen))}finally{navBack=false}});
function goRaw(s){try{sheetClose()}catch(e){}if(s!=='tasmi'&&typeof tsStop==='function'){tsStop();tsRes=null}if((s==='adh_sabah'||s==='adh_masa'||s==='mushaf')&&s!==screen)try{niyaStart(s)}catch(e){}if(s!==screen&&!navBack){NAVH.push(screen);if(NAVH.length>40)NAVH.shift()}if(s!==screen&&tts.on)ttsStop();if(s!=='mushaf')mshAuto=false;if(s!=='qalb'){qbShowRes=false;qbRetest=null}if(s==='aamal'&&screen!=='aamal')aDate=null;if(s==='tazkiya'&&!['tazkiya','organ'].includes(screen))tzDate=null;if(s!==screen||!isMedia(s)){const v=document.getElementById('mqVideo');if(v&&!v.paused){v.pause();keepAwake(false)}}if(s!=='dhikr_run'&&run&&!run.done&&screen==='dhikr_run'){/* keep running in background */}if(s!==screen)navY[screen]=SCR().scrollTop;const moved=s!==screen;screen=s;lightConfirm=null;confirmFor=null;confirmReset=false;redoFor=null;render();navScroll(s,moved);adhAwake();if(moved)navUrl(s);navSave()}
/* keep the screen on while reading the morning / evening adhkar */
