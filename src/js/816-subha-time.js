/* ---------- «سبحة الوقت»: the same face as the counting subha, but each dhikr has a time instead of a number.
   The adhkar sit at the top (a long press edits one: its words, its minutes, or deletes it; «+» adds one); the clock fills
   as the time passes, with a reset in its middle. A touch anywhere starts or pauses; when a dhikr's time is over the next one comes. */
let sbtT=null,sbtSt=-1;
function sbtS(){if(!S.sbt||!Array.isArray(S.sbt.list))S.sbt={list:sb().list.map(x=>({t:x.t,m:5})),cur:0,day:{},run:null};
  const T=S.sbt;if(!T.day)T.day={};if(!T.day[TODAY])T.day[TODAY]={};if(T.cur>=T.list.length)T.cur=0;return T}
const sbtDone=i=>(sbtS().day[TODAY][i]||0);
function sbtUsed(){const T=sbtS(),r=T.run;return sbtDone(T.cur)+(r&&!r.paused?(Date.now()-r.at)/1000:0)}
function sbtLeft(){const T=sbtS(),d=T.list[T.cur];return d?Math.max(0,d.m*60-sbtUsed()):0}
const sbtFmt=s=>{s=Math.ceil(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const sbtTot=()=>Math.round(Object.values(sbtS().day[TODAY]).reduce((a,b)=>a+b,0)/60);
function viewSubhaT(){const T=sbtS(),i=T.cur,d=T.list[i]||{t:'',m:5},r=T.run,left=sbtLeft(),full=d.m*60,done=left<=0,C=2*Math.PI*112,frac=Math.min(1,(full-left)/full),st=done?4:Math.min(2,Math.floor(frac*3)),zk=done?0:Math.round(((frac*3)%1)*33);sbtSt=st;
  const dust=Array.from({length:12},(_,q)=>`<i style="--x:${(q*37)%100}%;--d:${7+(q*5)%9}s;--s:${-(q*1.7).toFixed(1)}s;--z:${2+(q%3)*2}px"></i>`).join('');
  const chips=`<button class="sbt-add" data-sbtadd="1" aria-label="${esc(Tx('أضف ذكرًا'))}">+</button>`+T.list.map((x,q)=>`<button class="${q===i?'on':''} notr" dir="rtl" data-sbti="${q}">${esc(x.t)}<small dir="ltr">${Math.floor(sbtDone(q)/60)} / ${x.m} ${LANG==="ar"?"د":"min"}</small></button>`).join('');
  setTimeout(()=>{const on=document.querySelector('.sbt .sbx-chips .on');if(on)on.scrollIntoView({inline:'center',block:'nearest'})},0);
  const running=r&&!r.paused&&!done;
  return `<section class="tsb sbx sbt ph${st%3}${running?' run':''}${r&&r.paused?' paused':''}${done?' done':''}" id="sbt" data-sbttap="1">
   <div class="tsb-bg"><div class="tsb-kb"><img class="tsb-img" id="sbtImg" src="${tsbImg(st)}" alt="" style="transform:${tsbZoom(zk)}"></div><div class="tsb-dust">${dust}</div>${done?'<div class="tsb-glow"></div>':''}</div>
   <div class="tsb-top"><button class="tsb-x" data-sbtback="1" aria-label="رجوع">✕</button><span class="tsb-src"><span>المجموع اليوم</span> <b id="sbtTot" dir="ltr">${sbtTot()}</b> <span>دقيقة</span></span><button class="tsb-x" data-sbtmore="1" aria-label="${esc(Tx('المزيد'))}">⋯</button></div>
   <div class="sbx-chips">${chips}</div>
   <div class="sbt-run"><div class="sbt-ring"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="112" class="sbt-tr"/><circle id="sbtArc" cx="120" cy="120" r="112" class="sbt-ar" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${(C*(1-frac)).toFixed(1)}"/></svg>
     <div class="sbt-in"><h2 class="sbt-t notr" lang="ar" dir="rtl">${esc(d.t)}</h2><p class="sbt-tm" dir="ltr" id="sbtTm">${sbtFmt(left)}</p>
      <button class="sbx-rz sbt-rz" data-sbtreset="1" aria-label="${esc(Tx('إعادة هذا الذكر من البداية'))}"${sbtDone(i)||r?'':' disabled'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg></button></div></div>
    ${done?`<p class="sbx-done">${T.list.length>1?'<span>تمّ هذا الذكر</span> · <span>ننتقل إلى الذكر التالي</span>':'<span>تمّ هذا الذكر</span>'}</p>`:''}</div>
   <div class="tsb-sp"></div>
   <p class="tsb-hint">${done?'':running?'اذكر بلسانك وقلبك دون عدّ · المس الشاشة للإيقاف المؤقت':r&&r.paused?'متوقفة. المس الشاشة للمتابعة':'المس الشاشة للبدء · اضغط مطولًا على الذكر لتعديله'}</p>
  </section>`}
/* the clock moves every quarter second; at the end: a bell, the minutes are kept, and the next dhikr after a moment */
function sbtTick(){const T=sbtS(),r=T.run;if(!r||r.paused||screen!=='subhat'){clearInterval(sbtT);sbtT=null;return}
  const left=sbtLeft(),d=T.list[T.cur],el=document.getElementById('sbtTm'),arc=document.getElementById('sbtArc');
  if(el)el.textContent=sbtFmt(left);if(arc&&d){const C=2*Math.PI*112;arc.style.strokeDashoffset=(C*(left/(d.m*60))).toFixed(1)}
  if(d&&left>0){const f=1-left/(d.m*60),st=Math.min(2,Math.floor(f*3));if(st!==sbtSt){render();return}const im=document.getElementById('sbtImg');if(im)im.style.transform=tsbZoom(Math.round(((f*3)%1)*33))}
  if(left<=0){sbtPause();T.run=null;const L=dayLog();L.sbt=(L.sbt||0)+(d?d.m:0);save();
    try{sndPlay('step',()=>bell([784,988],.28,1.4,.35))}catch(e){}try{navigator.vibrate&&navigator.vibrate([90,50,90])}catch(e){}try{keepAwake(false)}catch(e){}render();
    const i0=T.cur;if(T.list.length>1)setTimeout(()=>{if(screen==='subhat'&&T.cur===i0&&!T.run){T.cur=(i0+1)%T.list.length;save();render()}},2200)}}
function sbtPause(){const T=sbtS(),r=T.run;if(!r||r.paused)return;T.day[TODAY][T.cur]=Math.min((T.list[T.cur]||{m:0}).m*60,sbtDone(T.cur)+(Date.now()-r.at)/1000);r.paused=true;clearInterval(sbtT);sbtT=null;save()}
function sbtPlay(){const T=sbtS();if(sbtLeft()<=0)return;T.run={at:Date.now(),paused:false};save();try{keepAwake(true)}catch(e){}clearInterval(sbtT);sbtT=setInterval(sbtTick,250)}
function sbtHalt(){sbtPause();sbtS().run=null;save();try{keepAwake(false)}catch(e){}}
function sbtEdit(i){const T=sbtS(),add=i==null,d=add?{t:'',m:5}:T.list[i];
  sheetOpen(`<div class="bs-top"><h2>${add?'أضف ذكرًا':'تعديل الذكر'}</h2></div><div class="sbt-ed">
   <label for="sbtX">الذكر</label><input type="text" id="sbtX" dir="rtl" value="${esc(d.t)}" placeholder="مثال: سبحان الله وبحمده">
   <label>المدة بالدقائق</label><div class="sbt-mm"><button class="btn" data-sbtmm="-1" aria-label="ناقص دقيقة">−</button><b id="sbtM" dir="ltr">${d.m}</b><button class="btn" data-sbtmm="1" aria-label="زائد دقيقة">+</button></div>
   <div class="btns"><button class="btn ok" data-sbtsave="${add?'n':i}">${add?'أضف':'حفظ'}</button>${add?'':`<button class="btn" data-sbtrz="${i}"${sbtDone(i)?'':' disabled'}>إعادة من البداية</button><button class="btn dl-del" data-sbtdel="${i}"${T.list.length>1?'':' disabled'}>حذف</button>`}</div></div>`);
  if(add)setTimeout(()=>{const x=document.getElementById('sbtX');if(x)x.focus()},250)}
/* a long press on a dhikr opens its editing (lpOn is in the counting subha) */
lpOn('.sbt [data-sbti]',c=>{sbtHalt();render();sbtEdit(+c.dataset.sbti)});
/* «⋯»: the same small menu as the counting subha */
function sbtMore(){const r=(a,t)=>`<button class="h2-row" ${a}><span class="tx">${t}</span></button>`;
  sheetOpen(`<div class="bs-top"><h2>سبحة الوقت</h2><button class="qa-ed" data-bsx="1">إغلاق</button></div><div class="box h2-more">${r('data-sbtm="add"','أضف ذكرًا')}${r('data-sbtm="ed"','تعديل هذا الذكر')}${r('data-sbtm="rz"','إعادة هذا الذكر من البداية')}${r('data-sbtm="zero"','ابدأ كل الأذكار من البداية')}${sbtS().bak?r('data-sbtm="bak"','استرجع أذكاري السابقة'):''}</div><p class="meta" style="margin:10px 4px 0">المس الشاشة للبدء أو الإيقاف المؤقت. اضغط مطولًا على أي ذكر لتعديل نصه أو مدته أو حذفه. عند انتهاء الوقت يصدر تنبيه وتنتقل إلى الذكر التالي.</p>`)}
function sbChoose(){sheetOpen(`<div class="bs-top"><h2>السبحة</h2></div><div class="sbc">
  <button class="sbc-o" data-go="subha" data-bsx="1"><b>سبحة بالعدّاد</b><small>تعدّ كل ذكر بلمسة حتى تبلغ عدده</small></button>
  <button class="sbc-o" data-sbtopen="1" data-bsx="1"><b>سبحة الوقت</b><small>تذكر كل ذكر مدة تختارها، دون عدّ</small></button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sbchoose],[data-sbtopen],[data-sbti],[data-sbtadd],[data-sbtmore],[data-sbtm],[data-sbtreset],[data-sbtback],[data-sbtmm],[data-sbtsave],[data-sbtdel],[data-sbtrz],[data-sbttap]');if(!b)return;const d=b.dataset;
  if(d.sbchoose){e.preventDefault();e.stopPropagation();sbChoose();return}
  if(d.sbtopen){e.preventDefault();go('subhat');return}
  e.stopPropagation();const T=sbtS();
  if(d.sbti!==undefined){sbtHalt();T.cur=+d.sbti;save();render();return}
  if(d.sbtadd){sbtHalt();render();sbtEdit(null);return}
  if(d.sbtmore){sbtPause();render();sbtMore();return}
  if(d.sbtm){const a=d.sbtm;sheetClose();sbtHalt();
    if(a==='add')setTimeout(()=>sbtEdit(null),260);else if(a==='ed')setTimeout(()=>sbtEdit(T.cur),260);else if(a==='rz')T.day[TODAY][T.cur]=0;else if(a==='zero'){T.day[TODAY]={};T.cur=0}else if(a==='bak'&&T.bak){T.list=T.bak;delete T.bak;T.cur=0;T.day[TODAY]={}}save();render();return}
  if(d.sbtreset){sbtHalt();T.day[TODAY][T.cur]=0;save();render();return}
  if(d.sbtback){sbtHalt();go('tools');return}
  if(d.sbtmm){const m=document.getElementById('sbtM');if(m)m.textContent=Math.max(1,Math.min(120,(+m.textContent||5)+(+d.sbtmm)));return}
  if(d.sbtsave){const t=((document.getElementById('sbtX')||{}).value||'').trim(),m=+((document.getElementById('sbtM')||{}).textContent)||5;if(!t)return;
    if(d.sbtsave==='n'){T.list.push({t,m});T.cur=T.list.length-1}else{const x=T.list[+d.sbtsave];x.t=t;x.m=m;const D=T.day[TODAY];if(D[+d.sbtsave]>m*60)D[+d.sbtsave]=m*60}save();sheetClose();render();return}
  if(d.sbtrz!==undefined){T.day[TODAY][+d.sbtrz]=0;save();sheetClose();render();return}
  if(d.sbtdel!==undefined){const k=+d.sbtdel;if(T.list.length<2)return;T.list.splice(k,1);const D=T.day[TODAY],N={};Object.keys(D).forEach(j=>{j=+j;if(j<k)N[j]=D[j];else if(j>k)N[j-1]=D[j]});T.day[TODAY]=N;if(T.cur>k||T.cur>=T.list.length)T.cur=Math.max(0,Math.min(T.cur-(T.cur>k?1:0),T.list.length-1));save();sheetClose();render();return}
  if(d.sbttap&&!e.target.closest('button,.sbx-chips')){if(sbtLeft()<=0)return;if(T.run&&!T.run.paused)sbtPause();else sbtPlay();render()}},true);
VIEWS.subhat=()=>{const T=sbtS();if(T.run&&!T.run.paused&&!sbtT)sbtT=setInterval(sbtTick,250);return viewSubhaT()};
