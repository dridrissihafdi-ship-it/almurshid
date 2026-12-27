/* ================= simplified, picture-first interface ================= */
const SIMPLE=()=>true;
const NAV_SIMPLE=`<button data-nav="home" aria-label="اليوم"><svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="4.2"/><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg><span>اليوم</span></button>
 <button data-nav="tariq" aria-label="الطريق"><svg viewBox="0 0 24 24"><path class="f" d="M3 19l6-12 4 7 3-4 5 9z"/><path d="M3 19l6-12 4 7 3-4 5 9zM2 19h20"/></svg><span>الطريق</span></button>
 <button data-nav="me" aria-label="أنا"><svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="8.5" r="3.8"/><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c.8-4 3.8-6.3 7.5-6.3s6.7 2.3 7.5 6.3"/></svg><span>أنا</span></button>`;
function navSync(){const n=document.querySelector('nav.tabs .in');if(!n||n.dataset.mode==='s')return;n.dataset.mode='s';n.innerHTML=NAV_SIMPLE}
function tabS(s){if(s==='home'||s.startsWith('adh_')||['aamal','dhikr_run','quran','mushaf','hifz','tasmi','qa'].includes(s))return 'home';
  if(['me','profile','ruhi','notif','about','admin','week','install','muraqabat','sura','tahlil','mraqib','munajat'].includes(s))return 'me';return 'tariq'}

/* picture tiles */
const SMT={ramadan:'رمضان',bawwaba:'بوابة الحضور',tasbih:'التسبيح بعد الصلاة',subha:'السبحة',h_quran:'القرآن',h_ibadat:'عبادات',h_ruh:'التزكية',h_ilm:'العلم والصحبة',h_shurut:'جبل الشروط الأربعة',ahdaf:'جبل الأهداف الأربعة',mraqib:'مراقبات',munajat:'مناجاة',qiyama:'يوم القيامة',aqida:'العقيدة',fiqh:'الفقه',tawba:'التوبة',mujahada:'المجاهدة',hifz:'حفظ القرآن وتسميعه',tasmi:'التسميع',aamal:'أعمال اليوم',quran:'القرآن',khushu:'الخشوع',amrad:'أمراض القلب',qa:'سؤال وجواب',tazkiya:'مراحل التزكية',uyub:'اعرف عيوبك وعالجها',khalwa:'الخلوة والاعتكاف',method:'المنهج المحمدي',taammulat:'تأملات',majalis:'المجالس والدروس',ask:'اسأل المرشد',tools:'أدوات السالك',umrah:'العمرة',wudu:'الوضوء',salat:'الصلاة',sira:'السيرة النبوية'};

/* the Path's sections ("tabs"): each opens a page of picture tiles */
const HUBS={h_quran:['quran','hifz'],h_ibadat:['aamal','ramadan','wudu','salat','umrah','bawwaba','mraqib','munajat'],h_ruh:['tazkiya','uyub'],
 h_ilm:['method','aqida','fiqh','majalis','sira','qiyama','qa','ask'],h_shurut:['aqida','fiqh','tawba','mujahada']};
const IL_ALIAS={ramadan:'rm_qadr',bawwaba:'bw_bg',tasbih:'sla3',subha:'sla3',h_quran:'quran',h_ibadat:'salat',h_ruh:'tazkiya',h_ilm:'majalis',h_shurut:['c_aqida','m_climb'],ahdaf:['g4','m_mosque'],mraqib:'m_lamp',munajat:'m_heart',uyub:['uyub','amrad'],khalwa:['khalwa','taammulat'],nifaq:['nifaq','kadhib'],ghiba:'m_door',kadhib:'m_path',zann:'m_lamp',fudul:'m_tree',qiyama:'m_path',aqida:['c_aqida','m_tree'],fiqh:['c_fiqh','m_book'],tawba:'m_door',mujahada:'m_climb',hifz:'m_book',tasmi:'m_book'};
/* «عبادات» also holds the seeker's tools, «التزكية» what helps on the way */
const HUB_ROWS={h_ibadat:['أدوات العبادة',['quran','adh_sabah','adh_masa','dhikrp','subha','qibla','duas','v360']],h_ruh:['عون على الطريق',['fatur']]};
const viewHub=k=>()=>`<section>${smTiles(HUBS[k],HUBS[k].length%2?'odd':'')}${HUB_ROWS[k]?`<h3 class="sm-gh">${HUB_ROWS[k][0]}</h3>${toolsRows(HUB_ROWS[k][1])}`:''}</section>`;

const smGroup=(t,ids)=>`<h3 class="sm-gh">${t}</h3>${smTiles(ids,ids.length===3?'c3':'')}`;
const smTiles=(ids,cls)=>`<div class="sm-tiles ${cls||''}">${ids.map(id=>`<button class="sm-tile" data-go="${id}">${ilSvg(id)}<span>${SMT[id]}</span></button>`).join('')}</div>`;

