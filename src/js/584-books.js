/* ---------- the two books of «جبل الشروط»: «الفقه» (Hanafi fiqh) and «العقيدة» (the creed of Ahl al-Sunnah), as one reader:
   chapters → sections, with search and «قرأته» marks. Each book is a light-markup text, one file per language,
   books/<id>.<lang>.txt, fetched when first opened and kept for offline reading by the service worker.
   Every language of a book has the same chapters and sections in the same order, so the «قرأته» marks are shared. ---------- */
const BK={
  fiqh:{st:'fq',L:'f',langs:['ar','en','fr','es','ru','ur'],n:124,mz:'على المذهب الحنفي',ph:'ابحث في المسائل الفقهية…',
    ic:['book','drop','drop','drop','heart','hand','rug','mosque','fast','hand','hand','walk']},
  aqida:{st:'aq',L:'a',langs:['ar','en','fr','es','ru','ur'],n:76,mz:'على عقيدة أهل السنة والجماعة',ph:'ابحث في مسائل العقيدة…',
    ic:['book','star','sun','book','walk','heart','moon','drop','mosque','check','beads','hand']},
  tawba:{st:'twb',L:'t',langs:['ar','en','fr','es','ru','ur'],n:16,mz:'أول منازل السالك إلى الله',ph:'ابحث في باب التوبة…',ls:1,
    ic:['book','check','hand','rug','heart']},
  mujahada:{st:'mjd',L:'m',langs:['ar','en','fr','es','ru','ur'],n:6,mz:'جناحا السالك: المجاهدة والاستقامة',ph:'ابحث في باب المجاهدة…',ls:1,
    ic:['book','walk']}};
const BK_LN={ar:'العربية',en:'English',fr:'Français',es:'Español',ru:'Русский',ur:'اردو'},BK_RTL=['ar','ur'];
const BKT={},BKC={},BKW={};
const bkS=id=>{const b=BK[id],k=b.st;let s=S[k]=S[k]||{c:null,read:{}};if(s.L!==b.L){S[k]=s={L:b.L,c:null,o:null,read:{}}}s.read=s.read||{};return s};
/* the language a book is read in: the app language when the book has it, else English for
   readers of a Latin or Cyrillic script, else Arabic */
function bkLang(id){const b=BK[id];if(b.langs.includes(LANG))return LANG;
  if(LANG!=='ar'&&LANG!=='ur'&&b.langs.includes('en'))return 'en';return 'ar'}
function bkLoad(id,lg){const k=id+'.'+lg;if(BKT[k]!==undefined||BKW[k])return;
  BKW[k]=fetch('books/'+k+'.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{if(!/^# /.test(t))throw 0;BKT[k]=t;BKW[k]=null;if(screen===id||screen==='path'||screen==='home'||screen==='rmap')try{render()}catch(e){}})
    .catch(()=>{BKW[k]=null;BKT[k]=null;if(screen===id)try{render()}catch(e){}})}
function bkData(id,lg){const k=id+'.'+lg;if(BKC[k])return BKC[k];const t=BKT[k];if(!t)return null;const ch=[];let C=null,X=null;
  t.split('\n').forEach(l=>{if(/^# /.test(l)){C={t:l.slice(2).trim(),s:[]};ch.push(C);X=null;return}
    if(/^## /.test(l)){X={t:l.slice(3).trim(),b:[]};C.s.push(X);return}
    if(!l.trim()||!C)return;if(!X){X={t:C.t,b:[]};C.s.push(X)}X.b.push(l)});
  return BKC[k]=ch}
const bkKey=(L,c,s)=>L+'.'+c+'.'+s;
const fqNorm=t=>String(t||'').normalize('NFD').replace(/[̀-ًͯ-ْٰۡ-ۭ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
/* the light markup → HTML. In a left-to-right book, a quoted line in Arabic script (a du'a, a verse) keeps its Arabic shape. */
const BK_FLOW=/^(نعم|لا|Yes|No|Oui|Non|Sí|Да|Нет|ہاں|نہیں)(.*?):\s*(.*)$/,BK_YES=/^(نعم|Yes|Oui|Sí|Да|ہاں)$/;let BK_LTR=false;
const fqQ=t=>BK_LTR&&/^[^A-Za-z\u00C0-\u024F\u0400-\u04FF]*[\u0600-\u06FF]/.test(t)?`<p class="fq-q fq-ar" lang="ar" dir="rtl">${esc(t)}</p>`:`<p class="fq-q">${esc(t)}</p>`;
function fqInline(t){return esc(t).replace(/«([^»]{1,200})»/g,'«<b>$1</b>»')}
function fqBlocks(lines){let h='',i=0;
  const isItem=l=>/^- /.test(l),isBreak=l=>/^(### |\||@|! |- )/.test(l);
  while(i<lines.length){const l=lines[i];
    if(/^### /.test(l)){h+=`<h4>${esc(l.slice(4))}</h4>`;i++;continue}
    if(/^\|/.test(l)){const R=[];while(i<lines.length&&/^\|/.test(lines[i])){R.push(lines[i].replace(/^\||\|$/g,'').split('|').map(x=>x.trim()));i++}
      h+=`<div class="fq-tw"><table class="fq-t"><thead><tr>${R[0].map(x=>`<th>${fqInline(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(x=>`<td>${fqInline(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
    if(/^@chips /.test(l)){const p=l.slice(7).split('|').map(x=>x.trim());h+=`<div class="fq-chips"><b>${esc(p[0])}</b><div>${p.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`;i++;continue}
    if(/^@flow /.test(l)){const p=l.slice(6).split('|').map(x=>x.trim());h+=`<ol class="fq-flow">${p.map(x=>{const m=x.match(BK_FLOW);return m?`<li class="${BK_YES.test(m[1])?'y':'n'}"><em>${esc(m[1]+m[2])}</em> ${fqInline(m[3])}</li>`:`<li class="qn">${fqInline(x)}</li>`}).join('')}</ol>`;i++;continue}
    if(/^! /.test(l)){h+=`<p class="fq-note">${fqInline(l.slice(2))}</p>`;i++;continue}
    if(/^> /.test(l)){h+=fqQ(l.slice(2));i++;continue}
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
    if(/^- /.test(l)){let s='';while(i<L.length&&/^- /.test(L[i])){s+=`<li>${fqInline(L[i].slice(2))}</li>`;i++;while(i<L.length&&/^> /.test(L[i])){s=s.replace(/<\/li>$/,fqQ(L[i].slice(2))+'</li>');i++}}h+=`<ol class="fq-ol fq-a" type="a">${s}</ol>`;continue}
    if(/^\s*\* /.test(l)){let u='';while(i<L.length&&/^\s*\* /.test(L[i])){u+=`<li>${fqInline(L[i].replace(/^\s*\* /,''))}</li>`;i++}h+=`<ul class="fq-ul">${u}</ul>`;continue}
    if(/^> /.test(l)){h+=fqQ(l.slice(2));i++;continue}
    h+=`<p>${fqInline(l)}</p>`;i++}
  return h}
const amIcN=n=>`<span class="amx-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${AMI[n]||AMI.book}</svg></span>`;
/* progress for «مساري»: sections read, out of all */
const bkDone=id=>{const s=bkS(id),p=BK[id].L+'.';return Object.keys(s.read).filter(k=>k.startsWith(p)).length};
/* the next sections not yet read, in the reader's language (empty until the book is loaded) */
function bkNextTitles(id,n){const lg=bkLang(id),D=bkData(id,lg);if(!D){bkLoad(id,lg);return []}const st=bkS(id),L=BK[id].L,o=[];
  D.forEach((c,ci)=>c.s.forEach((s,si)=>{if(o.length<n&&!st.read[bkKey(L,ci,si)])o.push(s.t)}));return o}
const fqNextTitles=n=>bkNextTitles('fiqh',n);
function viewBook(id){const b=BK[id],st=bkS(id),lg=bkLang(id),D=bkData(id,lg),L=b.L,dir=BK_RTL.includes(lg)?'rtl':'ltr',la=`class="notr" lang="${lg}" dir="${dir}"`;
  if(!D)bkLoad(id,lg);
  BK_LTR=dir==='ltr';
  const langs='';
  const note=LANG!==lg&&!b.langs.includes(LANG)?`<p class="meta">${esc(Tx('ترجمة هذا الكتاب إلى لغتك قريبًا إن شاء الله، وهو معروض الآن بلغة أخرى.'))}</p>`:'';
  const search=`<div class="fq-sr"><input type="search" class="fq-qi" data-fqq="${id}" placeholder="${esc(Tx(b.ph))}" aria-label="${esc(Tx('بحث'))}" autocomplete="off"></div><div id="fqRes" hidden></div>`;
  const head=`<div class="box pad fq-hd"><p class="fq-mz">${b.mz}</p>${langs}${note}${D?search:''}</div>`;const story=(b.ls&&typeof ST_MOTIF!=='undefined'?`<button class="st-btn" data-story="${id}">${ilSvg(ST_MOTIF[id]||'m_path')}<span><b>اعرضه كقصص مصوّرة</b><small>صورة وفكرة في كل صفحة</small></span></button>`:'');
  const go=b.ls&&LESSONS[id]&&LESSONS[id].go?`<div class="btns bk-go">${LESSONS[id].go.map(([g,t],i)=>`<button class="btn${i?' small':' ok'}" data-go="${g}">${t}</button>`).join('')}</div>`:'';
  let body;
  if(!D){body=BKT[id+'.'+lg]===null?`<div class="box pad bk-wait"><p>${esc(Tx('تعذّر تحميل الكتاب. تحقّق من الاتصال بالإنترنت ثم أعد المحاولة.'))}</p><button class="btn ok" data-bkretry="${lg}">${esc(Tx('أعد المحاولة'))}</button></div>`
      :`<div class="box pad bk-wait"><span class="bk-spin" aria-hidden="true"></span><p>${esc(Tx('جارٍ تحميل الكتاب…'))}</p></div>`}
  else if(st.c===null||st.c===undefined||!D[st.c]){
    body=`${story}<div class="fq-grid">${D.map((c,ci)=>{const n=c.s.length,r=c.s.filter((s,si)=>st.read[bkKey(L,ci,si)]).length;
      const ic=Array.isArray(b.ic)?b.ic[ci]:b.ic[c.t];
      return `<button class="fq-card${r===n?' done':''}" data-fqc="${ci}">${amIcN(ic||'book')}<b ${la}>${esc(c.t)}</b><small><span dir="ltr">${r} / ${n}</span></small><i class="fq-bar" aria-hidden="true"><i style="width:${Math.round(r/n*100)}%"></i></i></button>`}).join('')}</div>${go}`}
  else{const c=D[st.c],ci=st.c;
    body=`<div class="fq-ch"><button class="btn small" data-fqc="-1">كل الأبواب</button><h2 ${la}>${esc(c.t)}</h2></div>
     <div class="fq-secs" ${la.replace('class="notr" ','')}>${c.s.map((s,si)=>{const k=bkKey(L,ci,si),rd=!!st.read[k];
       return `<details class="fq-sec notr${rd?' rd':''}" id="fq-${k.replace(/\./g,'-')}" data-fqk="${k}"${st.o===k?' open':''}><summary><span class="fq-n" dir="ltr">${si+1}</span><b>${esc(s.t)}</b>${rd?`<i class="fq-ok" aria-label="${esc(Tx('قرأته'))}">✓</i>`:''}</summary>
        <div class="fq-body">${fqBlocks(s.b)}<button class="btn small${rd?'':' ok'} fq-rdb" data-fqread="${k}" lang="${LANG}" dir="${BK_RTL.includes(LANG)?'rtl':'ltr'}">${esc(Tx(rd?'✓ قرأته':'قرأته'))}</button></div></details>`}).join('')}</div>
     <div class="fq-nav">${ci>0?`<button class="btn" data-fqc="${ci-1}">‹ <span ${la}>${esc(D[ci-1].t)}</span></button>`:'<span></span>'}${ci<D.length-1?`<button class="btn ok" data-fqc="${ci+1}"><span ${la}>${esc(D[ci+1].t)}</span> ›</button>`:''}</div>`}
  return `<section class="fq bk-${id}${dir==='ltr'?' bk-ltr':''}">${head}<div id="fqMain">${body}</div></section>`}
const viewFiqh=()=>viewBook('fiqh'),viewAqida=()=>viewBook('aqida'),viewTawba=()=>viewBook('tawba'),viewMujahada=()=>viewBook('mujahada');
function fqSearch(id,q){const box=document.getElementById('fqRes'),main=document.getElementById('fqMain');if(!box||!BK[id])return;q=fqNorm(q.trim());
  if(q.length<2){box.hidden=true;box.innerHTML='';if(main)main.hidden=false;return}
  const lg=bkLang(id),D=bkData(id,lg)||[],L=BK[id].L,la=`class="notr" lang="${lg}" dir="${BK_RTL.includes(lg)?'rtl':'ltr'}"`,R=[];
  D.forEach((c,ci)=>c.s.forEach((s,si)=>{const txt=s.b.map(x=>x.replace(/^\s*(#+|>|\*|!|-|@\S+)\s*/,'').replace(/\|/g,' ')).join(' ').replace(/[ً-ْٰۡ-ۭ]/g,''),N=fqNorm(s.t+' '+txt);
    if(N.indexOf(q)>=0){const k=fqNorm(txt).indexOf(q),j=Math.max(0,k-40);R.push({ci,si,c:c.t,t:s.t,sn:k>=0?(j?'…':'')+txt.slice(j,j+130)+'…':''})}}));
  if(main)main.hidden=true;box.hidden=false;
  box.innerHTML=R.length?`<p class="meta"><span>${esc(Tx('النتائج:'))}</span> <span dir="ltr">${R.length}</span></p>`+R.slice(0,60).map(r=>`<button class="fq-hit" data-fqgo="${L}|${r.ci}|${r.si}"><small ${la}>${esc(r.c)}</small><b ${la}>${esc(r.t)}</b>${r.sn?`<span ${la}>${esc(r.sn)}</span>`:''}</button>`).join(''):`<p class="meta">${esc(Tx('لا توجد نتائج.'))}</p>`}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.matches&&t.matches('[data-fqq]'))fqSearch(t.dataset.fqq,t.value)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fqc],[data-fqread],[data-fqgo],[data-bklg],[data-bkretry]');if(!b||!BK[screen])return;e.preventDefault();const id=screen,st=bkS(id),d=b.dataset,top=()=>{try{SCR().scrollTo(0,0)}catch(x){}};
  if(d.bkretry){delete BKT[id+'.'+d.bkretry];bkLoad(id,d.bkretry);render();return}
  if(d.fqc!==undefined){const c=+d.fqc;st.c=c<0?null:c;st.o=null;save();render();top();return}
  if(d.fqread){if(st.read[d.fqread])delete st.read[d.fqread];else st.read[d.fqread]=1;st.o=d.fqread;save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
  if(d.fqgo){const [L,ci,si]=d.fqgo.split('|');st.c=+ci;st.o=bkKey(L,+ci,+si);save();render();
    setTimeout(()=>{const el=document.getElementById('fq-'+st.o.replace(/\./g,'-'));if(el){const s=SCR();s.scrollTo({top:el.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-80,behavior:'smooth'})}},60)}});
/* keep the open section when the page is drawn again */
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('fq-sec')&&d.open&&BK[screen]){bkS(screen).o=d.dataset.fqk}},true);
