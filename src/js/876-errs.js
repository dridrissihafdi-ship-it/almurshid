/* ---------- the errors seen on the seekers' phones reach the admin panel ----------
   Only what is needed to fix the app: version, screen, the error message, language, and the kind of phone
   (ios / android / desktop + browser). No account, no name, nothing the seeker wrote.
   At most 5 reports a day per phone, the same message once a week; off with the anonymous statistics switch. */
const ER_NOISE=/ResizeObserver loop|^Script error\.?( @:)?$|Load failed|NetworkError|Failed to fetch|AbortError|The play\(\) request|NotAllowedError|interrupted by a (new load|call to pause)/i;
const erKind=()=>{const u=navigator.userAgent||'';const os=/iPhone|iPad|iPod/.test(u)?'ios':/Android/.test(u)?'android':'desktop';
  const br=/CriOS|Chrome/.test(u)?'chrome':/FxiOS|Firefox/.test(u)?'firefox':/Safari/.test(u)?'safari':'other';
  return os+'/'+br+((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone?'/app':'')};
const erHash=m=>{let h=0;for(let i=0;i<m.length;i++)h=(h*31+m.charCodeAt(i))|0;return String(h)};
function erState(){try{const s=JSON.parse(localStorage.getItem('murshid-errq')||'null');if(s&&s.q)return s}catch(e){}return {q:[],day:'',n:0,seen:{}}}
function erSave(s){try{localStorage.setItem('murshid-errq',JSON.stringify(s))}catch(e){}}
function errQueue(e){if(!e||!e.m||ER_NOISE.test(e.m)||S&&(S.statsOff||S.demo))return;if(typeof isAdmin==='function'&&isAdmin())return;
  const s=erState(),h=erHash(e.m.replace(/:\d+$/,'')),now=Date.now();
  if(s.seen[h]&&now-s.seen[h]<7*864e5)return;s.seen[h]=now;
  Object.keys(s.seen).forEach(k=>{if(now-s.seen[k]>7*864e5)delete s.seen[k]});
  s.q.push({v:e.v,s:e.s,m:e.m,l:typeof LANG==='string'?LANG:'',p:erKind()});s.q=s.q.slice(-10);erSave(s);setTimeout(errFlush,4000)}
let erBusy=false;
async function errFlush(){if(erBusy||!navigator.onLine||!(window.FB&&FB.errSend))return;const s=erState();if(!s.q.length)return;
  const day=new Date().toISOString().slice(0,10);if(s.day!==day){s.day=day;s.n=0}if(s.n>=5){s.q=[];erSave(s);return}
  const send=s.q.slice(0,5-s.n);erBusy=true;
  try{await FB.errSend(send);s.n+=send.length;s.q=s.q.slice(send.length);erSave(s)}catch(x){}erBusy=false}
setTimeout(errFlush,8000);window.addEventListener('online',()=>setTimeout(errFlush,2000));
/* ---- the admin: the same message grouped, newest first ---- */
const ERA={list:null,msg:''};
async function errAdmLoad(){try{ERA.list=await adminTry(()=>FB.errList())}catch(e){ERA.list=[];ERA.msg='تعذّر التحميل: '+(e.code||e.message)+' — تأكّد من تحديث قواعد Firestore.'}render()}
function errAdmBlock(){if(ERA.list===null){ERA.list=undefined;setTimeout(errAdmLoad,0)}if(ERA.list===undefined)return '<p class="muted" style="margin:0">جارٍ التحميل…</p>';
  const G={};ERA.list.forEach(e=>{const k=String(e.m||'').replace(/:\d+$/,'');(G[k]=G[k]||{m:e.m,n:0,ids:[],v:new Set(),s:new Set(),p:new Set(),at:0});const g=G[k];g.n++;g.ids.push(e.id);if(e.v)g.v.add(e.v);if(e.s)g.s.add(e.s);if(e.p)g.p.add(e.p);g.at=Math.max(g.at,typeof tsMs==='function'?tsMs(e.at):0)});
  const L=Object.values(G).sort((a,b)=>b.at-a.at);
  return `<p class="muted" style="margin:0 0 8px">الأخطاء التي وقعت عند المستخدمين، مجهولة الهوية: النسخة، والصفحة، ونص الخطأ، ونوع الهاتف. الخطأ نفسه يُجمع في سطر واحد.</p>
   ${ERA.msg?`<p class="logged">${esc(ERA.msg)}</p>`:''}
   ${L.length?`<div class="ad-list">${L.map(g=>`<div class="ad-row er-row"><div><code class="notr" dir="ltr">${esc(g.m)}</code>
     <small><span dir="ltr">×${g.n}</span> · <span>${new Date(g.at).toLocaleString('ar-MA',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span></small>
     <small class="notr" dir="ltr">${esc([...g.s].join(', '))} · ${esc([...g.p].join(', '))} · ${esc([...g.v].slice(0,3).join(', '))}</small></div>
     <button class="btn small dl-del" data-errdel="${esc(g.ids.join(','))}">حذف</button></div>`).join('')}</div>
     <div class="btns"><button class="btn small" data-errreload="1">تحديث</button><button class="btn small dl-del" data-errdel="${esc(ERA.list.map(e=>e.id).join(','))}">مسح الكل</button></div>`:'<p class="muted">لا أخطاء مسجّلة. الحمد لله.</p><div class="btns"><button class="btn small" data-errreload="1">تحديث</button></div>'}`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-errdel],[data-errreload]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.errreload){ERA.list=null;ERA.msg='';render();return}
  const ids=b.dataset.errdel.split(',').filter(Boolean);b.disabled=true;try{await adminTry(()=>FB.errDel(ids));ERA.list=(ERA.list||[]).filter(x=>!ids.includes(x.id))}catch(x){ERA.msg='تعذّر الحذف: '+(x.code||x.message)}render()},true);
