/* ---------- screens: wudu / salat step by step, like the umrah guide; with khushu tabs (SLH / WDH) ---------- */
function viewGuide(k){const G=(GUIDES[k][LANG]||GUIDES[k].ar),n=G.steps.length;S.gStep=S.gStep||{};const i=Math.max(0,Math.min(n-1,S.gStep[k]||0)),x=G.steps[i],dir=LANG==='ar'||LANG==='ur'?'rtl':'ltr';
  const HD=k==='salat'?SLH:k==='wudu'?WDH:null,H=HD?(HD[LANG]||HD.ar):null,px=k==='salat'?'sl':'wd';S.gTab=S.gTab||{};if(S.slTab&&!S.gTab.salat)S.gTab.salat=S.slTab;const W=k==='wudu',TBS=W?['steps','inner']:['prep','steps','after','kh'];let tb=H?(S.gTab[k]||TBS[0]):'steps';if(!TBS.includes(tb))tb=TBS[0];
  const tabs=H?`<div class="rtabs sl-tabs${W?' sl-t2':' sl-t4'}" role="tablist">${TBS.map((t,j)=>`<button role="tab" class="notr ${tb===t?'on':''}" aria-selected="${tb===t}" data-sltab="${k}:${t}" dir="${dir}">${H.tabs[j]}</button>`).join('')}</div>`:'';
  const img=im=>im&&IL_IMG.has(im)?ilSvg(im,'sl-img'):'';
  const card=(t,b,ex,im)=>`<article class="box sl-c tts-s">${img(im)}<div class="sl-cb"><h3 class="notr" dir="${dir}">${t}</h3><p class="notr" dir="${dir}">${b}</p>${ex||''}</div></article>`;
  const arBox=(t,a,m)=>`<div class="sl-nur"><b class="notr" dir="${dir}">${t}</b><p class="notr ar-q" dir="rtl" lang="ar">${a}</p>${m?`<p class="notr sl-m" dir="${dir}">${m}</p>`:''}</div>`;
  const src=H?`<p class="meta notr sl-src" dir="${dir}">${H.src}</p>`:'';
  if(W&&tb==='inner')return wdInner(H,tabs,src,dir,arBox);
  if(!W&&tb==='kh')return `<section class="um gd sl sl-kh">${tabs}${khBody()}</section>`;
  /* «بوابة الحضور»: only «الصلاة لقاء» — you have an appointment with your Lord — then the guided gate itself */
  if(H&&tb==='prep')return `<section class="um gd sl">${tabs}${card(H.prep[0][0],H.prep[0][1],'',px+'p1')}
   <button class="bw-entry" data-go="bawwaba"><b>ادخل بوابة الحضور</b><small>دقيقتان قبل التكبير: المفاتيح الثلاثة ودعاء النور مع التنفّس</small></button>
   <div class="msh-nav"><button class="btn ok notr" data-sltab="${k}:steps" dir="${dir}">${H.tabs[1]}</button></div>${src}</section>`;
  if(H&&tb==='after')return `<section class="um gd sl">${tabs}${k==='salat'?tsbBtn():''}${card(H.after[3][0],H.after[3][1],'',px+'a4')}${src}</section>`;
  if(H&&tb==='lv')return `<section class="um gd sl">${tabs}<p class="sl-lead notr" dir="${dir}">${H.lvLead}</p>
   <ol class="sl-lv">${H.lv.map((l,j)=>`<li class="box pad"><p class="sl-k notr" dir="${dir}">${H.lvN} ${H.lvPre?(j?j:H.lvPre):j+1}</p><h3 class="notr" dir="${dir}">${l[0]}</h3><p class="notr" dir="${dir}">${l[1]}</p>${l[2]?`<p class="sl-sj notr" dir="${dir}">${l[2]}</p>`:''}</li>`).join('')}</ol>${src}</section>`;
  const hz=H&&!W&&H.heart[i]?`<div class="box sl-heart sl-c tts-s">${img(px+'h'+(i+1))}<div class="sl-cb"><b class="notr" dir="${dir}">${H.heartT}</b><p class="notr" dir="${dir}">${H.heart[i]}</p>${H.heartN&&i>0&&i!==3&&i!==7?`<p class="notr sl-hn" dir="${dir}">${H.heartN}</p>`:''}</div></div>`:'';
  return `<section class="um gd${H?' sl':''}">${tabs}
   <div class="um-dots" role="tablist">${G.steps.map((s,j)=>`<button class="${j===i?'on':j<i?'past':''}" role="tab" aria-selected="${j===i}" data-gstep="${k}:${j}" aria-label="${j+1}">${j+1}</button>`).join('')}</div>
   <article class="um-card gd-card${k==='salat'?' gd-noim':''}">${k==='salat'?'':ilSvg((k==='wudu'?'w':'s')+(i+1))}
    <div class="um-b tts-s"><p class="um-k nosay"><span>الخطوة</span> <span dir="ltr">${i+1} / ${n}</span></p><h3 class="notr" dir="${dir}">${x[0]}</h3><p class="notr gd-t" dir="${dir}">${x[1]}</p></div></article>
   ${hz}
   <div class="msh-nav"><button class="btn" data-gstep="${k}:${i-1}"${i?'':' disabled'}>السابق</button>${ttsBtn('استمع')}${i<n-1?`<button class="btn ok" data-gstep="${k}:${i+1}">التالي</button>`:H?`${W?`<button class="btn ok" data-sltab="${k}:inner">التالي</button>`:`<button class="btn ok notr" data-sltab="${k}:after" dir="${dir}">${H.tabs[2]}</button>`}`:`<button class="btn ok" data-gstep="${k}:0">من البداية</button>`}</div>
   ${H&&!W?`<details class="box pad sl-w"><summary class="notr" dir="${dir}">${H.wanderT}</summary><ul>${H.wander.map(w=>`<li class="notr" dir="${dir}">${w}</li>`).join('')}</ul></details>`:''}
   <details class="box pad gd-sum"><summary>${G.sum[0]}</summary><p class="notr" dir="${dir}">${G.sum[1]}</p></details>
   <p class="meta">على مذهب الإمام مالك. راجع التفاصيل مع مرشدك.</p>${W?'':src}</section>`}
/* «ما يجب استحضاره أثناء الوضوء»: each limb passes through the seven levels, from presence to effacement (book, chapter 10) */
function wdInner(H,tabs,src,dir,arBox){const n=H.st.length;S.gStep=S.gStep||{};const i=Math.max(0,Math.min(n-1,S.gStep.wdi||0)),x=H.st[i],last=i===n-1;
  return `<section class="um gd sl wdi">${tabs}<p class="sl-lead notr" dir="${dir}">${H.lead}</p>
   <div class="um-dots" role="tablist">${H.st.map((s,j)=>`<button class="${j===i?'on':j<i?'past':''}" role="tab" aria-selected="${j===i}" data-wdi="${j}" aria-label="${j+1}">${j+1}</button>`).join('')}</div>
   <article class="box wdi-c tts-s"><div class="wdi-im"><img src="il/wi${i+1}.webp" alt="" width="768" height="1152" decoding="async"></div>
    <div class="wdi-b"><p class="um-k nosay"><span class="notr" dir="${dir}">${H.stage}</span> <span dir="ltr">${i+1} / ${n}</span></p><h3 class="notr" dir="${dir}">${x.t}</h3><p class="notr wdi-d" dir="${dir}">${x.d}</p>
     <ol class="wdi-lv${x.lv.length===7?' l7':''}">${x.lv.map(([a,b],j)=>`<li style="--j:${j}"><b class="notr" dir="${dir}">${a}</b><p class="notr" dir="${dir}">${b}</p></li>`).join('')}</ol>
     ${last?arBox(H.duaT,WDH_DUA,H.duaM):''}</div></article>
   <div class="msh-nav"><button class="btn notr" data-wdi="${i-1}"${i?'':' disabled'} dir="${dir}">${H.prev}</button>${ttsBtn('استمع')}<button class="btn ok notr" data-wdi="${last?0:i+1}" dir="${dir}">${last?H.again:H.next}</button></div>
   <p class="meta notr sl-hn" dir="${dir}">${H.note}</p>${src}</section>`}
