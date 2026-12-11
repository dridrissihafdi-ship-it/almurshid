/* ---------- the guided muraqaba: the narrator's voice (mrq/a–h), the salat ibrahimiyya of «بوابة الحضور» (bwv/o2, the reciter),
   and five stations where the voice waits until the seeker touches the screen. Full screen, eyes closed, screen kept awake.
   As in «بوابة الحضور»: the breath is marked by two soft tones (up on the in-breath, down on the out-breath), the long silences
   of the recordings become breaths, and the voice leaves room between its sentences. ---------- */
const MRQ_IBR={a:'bwv/o2.mp3',l:'الصلاة الإبراهيمية',s:'ردّد مع الصوت'};
const MRQ_SEQ=[{a:'mrq/a.mp3',l:'الافتتاح'},Object.assign({r:3},MRQ_IBR),
 {a:'mrq/b.mp3',l:'النور'},{tap:1,l:'سبعة ذنوب كبيرة'},{a:'mrq/c.mp3',l:'سبع نعم'},{tap:1,l:'سبع نعم'},
 {a:'mrq/d.mp3',l:'سبع حاجات'},{tap:1,l:'سبع حاجات'},{a:'mrq/e.mp3',l:'سبع صعوبات'},{tap:1,l:'سبع صعوبات'},
 {a:'mrq/f.mp3',l:'الهداية والتوكل'},{tap:1,l:'التوكل على الله'},{a:'mrq/g.mp3',l:'التسليم لله'},
 Object.assign({},MRQ_IBR),{a:'mrq/h.mp3',l:'الختام'},{end:1,l:'تقبّل الله منك'}];
/* each recording of the narrator is cut at its pauses into short pieces (mrq/s/), each with a little silence before it,
   so no word is ever cut when the voice stops and starts again. g: after each piece, 0 = room between two sentences,
   n = a long silence of n seconds, given as breaths */
const MRQ_PARTS={
 'mrq/a.mp3':{p:["mrq/s/a01.mp3", "mrq/s/a02.mp3", "mrq/s/a03.mp3", "mrq/s/a04.mp3", "mrq/s/a05.mp3", "mrq/s/a06.mp3", "mrq/s/a07.mp3", "mrq/s/a08.mp3", "mrq/s/a09.mp3", "mrq/s/a10.mp3", "mrq/s/a11.mp3", "mrq/s/a12.mp3", "mrq/s/a13.mp3", "mrq/s/a14.mp3", "mrq/s/a15.mp3", "mrq/s/a16.mp3", "mrq/s/a17.mp3", "mrq/s/a18.mp3", "mrq/s/a19.mp3", "mrq/s/a20.mp3"],g:[0, 0, 0, 0, 0, 5.6, 0, 0, 3.4, 3.4, 5.6, 0, 0, 0, 0, 0, 0, 0, 0]},
 'mrq/b.mp3':{p:["mrq/s/b01.mp3", "mrq/s/b02.mp3", "mrq/s/b03.mp3", "mrq/s/b04.mp3", "mrq/s/b05.mp3", "mrq/s/b06.mp3", "mrq/s/b07.mp3", "mrq/s/b08.mp3", "mrq/s/b09.mp3", "mrq/s/b10.mp3", "mrq/s/b11.mp3", "mrq/s/b12.mp3", "mrq/s/b13.mp3", "mrq/s/b14.mp3", "mrq/s/b15.mp3", "mrq/s/b16.mp3", "mrq/s/b17.mp3", "mrq/s/b18.mp3", "mrq/s/b19.mp3"],g:[3.4, 0, 5.4, 5.4, 0, 0, 5.4, 0, 0, 0, 10.5, 0, 0, 15.4, 0, 0, 0, 15.5]},
 'mrq/c.mp3':{p:["mrq/s/c01.mp3", "mrq/s/c02.mp3"],g:[0]},
 'mrq/d.mp3':{p:["mrq/s/d01.mp3"],g:[]},
 'mrq/e.mp3':{p:["mrq/s/e01.mp3"],g:[]},
 'mrq/f.mp3':{p:["mrq/s/f01.mp3", "mrq/s/f02.mp3"],g:[20.5]},
 'mrq/g.mp3':{p:["mrq/s/g01.mp3", "mrq/s/g02.mp3"],g:[10.4]},
 'mrq/h.mp3':{p:["mrq/s/h01.mp3", "mrq/s/h02.mp3"],g:[3.4]}};
const MRQ_SENT=1500,MRQ_CLIP=1200;   // extra room after a sentence, and between two recordings (as between the lines of «بوابة الحضور»)
const MRQ_AU=[...new Set(MRQ_SEQ.filter(x=>x.a).flatMap(x=>MRQ_PARTS[x.a]?MRQ_PARTS[x.a].p:[x.a]))];
const MQ={i:0,r:0,on:false,paused:false,au:null,pi:0,hold:null,last:0,raf:0};
const mrqBr=()=>typeof bwBr==='function'?bwBr():8000;
function mrqCard(){if(!mrqCard.pf){mrqCard.pf=1;setTimeout(()=>MRQ_AU.forEach(u=>fetch(u).catch(()=>{})),1500)}
  return `<section class="box pad mrq-go"><div class="mrq-go-ic" aria-hidden="true"><span class="notr" lang="ar">الله</span></div>
   <b>المراقبة بالتوجيه الصوتي</b><p class="meta">نحو اثنتي عشرة دقيقة. أغمض عينيك واتبع الصوت. يتوقف التوجيه عند كل محطة من المحطات الخمس حتى تلمس الشاشة.</p><p class="meta">مع النغمة الصاعدة خذ شهيقًا، ومع النغمة النازلة أخرج الزفير.</p>
   <div class="bw-br mrq-br"><span>مدة النَّفَس</span>${[6,8,10,12].map(s=>`<button class="${(S.bwBr||8)===s?'on':''}" data-mrqbr="${s}" dir="ltr">${s}s</button>`).join('')}</div>
   <button class="btn ok big" data-mrqgo="1">ابدأ المراقبة</button></section>`}
function mrqUI(){let o=document.getElementById('mrqFs');const x=MRQ_SEQ[MQ.i]||{};
  if(!o){o=document.createElement('div');o.id='mrqFs';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
    o.addEventListener('click',e=>{if(e.target.closest('[data-mrqx]')){mrqStop();return}if(e.target.closest('[data-mrqp]')){mrqPause();return}const y=MRQ_SEQ[MQ.i];if(y&&(y.tap||y.end)){y.end?mrqStop():mrqNext()}})}
  const done=MRQ_SEQ.slice(0,MQ.i).filter(y=>y.tap).length,wait=!!(x.tap||x.end);
  o.className=(wait?'wait':MQ.paused?'paused':'')+(MQ.hold&&MQ.hold.br?' br':'');
  o.innerHTML=`<button class="mrq-x" data-mrqx="1" aria-label="${esc(Tx('إنهاء'))}">✕</button>
   <div class="mrq-glow" id="mrqGlow" aria-hidden="true"><span class="notr" lang="ar">الله</span></div><p class="mrq-bl" id="mrqBL" aria-live="off"></p>
   <div class="mrq-cap"><small>${x.tap?'حين تنتهي':x.end?'انتهت المراقبة':x.s?esc(Tx(x.s)):''}</small><h2>${x.l?Tx(x.l):''}</h2>
    ${x.tap?'<p class="mrq-tap">اضغط على الشاشة للمتابعة</p>':x.end?'<p class="mrq-tap">اضغط على الشاشة للخروج</p>':x.r?`<p class="meta"><span dir="ltr">${MQ.r+1} / ${x.r}</span></p>`:''}</div>
   <div class="mrq-dots" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<done?'on':''}"></i>`).join('')}</div>
   ${wait&&!x.tap?'':`<button class="mrq-p" data-mrqp="1" aria-label="${esc(Tx(MQ.paused?'متابعة':'إيقاف مؤقت'))}">${MQ.paused?'▶':'❚❚'}</button>`}`;
  i18nApply&&i18nApply(o)}
/* a wait: ms of silence (Infinity for a station), with the breath marked when br is set; then the voice resumes at seek, or the next item */
function mrqHold(ms,br,then){MQ.hold={ms,t:0,br,then,ph:-1};if(!br)mrqGlow(null)}
function mrqTone(k){const C=typeof bwChimes==='function'?bwChimes():{},a=C[k];if(!a)return;try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
  try{navigator.vibrate&&navigator.vibrate(k==='i'?18:8)}catch(e){}}
function mrqGlow(e,inb){const g=document.getElementById('mrqGlow'),l=document.getElementById('mrqBL');
  const o=document.getElementById('mrqFs');if(o)o.classList.toggle('br',e!=null);
  if(g)g.style.transform=e==null?'':`scale(${(.86+.26*e).toFixed(3)})`;if(l)l.textContent=e==null?'':Tx(inb?'شهيق':'زفير')}
function mrqTick(now){if(!MQ.on)return;const dt=Math.min(100,now-(MQ.last||now));MQ.last=now;MQ.raf=requestAnimationFrame(mrqTick);
  if(MQ.paused)return;const h=MQ.hold;
  if(h){h.t+=dt;if(h.br){const B=mrqBr(),ph=(h.t%B)/B,inb=ph<.5,s=inb?ph*2:1-(ph-.5)*2,e=.5-.5*Math.cos(Math.PI*s),k=inb?0:1;
      mrqGlow(e,inb);if(k!==h.ph){h.ph=k;mrqTone(inb?'i':'o')}}
    if(h.t>=h.ms){MQ.hold=null;mrqGlow(null);h.then&&h.then()}return}
}
function mrqSrc(){const x=MRQ_SEQ[MQ.i],P=MRQ_PARTS[x.a];return P?P.p[MQ.pi]:x.a}
function mrqPlay(){const x=MRQ_SEQ[MQ.i];MQ.hold=null;MQ.pi=0;MQ.paused=false;
  if(!x||!x.a){mrqUI();if(x&&x.tap)mrqHold(Infinity,true);return}
  mrqPart();mrqUI()}
function mrqPart(){const A=MQ.au;A.src=mrqSrc();A.currentTime=0;A.play().catch(()=>{})}
function mrqNext(){const x=MRQ_SEQ[MQ.i];if(x&&x.r&&MQ.r<x.r-1){MQ.r++;mrqPlay();return}MQ.r=0;MQ.i++;if(MQ.i>=MRQ_SEQ.length){mrqStop();return}mrqPlay()}
/* the end of a recording: a breath of room before the next one */
function mrqEnded(){if(!MQ.on)return;const x=MRQ_SEQ[MQ.i],P=x&&x.a&&MRQ_PARTS[x.a];
  /* the next piece of the same recording: room for a sentence, or breaths in place of a long silence */
  if(P&&MQ.pi<P.p.length-1){const g=P.g[MQ.pi];MQ.pi++;
    if(g){const B=mrqBr(),n=Math.max(2,Math.round(g*1000/B));mrqHold(n*B,true,mrqPart)}else mrqHold(MRQ_SENT,false,mrqPart);return}
  const nx=MRQ_SEQ[MQ.i+1];if((x&&x.r&&MQ.r<x.r-1)||(nx&&nx.a))mrqHold(MRQ_CLIP,false,mrqNext);else mrqNext()}
function mrqStart(){try{if(typeof SAL!=='undefined'&&SAL.on)salStop()}catch(e){}try{ADA.pause()}catch(e){}
  if(!MQ.au){MQ.au=new Audio();MQ.au.preload='auto';MQ.au.setAttribute('playsinline','');MQ.au.addEventListener('ended',mrqEnded);MQ.au.addEventListener('error',()=>{if(MQ.on&&MQ.au.src)setTimeout(mrqEnded,800)})}
  /* the breath tones are opened inside this touch, so the phone lets them sound later */
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{Object.values(typeof bwChimes==='function'?bwChimes():{}).forEach(a=>{a.muted=true;const p=a.play();if(p&&p.then)p.then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false})})}catch(e){}
  Object.assign(MQ,{i:0,r:0,pi:0,on:true,paused:false,hold:null,last:0});keepAwake(true);cancelAnimationFrame(MQ.raf);MQ.raf=requestAnimationFrame(mrqTick);mrqPlay()}
function mrqPause(){const A=MQ.au;if(!A)return;MQ.paused=!MQ.paused;
  if(MQ.paused)A.pause();else{keepAwake(true);const x=MRQ_SEQ[MQ.i];if(!MQ.hold&&x&&x.a)A.play().catch(()=>{})}mrqUI()}
function mrqStop(){MQ.on=false;MQ.hold=null;cancelAnimationFrame(MQ.raf);if(MQ.au){MQ.au.pause();MQ.au.removeAttribute('src');MQ.au.load()}document.getElementById('mrqFs')?.remove();keepAwake(false)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mrqbr]');if(!b)return;e.preventDefault();S.bwBr=+b.dataset.mrqbr;save();render()});
document.addEventListener('click',e=>{if(e.target.closest('[data-mrqgo]')){e.preventDefault();mrqStart()}});
/* leaving the screen ends the session */
{const g0=go;go=function(){if(MQ.on)mrqStop();return g0.apply(this,arguments)}}
