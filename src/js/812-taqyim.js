/* ---------- «تقييم المستوى الروحي»: before the journey, short questions place the seeker on the path:
   the mountain of the four conditions (creed, fiqh, repentance, striving), then the bridge of tazkiya (limbs, mind, heart and spirit).
   Each answer is scored 0–3; a station's level is the mean of its answers. Stations of the mountain answered as «ثابت»
   can be marked passed on the map at the seeker's request; tazkiya is only crossed by work, so it is never marked by the test. */
const TQ_ST=[
 {id:'aqida',g:'c',t:'العقيدة',q:[
  ['هل درست العقيدة دراسة منظمة؟',['لم أدرسها قط','قرأت أشياء متفرقة','درست متنًا مختصرًا','درستها على شيخ أو من كتاب معتمد، وأستطيع شرحها']],
  ['هل تعرف ما يجب لله تعالى وما يستحيل عليه وما يجوز في حقه؟',['لا أعرفه','أعرف بعضه','أعرف أكثره','أعرفه بأدلته']],
  ['إذا عرضت لك شبهة في الإيمان:',['تزعزعني وأبقى فيها','تقلقني ولا أعرف جوابها','أعرف أين أسأل عنها','أعرف جوابها، ويطمئن قلبي']]]},
 {id:'fiqh',g:'c',t:'الفقه',q:[
  ['أحكام طهارتك وصلاتك:',['لا أعرفها جيدًا','أعرف الأساسيات','أعرف الفرائض والسنن والمبطلات','تعلمتها بالتفصيل على مذهب معتمد']],
  ['إذا سهوت في صلاتك أو شككت فيها:',['لا أعرف ماذا أفعل','أسأل غيري في كل مرة','أعرف سجود السهو في الغالب','أعرف أحكام السهو والشك']],
  ['ما يخصّك من الأحكام (الصيام، الزكاة، معاملات عملك):',['لم أتعلمه','تعلمت القليل منه','تعلمت أهمّه','تعلمته، وأسأل أهل العلم عند الحاجة']]]},
 {id:'tawba',g:'c',t:'التوبة',q:[
  ['هل تحاسب نفسك؟',['لا أحاسبها','أحيانًا، بعد ذنب كبير','عدة مرات في الأسبوع','كل ليلة قبل النوم']],
  ['حين تقع في ذنب:',['أستمر فيه','أندم ثم أعود إليه سريعًا','أستغفر وأتوب في يومي','أتوب فورًا، وأعزم ألّا أعود']],
  ['حقوق الناس عليك (دَين، غيبة، ظلم):',['كثيرة، ولم أردّ منها شيئًا','رددت بعضها','رددت أكثرها','رددت ما أعلمه منها أو استسمحت أصحابه']]]},
 {id:'mujahada',g:'c',t:'المجاهدة',q:[
  ['الصلوات الخمس:',['أترك بعضها','أصليها، لكن أؤخرها كثيرًا','أصليها في وقتها غالبًا','أصليها في وقتها دائمًا، وكثيرًا في المسجد']],
  ['هل لك ورد يومي من القرآن والأذكار؟',['لا ورد لي','ورد متقطع','ورد شبه يومي','ورد يومي لا أتركه']],
  ['عند الكسل والفتور:',['أترك العمل','أتركه أيامًا ثم أعود','أقلّل منه ولا أتركه','أحمل نفسي عليه حتى يعود النشاط']]]},
 {id:'jawarih',g:'b',t:'تزكية الجوارح',q:[
  ['حفظ البصر عمّا حرّم الله:',0],
  ['حفظ اللسان من الغيبة والكذب وفضول الكلام:',0],
  ['حفظ السمع والبطن واليد والرجل: ما تسمعه، وما تأكله، وما تعمله، وأين تمشي:',0]]},
 {id:'aql',g:'b',t:'تزكية العقل',q:[
  ['الظن بالناس:',['كثيرًا ما أسيء الظن بهم','أسيء الظن أحيانًا','نادرًا ما أسيء الظن','أحمل الناس على أحسن المحامل']],
  ['الأفكار والوساوس والخيالات:',['تتحكّم فيّ','أصارعها كثيرًا','أصرفها في الغالب','أملك فكري وأوجّهه إلى ما ينفع']],
  ['التأمل والتدبر:',['لا أتأمل','أتأمل نادرًا','أتأمل أحيانًا في الخلق والآيات','لي وقت ثابت للتأمل والتدبر']]]},
 {id:'nafs',g:'b',t:'تزكية القلب والروح',q:[
  ['الإخلاص:',['كثيرًا ما أعمل لنظر الناس','تلتبس عليّ نيتي','أراقب نيتي في الغالب','أعمل لله، وأحبّ أن يخفى عملي']],
  ['العُجب والتواضع:',['أرى نفسي خيرًا من غيري','أرى ذلك أحيانًا','أنتبه للعجب وأدفعه','أرى كل خير فيّ فضلًا من الله']],
  ['الشكر:',['قلّما أشكر','أشكر على النعم الكبيرة','أشكر في الغالب','أشكر في كل حال، حتى في البلاء']]]}];
const TQ_KEEP=['قلّما أنتبه لذلك','أحفظه أحيانًا','أحفظه غالبًا','أحفظه، وأحاسب نفسي عند كل زلة'];
const TQ_Q=TQ_ST.flatMap(s=>s.q.map(([t,o])=>({s:s.id,t,o:o===0?TQ_KEEP:o})));
const TQ_LV=['لم تبدأ بعد','في أول الطريق','في منتصف الطريق','ثابت فيها'];
const TQ_G={c:'جبل الشروط الأربعة',b:'جسر التزكية'};
let tqRun=null,tqView=null;
const tqLv=v=>v<.75?0:v<1.5?1:v<2.4?2:3;
function tqScore(a){const o={};TQ_ST.forEach(s=>{const v=TQ_Q.map((q,i)=>q.s===s.id?a[i]:null).filter(x=>x!=null);o[s.id]=v.reduce((x,y)=>x+y,0)/v.length});return o}
const tqStart=sc=>TQ_ST.find(s=>tqLv(sc[s.id])<3)||null;
/* first question: has the seeker already begun tazkiya? A beginner is not tested: he is invited to begin. */
function tqFirst(){return `<section class="uy tqy">${ilBan(IL_IMG.has('m_climb')?'m_climb':'tazkiya','tzc-img')}
   ${rihlaCard('rh-in')}<article class="box pad tq-in"><h2>قبل أن تبدأ الرحلة</h2><h3>هل بدأت مراحل التزكية من قبل؟</h3>
    <p class="meta">على يد مرشد، أو في هذا الطريق: التوبة ومحاسبة النفس، وتطهير الجوارح، وتزكية العقل والقلب.</p>
    <div class="uy-as v"><button class="btn" data-tqyes="1">نعم، بدأتها</button><button class="btn" data-tqno="1">لا، هذه بدايتي</button></div></article></section>`}
function tqNew(){return `<section class="uy tqy">${ilBan(IL_IMG.has('m_climb')?'m_climb':'tazkiya','tzc-img')}
   <article class="box pad tq-in"><h2>ابدأ رحلتك إلى مرضاة الله</h2>
    <p>لا حاجة إلى أسئلة: ستبدأ من أول الطريق. تبدأ الرحلة بالمرحلة التمهيدية، ثلاثين يومًا تتدرّب فيها على ثلاث وصايا نبوية، ثم تصعد جبل الشروط الأربعة، ثم تعبر جسر التزكية.</p>
    <div class="btns"><button class="btn ok" data-tqbegin="1">ابدأ التزكية</button><button class="btn" data-go="home">لاحقًا</button></div>
    <p class="meta tq-alt"><button class="lnk" data-tqyes="1">بدأتَ التزكية من قبل؟ قيّم مستواك</button></p></article></section>`}
function tqIntro(){const T=S.tq&&S.tq.a?S.tq:null;
  return `<section class="uy tqy">${ilBan(IL_IMG.has('m_climb')?'m_climb':'tazkiya','tzc-img')}
   <article class="box pad tq-in"><h2>لنعرف مستواك</h2><p class="meta">حتى لا تضطر إلى البدء من أول الطريق.</p>
    <p><span dir="ltr">${TQ_Q.length}</span> <span>سؤالًا قصيرًا تحدد موقعك في الطريق.</span> <span>أولًا في جبل الشروط الأربعة: العقيدة والفقه والتوبة والمجاهدة.</span> <span>ثم في جسر التزكية: الجوارح والعقل والقلب والروح.</span></p>
    <p class="meta">أجب بما أنت عليه الآن، لا بما تتمنّاه. التقييم صادق بقدر صدقك مع نفسك، ولا يغني عن نظر مرشدك.</p>
    <div class="btns"><button class="btn ok" data-tqgo="1">${T?'أعد التقييم':'ابدأ التقييم'}</button>${T?`<button class="btn" data-tqres="1">نتيجتي السابقة</button>`:''}</div></article></section>`}
function tqAsk(){const r=tqRun,q=TQ_Q[r.i],st=TQ_ST.find(s=>s.id===q.s),k=st.q.findIndex(x=>x[0]===q.t)+1;
  return `<section class="uy tqy"><div class="uy-pg"><i style="width:${r.i/TQ_Q.length*100}%"></i></div><p class="meta uy-n"><span dir="ltr">${r.i+1} / ${TQ_Q.length}</span></p>
   <article class="box pad uy-q"><p class="uy-pre"><span>${TQ_G[st.g]}</span> · <span>${st.t}</span> <span dir="ltr">${k}/3</span></p><h3>${q.t}</h3></article>
   <div class="uy-as v">${q.o.map((a,j)=>`<button class="btn${r.a[r.i]===j?' ok':''}" data-tqa="${j}">${a}</button>`).join('')}</div>
   <div class="btns"><button class="btn small" data-tqback="1"${r.i?'':' disabled'}>السابق</button><button class="btn small" data-tqquit="1">إيقاف</button></div></section>`}
function tqRes(){const T=S.tq,sc=tqScore(T.a),st=tqStart(sc),man=pathMan(),same=T.a.every(x=>x===T.a[0]),high=TQ_ST.every(s=>sc[s.id]>=2.8);
  if(same)return `<section class="uy tqy"><article class="box pad uy-bad"><h3>أجبتَ عن كل الأسئلة بجواب واحد</h3><p>أجب عن كل سؤال وحده، وأعد التقييم.</p><div class="btns"><button class="btn ok" data-tqgo="1">أعد التقييم</button></div></article></section>`;
  const row=s=>{const v=sc[s.id],l=tqLv(v);return `<div class="tq-r${st&&st.id===s.id?' cur':''}"><div class="tq-rt"><b>${s.t}</b><span class="tq-l l${l}">${TQ_LV[l]}</span></div><i class="pth-bar"><i style="width:${Math.round(v/3*100)}%"></i></i></div>`};
  const grp=g=>`<div class="sh" style="margin:16px 2px 8px"><h2>${TQ_G[g]}</h2></div><div class="box pad tq-g">${TQ_ST.filter(s=>s.g===g).map(row).join('')}</div>`;
  const pass=TQ_ST.filter(s=>s.g==='c'&&tqLv(sc[s.id])===3),applied=pass.length&&pass.every(s=>man[s.id]),info=st&&RM_INFO[st.id];
  return `<section class="uy tqy"><p class="meta uy-note">هذه مرآة لحالك اليوم، وليست حكمًا عليك. الله أعلم بما في القلوب.</p>
   ${high?`<p class="box pad uy-warn"><b class="verse">﴿فَلَا تُزَكُّوا أَنفُسَكُمْ﴾</b> <span>أجوبتك تكاد تبلغ الكمال في كل شيء. راجعها بصدق، واعرضها على مرشدك.</span></p>`:''}
   <div class="uy-hero"><b>${st?`<span>ابدأ من:</span> <span>${st.t}</span>`:'أنت ثابت في كل مراحل الطريق'}</b><span>${st?`<span>${TQ_G[st.g]}</span>${info?` · <span>${info[0]}</span>`:''}`:'فاثبت، واعرض حالك على مرشدك.'}</span></div>
   ${st?`<div class="btns tq-go"><button class="btn ok" data-go="${st.g==='c'?st.id:st.id==='nafs'?'qalbruh':st.id==='jawarih'?'tazkiya':st.id}"><span>افتح</span> «<span>${st.t}</span>»</button></div>`:''}
   ${grp('c')}${grp('b')}
   ${pass.length?`<article class="box pad tq-ap"><h3>${applied?'✓ ثبّتّ موقعك على الخريطة':'ثبّت موقعك على الخريطة'}</h3><p><span>تُحتسب لك على الخريطة المراحل التي أنت ثابت فيها من جبل الشروط:</span> ${pass.map(s=>`<b>${s.t}</b>`).join('<span>، </span>')}. <span>أما مراحل التزكية فلا تُقطع إلا بالعمل.</span></p>
     <div class="btns"><button class="btn${applied?'':' ok'}" data-tqapply="${applied?0:1}">${applied?'ألغِ التثبيت':'ثبّت موقعي'}</button></div></article>`:''}
   <p class="meta"><span>آخر تقييم:</span> <span dir="ltr">${T.at}</span>. <span>أعد التقييم كل بضعة أشهر لترى ما تغيّر.</span></p>
   <div class="btns"><button class="btn" data-tqgo="1">أعد التقييم</button><button class="btn" data-go="roadmap">الخريطة</button></div></section>`}
function viewTaqyim(){if(tqRun)return tqAsk();if(tqView==='qs')return tqIntro();if(tqView==='first'||!S.tq)return tqFirst();return S.tq.a?tqRes():tqNew()}
/* the invitation on the map, and a short reminder of the result */
function tqCard(){const T=S.tq;if(S.demo)return '';
  if(T&&!T.a)return prepState().status==='idle'?`<button class="box tq-inv" data-go="taqyim"><b>ابدأ رحلتك إلى مرضاة الله</b><small>المرحلة التمهيدية، ثم جبل الشروط، ثم جسر التزكية</small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`:'';
  if(!T)return `<button class="box tq-inv" data-go="taqyim"><b>قيّم مستواك الروحي</b><small><span dir="ltr">${TQ_Q.length}</span> <span>سؤالًا تحدد موقعك في جبل الشروط وجسر التزكية</span></small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`;
  const st=tqStart(tqScore(T.a));
  return `<button class="box tq-inv" data-go="taqyim"><b>${st?`<span>مستواك: ابدأ من</span> <span>${st.t}</span>`:'مستواك الروحي'}</b><small><span>آخر تقييم:</span> <span dir="ltr">${T.at}</span> · <span>النتيجة وإعادة التقييم</span></small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tqyes],[data-tqno],[data-tqbegin],[data-tqgo],[data-tqa],[data-tqback],[data-tqquit],[data-tqres],[data-tqapply],[data-go="taqyim"]');if(!b)return;const d=b.dataset;
  if(d.go==='taqyim'){tqView=null;tqRun=null;return}
  e.stopPropagation();
  if(d.tqyes){tqView='qs';render();SCR().scrollTo(0,0);return}
  if(d.tqno){S.tq={new:1,at:TODAY,t:Date.now()};tqView=null;save();render();SCR().scrollTo(0,0);return}
  if(d.tqbegin){const P=prepState();if(P.status==='idle'){P.status='active';P.start=TODAY;P.log={}}try{prepOpen=true}catch(x){}save();go('tazkiya');return}
  if(d.tqgo){tqRun={i:0,a:[],t:Date.now()};tqView=null;render();SCR().scrollTo(0,0);return}
  if(d.tqres){tqView=null;render();return}
  if(d.tqquit){tqRun=null;tqView=S.tq?null:'first';render();return}
  if(d.tqback){tqRun.i=Math.max(0,tqRun.i-1);render();return}
  if(d.tqa!==undefined&&tqRun){tqRun.a[tqRun.i]=+d.tqa;
    if(tqRun.i<TQ_Q.length-1){tqRun.i++;setTimeout(()=>{render();SCR().scrollTo(0,0)},140);b.classList.add('ok');return}
    S.tq={a:tqRun.a.slice(),at:TODAY,t:Date.now(),ms:Date.now()-tqRun.t};tqRun=null;tqView=null;save();render();SCR().scrollTo(0,0);return}
  if(d.tqapply){const man=pathMan(),sc=tqScore(S.tq.a);TQ_ST.filter(s=>s.g==='c'&&tqLv(sc[s.id])===3).forEach(s=>{if(d.tqapply==='1')man[s.id]=man[s.id]||TODAY;else delete man[s.id]});save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
},true);
VIEWS.taqyim=viewTaqyim;
