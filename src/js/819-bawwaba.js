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
const BW_P={name:[50,13.7],head:[50,50.3],eyes:[[47.7,50],[52.3,50]],ears:[[44.4,51.2],[55.7,51.2]],mouth:[50,52.5],heart:[52.7,62.6],body:[50,69],door:[82,15]};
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
function viewBawwaba(){const st=bwSteps()[bwI]||bwSteps()[0];if(!viewBawwaba.pf){viewBawwaba.pf=1;setTimeout(()=>{['00','10','13'].forEach(q=>fetch('adhkar/q'+q+'.mp3').catch(()=>{}));BW_REC.forEach(k=>fetch('bwv/'+k+'.mp3').catch(()=>{}));(BW_RECL[LANG]||[]).forEach(k=>fetch('bwv/'+LANG+'/'+k+'.mp3').catch(()=>{}))},1500)}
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
  return `<button class="ash-x" data-back="home" aria-label="رجوع">✕</button><div class="bw-dots">${mid?L.slice(1,-1).map((s,i)=>`<i class="${i+1<bwI?'on':i+1===bwI?'cur':''}"></i>`).join(''):''}</div>${mid?`<button class="ash-x bw-vo${bwVoiceOn()?' on':''}" data-bwvo="t" aria-label="التوجيه الصوتي">${bwVoiceOn()?BW_IC.on:BW_IC.off}</button>${bwI>1?`<button class="ash-x ash-sm" data-bwprev="1">السابق</button>`:''}<button class="ash-x ash-sm" data-bwskip="1">التالي</button>`:''}`}
const BW_IC={on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/></svg>',off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>'};
const bwAr=(t,cls)=>`<p class="bw-ar notr ${cls||''}" lang="ar" dir="rtl">${t}</p>`;
const bwMean=m=>LANG==='ar'||!m?'':`<p class="bw-m">${m}</p>`;
const bwBreath=(a,b)=>`<div class="bw-breath" id="bwB"><span id="bwBL" data-a="${a}" data-b="${b}">${a}</span></div>`;
function bwMid(st){
  switch(st.k){
  case 'in':return `<div class="bw-card"><h2>بوابة الحضور</h2><p>منهج الارتقاء إلى الحضور، مرحلة بعد مرحلة: الإحسان، ثم الحماية، ثم الأحوال، ثم دعاء النور عضوًا عضوًا مع أنفاسك، ثم بوابة اسم الجلالة، ثم تكبيرة الإحرام.</p>
    <div class="bw-mode">${[['full','الجلسة الكاملة','نحو 10 دقائق'],['short','قبل الصلاة','نحو 3 دقائق']].map(([k,t,d])=>`<button class="${(S.bwMode||'short')===k?'on':''}" data-bwmode="${k}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>
    <div class="bw-br"><span>مدة النَّفَس</span>${[6,8,10,12].map(s=>`<button class="${(S.bwBr||8)===s?'on':''}" data-bwbr="${s}" dir="ltr">${s}s</button>`).join('')}</div>
    <div class="bw-br"><span>التوجيه الصوتي</span><button class="${bwVoiceOn()?'on':''}" data-bwvo="1">مفعّل</button><button class="${bwVoiceOn()?'':'on'}" data-bwvo="0">بدون صوت</button></div>
    <p class="bw-n">${bwVoiceOn()?'أغمض عينيك واتبع الصوت: كل مرحلة تُقال لك، وأوراد الحماية بصوت الشيخ أحمد دباغ. المس الشاشة للإيقاف المؤقت.':'الحركة الوحيدة هي التنفّس. اجلس مستقبل القبلة، وضع الهاتف أمامك.'}</p>
    <button class="btn ok bw-go" data-bwnext="1">ابدأ</button></div>`;
  case 'lv':return `<p class="bw-k">تُعاش على ثلاثة مستويات</p><div class="bw-lvs"><span><b>الفكر</b><small>في اختيارك</small></span><span><b>الخيال</b><small>في اختيارك</small></span><span class="sp"><b>الروح</b><small>ليس في اختيارك</small></span></div>
    <p class="bw-n">تعمل بفكرك وخيالك، وما يفتحه الله على الروح فضل منه، لا تطلبه ولا تنتظره.</p>`;
  case 'key':return `<p class="bw-k">حال الإحسان: استحضر</p><div class="bw-pop"><span class="notr" lang="ar" dir="rtl">${st.w}</span></div>${bwMean(st.m)}${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'br':return `<p class="bw-k">الحركة الوحيدة هي التنفّس</p><p class="bw-n">لا تتحرك. تابع نَفَسك فقط: يدخل بهدوء، ويخرج بهدوء.</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'pr':{const a=ADHKAR.quran[st.q];return `<p class="bw-k"><span>أوراد الحماية</span> · <span>${st.s}</span></p><div class="bw-scroll"><p class="ash-t bw-q notr" dir="rtl" lang="ar">${a.t}</p></div>${bwCounter(st.n,1)}`}
  case 'nf':return `<p class="bw-k">بعد أوراد الحماية</p><p class="bw-big">انفث في كفّيك، ثم امسح بهما ما استطعت من جسدك.</p><button class="btn ok" data-bwnext="1">تمّ</button>`;
  case 'st':return `<p class="bw-k">الأحوال الثلاثة</p><div class="bw-pop" style="--c:${st.c}"><span>${st.w}</span></div><p class="bw-n">${st.q}</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'op':return `<p class="bw-k">أدعية البدء</p><div class="bw-scroll">${bwAr(st.t,'bw-q')}</div>${bwCounter(st.n)}`;
  case 'nur':return `<p class="bw-k">دعاء النور</p>${bwAr(st.t,'bw-t')}${bwMean(st.m)}${bwBreath(Tx('يدخل النور'),Tx('تخرج الظلمة'))}`;
  case 'gate':return `<p class="bw-k">اسم الجلالة: البوابة</p>${bwAr('﴿اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ﴾','bw-t')}<p class="bw-n">اسم الجلالة بوابة إلى عالم الروح: مع كل نَفَس يصعد نَفَس ذهبي إليه.</p>${bwBreath(Tx('شهيق'),Tx('زفير'))}`;
  case 'tk':return `<div class="bw-world" id="bwW">${BW_WORLD.map((w,i)=>`<span style="--i:${i}">${w}</span>`).join('')}</div><h2 class="bw-tk notr" lang="ar" dir="rtl" id="bwTk">اللَّهُ أَكْبَرُ</h2><p class="bw-m" id="bwTkM">تترك الدنيا كلها خلفك</p>`;
  default:return `<div class="bw-card"><h2 class="bw-tk on notr" lang="ar" dir="rtl">اللَّهُ أَكْبَرُ</h2><p>ادخل صلاتك الآن، وقلبك حاضر مع الله.</p><p class="bw-n">«الصلاة معراج المؤمن»</p>
    <div class="btns"><button class="btn ok" data-back="home">ابدأ صلاتي</button><button class="btn" data-bwagain="1">من جديد</button></div></div>`}}
const bwCounter=(n,pr)=>`<div class="bw-cnt" id="bwCnt"><b dir="ltr">${bwCnt} / ${n}</b><small>${!bwVoiceOn()?'المس الشاشة بعد كل مرة':pr?'بصوت الشيخ أحمد دباغ':'ردّد مع الصوت'}</small></div>`;
/* the picture is fitted like the adhkar scene; the free band ends just above the head of the body */
function bwT2(){const f=document.getElementById('ashf'),d=document.getElementById('ashStage');if(f&&d)f.style.setProperty('--t2',(f.clientHeight-(d.offsetTop+d.clientHeight*.455))+'px')}
function bwFitAll(){ashFit();bwT2();const f=document.getElementById('ashf');if(f&&window.ResizeObserver&&!f._ro){f._ro=new ResizeObserver(()=>{ashFit();bwT2();bwBeamsDraw()});f._ro.observe(f)}}
/* screen position of a point of the picture (upper copy for the Name, lower copy for the body) */
function bwXY(p,up){const s=document.getElementById(up?'ashUp':'ashStage');if(!s)return [0,0];return [s.offsetLeft+s.clientWidth*p[0]/100,s.offsetTop+s.clientHeight*p[1]/100]}
let bwBeamT=[];
function bwBeamsDraw(){const box=document.getElementById('bwBeams');if(!box)return;const [x0,y0]=bwXY(BW_P.name,true);
  box.innerHTML=bwBeamT.map(p=>{const up=p[2]==='up',[x1,y1]=bwXY(p,up),L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0)*180/Math.PI;return `<i style="left:${x0}px;top:${y0}px;width:${L}px;rotate:${a}deg"></i>`}).join('')}
/* the light of the Name: a wide stream of small, faint «الله» flowing from the great Name to the exact place of the organ */
function bwStream(tgt){const box=document.getElementById('bwBeams'),tk=bwTok;if(!box||!tgt.length)return;let n=0;
  const spawn=()=>{if(tk!==bwTok||screen!=='bawwaba'){clearInterval(id);return}if(bwPause||box.childElementCount>110)return;
    const [x0,y0]=bwXY(BW_P.name,true),t=tgt[n++%tgt.length],[x1,y1]=bwXY(t),r=Math.random,sp=Math.min(46,innerWidth*.12),
      a=x0+(r()*2-1)*sp,b=y0+(r()*2-1)*sp*.45,c=x1+(r()*2-1)*4,d=y1+(r()*2-1)*4,mx=(a+c)/2+(r()*2-1)*sp*.5,my=(b+d)/2,
      e=document.createElement('span');e.className='bw-al';e.textContent='الله';e.style.fontSize=(10+r()*8).toFixed(1)+'px';box.appendChild(e);
    const T=(x,y,k)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${k})`,dur=2200+r()*900;
    const an=e.animate([{transform:T(a,b,1.2),opacity:0},{opacity:.75,offset:.12},{transform:T(mx,my,.95),opacity:.7,offset:.5},{opacity:.65,offset:.88},{transform:T(c,d,.45),opacity:0}],{duration:dur,easing:'cubic-bezier(.4,0,.6,1)'});
    an.onfinish=()=>e.remove()};
  const id=setInterval(spawn,50);bwTimers.push(id);spawn()}
function bwBeams(pts){bwBeamT=pts;bwBeamsDraw();const b=document.getElementById('bwBeams');if(b){b.classList.remove('on');void b.offsetWidth;if(pts.length)b.classList.add('on')}}
const bwAt=(ms,f)=>{bwTimers.push(setTimeout(f,ms))};
/* ---------- voice guidance: the seeker keeps his eyes closed, so every step is spoken.
   The protection surahs are the Sheikh's own recordings (adhkar/). Each guidance line plays bwv/<id>.mp3 when such a
   recording has been uploaded, otherwise the device's voice reads it. */
const BW_VO={
 in:'نبدأ جلسة الحضور. اجلس مستقبل القبلة، وأغمض عينيك، واجعل الحركة الوحيدة هي التنفّس.',
 lv:'تُعاش هذه الجلسة على ثلاثة مستويات: الفكر والخيال، وهما في اختيارك، والروح، وما يفتحه الله عليها فضلٌ منه، لا تطلبه ولا تنتظره.',
 keys:'حال الإحسان. استحضر بقلبك:',
 how:'مع الصوت الصاعد خذ شهيقًا، ومع الصوت النازل أخرج الزفير.',
 br:'تنفّس بعمق، ولا تتحرك. تابع نَفَسك فقط: يدخل بهدوء، ويخرج بهدوء.',
 pr:'أوراد الحماية. استمع إليها بصوت الشيخ، واقرأها معه.',
 nf:'انفث في كفّيك، ثم امسح بهما ما استطعت من جسدك.',
 st:'الأحوال الثلاثة.',
 st1:'حال الشكر. ما أعظم نعمة أنعم الله بها عليك اليوم؟',st2:'حال التواضع. تذكّر ضعفك وحاجتك إليه في كل نَفَس.',st3:'حال التوكل. ما الذي تسلّمه له الآن؟',
 op:'أدعية البدء. ردّد كل دعاء مع الصوت ثلاث مرات.',
 nur:'دعاء النور. مع الشهيق يدخل النور، ومع الزفير تخرج الظلمة.',
 gate:'اسم الجلالة بوابة إلى عالم الروح. مع كل نَفَس، يصعد نَفَسٌ ذهبي إليه.',
 tk:'اترك الدنيا كلها خلفك.',
 end:'ادخل صلاتك الآن، وقلبك حاضر مع الله.'};
/* the recorded guidance lines (bwv/), fetched once so the session works offline */
/* recorded guidance (bwv/<id>.mp3, Arabic); other languages can get their own recordings in bwv/<lang>/ — list their ids in BW_RECL */
const BW_REC=['in','lv','keys','k1','k2','k3','how','br','pr','nf','st','st1','st2','st3','op','o1','o2','o3','nur','n1','n2','n3','n4','n5','n6','gate','tk','takbir','end'];
const BW_L25=['in','lv','keys','m_k1','m_k2','m_k3','how','br','pr','nf','st','st1','st2','st3','op','nur','m_n1','m_n2','m_n3','m_n4','m_n5','m_n6','gate','tk','end'];
const BW_RECL={en:BW_L25,fr:BW_L25,es:BW_L25,ru:BW_L25,ur:BW_L25};
const bwSrc=(id,lg)=>!id||bwMiss.has(lg+id)?null:lg==='ar'?(BW_REC.includes(id)?'bwv/'+id+'.mp3':null):((BW_RECL[lg]||[]).includes(id)?'bwv/'+lg+'/'+id+'.mp3':null);
/* the same lines fully vowelled, for the Arabic voice of the device to read them correctly */
const BW_VO_AR={
 in:'نَبْدَأُ جَلْسَةَ الْحُضُورِ. اِجْلِسْ مُسْتَقْبِلَ الْقِبْلَةِ، وَأَغْمِضْ عَيْنَيْكَ، وَاجْعَلِ الْحَرَكَةَ الْوَحِيدَةَ هِيَ التَّنَفُّسَ.',
 lv:'تُعَاشُ هَذِهِ الْجَلْسَةُ عَلَى ثَلَاثَةِ مُسْتَوَيَاتٍ: الْفِكْرِ وَالْخَيَالِ، وَهُمَا فِي اخْتِيَارِكَ، وَالرُّوحِ، وَمَا يَفْتَحُهُ اللَّهُ عَلَيْهَا فَضْلٌ مِنْهُ، لَا تَطْلُبُهُ وَلَا تَنْتَظِرُهُ.',
 keys:'حَالُ الْإِحْسَانِ. اِسْتَحْضِرْ بِقَلْبِكَ:',
 how:'مَعَ الصَّوْتِ الصَّاعِدِ خُذْ شَهِيقًا، وَمَعَ الصَّوْتِ النَّازِلِ أَخْرِجِ الزَّفِيرَ.',
 br:'تَنَفَّسْ بِعُمْقٍ، وَلَا تَتَحَرَّكْ. تَابِعْ نَفَسَكَ فَقَطْ: يَدْخُلُ بِهُدُوءٍ، وَيَخْرُجُ بِهُدُوءٍ.',
 pr:'أَوْرَادُ الْحِمَايَةِ. اِسْتَمِعْ إِلَيْهَا بِصَوْتِ الشَّيْخِ، وَاقْرَأْهَا مَعَهُ.',
 nf:'اُنْفُثْ فِي كَفَّيْكَ، ثُمَّ امْسَحْ بِهِمَا مَا اسْتَطَعْتَ مِنْ جَسَدِكَ.',
 st:'الْأَحْوَالُ الثَّلَاثَةُ.',
 st1:'حَالُ الشُّكْرِ. مَا أَعْظَمُ نِعْمَةٍ أَنْعَمَ اللَّهُ بِهَا عَلَيْكَ الْيَوْمَ؟',
 st2:'حَالُ التَّوَاضُعِ. تَذَكَّرْ ضَعْفَكَ وَحَاجَتَكَ إِلَيْهِ فِي كُلِّ نَفَسٍ.',
 st3:'حَالُ التَّوَكُّلِ. مَا الَّذِي تُسَلِّمُهُ لَهُ الْآنَ؟',
 op:'أَدْعِيَةُ الْبَدْءِ. رَدِّدْ كُلَّ دُعَاءٍ مَعَ الصَّوْتِ ثَلَاثَ مَرَّاتٍ.',
 nur:'دُعَاءُ النُّورِ. مَعَ الشَّهِيقِ يَدْخُلُ النُّورُ، وَمَعَ الزَّفِيرِ تَخْرُجُ الظُّلْمَةُ.',
 gate:'اسْمُ الْجَلَالَةِ بَوَّابَةٌ إِلَى عَالَمِ الرُّوحِ. مَعَ كُلِّ نَفَسٍ، يَصْعَدُ نَفَسٌ ذَهَبِيٌّ إِلَيْهِ.',
 tk:'اُتْرُكِ الدُّنْيَا كُلَّهَا خَلْفَكَ.',
 end:'اُدْخُلْ صَلَاتَكَ الْآنَ، وَقَلْبُكَ حَاضِرٌ مَعَ اللَّهِ.'};

const bwVoiceOn=()=>S.bwVoice!==false;
const BWA=new Audio();BWA.preload='none';BWA.setAttribute('playsinline','');
const bwMiss=new Set();let bwTok=0,bwSub=0,bwCur=null,BWC=null;
function bwChimes(){if(BWC)return BWC;try{BWC={i:new Audio(chimeWav([523.25],0,2.4,.16)),o:new Audio(chimeWav([392],0,2.4,.14))};Object.values(BWC).forEach(a=>{a.preload='auto';a.setAttribute('playsinline','')})}catch(e){BWC={}}return BWC}
function bwChime(k){if(!bwVoiceOn())return;const a=bwChimes()[k];if(!a)return;try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
/* called inside the tap on «ابدأ»: iPhone lets sound and speech start only from a touch */
function bwUnlock(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  /* the voice player itself is opened inside the touch too, with a silent sound, so the first recording is allowed to play */
  try{if(!BWA.src||BWA.paused){const z=bwSilent();BWA.src=z;const p=BWA.play();if(p&&p.then)p.then(()=>{if(BWA.src===z)BWA.pause()}).catch(()=>{})}}catch(e){}
  Object.values(bwChimes()).forEach(a=>{a.muted=true;const p=a.play();if(p&&p.then)p.then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false})});
  /* iPhone opens speech only from a touch: a near-silent utterance inside the tap, never cancelled */
  try{if(TTS_OK){speechSynthesis.getVoices();const u=new SpeechSynthesisUtterance('،');u.volume=0;u.rate=2;u.lang='ar-SA';bwUnl=true;u.onend=u.onerror=()=>{bwUnl=false};setTimeout(()=>{bwUnl=false},1500);speechSynthesis.speak(u)}}catch(e){}}
let bwUnl=false,bwCxl=0,bwZ=null;const bwSilent=()=>bwZ||(bwZ=chimeWav([440],0,.15,0,true));
/* Safari drops an utterance spoken right after cancel(): cancel only what is really speaking, and wait a moment after it */
function bwCancel(){if(!TTS_OK||bwUnl)return;try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();bwCxl=performance.now()}}catch(e){}}
function bwTts(text,lg,cb){if(!TTS_OK){setTimeout(cb,Math.min(6000,600+text.length*40));return}
  const v=ttsVoice(lg),u=new SpeechSynthesisUtterance(text.replace(/[«»﴿﴾:]/g,''));u.lang=v?v.lang:(TTS_LANG[lg]||'ar-SA');if(v)u.voice=v;u.rate=lg==='ar'?.82:.9;let done=false;
  const fin=()=>{if(done)return;done=true;clearTimeout(g);cb()},g=setTimeout(fin,5000+text.length*150);
  u.onend=fin;u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return;fin()};
  const go=()=>{try{speechSynthesis.speak(u)}catch(e){fin()}},w=Math.max(0,240-(performance.now()-bwCxl));if(w)setTimeout(go,w);else go()}
/* one item: {id,t,lg} a spoken line (recording when there is one), or {au,w} a recording with a waiting time if it cannot play */
function bwPlay(it,cb){const tk=bwTok,sub=++bwSub,ok=()=>{if(tk===bwTok&&sub===bwSub){bwCur=null;cb()}};bwCur={it,cb,au:false};
  const lg=it.lg||LANG,src=it.au||bwSrc(it.id,lg);
  const say=()=>{if(sub!==bwSub)return;bwCur.au=false;if(it.t)bwTts(it.t,lg,ok);else bwWait(it.w||1000,ok)};
  if(!src)return say();
  /* a recorded clip is never replaced by the phone's voice: if the phone blocks the sound, it starts at the next touch;
     if the file fails, it is tried once more, then its time passes in silence */
  let tries=0,done=false;const quiet=()=>{if(done||sub!==bwSub)return;done=true;bwCur.au=false;bwWait(it.w||Math.max(2500,(it.t||'').length*90),ok)};
  const fail=e=>{if(done||sub!==bwSub)return;if(e&&e.name==='NotAllowedError'){bwArm();return}if(++tries<2){setTimeout(()=>{if(sub!==bwSub)return;try{BWA.load()}catch(x){}const q=BWA.play();if(q&&q.catch)q.catch(fail)},500);return}quiet()};
  bwCur.au=true;BWA.onended=()=>{done=true;ok()};BWA.onerror=()=>fail();BWA.src=src;try{BWA.currentTime=0}catch(e){}const p=BWA.play();if(p&&p.catch)p.catch(fail)}
/* the phone refused to start the sound without a touch: the next touch anywhere starts it */
let bwArmed=false;function bwArm(){if(bwArmed)return;bwArmed=true;const go=()=>{bwArmed=false;document.removeEventListener('pointerdown',go,true);if(bwCur&&bwCur.au&&BWA.paused&&!bwPause){const q=BWA.play();if(q&&q.catch)q.catch(()=>{});
  /* this touch only starts the sound: it must not also pause the session */
  const sw=e=>{e.stopPropagation();e.preventDefault();window.removeEventListener('click',sw,true)};window.addEventListener('click',sw,true);setTimeout(()=>window.removeEventListener('click',sw,true),800)}};document.addEventListener('pointerdown',go,true)}
function bwWait(ms,cb){const tk=bwTok;let acc=0,last=performance.now();const f=now=>{if(tk!==bwTok||screen!=='bawwaba')return;if(!bwPause)acc+=now-last;last=now;if(acc>=ms)return cb();requestAnimationFrame(f)};requestAnimationFrame(f)}
function bwSeq(list,cb){let i=0;const nx=()=>{if(i>=list.length)return cb&&cb();const it=list[i++];if(!it)return nx();if(typeof it==='number')return bwWait(it,nx);if(typeof it==='function'){it();return nx()}bwPlay(it,nx)};nx()}
function bwVoStop(){bwTok++;bwSub++;bwCur=null;try{BWA.onended=BWA.onerror=BWA.ontimeupdate=null;BWA.pause()}catch(e){}bwCancel()}
function bwVoPause(on){const c=bwCur;if(!c)return;if(c.au){if(on)BWA.pause();else BWA.play().catch(()=>{})}else if(on){bwSub++;bwCancel()}else bwPlay(c.it,c.cb)}
const bwL=id=>({id,t:LANG==='ar'?BW_VO_AR[id]:Tx(BW_VO[id])});
/* what is said on entering a step (the activity follows when it ends) */
function bwVo(st,L){const first=k=>L.find(s=>s.k===k)===st,brK=['key','br','st','nur','gate'],firstBr=L.find(s=>brK.includes(s.k))===st,o=[];
  if(L[L.indexOf(st)-1]&&L[L.indexOf(st)-1].k==='in')o.push(bwL('in'));
  if(st.k==='key'){if(first('key'))o.push(bwL('keys'));o.push({id:'k'+(L.filter(s=>s.k==='key').indexOf(st)+1),t:st.w,lg:'ar'});if(LANG!=='ar')o.push({id:'m_'+(st.k==='key'?'k':'n')+(L.filter(s=>s.k===st.k).indexOf(st)+1),t:Tx(st.m)})}
  if(st.k==='br')o.push(bwL('br'));
  if(st.k==='st'){if(first('st'))o.push(bwL('st'));o.push(bwL('st'+(L.filter(s=>s.k==='st').indexOf(st)+1)))}
  if(st.k==='nur'){if(first('nur'))o.push(bwL('nur'));o.push({id:'n'+(L.filter(s=>s.k==='nur').indexOf(st)+1),t:st.t,lg:'ar'});if(LANG!=='ar')o.push({id:'m_'+(st.k==='key'?'k':'n')+(L.filter(s=>s.k===st.k).indexOf(st)+1),t:Tx(st.m)})}
  if(st.k==='gate')o.push(bwL('gate'));
  if(firstBr)o.push(bwL('how'));
  return o}
/* entering a step: its picture effects, then its timing */
function bwEnter(){const L=bwSteps(),st=L[bwI],fx=document.getElementById('bwFx'),f=document.getElementById('ashf');if(!st||!fx||!f)return;
  bwTimers.forEach(clearTimeout);bwTimers=[];cancelAnimationFrame(bwRaf);bwBeams([]);
  f.className='ashf bwf masa bws-'+st.k+(st.o?' bwo-'+st.o:'');f.style.setProperty('--sc',st.c||'#FFE7A8');
  const P=(p,w,src,cls,extra)=>`<img class="bw-fx ${cls}" src="il/${src}.webp" alt="" style="left:${p[0]}%;top:${p[1]}%;width:${w}%;${extra||''}">`;
  let h='';
  if(st.k==='pr'||st.k==='nf'){const pr=L.filter(s=>s.k==='pr'),k=pr.indexOf(st);h=P(BW_P.body,74,'bw_sphere','bw-sph',`opacity:${st.k==='nf'?1:Math.max(.15,k/pr.length)}`)}
  if(st.k==='nur'){const o=st.o,org={heart:[[BW_P.heart,8.5,'bw_heart',3.4,1]],lips:[[BW_P.mouth,5.2,'bw_lips',3.6]],ear:[[BW_P.ears[0],3.6,'bw_ear',4.2,1],[BW_P.ears[1],3.6,'bw_ear',4.2]],eye:[[BW_P.eyes[0],4.4,'bw_eye',4.2],[BW_P.eyes[1],4.4,'bw_eye',4.2]],sphere:[[BW_P.body,78,'bw_sphere',1]],all:[]}[o];
    /* [place, width at rest (% of the picture), picture, how much it grows, mirrored] */
    h=org.map(([p,w,src,pk,mir])=>`<span class="bw-zoom bw-org${src==='bw_eye'?' scr':''}" style="left:${p[0]}%;top:${p[1]}%;width:${w}%;--pk:${pk}"><img src="il/${src}.webp" alt=""${mir?' style="transform:scaleX(-1)"':''}></span>`).join('');
    const tgt={heart:[BW_P.heart],lips:[BW_P.mouth],ear:BW_P.ears,eye:BW_P.eyes,sphere:[[50,47],[29,69],[71,69],[50,90]],all:[BW_P.head,BW_P.heart,BW_P.body]}[o];
    h+=tgt.map(p=>`<i class="bw-gl" style="left:${p[0]}%;top:${p[1]}%"></i>`).join('')+(o==='sphere'?P(BW_P.body,78,'bw_sphere','bw-sph2'):'')+`<div class="bw-smokes" id="bwSm"></div>`;
    bwAt(o==='all'?600:3300,()=>bwStream(tgt));bwAt(o==='all'?2000:4800,()=>f.classList.add('lit'))}
  if(st.k==='gate'){bwAt(400,()=>bwBeams([[82,22,'up']]))}
  fx.innerHTML=h;
  const V=bwVoiceOn(),nx=()=>bwGo(bwI+1);
  if(['key','br','st','nur','gate'].includes(st.k)){if(V){const t0=performance.now(),pre=st.k==='nur'?(st.o==='all'?900:3600):0;bwSeq(bwVo(st,L),()=>bwBreathRun(st,Math.max(0,pre-(performance.now()-t0))))}else bwBreathRun(st)}
  if(st.k==='lv'){if(V)bwSeq([bwL('in'),bwL('lv'),1500],nx);else bwAt(9000,nx)}
  if(V&&st.k==='pr'){const pr=L.filter(s=>s.k==='pr'),k=pr.indexOf(st),sp=fx.querySelector('.bw-sph');
    BWA.ontimeupdate=()=>{if(sp&&BWA.duration)sp.style.opacity=Math.min(1,(k+BWA.currentTime/BWA.duration)/pr.length+.15)};
    bwSeq([k===0?bwL('pr'):null,{au:'adhkar/q'+String(st.q).padStart(2,'0')+'.mp3',w:20000*st.n}],()=>{BWA.ontimeupdate=null;bwCnt=st.n;const c=document.querySelector('#bwCnt b');if(c)c.textContent=st.n+' / '+st.n;bwWait(800,nx)})}
  if(V&&st.k==='nf')bwSeq([bwL('nf'),15000],nx);
  if(V&&st.k==='op'){const op=L.filter(s=>s.k==='op'),j=op.indexOf(st),seq=[j===0?bwL('op'):null];
    for(let r=0;r<st.n;r++)seq.push({id:'o'+(j+1),t:st.t,lg:'ar'},1200,()=>{bwCnt++;const c=document.querySelector('#bwCnt b');if(c)c.textContent=bwCnt+' / '+st.n;const a=document.getElementById('bwAura');if(a){a.classList.remove('spark');void a.offsetWidth;a.classList.add('spark')}});
    bwSeq(seq,()=>bwWait(500,nx))}
  if(V&&st.k==='end')bwSeq([bwL('end')]);
  if(st.k==='tk'){bwAt(300,()=>{const w=document.getElementById('bwW');if(w)w.classList.add('go')});if(V)bwSeq([bwL('tk')]);
    bwAt(BW_WORLD.length*700+900,()=>{const k=document.getElementById('bwTk'),m=document.getElementById('bwTkM');if(k)k.classList.add('on');if(m)m.classList.add('on');f.classList.add('lit');if(V)bwSeq([{id:'takbir',t:'اللَّهُ أَكْبَرُ',lg:'ar'}]);try{navigator.vibrate&&navigator.vibrate([60,40,120])}catch(e){}});
    bwAt(BW_WORLD.length*700+4200,()=>bwGo(bwI+1))}}
/* the breath: the circle and the aura of the body grow on the in-breath; for the light, darkness leaves as smoke on each out-breath */
function bwBreathRun(st,pre0){const B=bwBr(),n={key:bwVoiceOn()?2:1,br:3,st:2,nur:2,gate:3}[st.k],pre=pre0!==undefined?pre0:st.k==='nur'?(st.o==='all'?900:3600):0,L=pre+n*B;let last=-1;bwT0=performance.now();
  const f=now=>{if(screen!=='bawwaba'||bwSteps()[bwI]!==st)return;if(bwPause){bwRaf=requestAnimationFrame(f);return}
    const t=now-bwT0,u=t-pre,el=document.getElementById('bwB'),au=document.getElementById('bwAura');
    if(u<0){if(el)el.style.opacity=.35;bwRaf=requestAnimationFrame(f);return}
    const ph=(u%B)/B,inb=ph<.5,s=inb?ph*2:1-(ph-.5)*2,e=.5-.5*Math.cos(Math.PI*s);
    if(el){el.style.opacity=1;el.style.setProperty('--s',(.55+.45*e).toFixed(3))}if(au)au.style.setProperty('--a',(.25+.75*e).toFixed(3));
    const k=inb?0:1;if(k!==last){last=k;const lab=document.getElementById('bwBL');if(lab)lab.textContent=inb?lab.dataset.a:lab.dataset.b;if(el)el.classList.toggle('out',!inb);
      bwChime(inb?'i':'o');try{navigator.vibrate&&navigator.vibrate(inb?18:8)}catch(x){}if(!inb&&st.k==='nur')bwSmoke(st.o)}
    if(t>=L){bwGo(bwI+1);return}bwRaf=requestAnimationFrame(f)};bwRaf=requestAnimationFrame(f)}
function bwSmoke(o){const box=document.getElementById('bwSm');if(!box)return;const p={heart:BW_P.heart,lips:BW_P.mouth,ear:BW_P.head,eye:BW_P.head,sphere:BW_P.body,all:BW_P.body}[o]||BW_P.body;
  [-1,1].forEach(d=>{const s=document.createElement('img');s.src='il/bw_smoke.webp';s.alt='';s.className='bw-sm';s.style.left=p[0]+'%';s.style.top=p[1]+'%';s.style.setProperty('--d',d);box.appendChild(s);setTimeout(()=>s.remove(),3200)})}
function bwGo(i){bwVoStop();const L=bwSteps();bwI=Math.max(0,Math.min(L.length-1,i));bwCnt=0;bwPause=false;
  const m=document.getElementById('ashMid'),t=document.getElementById('ashTop');if(!m||!t){render();return}
  m.innerHTML=bwMid(L[bwI]);t.innerHTML=bwTop();try{i18nApply(m);i18nApply(t)}catch(e){}m.classList.remove('swap');void m.offsetWidth;m.classList.add('swap');
  document.getElementById('ashf').classList.remove('paused');bwEnter()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go="bawwaba"]');if(g){bwI=0;bwCnt=0;bwPause=false}
  if(screen!=='bawwaba')return;if(e.target.closest('[data-back]')){keepAwake(false);bwTimers.forEach(clearTimeout);bwVoStop();return}
  const b=e.target.closest('[data-bwprev],[data-bwnext],[data-bwskip],[data-bwagain],[data-bwbr],[data-bwmode],[data-bwvo]');
  if(b){e.stopPropagation();if(b.dataset.bwbr){S.bwBr=+b.dataset.bwbr;save();bwGo(0);return}if(b.dataset.bwmode){S.bwMode=b.dataset.bwmode;save();bwGo(0);return}
    if(b.dataset.bwvo){S.bwVoice=b.dataset.bwvo==='t'?!bwVoiceOn():b.dataset.bwvo==='1';save();if(bwVoiceOn())bwUnlock();bwGo(bwI);return}
    if(bwI===0||b.dataset.bwagain!==undefined)bwUnlock();
    if(b.dataset.bwprev){bwGo(Math.max(1,bwI-1));return}
    if(b.dataset.bwagain!==undefined){bwGo(1);return}bwGo(bwI+1);return}
  if(e.target.closest('button,a,.bw-scroll'))return;const st=bwSteps()[bwI];if(!st||!e.target.closest('#ashf'))return;e.stopPropagation();
  if(bwVoiceOn()&&st.k!=='in'&&st.k!=='end'&&st.k!=='tk'){if(bwPause){bwT0+=performance.now()-bwPaused;bwPause=false}else{bwPause=true;bwPaused=performance.now()}bwVoPause(bwPause);document.getElementById('ashf').classList.toggle('paused',bwPause);return}
  if(st.k==='pr'||st.k==='op'){if(bwCnt>=st.n)return;bwCnt++;const c=document.querySelector('#bwCnt b');if(c)c.textContent=bwCnt+' / '+st.n;try{navigator.vibrate&&navigator.vibrate(bwCnt>=st.n?[50,40,50]:15)}catch(x){}
    const sp=document.querySelector('.bw-sph');if(sp&&st.k==='pr'){const pr=bwSteps().filter(s=>s.k==='pr'),k=pr.indexOf(st);sp.style.opacity=Math.min(1,(k+bwCnt/st.n)/pr.length+.15)}
    if(st.k==='op'){const a=document.getElementById('bwAura');if(a){a.classList.remove('spark');void a.offsetWidth;a.classList.add('spark')}}
    if(bwCnt>=st.n)bwAt(700,()=>bwGo(bwI+1));return}
  if(['key','br','st','nur','gate'].includes(st.k)){if(bwPause){bwT0+=performance.now()-bwPaused;bwPause=false}else{bwPause=true;bwPaused=performance.now()}document.getElementById('ashf').classList.toggle('paused',bwPause)}},true);
VIEWS.bawwaba=viewBawwaba;
