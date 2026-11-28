/* ---------- «بوابة الحضور»: the method «Your Ascent to a State of Felicity», stage by stage, on one living picture ----------
   One picture holds the whole session: the Name of Allah high above, the spiritual body (a seated body of light) below.
   Everything else is drawn by the app over it: the three keys appear above the body and fade; the protection sphere forms
   as the surahs are counted; for each line of the du'a of light the organ grows out of its place, returns into it, and a
   beam goes from the Name to it — light enters, darkness leaves as smoke; then the gate of the Name, then the takbir.
   The picture is shown whole: its top (the Name) under the top bar, its bottom (the body) on the bottom edge, the text between. */
const BW_ISTIGHFAR='أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيَّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ';
const BW_IBR='اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ';
const BW_HAWQ='لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ';
/* where things are on the picture (% of its width and height) */
const BW_P={name:[50,13.7],head:[50,50.3],eyes:[[47.6,50.1],[52.4,50.1]],ears:[[44.4,51.2],[55.7,51.2]],mouth:[50,52.5],heart:[53.4,63.6],body:[50,69],door:[82,15]};
/* f: in the full session only */
const BW_ALL=[
 {k:'in'},
 {k:'lv',f:1},
 {k:'key',w:'اللَّهُ يَرَانِي',m:'الله يراني'},{k:'key',w:'اللَّهُ يَسْمَعُنِي',m:'الله يسمعني'},{k:'key',w:'اللَّهُ مَعِي',m:'الله معي'},
 {k:'br',f:1},
 {k:'pr',f:1,q:0,n:1,s:'سورة الفاتحة'},{k:'pr',f:1,q:10,n:1,s:'آية الكرسي'},{k:'pr',f:1,q:13,n:3,s:'المعوّذات: الإخلاص والفلق والناس'},
 {k:'nf',f:1},
 {k:'st',f:1,w:'الشكر',c:'#F3C96B',q:'ما أعظم نعمة أنعم الله بها عليك اليوم؟'},{k:'st',f:1,w:'التواضع',c:'#F4F1EA',q:'تذكّر ضعفك وحاجتك إليه في كل نَفَس.'},{k:'st',f:1,w:'التوكل',c:'#8FB4FF',q:'ما الذي تسلّمه له الآن؟'},
 {k:'op',f:1,t:BW_ISTIGHFAR,n:3},{k:'op',f:1,t:BW_IBR,n:3},{k:'op',f:1,t:BW_HAWQ,n:3},
 {k:'nur',o:'heart',t:'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا',m:'اللهم اجعل في قلبي نورًا'},
 {k:'nur',o:'lips',t:'وَفِي لِسَانِي نُورًا',m:'وفي لساني نورًا'},
 {k:'nur',o:'ear',t:'وَاجْعَلْ فِي سَمْعِي نُورًا',m:'واجعل في سمعي نورًا'},
 {k:'nur',o:'eye',t:'وَاجْعَلْ فِي بَصَرِي نُورًا',m:'واجعل في بصري نورًا'},
 {k:'nur',o:'sphere',t:'وَاجْعَلْ مِنْ خَلْفِي نُورًا، وَمِنْ أَمَامِي نُورًا، وَاجْعَلْ مِنْ فَوْقِي نُورًا، وَمِنْ تَحْتِي نُورًا',m:'واجعل من خلفي نورًا ومن أمامي نورًا، ومن فوقي نورًا ومن تحتي نورًا'},
 {k:'nur',o:'all',t:'اللَّهُمَّ أَعْطِنِي نُورًا',m:'اللهم أعطني نورًا'},
 {k:'gate',f:1},
 {k:'tk'},
 {k:'end'}];
const BW_WORLD=['الهاتف','العمل','المال','الناس','الهموم','الأمس والغد'];
let bwI=0,bwT0=0,bwRaf=null,bwPause=false,bwPaused=0,bwCnt=0,bwTimers=[];
const bwSteps=()=>BW_ALL.filter(s=>!s.f||S.bwMode==='full');
const bwBr=()=>Math.max(6,Math.min(14,S.bwBr||8))*1000;   // one breath: half in, half out
function viewBawwaba(){const st=bwSteps()[bwI]||bwSteps()[0];
  setTimeout(()=>{bwFitAll();keepAwake(true);bwEnter()},0);
  return `<section class="ashf bwf masa" id="ashf">
   <div class="ash-fill" style="background-image:url(il/bw_bg.webp)"></div>
   <div class="ash-stage ash-up bw-up" id="ashUp"><img class="ash-bg" src="il/bw_bg.webp" alt=""><div class="bw-nm"></div><img class="bw-door" src="il/bw_door.webp" alt=""></div>
   <div class="ash-stage ash-dn bw-dn" id="ashStage"><img class="ash-bg" src="il/bw_bg.webp" alt=""><div class="bw-aura" id="bwAura"></div><div id="bwFx"></div></div>
   <div id="bwBeams" class="bw-beams"></div>
   <div class="ash-top" id="ashTop">${bwTop()}</div>
   <div class="ash-mid bw-mid" id="ashMid">${bwMid(st)}</div>
  </section>`}
function bwTop(){const L=bwSteps(),st=L[bwI]||{},mid=st.k!=='in'&&st.k!=='end';
  return `<button class="ash-x" data-back="home" aria-label="رجوع">✕</button><div class="bw-dots">${mid?L.slice(1,-1).map((s,i)=>`<i class="${i+1<bwI?'on':i+1===bwI?'cur':''}"></i>`).join(''):''}</div>${mid?`<button class="ash-x ash-sm" data-bwskip="1">التالي</button>`:''}`}
const bwAr=(t,cls)=>`<p class="bw-ar notr ${cls||''}" lang="ar" dir="rtl">${t}</p>`;
const bwMean=m=>LANG==='ar'||!m?'':`<p class="bw-m">${m}</p>`;
const bwBreath=(a,b)=>`<div class="bw-breath" id="bwB"><span id="bwBL" data-a="${a}" data-b="${b}">${a}</span></div>`;
function bwMid(st){
  switch(st.k){
  case 'in':return `<div class="bw-card"><h2>بوابة الحضور</h2><p>منهج الارتقاء إلى الحضور، مرحلة بعد مرحلة: الإحسان، ثم الحماية، ثم الأحوال، ثم دعاء النور عضوًا عضوًا مع أنفاسك، ثم بوابة اسم الجلالة، ثم تكبيرة الإحرام.</p>
    <div class="bw-mode">${[['full','الجلسة الكاملة','نحو 10 دقائق'],['short','قبل الصلاة','نحو 3 دقائق']].map(([k,t,d])=>`<button class="${(S.bwMode||'short')===k?'on':''}" data-bwmode="${k}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>
    <div class="bw-br"><span>مدة النَّفَس</span>${[6,8,10,12].map(s=>`<button class="${(S.bwBr||8)===s?'on':''}" data-bwbr="${s}" dir="ltr">${s}s</button>`).join('')}</div>
    <p class="bw-n">الحركة الوحيدة هي التنفّس. اجلس مستقبل القبلة، وضع الهاتف أمامك.</p>
    <button class="btn ok bw-go" data-bwnext="1">ابدأ</button></div>`;
  case 'lv':return `<p class="bw-k">تُعاش على ثلاثة مستويات</p><div class="bw-lvs"><span><b>الفكر</b><small>في اختيارك</small></span><span><b>الخيال</b><small>في اختيارك</small></span><span class="sp"><b>الروح</b><small>ليس في اختيارك</small></span></div>
    <p class="bw-n">تعمل بفكرك وخيالك، وما يفتحه الله على الروح فضل منه، لا تطلبه ولا تنتظره.</p>`;
  case 'key':return `<p class="bw-k">حال الإحسان: استحضر</p><div class="bw-pop"><span class="notr" lang="ar" dir="rtl">${st.w}</span></div>${bwMean(st.m)}${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'br':return `<p class="bw-k">الحركة الوحيدة هي التنفّس</p><p class="bw-n">لا تتحرك. تابع نَفَسك فقط: يدخل بهدوء، ويخرج بهدوء.</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'pr':{const a=ADHKAR.quran[st.q];return `<p class="bw-k"><span>أوراد الحماية</span> · <span>${st.s}</span></p><div class="bw-scroll"><p class="ash-t bw-q notr" dir="rtl" lang="ar">${a.t}</p></div>${bwCounter(st.n)}`}
  case 'nf':return `<p class="bw-k">بعد أوراد الحماية</p><p class="bw-big">انفث في كفّيك، ثم امسح بهما ما استطعت من جسدك.</p><button class="btn ok" data-bwnext="1">تمّ</button>`;
  case 'st':return `<p class="bw-k">الأحوال الثلاثة</p><div class="bw-pop" style="--c:${st.c}"><span>${st.w}</span></div><p class="bw-n">${st.q}</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'op':return `<p class="bw-k">أدعية البدء</p><div class="bw-scroll">${bwAr(st.t,'bw-q')}</div>${bwCounter(st.n)}`;
  case 'nur':return `<p class="bw-k">دعاء النور</p>${bwAr(st.t,'bw-t')}${bwMean(st.m)}${bwBreath(Tx('يدخل النور'),Tx('تخرج الظلمة'))}`;
  case 'gate':return `<p class="bw-k">اسم الجلالة: البوابة</p>${bwAr('﴿اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ﴾','bw-t')}<p class="bw-n">اسم الجلالة بوابة إلى عالم الروح: مع كل نَفَس يصعد نَفَس ذهبي إليه.</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'tk':return `<div class="bw-world" id="bwW">${BW_WORLD.map((w,i)=>`<span style="--i:${i}">${w}</span>`).join('')}</div><h2 class="bw-tk notr" lang="ar" dir="rtl" id="bwTk">اللَّهُ أَكْبَرُ</h2><p class="bw-m" id="bwTkM">تترك الدنيا كلها خلفك</p>`;
  default:return `<div class="bw-card"><h2 class="bw-tk on notr" lang="ar" dir="rtl">اللَّهُ أَكْبَرُ</h2><p>ادخل صلاتك الآن، وقلبك حاضر مع الله.</p><p class="bw-n">«الصلاة معراج المؤمن»</p>
    <div class="btns"><button class="btn ok" data-back="home">ابدأ صلاتي</button><button class="btn" data-bwagain="1">من جديد</button></div></div>`}}
const bwCounter=n=>`<div class="bw-cnt" id="bwCnt"><b dir="ltr">${bwCnt} / ${n}</b><small>المس الشاشة بعد كل مرة</small></div>`;
/* the picture is fitted like the adhkar scene; the free band ends just above the head of the body */
function bwT2(){const f=document.getElementById('ashf'),d=document.getElementById('ashStage');if(f&&d)f.style.setProperty('--t2',(f.clientHeight-(d.offsetTop+d.clientHeight*.455))+'px')}
function bwFitAll(){ashFit();bwT2();const f=document.getElementById('ashf');if(f&&window.ResizeObserver&&!f._ro){f._ro=new ResizeObserver(()=>{ashFit();bwT2();bwBeamsDraw()});f._ro.observe(f)}}
/* screen position of a point of the picture (upper copy for the Name, lower copy for the body) */
function bwXY(p,up){const s=document.getElementById(up?'ashUp':'ashStage');if(!s)return [0,0];return [s.offsetLeft+s.clientWidth*p[0]/100,s.offsetTop+s.clientHeight*p[1]/100]}
let bwBeamT=[];
function bwBeamsDraw(){const box=document.getElementById('bwBeams');if(!box)return;const [x0,y0]=bwXY(BW_P.name,true);
  box.innerHTML=bwBeamT.map(p=>{const up=p[2]==='up',[x1,y1]=bwXY(p,up),L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0)*180/Math.PI;return `<i style="left:${x0}px;top:${y0}px;width:${L}px;rotate:${a}deg"></i>`}).join('')}
function bwBeams(pts){bwBeamT=pts;bwBeamsDraw();const b=document.getElementById('bwBeams');if(b){b.classList.remove('on');void b.offsetWidth;if(pts.length)b.classList.add('on')}}
const bwAt=(ms,f)=>{bwTimers.push(setTimeout(f,ms))};
/* entering a step: its picture effects, then its timing */
function bwEnter(){const L=bwSteps(),st=L[bwI],fx=document.getElementById('bwFx'),f=document.getElementById('ashf');if(!st||!fx||!f)return;
  bwTimers.forEach(clearTimeout);bwTimers=[];cancelAnimationFrame(bwRaf);bwBeams([]);
  f.className='ashf bwf masa bws-'+st.k+(st.o?' bwo-'+st.o:'');f.style.setProperty('--sc',st.c||'#FFE7A8');
  const P=(p,w,src,cls,extra)=>`<img class="bw-fx ${cls}" src="il/${src}.webp" alt="" style="left:${p[0]}%;top:${p[1]}%;width:${w}%;${extra||''}">`;
  let h='';
  if(st.k==='pr'||st.k==='nf'){const pr=L.filter(s=>s.k==='pr'),k=pr.indexOf(st);h=P(BW_P.body,74,'bw_sphere','bw-sph',`opacity:${st.k==='nf'?1:Math.max(.15,k/pr.length)}`)}
  if(st.k==='nur'){const o=st.o,org={heart:[[BW_P.heart,40,'bw_heart']],lips:[[BW_P.mouth,46,'bw_lips']],ear:[[BW_P.ears[0],26,'bw_ear','transform:scaleX(-1)'],[BW_P.ears[1],26,'bw_ear']],eye:[[BW_P.head,48,'bw_eye']],sphere:[[BW_P.body,78,'bw_sphere']],all:[]}[o];
    h=org.map(([p,w,src,tf])=>`<span class="bw-zoom${src==='bw_eye'?' scr':''}" style="left:${p[0]}%;top:${p[1]}%;width:${w}%"><img src="il/${src}.webp" alt="" style="${tf||''}"></span>`).join('');
    const tgt={heart:[BW_P.heart],lips:[BW_P.mouth],ear:BW_P.ears,eye:BW_P.eyes,sphere:[[50,47],[29,69],[71,69],[50,90]],all:[BW_P.head,BW_P.heart,BW_P.body]}[o];
    h+=tgt.map(p=>`<i class="bw-gl" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('')+(o==='sphere'?P(BW_P.body,78,'bw_sphere','bw-sph2'):'')+`<div class="bw-smokes" id="bwSm"></div>`;
    bwAt(o==='all'?600:3300,()=>{bwBeams(tgt);f.classList.add('lit')})}
  if(st.k==='gate'){bwAt(400,()=>bwBeams([[82,22,'up']]))}
  fx.innerHTML=h;
  if(['key','br','st','nur','gate'].includes(st.k))bwBreathRun(st);
  if(st.k==='lv')bwAt(9000,()=>bwGo(bwI+1));
  if(st.k==='tk'){bwAt(300,()=>{const w=document.getElementById('bwW');if(w)w.classList.add('go')});
    bwAt(BW_WORLD.length*700+900,()=>{const k=document.getElementById('bwTk'),m=document.getElementById('bwTkM');if(k)k.classList.add('on');if(m)m.classList.add('on');f.classList.add('lit');try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}});
    bwAt(BW_WORLD.length*700+4200,()=>bwGo(bwI+1))}}
/* the breath: the circle and the aura of the body grow on the in-breath; for the light, darkness leaves as smoke on each out-breath */
function bwBreathRun(st){const B=bwBr(),n={key:1,br:3,st:2,nur:2,gate:3}[st.k],pre=st.k==='nur'?(st.o==='all'?900:3600):0,L=pre+n*B;let last=-1;bwT0=performance.now();
  const f=now=>{if(screen!=='bawwaba'||bwSteps()[bwI]!==st)return;if(bwPause){bwRaf=requestAnimationFrame(f);return}
    const t=now-bwT0,u=t-pre,el=document.getElementById('bwB'),au=document.getElementById('bwAura');
    if(u<0){if(el)el.style.opacity=.35;bwRaf=requestAnimationFrame(f);return}
    const ph=(u%B)/B,inb=ph<.5,s=inb?ph*2:1-(ph-.5)*2,e=.5-.5*Math.cos(Math.PI*s);
    if(el){el.style.opacity=1;el.style.setProperty('--s',(.55+.45*e).toFixed(3))}if(au)au.style.setProperty('--a',(.25+.75*e).toFixed(3));
    const k=inb?0:1;if(k!==last){last=k;const lab=document.getElementById('bwBL');if(lab)lab.textContent=inb?lab.dataset.a:lab.dataset.b;if(el)el.classList.toggle('out',!inb);
      try{navigator.vibrate&&navigator.vibrate(inb?18:8)}catch(x){}if(!inb&&st.k==='nur')bwSmoke(st.o)}
    if(t>=L){bwGo(bwI+1);return}bwRaf=requestAnimationFrame(f)};bwRaf=requestAnimationFrame(f)}
function bwSmoke(o){const box=document.getElementById('bwSm');if(!box)return;const p={heart:BW_P.heart,lips:BW_P.mouth,ear:BW_P.head,eye:BW_P.head,sphere:BW_P.body,all:BW_P.body}[o]||BW_P.body;
  [-1,1].forEach(d=>{const s=document.createElement('img');s.src='il/bw_smoke.webp';s.alt='';s.className='bw-sm';s.style.left=p[0]+'%';s.style.top=p[1]+'%';s.style.setProperty('--d',d);box.appendChild(s);setTimeout(()=>s.remove(),3200)})}
function bwGo(i){const L=bwSteps();bwI=Math.max(0,Math.min(L.length-1,i));bwCnt=0;bwPause=false;
  const m=document.getElementById('ashMid'),t=document.getElementById('ashTop');if(!m||!t){render();return}
  m.innerHTML=bwMid(L[bwI]);t.innerHTML=bwTop();try{i18nApply(m);i18nApply(t)}catch(e){}m.classList.remove('swap');void m.offsetWidth;m.classList.add('swap');
  document.getElementById('ashf').classList.remove('paused');bwEnter()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go="bawwaba"]');if(g){bwI=0;bwCnt=0;bwPause=false}
  if(screen!=='bawwaba')return;if(e.target.closest('[data-back]')){keepAwake(false);bwTimers.forEach(clearTimeout);return}
  const b=e.target.closest('[data-bwnext],[data-bwskip],[data-bwagain],[data-bwbr],[data-bwmode]');
  if(b){e.stopPropagation();if(b.dataset.bwbr){S.bwBr=+b.dataset.bwbr;save();bwGo(0);return}if(b.dataset.bwmode){S.bwMode=b.dataset.bwmode;save();bwGo(0);return}
    if(b.dataset.bwagain!==undefined){bwGo(1);return}bwGo(bwI+1);return}
  if(e.target.closest('button,a,.bw-scroll'))return;const st=bwSteps()[bwI];if(!st||!e.target.closest('#ashf'))return;e.stopPropagation();
  if(st.k==='pr'||st.k==='op'){if(bwCnt>=st.n)return;bwCnt++;const c=document.querySelector('#bwCnt b');if(c)c.textContent=bwCnt+' / '+st.n;try{navigator.vibrate&&navigator.vibrate(bwCnt>=st.n?[50,40,50]:15)}catch(x){}
    const sp=document.querySelector('.bw-sph');if(sp&&st.k==='pr'){const pr=bwSteps().filter(s=>s.k==='pr'),k=pr.indexOf(st);sp.style.opacity=Math.min(1,(k+bwCnt/st.n)/pr.length+.15)}
    if(st.k==='op'){const a=document.getElementById('bwAura');if(a){a.classList.remove('spark');void a.offsetWidth;a.classList.add('spark')}}
    if(bwCnt>=st.n)bwAt(700,()=>bwGo(bwI+1));return}
  if(['key','br','st','nur','gate'].includes(st.k)){if(bwPause){bwT0+=performance.now()-bwPaused;bwPause=false}else{bwPause=true;bwPaused=performance.now()}document.getElementById('ashf').classList.toggle('paused',bwPause)}},true);
VIEWS.bawwaba=viewBawwaba;
