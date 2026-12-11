/* ---------- «خريطة الطريق»: the path as a winding road you can read on a phone.
   Three stages (the mountain of conditions, the bridge of tazkiya, the mountain of goals), each station a node
   whose state is drawn (done, here, to renew, ahead). A tap opens the station in a sheet. ---------- */
const RMP_ROW=78,RMP_UNIT={aqida:'مسألة',fiqh:'مسألة',tawba:'ليلة محاسبة',mujahada:'يومًا',jawarih:'جوارح',aql:'مستويات',nafs:'درجات'};
const RMP_IC={c:'<path d="M3 20l6-10 4 6 3-4 5 8z"/>',b:'<path d="M3 15h18M5 15c2-5 4-7 7-7s5 2 7 7M8 15v4M16 15v4"/>',g:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z"/>'};
const rmpChev='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
function rmpState(P){const q=rmSeq(P),sh=rmShown(P),w=pathWhere(P),reg=q.slice(0,Math.floor(sh)).filter(x=>!x.done);
  return x=>x.done?'ok':reg.includes(x)?'warn':w&&w.x===x?'cur':'next'}
function rmpMeta(x){if(x.ind!=null)return x.sh?'<span>✓ أكّدها المرشد</span>':`<span>مؤشّر العلامة</span> <span dir="ltr">${x.n}%</span>`;
  return `<span dir="ltr">${x.n} / ${x.goal}</span> <span>${RMP_UNIT[x.id]||''}</span>`}
/* the organs: 0 nothing yet, 1 purified, 2 purified and illuminated (from the practice, or from the seeker's own assessment) */
function rmpOrgLv(id){const o=(S.organs||{})[id],T=typeof tqV3==='function'&&tqV3(S.tq)?S.tq:null;
  let v=!o?0:o.phase==='done'?2:o.phase==='tanwir'?1:o.phase==='tathir'&&(o.ready||o.parked)?1:0;
  if(T)v=Math.max(v,tqLv(T.org[id]));return v}
function rmpOrgans(){return `<div class="rmp-org"><div class="rmp-ol"><span>الجوارح السبع</span><span class="rmp-key"><span><i class="t"></i><span>تطهير</span></span><span><i class="n"></i><span>تنوير</span></span></span></div>
  <div class="rmp-og">${ORGANS.map(g=>{const v=rmpOrgLv(g.id);return `<button class="rmp-o" data-organ="${g.id}" aria-label="${esc(Tx(g.name))}"><small>${g.name}</small><span aria-hidden="true"><i class="t${v>=1?' on':''}"></i><i class="n${v>=2?' on':''}"></i></span></button>`}).join('')}</div></div>`}
function rmpStage(G,gi,stOf,rtl){const n=G.steps.length,H=n*RMP_ROW,done=G.steps.filter(x=>x.done).length;
  const side=i=>(i%2===0)===rtl?88:12,pt=G.steps.map((x,i)=>[side(i),i*RMP_ROW+32]);
  const seg=k=>{let d=`M${pt[0][0]} ${pt[0][1]}`;for(let i=1;i<=k;i++){const a=pt[i-1],b=pt[i],m=(a[1]+b[1])/2;d+=` C${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`}return d};
  let last=-1;G.steps.forEach((x,i)=>{if(x.done||stOf(x)==='cur')last=i});
  const nodes=G.steps.map((x,i)=>{const s=stOf(x),pl=side(i),R=pl>50;
    return `<button class="rmp-st s-${s}" data-rmst="${x.id}" style="top:${i*RMP_ROW}px"><span class="rmp-dot" style="left:${pl}%">${s==='ok'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':s==='warn'?'!':i+1}</span>
      <span class="rmp-lb" style="${R?'right':'left'}:calc(12% + 40px);text-align:${R?'right':'left'}">${s==='cur'?'<em>أنت هنا</em>':''}<b>${x.t}</b><small>${rmpMeta(x)}</small></span></button>`}).join('');
  return `<section class="rmp-stage k-${G.k}"><div class="rmp-sh"><span class="rmp-n"><svg viewBox="0 0 24 24" aria-hidden="true">${RMP_IC[G.k]}</svg></span><span class="rmp-tt"><b>${G.t}</b><small>${G.sub}</small></span><span class="rmp-c" dir="ltr">${done} / ${n}</span></div>
   ${G.k==='b'?rmpOrgans()+tqCard():''}
   <div class="rmp-road" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="rmp-p0" d="${seg(n-1)}"/>${last>0?`<path class="rmp-p1" d="${seg(last)}"/>`:''}</svg>${nodes}</div></section>`}
function viewRmap(){const P=pathData(),w=pathWhere(P),pc=pathPct(P),stOf=rmpState(P),rtl=RTL();endLoad();
  const q=rmSeq(P),reg=q.filter(x=>stOf(x)==='warn');
  const frac=G=>G.steps.reduce((a,x)=>a+(x.done?1:Math.min(1,x.n/x.goal)),0)/G.steps.length;
  const C=2*Math.PI*32,dash=(C*pc/100).toFixed(1);
  let nx='',sub='';if(w){const x=w.x;const bt=(x.id==='aqida'||x.id==='fiqh')?bkNextTitles(x.id,1):[];
    nx=bt.length?`<span>تابع:</span> <span class="notr" lang="${bkLang(x.id)}">${esc(bt[0])}</span>`:`<span>تابع:</span> <span>${x.t}</span>`;sub=rmpMeta(x)}
  const card=`<div class="box rmp-me" role="status"><div class="rmp-mr"><span class="rmp-ring"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="32"/><circle class="on" cx="38" cy="38" r="32" stroke-dasharray="${dash} ${C.toFixed(1)}" transform="rotate(-90 38 38)"/></svg><b dir="ltr">${pc}%</b></span>
     <span class="rmp-mt"><small>${w?'أنت الآن في':'بلغت آخر الخريطة'}</small><b>${w?`<span>${w.g.t}</span> · <span>${w.x.t}</span>`:'فاثبت على الطريق'}</b>${sub?`<small>${sub}</small>`:''}</span></div>
    <div class="rmp-bars" aria-hidden="true">${P.map((G,i)=>{const f=Math.round(frac(G)*100);return `<span class="${f>0?'on':''}"><i><i style="width:${f}%"></i></i><small>${['الشروط','التزكية','الأهداف'][i]}</small></span>`}).join('')}</div>
    ${reg.length?`<p class="rm-warn"><span>جدّد عهدك هنا:</span> ${reg.map(x=>`<span>${x.t}</span>`).join('، ')}</p>`:''}
    ${w?`<button class="btn ok rmp-go" data-go="${reg.length?reg[0].go:w.x.go}">${reg.length?`<span>جدّد:</span> <span>${reg[0].t}</span>`:nx}</button>`:''}</div>`;
  return `<section class="rmp"><div class="rmp-hero"><img src="roadmap3-s.webp" alt="" width="836" height="470" decoding="async"><div class="rmp-hb">
     <button class="rmp-hbtn" data-rmzoom="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg><span>الخريطة المصوّرة</span></button>
     <button class="rmp-hbtn" data-rhplay="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg><span>شاهد رحلة السالك</span></button></div></div>
   ${card}${pathPlanBox(P)}${P.map((G,i)=>rmpStage(G,i,stOf,rtl)).join('')}
   <p class="meta rmp-how">اضغط على أي محطة لتعرف غايتها وما المطلوب منك فيها.</p></section>`}
/* the station sheet */
function rmpSheet(id){const P=pathData(),stOf=rmpState(P);let G=null,x=null,i=0;P.forEach(g=>g.steps.forEach((s,k)=>{if(s.id===id){G=g;x=s;i=k}}));if(!x)return;
  const s=stOf(x),I=RM_INFO[x.id]||['',[]],pc=Math.round(Math.min(1,x.n/x.goal)*100);
  let extra='';if(x.id==='aqida'||x.id==='fiqh'){const lg=bkLang(x.id),D=bkData(x.id,lg),st=bkS(x.id),L=BK[x.id].L;
    if(D)extra=`<div class="rmp-chs">${D.map((c,ci)=>{const n=c.s.length,r=c.s.filter((z,si)=>st.read[bkKey(L,ci,si)]).length;return `<div class="${r===n?'ok':r?'on':''}"><i aria-hidden="true"></i><span class="notr" lang="${lg}">${esc(c.t)}</span><small dir="ltr">${r} / ${n}</small></div>`}).join('')}</div>`;else{bkLoad(x.id,lg);let k=0;const t=()=>{const o=document.getElementById('bsheet');if(!o||o.hidden||o.dataset.rmp!==id)return;if(bkData(x.id,lg))return rmpSheet(id);if(++k<20)setTimeout(t,300)};setTimeout(t,300)}}
  if(x.id==='jawarih')extra=rmpOrgans();
  const lbl={ok:'أتممتها',cur:'أنت هنا',warn:'جدّد عهدك هنا',next:'لم تبلغها بعد'}[s];
  sheetOpen(`<div class="rmp-sht s-${s}"><div class="rmp-sth"><span class="rmp-dot">${s==='ok'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':i+1}</span>
    <span><small><span>${G.t}</span> · <span>المحطة</span> <span dir="ltr">${i+1} / ${G.steps.length}</span></small><h2>${x.t}</h2></span><em>${lbl}</em></div>
    ${I[0]?`<p class="rmp-aim">${I[0]}</p>`:''}
    <div class="rmp-pr"><div><span>${x.ind!=null?'مؤشّر العلامة من أعمالك':'تقدّمك في هذه المحطة'}</span><b dir="ltr">${x.ind!=null?x.n+'%':x.n+' / '+x.goal}</b></div><i><i style="width:${pc}%"></i></i>${x.sh?'<p class="pth-sh">✓ أكّدها المرشد</p>':''}</div>
    ${extra}
    <div class="rmp-need"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg><p><b>تكتمل المحطة:</b> <span>${x.hint}</span></p></div>
    ${I[1].length?`<div class="pth-lk">${I[1].map(([g,t])=>`<button class="chip" data-go="${g}">${t}</button>`).join('')}</div>`:''}
    <div class="rmp-sb"><button class="btn ok" data-go="${x.go}">${s==='ok'?'افتح':x.n>0?'تابع':'ابدأ الآن'}</button>${x.auto?'':`<button class="btn${x.man?' ok':''}" data-rmman="${x.id}">${x.man?'✓ سجّلته':(G.k==='g'?'أجد هذا في نفسي':'سجّلت أني أتممته')}</button>`}</div></div>`,'rmp-bs');const o=document.getElementById('bsheet');if(o)o.dataset.rmp=id}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rmst],[data-rmman]');if(!b)return;e.preventDefault();e.stopPropagation();const d=b.dataset;
  if(d.rmst)return rmpSheet(d.rmst);
  const m=pathMan();if(m[d.rmman])delete m[d.rmman];else m[d.rmman]=TODAY;save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);rmpSheet(d.rmman)},true);
/* «الطريق»: the provisions of the road, with the map in the middle */
function viewRoadmapHub(){const P=pathData(),w=pathWhere(P),pc=pathPct(P);endLoad();
  const t=id=>`<button class="sm-tile" data-go="${id}">${ilSvg(id)}<span>${SMT[id]}</span></button>`;
  return `<section class="rmh"><div class="sh sm-sh"><h2>زاد الطريق</h2></div><div class="sm-tiles rmh-t">${t('h_ibadat')}${t('h_ruh')}
    <button class="sm-tile rmh-map" data-go="rmap"><span class="rmh-im"><img src="roadmap3-s.webp" alt="" width="836" height="470" loading="lazy" decoding="async"><i class="rmh-pc" dir="ltr">${pc}%</i></span>
     <span class="rmh-tx"><b>خريطة الطريق</b><small>${w?`<span>أنت هنا:</span> <span>${w.x.t}</span>`:'بلغت آخر الخريطة'}</small></span></button>
    ${t('h_ilm')}${t('tools')}</div></section>`}
