/* ---------- the guided muraqaba: the narrator's voice (mrq/a–h), the Sheikh's own salat ibrahimiyya (adhkar/open),
   and five stations where the voice waits until the seeker touches the screen. Full screen, eyes closed, screen kept awake. ---------- */
const MRQ_SEQ=[{a:'mrq/a.mp3',l:'الافتتاح'},{a:'adhkar/open.mp3',l:'الصلاة الإبراهيمية',s:'بصوت الشيخ أحمد الدباغ',r:3},
 {a:'mrq/b.mp3',l:'النور'},{tap:1,l:'سبعة ذنوب كبيرة'},{a:'mrq/c.mp3',l:'سبع نعم'},{tap:1,l:'سبع نعم'},
 {a:'mrq/d.mp3',l:'سبع حاجات'},{tap:1,l:'سبع حاجات'},{a:'mrq/e.mp3',l:'سبع صعوبات'},{tap:1,l:'سبع صعوبات'},
 {a:'mrq/f.mp3',l:'الهداية والتوكل'},{tap:1,l:'التوكل على الله'},{a:'mrq/g.mp3',l:'التسليم لله'},
 {a:'adhkar/open.mp3',l:'الصلاة الإبراهيمية',s:'بصوت الشيخ أحمد الدباغ'},{a:'mrq/h.mp3',l:'الختام'},{end:1,l:'تقبّل الله منك'}];
const MRQ_AU=[...new Set(MRQ_SEQ.filter(x=>x.a).map(x=>x.a))];
const MQ={i:0,r:0,on:false,paused:false,au:null};
function mrqCard(){if(!mrqCard.pf){mrqCard.pf=1;setTimeout(()=>MRQ_AU.forEach(u=>fetch(u).catch(()=>{})),1500)}
  return `<section class="box pad mrq-go"><div class="mrq-go-ic" aria-hidden="true"><span class="notr" lang="ar">الله</span></div>
   <b>المراقبة بالتوجيه الصوتي</b><p class="meta">نحو اثنتي عشرة دقيقة. أغمض عينيك واتبع الصوت. يتوقف التوجيه عند كل محطة من المحطات الخمس حتى تلمس الشاشة.</p>
   <button class="btn ok big" data-mrqgo="1">ابدأ المراقبة</button></section>`}
function mrqUI(){let o=document.getElementById('mrqFs');const x=MRQ_SEQ[MQ.i]||{};
  if(!o){o=document.createElement('div');o.id='mrqFs';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
    o.addEventListener('click',e=>{if(e.target.closest('[data-mrqx]')){mrqStop();return}if(e.target.closest('[data-mrqp]')){mrqPause();return}const y=MRQ_SEQ[MQ.i];if(y&&(y.tap||y.end)){y.end?mrqStop():mrqNext()}})}
  const done=MRQ_SEQ.slice(0,MQ.i).filter(y=>y.tap).length,wait=!!(x.tap||x.end);
  o.className=wait?'wait':MQ.paused?'paused':'';
  o.innerHTML=`<button class="mrq-x" data-mrqx="1" aria-label="${esc(Tx('إنهاء'))}">✕</button>
   <div class="mrq-glow" aria-hidden="true"><span class="notr" lang="ar">الله</span></div>
   <div class="mrq-cap"><small>${x.tap?'حين تنتهي':x.end?'انتهت المراقبة':x.s?esc(Tx(x.s)):''}</small><h2>${x.l?Tx(x.l):''}</h2>
    ${x.tap?'<p class="mrq-tap">اضغط على الشاشة للمتابعة</p>':x.end?'<p class="mrq-tap">اضغط على الشاشة للخروج</p>':x.r?`<p class="meta"><span dir="ltr">${MQ.r+1} / ${x.r}</span></p>`:''}</div>
   <div class="mrq-dots" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<done?'on':''}"></i>`).join('')}</div>
   ${wait?'':`<button class="mrq-p" data-mrqp="1" aria-label="${esc(Tx(MQ.paused?'متابعة':'إيقاف مؤقت'))}">${MQ.paused?'▶':'❚❚'}</button>`}`;
  i18nApply&&i18nApply(o)}
function mrqPlay(){const x=MRQ_SEQ[MQ.i];if(!x||!x.a){mrqUI();return}const A=MQ.au;A.src=x.a;A.currentTime=0;MQ.paused=false;A.play().catch(()=>{});mrqUI()}
function mrqNext(){const x=MRQ_SEQ[MQ.i];if(x&&x.r&&MQ.r<x.r-1){MQ.r++;mrqPlay();return}MQ.r=0;MQ.i++;if(MQ.i>=MRQ_SEQ.length){mrqStop();return}mrqPlay()}
function mrqStart(){try{if(typeof SAL!=='undefined'&&SAL.on)salStop()}catch(e){}try{ADA.pause()}catch(e){}
  if(!MQ.au){MQ.au=new Audio();MQ.au.preload='auto';MQ.au.addEventListener('ended',()=>{if(MQ.on)mrqNext()});MQ.au.addEventListener('error',()=>{if(MQ.on&&MQ.au.src)setTimeout(mrqNext,800)})}
  Object.assign(MQ,{i:0,r:0,on:true,paused:false});keepAwake(true);mrqPlay()}
function mrqPause(){const A=MQ.au;if(!A)return;if(A.paused){A.play().catch(()=>{});MQ.paused=false;keepAwake(true)}else{A.pause();MQ.paused=true}mrqUI()}
function mrqStop(){MQ.on=false;if(MQ.au){MQ.au.pause();MQ.au.removeAttribute('src');MQ.au.load()}document.getElementById('mrqFs')?.remove();keepAwake(false)}
document.addEventListener('click',e=>{if(e.target.closest('[data-mrqgo]')){e.preventDefault();mrqStart()}});
/* leaving the screen ends the session */
{const g0=go;go=function(){if(MQ.on)mrqStop();return g0.apply(this,arguments)}}
