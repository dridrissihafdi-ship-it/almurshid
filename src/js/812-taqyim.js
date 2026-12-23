/* ---------- «تقييم المستوى الروحي»: where the seeker stands in tazkiya, and nothing else.
   1. Does he know what tazkiya is, and has he begun its stages?
      No  → what tazkiya is and its three stages (the limbs, the mind, the heart), then the preparatory stage is proposed.
      Yes → he ticks, for each of the seven limbs, purified (تطهير) and illuminated (تنوير); then where he is in the mind, then in the heart.
   The result says what is done and where to begin, and what he has done is fixed in التزكية (505-tz-prior), so he continues from there. */
const TQ_GEN={ayn:'العينين',udhun:'الأذنين',yad:'اليدين',qadam:'القدمين'},tqGen=g=>TQ_GEN[g.id]||g.name;
const TQ_KL={t:'تطهير',n:'تنوير'};
const TQ_LV=['لم تُطهَّر بعد','مطهّرة، تحتاج التنوير','مطهّرة ومنوّرة'];
const TQ_ST3=['لم أبدأها بعد','بدأتها ولم أتمّها','أتممتها'];
const TQ_MIND={aql:['تزكية العقل','في أيّ مرحلة أنت من تزكية العقل؟'],qalb:['تزكية القلب والروح','في أيّ مرحلة أنت من تزكية القلب والروح؟']};
let tqRun=null,tqView=null;
const tqV3=T=>!!(T&&T.v===3&&T.org);
const tqLv=x=>x&&x.n?2:x&&x.t?1:0;
/* where to begin: the first limb not purified and illuminated, then the mind, then the heart */
function tqStart(T){const g=ORGANS.find(o=>tqLv(T.org[o.id])<2);if(g)return {k:'org',g,ph:tqLv(T.org[g.id])?'n':'t'};
  if((T.aql||0)<2)return {k:'aql'};if((T.qalb||0)<2)return {k:'qalb'};return null}
const tqBan=()=>ilBan(IL_IMG.has('m_climb')?'m_climb':'tazkiya','tzc-img');
function tqFirst(){return `<section class="uy tqy">${tqBan()}
   ${rihlaCard('rh-in')}<article class="box pad tq-in"><h2>قبل أن تبدأ الرحلة</h2><h3>هل تعرف ما هي التزكية؟ وهل سبق لك أن بدأت مراحلها؟</h3>
    <p class="meta">على يد مرشد، أو في هذا الطريق: تطهير الجوارح وتنويرها، ثم تزكية العقل، ثم القلب.</p>
    <div class="uy-as v"><button class="btn" data-tqyes="1">نعم</button><button class="btn" data-tqno="1">لا</button></div></article></section>`}
/* «No»: what tazkiya is, its stages, and the preparatory stage that readies the seeker for the limbs */
function tqNew(){const st=k=>`<div class="tq-stg"><b>${TZ_INFO[k][0]}</b><p>${TZ_INFO[k][1]}</p></div>`;
  return `<section class="uy tqy">${tqBan()}
   <article class="box pad tq-in"><h2>ما هي التزكية؟</h2>
    <p>التزكية هي تطهير النفس مما يُغضب الله، وتنويرها بما يرضيه، حتى يصير السالك عبدًا يحبّه الله ويرضى عنه. وهي ثلاث مراحل، تُقطع بالترتيب:</p>
    ${st('jawarih')}${st('aql')}${st('qalb')}</article>
   <article class="box pad tq-in tq-prep"><h2>ابدأ بالمرحلة التمهيدية</h2><p>${TZ_INFO.prep[1]}</p><p class="meta">بعدها تبدأ المرحلة الأولى: تزكية الجوارح.</p>
    <div class="btns"><button class="btn ok" data-tqbegin="1">ابدأ المرحلة التمهيدية</button><button class="btn" data-go="home">لاحقًا</button></div>
    <p class="meta tq-alt"><button class="lnk" data-tqyes="1">بدأتَ التزكية من قبل؟ حدّد موقعك</button></p></article></section>`}
/* «Yes», step 1: the seven limbs, each with purified and illuminated */
function tqOrg(){const O=tqRun.org;
  const box=(g,k)=>{const on=!!(O[g.id]&&O[g.id][k]);return `<label class="tq-ck${on?' on':''}"><input type="checkbox" data-tqck="${g.id}" data-k="${k}"${on?' checked':''}><span>${TQ_KL[k]}</span></label>`};
  return `<section class="uy tqy"><p class="meta uy-n"><span dir="ltr">1 / 3</span></p>
   <article class="box pad uy-q"><p class="uy-pre">المرحلة الأولى: تزكية الجوارح</p><h3>ضع علامة على كل جارحة طهّرتها، وعلى كل جارحة نوّرتها</h3>
    <p class="meta">التطهير: ثلاثون يومًا متتالية بلا زلّة. والتنوير بعده: ثلاثون يومًا باستعمالها في الطاعة على السنّة.</p></article>
   <div class="box pad tq-ol">${ORGANS.map(g=>`<div class="tq-or"><b>${g.name}</b><div class="tq-cks">${box(g,'t')}${box(g,'n')}</div></div>`).join('')}</div>
   <div class="btns"><button class="btn ok" data-tqnext="aql">التالي</button><button class="btn small" data-tqquit="1">إيقاف</button></div></section>`}
/* «Yes», steps 2 and 3: the mind, then the heart */
function tqMind(k){const v=tqRun[k];
  return `<section class="uy tqy"><p class="meta uy-n"><span dir="ltr">${k==='aql'?2:3} / 3</span></p>
   <article class="box pad uy-q"><p class="uy-pre">${TZ_INFO[k][0]}</p><h3>${TQ_MIND[k][1]}</h3><p class="meta">${TZ_INFO[k][1]}</p></article>
   <div class="uy-as v">${TQ_ST3.map((a,j)=>`<button class="btn${v===j?' ok':''}" data-tqm="${k}" data-v="${j}">${a}</button>`).join('')}</div>
   ${v===1?tqPart(k):''}
   <div class="btns"><button class="btn small" data-tqnext="${k==='aql'?'org':'aql'}">السابق</button><button class="btn small" data-tqquit="1">إيقاف</button></div></section>`}
/* «begun, not finished»: how many levels of the mind, and how many degrees of each covenant, are done */
function tqPart(k){const opt=(n,v)=>Array.from({length:n},(_,i)=>`<option value="${i}"${i===v?' selected':''}>${i}</option>`).join('');
  const nx=k==='aql'?`<button class="btn ok" data-tqgo="qalb">التالي</button>`:`<button class="btn ok" data-tqfin="1">اعرض النتيجة</button>`;
  if(k==='aql')return `<div class="box pad tq-part"><label class="tq-pr"><span>كم مستوى أتممت من المستويات العشرة؟</span><select data-tqlv="aql">${opt(10,tqRun.aqlN||0)}</select></label><p class="meta">تُثبَّت هذه المستويات منجزة، وتبدأ من المستوى الذي يليها.</p><div class="btns">${nx}</div></div>`;
  const H=tqRun.ah||{};
  return `<div class="box pad tq-part"><p class="tq-ph">كم درجة أتممت من كل عهد؟</p>${AHD.map(a=>`<label class="tq-pr"><span>${ahN(a)} <small dir="ltr">(${a.lv.length})</small></span><select data-tqah="${a.id}">${opt(a.lv.length,H[a.id]||0)}</select></label>`).join('')}<p class="meta">تُثبَّت هذه الدرجات منجزة، وتبدأ من الدرجة التي تليها.</p><div class="btns">${nx}</div></div>`}
/* fix what the seeker has done in التزكية: never takes anything back */
function tqApply(T){if(!tqV3(T)||typeof priOrgN!=='function')return;let any=false;
  ORGANS.forEach(g=>{const l=tqLv(T.org[g.id]),o=S.organs[g.id];if(!o)return;if(l===2&&o.phase!=='done'){priOrgN(g.id);any=true}else if(l===1&&priCanT(o)){priOrgT(g.id);any=true}else if(l)any=true});
  if(T.aql===2)priTrUpTo('aql',10);else if(T.aql===1&&T.aqlN)priTrUpTo('aql',T.aqlN);
  AHD.forEach(a=>{if(T.qalb===2)priTrUpTo(a.id,a.lv.length);else if(T.qalb===1&&T.ah&&T.ah[a.id])priTrUpTo(a.id,T.ah[a.id])});
  if(any||T.aql||T.qalb)priPrep();T.ap=1}
function tqFinish(){S.tq={v:3,org:tqRun.org,aql:tqRun.aql||0,qalb:tqRun.qalb||0,aqlN:tqRun.aql===1?(tqRun.aqlN||0):0,ah:tqRun.qalb===1?(tqRun.ah||{}):{},at:TODAY,t:Date.now(),ms:Date.now()-tqRun.t};
  tqApply(S.tq);tqRun=null;tqView=null;save();try{pushSync()}catch(x){}}
function tqRes(){const T=S.tq,st=tqStart(T),pure=ORGANS.filter(g=>tqLv(T.org[g.id])>=1).length,lit=ORGANS.filter(g=>tqLv(T.org[g.id])===2).length;
  const row=g=>{const l=tqLv(T.org[g.id]);return `<div class="tq-r${st&&st.g&&st.g.id===g.id?' cur':''}"><div class="tq-rt"><b>${g.name}</b><span class="tq-l l${[0,2,3][l]}">${TQ_LV[l]}</span></div></div>`};
  const mrow=k=>{const v=T[k]||0;return `<div class="tq-r${st&&st.k===k?' cur':''}"><div class="tq-rt"><b>${TQ_MIND[k][0]}</b><span class="tq-l l${[0,2,3][v]}">${TQ_ST3[v]}</span></div></div>`};
  const where=!st?'':st.k==='org'?(st.ph==='n'?'تنوير ':'تطهير ')+tqGen(st.g):TQ_MIND[st.k][0];
  const open=!st?'':st.k==='org'?`<button class="btn ok" data-organ="${st.g.id}"><span>افتح</span> «<span>${st.g.name}</span>»</button>`:`<button class="btn ok" data-go="tazkiya"><span>افتح</span> «<span>${TQ_MIND[st.k][0]}</span>»</button>`;
  return `<section class="uy tqy"><p class="meta uy-note">هذه مرآة لحالك اليوم، وليست حكمًا عليك. الله أعلم بما في القلوب.</p>
   <div class="tq-sum"><div><b dir="ltr">${pure}/7</b><span>جوارح مطهّرة</span></div><div><b dir="ltr">${lit}/7</b><span>جوارح منوّرة</span></div></div>
   <div class="uy-hero"><b>${st?`<span>ابدأ من:</span> <span>${where}</span>`:'أتممت مراحل التزكية الثلاث'}</b><span>${st?(st.k==='org'?'ثلاثون يومًا لكل مرحلة: التطهير ثم التنوير.':'لكل مستوى ثلاثون يومًا متتالية.'):'فاثبت، واعرض حالك على مرشدك.'}</span></div>
   ${T.ap?'<p class="logged tq-fixed">ثُبّت ما أنجزته في باب التزكية، فتواصل من حيث وصلت.</p>':''}
   ${st?`<div class="btns tq-go">${open}</div>`:''}
   <div class="sh" style="margin:16px 2px 8px"><h2>تزكية الجوارح</h2></div><div class="box pad tq-g">${ORGANS.map(row).join('')}</div>
   <div class="sh" style="margin:16px 2px 8px"><h2>العقل والقلب</h2></div><div class="box pad tq-g">${mrow('aql')}${mrow('qalb')}</div>
   <p class="meta"><span>آخر تقييم:</span> <span dir="ltr">${T.at}</span>. <span>أعد التقييم كلما تقدّمت لترى ما تغيّر.</span></p>
   <div class="btns"><button class="btn" data-tqyes="1">أعد التقييم</button><button class="btn" data-go="tazkiya">التزكية</button></div></section>`}
function viewTaqyim(){if(tqRun)return tqRun.step==='org'?tqOrg():tqMind(tqRun.step);if(tqView==='first'||!S.tq)return tqFirst();return tqV3(S.tq)?tqRes():S.tq.new?tqNew():tqFirst()}
/* the invitation on the map, and a short reminder of the result */
function tqCard(){const T=S.tq;if(S.demo)return '';
  if(T&&T.new)return prepState().status==='idle'?`<button class="box tq-inv" data-go="taqyim"><b>ابدأ رحلتك إلى مرضاة الله</b><small>المرحلة التمهيدية، ثم تزكية الجوارح والعقل والقلب</small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`:'';
  if(!tqV3(T))return `<button class="box tq-inv" data-go="taqyim"><b>قيّم مستواك الروحي</b><small>أين أنت من التزكية؟ الجوارح، ثم العقل، ثم القلب</small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`;
  const st=tqStart(T),lit=ORGANS.filter(g=>tqLv(T.org[g.id])===2).length,where=!st?'':st.k==='org'?(st.ph==='n'?'تنوير ':'تطهير ')+tqGen(st.g):TQ_MIND[st.k][0];
  return `<button class="box tq-inv" data-go="taqyim"><b>${st?`<span>مستواك: ابدأ من</span> <span>${where}</span>`:'أتممت مراحل التزكية الثلاث'}</b><small><span dir="ltr">${lit}/7</span> <span>جوارح مطهّرة ومنوّرة</span> · <span>آخر تقييم:</span> <span dir="ltr">${T.at}</span></small><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tqyes],[data-tqno],[data-tqbegin],[data-tqnext],[data-tqm],[data-tqquit],[data-tqgo],[data-tqfin],[data-go="taqyim"]');if(!b)return;const d=b.dataset;
  if(d.go==='taqyim'){tqView=null;tqRun=null;return}
  e.stopPropagation();
  const top=()=>{render();SCR().scrollTo(0,0)};
  if(d.tqyes){const T=tqV3(S.tq)?S.tq:null;tqRun={step:'org',org:JSON.parse(JSON.stringify(T?T.org:{})),aql:T?T.aql:null,qalb:T?T.qalb:null,aqlN:T?T.aqlN||0:0,ah:T&&T.ah?Object.assign({},T.ah):{},t:Date.now()};tqView=null;return top()}
  if(d.tqno){S.tq={new:1,at:TODAY,t:Date.now()};tqView=null;save();return top()}
  if(d.tqbegin){const P=prepState();if(P.status==='idle'){P.status='active';P.start=TODAY;P.log={}}try{prepOpen=true}catch(x){}save();go('tazkiya');return}
  if(d.tqquit){tqRun=null;tqView=S.tq?null:'first';return top()}
  if(d.tqnext&&tqRun){tqRun.step=d.tqnext;return top()}
  if(d.tqgo&&tqRun){tqRun.step=d.tqgo;return top()}
  if(d.tqfin&&tqRun){tqFinish();return top()}
  if(d.tqm&&tqRun){tqRun[d.tqm]=+d.v;b.classList.add('ok');
    if(+d.v===1){const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
    if(d.tqm==='aql'){setTimeout(()=>{tqRun.step='qalb';top()},140);return}
    tqFinish();setTimeout(top,140);return}
},true);
/* the ticks: illuminated means purified first; un-purifying removes the illumination */
document.addEventListener('change',e=>{const s=e.target.closest('[data-tqlv],[data-tqah]');if(s&&tqRun){if(s.dataset.tqlv)tqRun.aqlN=+s.value;else (tqRun.ah=tqRun.ah||{})[s.dataset.tqah]=+s.value;return}
  const c=e.target.closest('[data-tqck]');if(!c||!tqRun)return;const id=c.dataset.tqck,k=c.dataset.k,O=tqRun.org[id]=tqRun.org[id]||{};
  O[k]=c.checked?1:0;if(k==='n'&&c.checked)O.t=1;if(k==='t'&&!c.checked)O.n=0;const y=SCR().scrollTop;render();SCR().scrollTo(0,y)});
VIEWS.taqyim=viewTaqyim;
/* an assessment made before this was fixed in التزكية: apply it once */
try{if(tqV3(S.tq)&&!S.tq.ap&&!S.demo){tqApply(S.tq);save()}}catch(e){}
