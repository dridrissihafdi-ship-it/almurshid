/* ---------- «أنجزتُها من قبل»: a seeker who crossed a stage before (with a murshid, or before the app)
   fixes it as done, so the tazkiya continues from where he is instead of starting again ---------- */
let tzPri=null;
function priPrep(){const P=prepState();if(P.status==='done')return;P.status='done';P.doneAt=TODAY;P.prior=1;if(!P.start)P.start=addDays(TODAY,-30)}
/* purified: like an organ taken out of «اليوم» after its purification; if it was being worked on, it stays in «اليوم» ready for illumination */
const priCanT=o=>!!o&&!(o.phase==='done'||o.phase==='tanwir'||o.ready||o.parked);
function priOrgT(id){const o=S.organs[id];if(!priCanT(o))return;const act=activeOrgans().some(g=>g.id===id);orgPark(o);o.prior=1;if(act){o.parked=false;orgSim(o)}}
/* illuminated: thirty kept days of illumination ending yesterday, so the organ is complete */
function priOrgN(id){const o=S.organs[id];if(!o||o.phase==='done')return;const s0=addDays(TODAY,-30);
  o.base={d:s0,ph:'tanwir',slips:(o.slips||[]).slice(),resets:o.resets||0,at:o.attempt||1};o.hist={};
  for(let d=s0;d<TODAY;d=addDays(d,1))o.hist[d]={v:'ok',f:'prior'};o.parked=false;o.prior=1;orgSim(o);o.today=null}
/* a level of the mind, or a degree of a covenant: the current one is done, the next one waits to be started */
function priTr(id){const A=trS(id),N=trN(id);if(A.done.length>=N)return;
  A.done.push({l:A.lvl,d:addDays(TODAY,-1),pr:1});if(A.lvl<N)A.lvl++;A.base=null;A.hist={}}
function priTrUpTo(id,n){const N=trN(id);n=Math.min(n,N);let g=0;while(trS(id).done.length<n&&g++<N)priTr(id)}
function priBox(key,label,warn){
  if(tzPri===key)return `<div class="confirm pri-c"><span>${warn}</span><div class="btns"><button class="btn ok" data-priyes="${key}">نعم، أنجزتها من قبل</button><button class="btn" data-prino="1">تراجع</button></div></div>`;
  return `<button class="btn small pri-b" data-pri="${key}">${label}</button>`}
const PRI_Q='<p class="meta pri-q">أنجزت هذه المرحلة من قبل، على يد مرشد أو قبل التطبيق؟ ثبّتها منجزةً، وواصل من حيث وصلت.</p>';
function priPrepBox(){const P=prepState();if(P.status==='done'||tzDate)return '';
  return `<div class="pri-w">${PRI_Q}${priBox('prep','أنجزتُ المرحلة التمهيدية من قبل','تُسجَّل المرحلة التمهيدية منجزة، وتنتقل إلى تزكية الجوارح.')}</div>`}
function priOrgBox(id){const o=S.organs[id];if(!o||o.phase==='done'||tzDate)return '';
  return `<div class="box pad pri-w">${PRI_Q}<div class="pri-bs">${priCanT(o)?priBox('ot:'+id,'أنجزتُ تطهيرها من قبل','يُسجَّل تطهير هذه الجارحة منجزًا، فتنتقل إلى تنويرها.'):''}${priBox('on:'+id,'أنجزتُ تطهيرها وتنويرها من قبل','تُسجَّل تزكية هذه الجارحة كاملة: التطهير والتنوير.')}</div></div>`}
function priTrBox(id){const A=trS(id),N=trN(id);if(A.done.length>=N||tzDate)return '';const aq=id==='aql';
  return `<div class="pri-w">${PRI_Q}${priBox('tr:'+id,aq?'أنجزتُ هذا المستوى من قبل':'أنجزتُ هذه الدرجة من قبل',aq?`<span>يُسجَّل المستوى</span> ${A.lvl} <span>منجزًا، وتنتقل إلى ما بعده.</span>`:`<span>تُسجَّل الدرجة</span> ${A.lvl} <span>منجزة، وتنتقل إلى ما بعدها.</span>`)}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pri],[data-priyes],[data-prino]');if(!b)return;e.stopPropagation();const d=b.dataset,y=SCR().scrollTop;
  if(d.prino)tzPri=null;else if(d.pri)tzPri=d.pri;
  else{const [k,id]=d.priyes.split(':');if(k==='prep')priPrep();else if(k==='ot')priOrgT(id);else if(k==='on')priOrgN(id);else if(k==='tr')priTr(id);
    tzPri=null;save();try{pushSync()}catch(x){}}
  render();SCR().scrollTo(0,y)},true);
