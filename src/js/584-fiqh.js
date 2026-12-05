/* ---------- «الفقه»: the two levels of Hanafi fiqh, as a reader: chapters → sections, with search and «قرأته» marks ---------- */
const FQ_IC={'مدخل':'book','الطهارة':'drop','الوضوء':'drop','الغسل':'drop','الحيض والنفاس':'heart','التيمم':'hand','الصلاة':'rug','صلوات مخصوصة':'mosque','الصيام':'fast','الزكاة':'hand','صدقة الفطر':'hand','الحج':'walk'};
const FQ_LV=[['l1','المستوى الأول','دليل مبسط'],['l2','المستوى الثاني','المعرفة الأساسية بالتفصيل']];
const FQC={};
function fqData(L){if(FQC[L])return FQC[L];const ch=[];let C=null,X=null;
  (FQ_MD[L]||'').split('\n').forEach(l=>{if(/^# /.test(l)){C={t:l.slice(2).trim(),s:[]};ch.push(C);X=null;return}
    if(/^## /.test(l)){X={t:l.slice(3).trim(),b:[]};C.s.push(X);return}
    if(!l.trim())return;if(!X){X={t:C.t,b:[]};C.s.push(X)}X.b.push(l)});
  return FQC[L]=ch}
const fqS=()=>{S.fq=S.fq||{L:'l1',c:null,read:{}};S.fq.read=S.fq.read||{};return S.fq};
const fqKey=(L,c,s)=>L+'.'+c+'.'+s;
const fqNorm=t=>String(t||'').replace(/[ً-ْٰ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
/* the light markup → HTML */
function fqInline(t){return esc(t).replace(/«([^»]{1,200})»/g,'«<b>$1</b>»')}
function fqBlocks(lines){let h='',i=0;
  const isItem=l=>/^- /.test(l),isBreak=l=>/^(### |\||@|! |- )/.test(l);
  while(i<lines.length){const l=lines[i];
    if(/^### /.test(l)){h+=`<h4>${esc(l.slice(4))}</h4>`;i++;continue}
    if(/^\|/.test(l)){const R=[];while(i<lines.length&&/^\|/.test(lines[i])){R.push(lines[i].replace(/^\||\|$/g,'').split('|').map(x=>x.trim()));i++}
      h+=`<div class="fq-tw"><table class="fq-t"><thead><tr>${R[0].map(x=>`<th>${fqInline(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(x=>`<td>${fqInline(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
    if(/^@chips /.test(l)){const p=l.slice(7).split('|').map(x=>x.trim());h+=`<div class="fq-chips"><b>${esc(p[0])}</b><div>${p.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`;i++;continue}
    if(/^@flow /.test(l)){const p=l.slice(6).split('|').map(x=>x.trim());h+=`<ol class="fq-flow">${p.map(x=>{const m=x.match(/^(نعم|لا)(.*?):\s*(.*)$/);return m?`<li class="${m[1]==='نعم'?'y':'n'}"><em>${esc(m[1]+m[2])}</em> ${fqInline(m[3])}</li>`:`<li class="qn">${fqInline(x)}</li>`}).join('')}</ol>`;i++;continue}
    if(/^! /.test(l)){h+=`<p class="fq-note">${fqInline(l.slice(2))}</p>`;i++;continue}
    if(/^> /.test(l)){h+=`<p class="fq-q">${fqInline(l.slice(2))}</p>`;i++;continue}
    if(isItem(l)){let lis='';while(i<lines.length&&isItem(lines[i])){const t=lines[i].slice(2);i++;const kids=[];
        while(i<lines.length&&!isBreak(lines[i])){kids.push(lines[i].replace(/^  /,''));i++}
        lis+=`<li><p>${fqInline(t)}</p>${kids.length?fqSub(kids):''}</li>`}
      h+=`<ol class="fq-ol">${lis}</ol>`;continue}
    if(/^\s+- /.test(l)){let u='';while(i<lines.length&&/^\s+- /.test(lines[i])){u+=`<li>${fqInline(lines[i].replace(/^\s+- /,''))}</li>`;i++}h+=`<ol class="fq-ol fq-a" type="a">${u}</ol>`;continue}
    if(/^\s*\* /.test(l)){let u='';while(i<lines.length&&/^\s*\* /.test(lines[i])){u+=`<li>${fqInline(lines[i].replace(/^\s*\* /,''))}</li>`;i++}h+=`<ul class="fq-ul">${u}</ul>`;continue}
    h+=`<p>${fqInline(l)}</p>`;i++}
  return h}
/* what hangs under a numbered item: sub-items (a, b…), bullets, du'as, a line of explanation */
function fqSub(L){let h='',i=0;while(i<L.length){const l=L[i];
    if(/^- /.test(l)){let s='';while(i<L.length&&/^- /.test(L[i])){s+=`<li>${fqInline(L[i].slice(2))}</li>`;i++;while(i<L.length&&/^> /.test(L[i])){s=s.replace(/<\/li>$/,`<p class="fq-q">${fqInline(L[i].slice(2))}</p></li>`);i++}}h+=`<ol class="fq-ol fq-a" type="a">${s}</ol>`;continue}
    if(/^\s*\* /.test(l)){let u='';while(i<L.length&&/^\s*\* /.test(L[i])){u+=`<li>${fqInline(L[i].replace(/^\s*\* /,''))}</li>`;i++}h+=`<ul class="fq-ul">${u}</ul>`;continue}
    if(/^> /.test(l)){h+=`<p class="fq-q">${fqInline(l.slice(2))}</p>`;i++;continue}
    h+=`<p>${fqInline(l)}</p>`;i++}
  return h}
const fqLv=L=>FQ_LV.find(x=>x[0]===L)||FQ_LV[0];
function fqNextTitles(n){const st=fqS(),o=[];for(const [L] of FQ_LV){fqData(L).forEach((c,ci)=>c.s.forEach((s,si)=>{if(o.length<n&&!st.read[fqKey(L,ci,si)])o.push(s.t)}));if(o.length>=n)break}return o}
function viewFiqh(){const st=fqS(),D=fqData(st.L),[,lt,ls]=fqLv(st.L);
  const tabs=`<div class="rtabs fq-tabs" role="tablist">${FQ_LV.map(([k,t,s])=>`<button role="tab" class="${st.L===k?'on':''}" aria-selected="${st.L===k}" data-fql="${k}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>`;
  const search=`<div class="fq-sr"><input type="search" class="fq-qi" data-fqq="1" placeholder="${esc(Tx('ابحث في المسائل الفقهية…'))}" aria-label="${esc(Tx('بحث'))}" autocomplete="off"></div><div id="fqRes" hidden></div>`;
  const head=`<div class="box pad fq-hd"><p class="fq-mz">على المذهب الحنفي</p>${LANG!=='ar'?'<p class="meta">هذا المحتوى متوفر بالعربية حاليًا.</p>':''}${tabs}${search}</div>`;
  let body;
  if(st.c===null||st.c===undefined||!D[st.c]){
    body=`<div class="fq-grid">${D.map((c,ci)=>{const n=c.s.length,r=c.s.filter((s,si)=>st.read[fqKey(st.L,ci,si)]).length;
      return `<button class="fq-card${r===n?' done':''}" data-fqc="${ci}">${amIcN(FQ_IC[c.t]||'book')}<b class="notr" lang="ar">${esc(c.t)}</b><small><span dir="ltr">${r} / ${n}</span></small><i class="fq-bar" aria-hidden="true"><i style="width:${Math.round(r/n*100)}%"></i></i></button>`}).join('')}</div>`}
  else{const c=D[st.c],ci=st.c;
    body=`<div class="fq-ch"><button class="btn small" data-fqc="-1">كل الأبواب</button><h2 class="notr" lang="ar">${esc(c.t)}</h2><span class="meta">${esc(Tx(lt))}</span></div>
     <div class="fq-secs notr" lang="ar" dir="rtl">${c.s.map((s,si)=>{const k=fqKey(st.L,ci,si),rd=!!st.read[k];
       return `<details class="fq-sec${rd?' rd':''}" id="fq-${k.replace(/\./g,'-')}" data-fqk="${k}"${st.o===k?' open':''}><summary><span class="fq-n" dir="ltr">${si+1}</span><b>${esc(s.t)}</b>${rd?'<i class="fq-ok" aria-label="قرأته">✓</i>':''}</summary>
        <div class="fq-body">${fqBlocks(s.b)}<button class="btn small${rd?'':' ok'} fq-rdb" data-fqread="${k}">${rd?'✓ قرأته':'قرأته'}</button></div></details>`}).join('')}</div>
     <div class="fq-nav">${ci>0?`<button class="btn" data-fqc="${ci-1}">‹ <span class="notr" lang="ar">${esc(D[ci-1].t)}</span></button>`:'<span></span>'}${ci<D.length-1?`<button class="btn ok" data-fqc="${ci+1}"><span class="notr" lang="ar">${esc(D[ci+1].t)}</span> ›</button>`:''}</div>`}
  return `<section class="fq">${head}<div id="fqMain">${body}</div></section>`}
const amIcN=n=>`<span class="amx-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${AMI[n]||AMI.book}</svg></span>`;
function fqSearch(q){const box=document.getElementById('fqRes'),main=document.getElementById('fqMain');if(!box)return;q=fqNorm(q.trim());
  if(q.length<2){box.hidden=true;box.innerHTML='';if(main)main.hidden=false;return}
  const R=[];for(const [L,lt] of FQ_LV)fqData(L).forEach((c,ci)=>c.s.forEach((s,si)=>{const txt=s.b.map(x=>x.replace(/^\s*(#+|>|\*|!|-|@\S+)\s*/,'').replace(/\|/g,' ')).join(' ').replace(/[\u064B-\u0652\u0670]/g,''),N=fqNorm(s.t+' '+txt),p=N.indexOf(q);
    if(p>=0){const k=fqNorm(txt).indexOf(q),j=Math.max(0,k-40);R.push({L,lt,ci,si,c:c.t,t:s.t,sn:k>=0?(j?'…':'')+txt.slice(j,j+130)+'…':''})}}));
  if(main)main.hidden=true;box.hidden=false;
  box.innerHTML=R.length?`<p class="meta"><span>${esc(Tx('النتائج:'))}</span> <span dir="ltr">${R.length}</span></p>`+R.slice(0,60).map(r=>`<button class="fq-hit" data-fqgo="${r.L}|${r.ci}|${r.si}"><small><span>${esc(Tx(r.lt))}</span> · <span class="notr" lang="ar">${esc(r.c)}</span></small><b class="notr" lang="ar">${esc(r.t)}</b>${r.sn?`<span class="notr" lang="ar">${esc(r.sn)}</span>`:''}</button>`).join(''):`<p class="meta">${esc(Tx('لا توجد نتائج.'))}</p>`}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.matches&&t.matches('[data-fqq]'))fqSearch(t.value)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fql],[data-fqc],[data-fqread],[data-fqgo]');if(!b||screen!=='fiqh')return;e.preventDefault();const st=fqS(),d=b.dataset;
  if(d.fql){st.L=d.fql;st.c=null;st.o=null;save();render();try{SCR().scrollTo(0,0)}catch(x){}return}
  if(d.fqc!==undefined){const c=+d.fqc;st.c=c<0?null:c;st.o=null;save();render();try{SCR().scrollTo(0,0)}catch(x){}return}
  if(d.fqread){if(st.read[d.fqread])delete st.read[d.fqread];else st.read[d.fqread]=1;st.o=d.fqread;save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
  if(d.fqgo){const [L,ci,si]=d.fqgo.split('|');st.L=L;st.c=+ci;st.o=fqKey(L,+ci,+si);save();render();
    setTimeout(()=>{const el=document.getElementById('fq-'+st.o.replace(/\./g,'-'));if(el){const s=SCR();s.scrollTo({top:el.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-80,behavior:'smooth'})}},60)}});
/* keep the open section when the page is drawn again */
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('fq-sec')&&d.open){fqS().o=d.dataset.fqk}},true);
