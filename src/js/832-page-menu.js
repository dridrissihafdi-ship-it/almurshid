/* the three dots: one settings menu on every page (text size, appearance, language, all settings) */
const DOTS='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5.5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="18.5" r="1.9"/></svg>';
const pmBtn=c=>`<button class="${c||'iconbtn'} pm-btn" data-pmenu="1" aria-label="${esc(Tx('الإعدادات'))}">${DOTS}</button>`;
function pmHtml(){const fz=S.fz||1;
  return `<div class="bs-top"><h2>الإعدادات</h2><button class="ash-x pm-x" data-bsx="1" aria-label="إغلاق">✕</button></div>
   <h3 class="bs-h">حجم الخط</h3><div class="fz-row">${[[1,'عادي'],[1.12,'كبير'],[1.25,'أكبر']].map(([v,l])=>`<button class="btn${fz===v?' ok':''}" data-fz="${v}" aria-pressed="${fz===v}" style="font-size:${14*v}px">${l}</button>`).join('')}</div>
   <h3 class="bs-h">المظهر</h3><div class="th-opts pm-th" role="group">${[['','داكن'],['light','فاتح'],['auto','تلقائي']].map(([k,t])=>`<button class="th-o${(S.theme||'')===k?' on':''}" data-theme="${k}" aria-pressed="${(S.theme||'')===k}"><i class="th-sw th-${k||'dark'}"></i><b>${t}</b></button>`).join('')}</div>
   <h3 class="bs-h">اللغة</h3><div class="pm-langs" role="group">${LANGS.map(([c,,n])=>`<button class="lang notr${c===LANG?' on':''}" data-lang="${c}" aria-pressed="${c===LANG}" lang="${c}">${n}</button>`).join('')}</div>
   <button class="pm-all" data-go="profile"><span>كل الإعدادات</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`}
function pmOpen(){sheetOpen(pmHtml(),'pm-sh')}
/* after a change the menu stays open and shows the new choice */
function pmRefresh(){const o=document.getElementById('bsheet');if(!o||o.hidden||!o.classList.contains('pm-sh'))return;const b=o.querySelector('.bs');if(!b)return;
  o.dir=RTL()?'rtl':'ltr';b.innerHTML='<i class="bs-grab" data-bsx="1"></i>'+pmHtml();i18nApply(o)}
