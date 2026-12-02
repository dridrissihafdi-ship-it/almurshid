/* ---------- «سبحة الوقت»: one dhikr, repeated freely for a time the seeker chooses (the same adhkar as the counting subha).
   Tapping «السبحة» in the tools asks which one: the counting subha or the timed one. */
const SBT_MIN=[3,5,10,15,20,30];
let sbtT=null;
function sbtS(){if(!S.sbt)S.sbt={i:0,min:5,run:null};const B=sb();if(S.sbt.i>=B.list.length)S.sbt.i=0;return S.sbt}
function sbtLeft(){const T=sbtS(),r=T.run;if(!r)return T.min*60;const used=(r.acc||0)+(r.paused?0:(Date.now()-r.at)/1000);return Math.max(0,r.min*60-used)}
const sbtFmt=s=>{s=Math.ceil(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function viewSubhaT(){const T=sbtS(),B=sb(),d=B.list[T.i]||{t:''},r=T.run,left=sbtLeft(),done=r&&left<=0;
  const C=2*Math.PI*112,frac=r?1-left/(r.min*60):0;
  const head=`<div class="tsb-top"><button class="tsb-x" data-sbtback="1" aria-label="رجوع">✕</button><span class="tsb-src">سبحة الوقت</span><span class="tsb-x" style="visibility:hidden"></span></div>`;
  const bg=`<div class="tsb-bg"><div class="tsb-kb"><img class="tsb-img" src="${done?tsbImg(4):'il/rh10.webp'}" alt="" style="transform:scale(1.06)"></div>${done?'<div class="tsb-glow"></div>':''}</div>`;
  if(!r)return `<section class="tsb sbx sbt" id="sbt">${bg}${head}
    <div class="sbt-set"><p class="sbt-l">اختر الذكر</p><div class="sbt-ch">${B.list.map((x,q)=>`<button class="${q===T.i?'on':''} notr" dir="rtl" lang="ar" data-sbti="${q}">${esc(x.t)}</button>`).join('')}</div>
     <p class="sbt-l">المدة</p><div class="sbt-ch sbt-m">${SBT_MIN.map(m=>`<button class="${m===T.min?'on':''}" data-sbtm="${m}"><b dir="ltr">${m}</b> <span>دقائق</span></button>`).join('')}</div>
     <button class="btn ok big sbt-go" data-sbtgo="1">ابدأ</button>
     <p class="sbt-n">اذكر «<span class="notr" lang="ar">${esc(d.t)}</span>» بلسانك وقلبك دون عدّ، حتى ينتهي الوقت.</p></div></section>`;
  return `<section class="tsb sbx sbt run${r.paused?' paused':''}${done?' done':''}" id="sbt" data-sbttap="1">${bg}${head}
   <div class="sbt-run"><div class="sbt-ring"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="112" class="sbt-tr"/><circle id="sbtArc" cx="120" cy="120" r="112" class="sbt-ar" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${(C*(1-frac)).toFixed(1)}"/></svg>
     <h2 class="sbt-t notr" lang="ar" dir="rtl">${esc(d.t)}</h2></div>
    <p class="sbt-tm" dir="ltr" id="sbtTm">${done?'0:00':sbtFmt(left)}</p>
    ${done?`<p class="sbt-done"><span>تمّ</span> · <span dir="ltr">${r.min}</span> <span>دقائق من الذكر</span></p><div class="btns"><button class="btn ok" data-sbtagain="1">مرة أخرى</button><button class="btn" data-sbtend="1">تمّ</button></div>`
      :`<p class="tsb-hint">${r.paused?'متوقفة. المس الشاشة للمتابعة':'المس الشاشة للإيقاف المؤقت'}</p><div class="btns"><button class="btn" data-sbtend="1">إنهاء</button></div>`}</div></section>`}
function sbtTick(){const T=sbtS(),r=T.run;if(!r||screen!=='subhat'){clearInterval(sbtT);sbtT=null;return}
  const left=sbtLeft(),el=document.getElementById('sbtTm'),arc=document.getElementById('sbtArc');
  if(el)el.textContent=sbtFmt(left);if(arc){const C=2*Math.PI*112;arc.style.strokeDashoffset=(C*(left/(r.min*60))).toFixed(1)}
  if(left<=0&&!r.fin){r.fin=1;clearInterval(sbtT);sbtT=null;const L=dayLog();L.sbt=(L.sbt||0)+r.min;save();
    try{sndPlay('step',()=>bell([784,988],.28,1.4,.35))}catch(e){}try{navigator.vibrate&&navigator.vibrate([90,50,90])}catch(e){}try{keepAwake(false)}catch(e){}render()}}
function sbtStart(){const T=sbtS();T.run={min:T.min,at:Date.now(),acc:0,paused:false};save();try{keepAwake(true)}catch(e){}clearInterval(sbtT);sbtT=setInterval(sbtTick,250);render()}
function sbtStop(){const T=sbtS();T.run=null;save();clearInterval(sbtT);sbtT=null;try{keepAwake(false)}catch(e){}}
function sbChoose(){sheetOpen(`<div class="bs-top"><h2>السبحة</h2></div><div class="sbc">
  <button class="sbc-o" data-go="subha" data-bsx="1"><b>سبحة بالعدّاد</b><small>تعدّ كل ذكر بلمسة حتى تبلغ عدده</small></button>
  <button class="sbc-o" data-sbtopen="1" data-bsx="1"><b>سبحة الوقت</b><small>تذكر ذكرًا واحدًا مدة تختارها، دون عدّ</small></button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sbchoose],[data-sbtopen],[data-sbti],[data-sbtm],[data-sbtgo],[data-sbtend],[data-sbtagain],[data-sbtback],[data-sbttap]');if(!b)return;const d=b.dataset;
  if(d.sbchoose){e.preventDefault();e.stopPropagation();sbChoose();return}
  if(d.sbtopen){e.preventDefault();go('subhat');return}
  e.stopPropagation();const T=sbtS();
  if(d.sbti!==undefined){T.i=+d.sbti;save();render();return}
  if(d.sbtm){T.min=+d.sbtm;save();render();return}
  if(d.sbtgo||d.sbtagain){sbtStart();return}
  if(d.sbtend){sbtStop();render();return}
  if(d.sbtback){sbtStop();go('tools');return}
  if(d.sbttap&&T.run&&!T.run.fin&&!e.target.closest('button')){const r=T.run;if(r.paused){r.at=Date.now();r.paused=false;sbtT=sbtT||setInterval(sbtTick,250)}else{r.acc=(r.acc||0)+(Date.now()-r.at)/1000;r.paused=true}save();render()}},true);
VIEWS.subhat=()=>{const T=sbtS();if(T.run&&!T.run.fin&&!sbtT&&!T.run.paused)sbtT=setInterval(sbtTick,250);return viewSubhaT()};
