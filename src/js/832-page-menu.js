/* the three dots on every page: on the home page the settings of the whole app,
   on any other page only the settings of that page */
const DOTS='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="18.5" r="1.9"/></svg>';
const pmBtn=c=>`<button class="${c||'iconbtn'} pm-btn" data-pmenu="1" aria-label="${esc(Tx(c==='h2-ib'?'الإعدادات':'إعدادات الصفحة'))}">${DOTS}</button>`;
/* pages that already have their own menu open it */
const PM_OWN={aamal:()=>amMore(),subha:()=>sbMore(),subhat:()=>{sbtPause();render();sbtMore()}};
/* settings that belong to one page */
const PM_PAGE={
 mushaf:()=>['الانتقال والورد',mshSetHtml()],
 ikhub:()=>['الإخلاص',`<div class="box pad">${ikSettings()}</div>`],
 adh_sabah:()=>['العدّاد','<div class="btns"><button class="btn small" data-adhreset="1" data-bsx="1">تصفير العدّاد</button></div>'],
 adh_masa:()=>['العدّاد','<div class="btns"><button class="btn small" data-adhreset="1" data-bsx="1">تصفير العدّاد</button></div>']};
const pmTop=t=>`<div class="bs-top"><h2>${t}</h2><button class="ash-x pm-x" data-bsx="1" aria-label="إغلاق">✕</button></div>`;
const pmFz=()=>{const fz=S.fz||1;return `<h3 class="bs-h">حجم الخط</h3><div class="fz-row">${[[1,'عادي'],[1.12,'كبير'],[1.25,'أكبر']].map(([v,l])=>`<button class="btn${fz===v?' ok':''}" data-fz="${v}" aria-pressed="${fz===v}" style="font-size:${14*v}px">${l}</button>`).join('')}</div>`};
/* the whole app (home page only) */
function pmApp(){return pmTop('إعدادات التطبيق')+pmFz()+`
   <h3 class="bs-h">المظهر</h3><div class="th-opts pm-th" role="group">${[['','داكن'],['light','فاتح'],['auto','تلقائي']].map(([k,t])=>`<button class="th-o${(S.theme||'')===k?' on':''}" data-theme="${k}" aria-pressed="${(S.theme||'')===k}"><i class="th-sw th-${k||'dark'}"></i><b>${t}</b></button>`).join('')}</div>
   <h3 class="bs-h">اللغة</h3><div class="pm-langs" role="group">${LANGS.map(([c,,n])=>`<button class="lang notr${c===LANG?' on':''}" data-lang="${c}" aria-pressed="${c===LANG}" lang="${c}">${n}</button>`).join('')}</div>
   <button class="pm-all" data-go="profile"><span>كل الإعدادات</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`}
/* this page: its own settings, then the reading ones (text size, listening) */
function pmPage(){const f=PM_PAGE[screen],x=f?f():null,canRead=TTS_OK&&ttsSecs().length&&screen!=='mushaf';
  return pmTop('إعدادات الصفحة')+`<p class="meta pm-for">${TITLES[screen]||''}</p>`+(x?(x[0]===TITLES[screen]?'':`<h3 class="bs-h">${x[0]}</h3>`)+x[1]:'')
   +(screen==='mushaf'?'':pmFz())
   +(canRead?`<h3 class="bs-h">القراءة الصوتية</h3><button class="pm-all pm-tts" data-ttsall="1" data-bsx="1"><span>استمع إلى الصفحة</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7"/></svg></button>`:'')}
const pmHtml=()=>screen==='home'?pmApp():pmPage();
function pmOpen(){if(screen!=='home'&&PM_OWN[screen]){PM_OWN[screen]();return}sheetOpen(pmHtml(),'pm-sh')}
/* after a change the menu stays open and shows the new choice */
function pmRefresh(){const o=document.getElementById('bsheet');if(!o||o.hidden||!o.classList.contains('pm-sh')||!o.classList.contains('on'))return;const b=o.querySelector('.bs');if(!b)return;
  o.dir=RTL()?'rtl':'ltr';const y=b.scrollTop;b.innerHTML='<i class="bs-grab" data-bsx="1"></i>'+pmHtml();i18nApply(o);b.scrollTop=y}
