/* ---------- Ramadan, the finishing touches: the moon of the month, the deeds by time of day, «now in Ramadan»,
   the progress ring, the last-ten welcome, full-screen meditations (with recordings when they exist), the month's report
   (saved as a picture), the admin's start of Ramadan, the evening reckoning, and the subha given back after Eid. */
const rmNowMin=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
const rmPt=()=>{try{return ptDay()}catch(e){return null}};
/* the moon over the hero: its phase follows the day of the month (a thin crescent before it begins) */
function rmMoon(p){p=((p%1)+1)%1;const rx=Math.abs(26*Math.cos(2*Math.PI*p)).toFixed(2),wax=p<.5,o=wax?1:0,t=wax?(p<.25?0:1):(p<.75?0:1);
  return `<svg class="rm-moon" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" class="rm-mn-d"/><path d="M30 4A26 26 0 0 ${o} 30 56A${rx} 26 0 0 ${t} 30 4Z" class="rm-mn-l"/></svg>`}
const rmRing=(d,t)=>{const C=2*Math.PI*15,f=t?d/t:0;return `<span class="rm-ring" role="img" aria-label="${d}/${t}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="rm-rg-t"/><circle cx="18" cy="18" r="15" class="rm-rg-a" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${(C*(1-f)).toFixed(1)}"/></svg><b dir="ltr">${d}</b></span>`};
const rmFold=(t,lead,more,im)=>rmBox(t,lead+`<details class="rm-more"><summary>${lead?'اقرأ المزيد':'اقرأ'}</summary>${more}</details>`,im);
/* a recording for a meditation, in the app's language, if one was added under media/rm/<language>/ */
function rmAud(id){const u=`media/rm/${LANG}/${id}.mp3`;return typeof MEDIA_ALL!=='undefined'&&MEDIA_ALL.includes(u)?u:''}
/* ===== the daily deeds by time of day: the group of this hour is open, the others folded ===== */
const RM_GRP=[['all','طوال اليوم',['r_bad','r_sadaqa']],['sub','الصباح',['r_tawba','r_adhkar','r_salat300','r_quran']],['dhr','بعد الظهر',['r_tasbih','r_munajat']],['ln','المساء والليل',['r_tarawih','r_usra','r_tahajjud','r_tahd']]];
const rmGSt={};
function rmGrpNow(){const pt=rmPt(),h=rmNowMin();if(!pt)return h<12?'sub':h<17?'dhr':'ln';return h>=pt.fajr&&h<pt.dhuhr?'sub':h>=pt.dhuhr&&h<pt.maghrib?'dhr':'ln'}
function rmDayGroups(L){const g=rmGrpNow();return RM_GRP.map(([k,t,ids])=>{const its=RM_DAY.filter(x=>ids.includes(x.id)),dn=its.filter(x=>L.awrad.includes(x.id)).length,op=rmGSt[k]!=null?rmGSt[k]:k===g;
  return k==='all'?`<h4 class="rm-h4">${t}</h4>${wirdList(its,L)}`:`<details class="rm-grp" data-g="${k}"${op?' open':''}><summary><b>${t}</b>${k===g?'<em>الآن</em>':''}<span class="rm-gc${dn===its.length?' ok':''}" dir="ltr">${dn}/${its.length}</span></summary>${wirdList(its,L)}</details>`}).join('')}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('rm-grp'))rmGSt[d.dataset.g]=d.open},true);
/* ===== «now in Ramadan»: the one thing that matters at this hour ===== */
function rmNowCard(){const {inR,n}=rmNow();if(!inR&&!rmS().pv)return '';const pt=rmPt();if(!pt)return '';const h=rmNowMin(),odd=n>=20&&RM_ODD.includes(n+1);
  let t,b,btn='';
  if(h<pt.fajr){t='وقت السحر';b='قم للتهجد: 8 ركعات على الأقل، ثم أذكار التهجد. وتسحّر قبل الفجر، فإن في السحور بركة.';btn='<button class="btn small ok" data-rmtq="1">أذكار التهجد</button>'}
  else if(h<pt.sunrise+.4){t='بعد الفجر';b='أذكار الصباح، والصلاة على النبي ﷺ 300 مرة، ثم وردك من القرآن.';btn='<button class="btn small ok" data-adhkar="sabah">أذكار الصباح</button>'}
  else if(h<pt.dhuhr){t='وقت العمل';b='اذكر الله في بداية كل عمل ونهايته، واستحضر: الله شاهدي، الله سامعي، الله معي.'}
  else if(h<pt.asr){t='بعد الظهر';b='صلاة التسبيح، ثم 15 دقيقة مناجاة تخلو فيها بربك.'}
  else if(h<pt.maghrib-.5){t='قبل المغرب';b='اجلس مع أسرتك 20 دقيقة، وأكثر من الاستغفار والصلاة على النبي ﷺ.'}
  else if(h<pt.maghrib){t='دقائق على الإفطار';b='للصائم عند فطره دعوة لا تُردّ، فادعُ الله الآن لنفسك ولأهلك وللمسلمين.'}
  else if(h<pt.isha){t='تقبّل الله صيامك';b='أفطر على تمر أو ماء، ثم صلِّ المغرب، واستعد للعشاء والتراويح.'}
  else if(odd){t=`<span>الليلة ليلة</span> <span dir="ltr">${n+1}</span>`;b='تحرَّ ليلة القدر: صلواتها وتسبيحاتها وأذكارها في برنامج العشر.';btn='<button class="btn small ok" data-rmat="ten">برنامج العشر</button>'}
  else{t='صلاة التراويح';b='صلِّ التراويح بإخلاص وانشراح، ثم نم مبكرًا لتقوم السحر.'}
  return `<div class="rm-now"><span class="rm-now-k">الآن في رمضان</span><b>${t}</b><p>${b}</p>${btn}</div>`}
/* ===== the evening reckoning: today's question, and the level recorded in the same place ===== */
function rmRecRow(){const {inR}=rmNow(),td=(rmS().lvh||{})[TODAY],lv=inR?td:rmLvl();
  return `<div class="rm-rec">${RM_LV.map((x,i)=>`<button class="${lv===i?'on':''}" data-rmrec="${i}" title="${esc(Tx(x[0]))}" aria-label="${esc(Tx(x[0]))}" dir="ltr">${i+1}</button>`).join('')}</div>${td!=null?`<p class="meta"><span>اليوم:</span> <b>${RM_LV[td][0]}</b></p>`:''}`}
function rmEveBox(){const {inR,n}=rmNow();if(!inR&&!rmS().pv)return '';const sg=inR?rmStage(n):0;
  return rmBox('محاسبة المساء في رمضان',`<p class="rm-mq"><b>${RM_PR[sg][1]}</b></p><p class="meta">سجّل المستوى الذي عشته اليوم من الصوم الروحي، فيتغير قلبك في «الصوم الروحي»:</p>${rmRecRow()}`,'')}
{const v0=VIEWS.muhasaba;if(v0)VIEWS.muhasaba=()=>{let x='';try{if(rmNow().inR)x=rmEveBox()}catch(e){}return x+v0()}}
/* ===== the last ten: a welcome shown once, from the evening of the 20th ===== */
function rmTenWelcome(){const {R,inR,n}=rmNow();if(!inR||!R)return '';const pt=rmPt(),eve=n>=21||(n===20&&pt&&rmNowMin()>=pt.maghrib);if(!eve||rmS().tenSeen===R.s)return '';
  return `<div class="rm-tw" role="dialog" aria-modal="true"><div class="rm-tw-in"><img src="il/rm_ten.webp" alt=""><h2>دخلت العشر الأواخر</h2><p>«يا عباد الله، انغمسوا في التوبة خلال العشر الأواخر، والشهر يشارف على نهايته»</p><small>سيدنا الغوث عبد العزيز الدباغ، بتصرف</small><div class="btns"><button class="btn ok" data-rmtenok="1">ابدأ برنامجي</button><button class="btn" data-rmtenx="1">لاحقًا</button></div></div></div>`}
/* ===== full-screen meditation: one step at a time over its picture, by swipe or arrows, with its recording if there is one ===== */
const RM_QA=['«الله، الله، الله»، 20 دقيقة: بكل الجسد والقلب والعقل. تخيّل أنك في حضرته، وسل نفسك: كيف سألقاه؟ أبقلب فارغ أم مملوء بمحبته؟ ثم تخيّل نور اسمه يدخل قلبك وروحك ويهيمن على كل أعضائك.','«اللهم إنك عفو تحب العفو فاعفُ عني»، 20 دقيقة: هو الدعاء الذي علّمه النبي ﷺ لأمنا عائشة رضي الله عنها حين سألته ماذا تقول إن علمت ليلة القدر. تخيّل أنك ساجد في حضرة الله، تستجدي عفوه عن كل تقصير ونقص، وانوِ ألّا تنظر إلى الوراء.','المناجاة، 10 دقائق: اعترف بعيوبك في حضرة الله، واستجدِ حلولًا لمشكلاتك وللمعاصي التي تعرض لك، وللعقبات في طريق وصولك إليه.'];
let rmFsI=-1,rmFsK=0,rmFsA=null,rmFsX=null;
function rmFsData(i){if(i<3){const [t,im,st,end]=RM_TAAM[i];return{t,im,st:end?st.concat([end]):st,aud:'taam'+(i+1)}}return{t:'أذكار ليلة القدر',im:RM_IM.qadr,st:RM_QA,aud:'qadr'}}
function rmFsOpen(i){rmFsI=i;rmFsK=0;try{keepAwake(true)}catch(e){}rmFsDraw()}
function rmFsClose(){const el=document.getElementById('rmFs');if(el)el.remove();if(rmFsA){try{rmFsA.pause()}catch(e){}rmFsA=null}rmFsI=-1;try{keepAwake(false)}catch(e){}}
function rmFsDraw(){const D=rmFsData(rmFsI),n=D.st.length,k=rmFsK,au=rmAud(D.aud),rtl=LANG==='ar'||LANG==='ur';let el=document.getElementById('rmFs');
  if(!el){el=document.createElement('div');el.id='rmFs';el.className='rm-fs';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
  el.dir=rtl?'rtl':'ltr';el.lang=LANG;
  el.innerHTML=`<img class="rm-fs-bg" src="il/${D.im}.webp" alt=""><div class="rm-fs-sh"></div>
   <div class="rm-fs-top"><button class="rm-fs-x" data-rmfsx="1" aria-label="${esc(Tx('إغلاق'))}">✕</button><b>${esc(Tx(D.t))}</b>${au?`<button class="rm-fs-au" data-rmfsau="1" aria-label="${esc(Tx('استمع'))}">${rmFsA&&!rmFsA.paused?'❚❚':'▶'}</button>`:'<span class="rm-fs-sp"></span>'}</div>
   <div class="rm-fs-c"><span class="rm-fs-n" dir="ltr">${k+1} / ${n}</span><p>${esc(Tx(D.st[k]))}</p></div>
   <div class="rm-fs-b"><button data-rmfsg="-1"${k?'':' disabled'} aria-label="${esc(Tx('السابق'))}">${rtl?'›':'‹'}</button><div class="rm-fs-d">${D.st.map((_,j)=>`<i class="${j===k?'on':''}"></i>`).join('')}</div><button data-rmfsg="1" aria-label="${esc(Tx(k===n-1?'إنهاء':'التالي'))}">${k===n-1?'✓':rtl?'‹':'›'}</button></div>`}
function rmFsGo(d){const n=rmFsData(rmFsI).st.length;if(rmFsK+d>=n){rmFsClose();return}rmFsK=Math.max(0,rmFsK+d);rmFsDraw()}
document.addEventListener('pointerdown',e=>{if(e.target.closest('#rmFs')&&!e.target.closest('button'))rmFsX=e.clientX},true);
document.addEventListener('pointerup',e=>{if(rmFsX==null)return;const dx=e.clientX-rmFsX;rmFsX=null;if(Math.abs(dx)<50||rmFsI<0)return;const rtl=LANG==='ar'||LANG==='ur';rmFsGo((dx>0)===rtl?1:-1)},true);
document.addEventListener('keydown',e=>{if(rmFsI<0)return;if(e.key==='Escape')rmFsClose();else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const rtl=LANG==='ar'||LANG==='ur';rmFsGo((e.key==='ArrowLeft')===rtl?1:-1)}});
/* ===== the month's report: each deed's days, the heart from day to day, the nights revived; saved as a picture ===== */
function rmRepData(R){if(!R)return null;const end=TODAY<R.e?TODAY:R.e,D=rmDiff(R.s,end)+1;if(D<1)return null;
  const day=i=>(S.log[addDays(R.s,i)]||{}).awrad||[];
  const deeds=RM_DAY.map(x=>{let c=0;for(let i=0;i<D;i++)if(day(i).includes(x.id))c++;return [x.t,c]});
  const H=rmS().lvh||{},lv=[];for(let i=0;i<D;i++){const v=H[addDays(R.s,i)];lv.push(v==null?null:v)}
  let nights=0;for(let i=20;i<D;i++)if(day(i).some(a=>/^rt_/.test(a)||a==='r_tahajjud'))nights++;
  if(!deeds.some(x=>x[1])&&!lv.some(v=>v!=null))return null;
  return {R,D,deeds,lv,nights,ten:Math.max(0,Math.min(10,D-20)),y:rmHj(rmD(R.s)).y,done:TODAY>R.e}}
function rmLvChart(lv){const W=300,H=90,bw=Math.max(3,Math.floor(W/Math.max(lv.length,1))-2);
  return `<svg class="rm-lvc" viewBox="0 0 ${W} ${H+14}" aria-hidden="true">${[2,4,6,8].map(v=>`<line x1="0" x2="${W}" y1="${(H-v/8*H).toFixed(1)}" y2="${(H-v/8*H).toFixed(1)}"/>`).join('')}${lv.map((v,i)=>{const x=i*(bw+2),h=v==null?2:Math.max(4,(v+1)/8*H);return `<rect x="${x}" y="${(H-h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="1.5" class="${v==null?'nil':v>=6?'hi':''}"/>`}).join('')}<text x="0" y="${H+12}">1</text><text x="${W}" y="${H+12}" text-anchor="end">${lv.length}</text></svg>`}
function rmReport(R){const X=rmRepData(R);if(!X)return '';
  return rmBox(X.done?'تقرير رمضان':'تقرير رمضان حتى الآن',`<p class="meta"><span>رمضان</span> <span dir="ltr">${X.y}</span> · <span dir="ltr">${X.D}</span> <span>${rmDays(X.D)}</span></p>
   <ul class="rm-rep">${X.deeds.map(([t,c])=>`<li><span>${t}</span><span class="rm-rb"><i style="width:${(c/X.D*100).toFixed(0)}%"></i></span><b dir="ltr">${c}/${X.D}</b></li>`).join('')}</ul>
   <h4 class="rm-h4">قلبك يومًا بعد يوم</h4>${rmLvChart(X.lv)}
   ${X.ten?`<p><span>الليالي التي أحييتها في العشر:</span> <b dir="ltr">${X.nights}/${X.ten}</b></p>`:''}
   <button class="btn small ok" data-rmshot="1">احفظه صورة</button>`,RM_IM.after)}
function rmEidReport(){const P=rmPrev();if(!P)return '';const d=rmDiff(P.e,TODAY);if(d<1||d>3)return '';return `<div class="box pad rm-eid"><b>عيد مبارك</b><p>تقبّل الله منا ومنكم.</p></div>`+rmReport(P)}
async function rmShot(){const {R:R0,inR}=rmNow(),X=rmRepData(inR?R0:rmPrev());if(!X)return;const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),rtl=LANG==='ar'||LANG==='ur',F=getComputedStyle(document.body).fontFamily,X0=rtl?W-70:70,X1=rtl?70:W-70,al=rtl?'right':'left',ar=rtl?'left':'right';
  g.direction=rtl?'rtl':'ltr';const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1c1430');gr.addColorStop(1,'#33240f');g.fillStyle=gr;g.fillRect(0,0,W,H);
  try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='il/rm_qadr.webp'});g.globalAlpha=.6;g.drawImage(im,0,0,W,W*.625);g.globalAlpha=1;const f=g.createLinearGradient(0,220,0,W*.625);f.addColorStop(0,'rgba(28,20,48,0)');f.addColorStop(1,'#1f1631');g.fillStyle=f;g.fillRect(0,220,W,W*.625-220)}catch(e){}
  g.textAlign=al;g.fillStyle='#F6DFA0';g.font=`700 66px ${F}`;g.fillText(Tx(X.done?'تقرير رمضان':'تقرير رمضان حتى الآن'),X0,130);
  g.font=`400 34px ${F}`;g.fillStyle='#fff';g.fillText(`${Tx('رمضان')} ${X.y} · ${X.D} ${Tx(rmDays(X.D))}`,X0,185);
  let y=300;g.font=`600 30px ${F}`;g.fillStyle='#F6DFA0';g.fillText(Tx('قلبك يومًا بعد يوم'),X0,y);y+=24;const cw=W-140,bw=Math.max(6,Math.floor(cw/Math.max(X.lv.length,1))-4);
  X.lv.forEach((v,i)=>{const h=v==null?4:(v+1)/8*150,x=rtl?W-70-(i+1)*(bw+4):70+i*(bw+4);g.fillStyle=v==null?'rgba(255,255,255,.18)':v>=6?'#F6DFA0':'rgba(232,194,90,.7)';g.fillRect(x,y+150-h,bw,h)});
  y+=210;if(X.ten){g.font=`600 32px ${F}`;g.fillStyle='#fff';g.textAlign=al;g.fillText(Tx('الليالي التي أحييتها في العشر:'),X0,y);g.textAlign=ar;g.fillStyle='#F6DFA0';g.fillText(`${X.nights}/${X.ten}`,X1,y);y+=60}
  g.font=`500 28px ${F}`;X.deeds.forEach(([t,c])=>{g.fillStyle='#fff';g.textAlign=al;g.fillText(Tx(t),X0,y);g.textAlign=ar;g.fillStyle='#F6DFA0';g.fillText(`${c}/${X.D}`,X1,y);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(70,y+12,W-140,8);const w=(W-140)*c/X.D;g.fillStyle='#E8C25A';g.fillRect(rtl?W-70-w:70,y+12,w,8);y+=56});
  g.textAlign='center';g.fillStyle='rgba(255,255,255,.55)';g.font=`400 26px ${F}`;g.fillText('almurshidapp.com',W/2,H-36);
  cv.toBlob(async b=>{if(!b)return;const f=new File([b],'ramadan-report.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ramadan-report.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png')}
/* ===== the admin fixes the start of Ramadan for everyone ===== */
function rmAdminBlock(){const A=(CONTENT&&CONTENT.rm)||{};return `<p class="meta">حدّد بداية رمضان في بلدك مرة واحدة، فتصل إلى كل السالكين، وتتبعها أيام الشهر وتذكيراته. ويمكن تحديد آخر يوم عند ثبوت العيد. إن لم تحدّدها، يُعتمد تقويم أم القرى مع اختيار كل سالك.</p>
  <div class="rm-adm"><label><span>أول يوم من رمضان</span><input type="date" id="rmAdS" value="${esc(A.s||'')}"></label><label><span>آخر يوم من رمضان (اختياري)</span><input type="date" id="rmAdE" value="${esc(A.e||'')}"></label></div>
  <div class="btns"><button class="btn ok" data-rmadm="1">حفظ</button>${A.s?'<button class="btn" data-rmadmx="1">حذف التحديد</button>':''}</div>`}
/* ===== the subha's own adhkar come back after Eid ===== */
function rmBakCheck(){const T=S.sbt;if(T&&T.bak&&T.bakTil&&TODAY>T.bakTil){T.list=T.bak;delete T.bak;delete T.bakTil;T.cur=0;T.run=null;if(T.day)T.day[TODAY]={};save()}}
{const v0=VIEWS.subhat;if(v0)VIEWS.subhat=()=>{rmBakCheck();return v0()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rmfs],[data-rmfsx],[data-rmfsg],[data-rmfsau],[data-rmtenok],[data-rmtenx],[data-rmshot],[data-rmadm],[data-rmadmx]');if(!b)return;const d=b.dataset;e.stopPropagation();e.preventDefault();const r=rmS();
  if(d.rmfs!==undefined){rmFsOpen(+d.rmfs);return}
  if(d.rmfsx){rmFsClose();return}
  if(d.rmfsg){rmFsGo(+d.rmfsg);return}
  if(d.rmfsau){const u=rmAud(rmFsData(rmFsI).aud);if(!u)return;if(!rmFsA){rmFsA=new Audio(u);rmFsA.onended=()=>rmFsDraw()}if(rmFsA.paused){const p=rmFsA.play();if(p&&p.catch)p.catch(()=>{})}else rmFsA.pause();setTimeout(rmFsDraw,60);return}
  if(d.rmtenok||d.rmtenx){const {R}=rmNow();if(R)r.tenSeen=R.s;if(d.rmtenok){S.gTab=S.gTab||{};S.gTab.rmA='ten'}save();render();try{SCR().scrollTo(0,0)}catch(x){}return}
  if(d.rmshot){rmShot();return}
  if(d.rmadm){const s_=(document.getElementById('rmAdS')||{}).value||'',e_=(document.getElementById('rmAdE')||{}).value||'';if(!/^\d{4}-\d\d-\d\d$/.test(s_))return;adminSave({rm:{s:s_,e:e_||null}},'حُفظت بداية رمضان، وستصل إلى كل السالكين.').then(()=>{try{pushSync()}catch(x){}render()});return}
  if(d.rmadmx){adminSave({rm:null},'حُذف تحديد بداية رمضان.').then(()=>render());return}},true);
