/* ---------- guides (المرشدون) and the mailbox (علبة الرسائل) ----------
   murshids/{uid}  a guide, named by the admin: {name, bio, on}
   links/{seeker}  the guide a seeker chose: {m, n}. He chooses once; a change goes through the admin (a 'chg' letter).
   state/{seeker}  a short summary of his spiritual state, written by his own app, read by his guide
   mail/{id}       {from, fn, fr:'a'|'m'|'s', to: uid|'admins'|'all', text, k:'msg'|'chg', want, at}
   The old admin letters (inbox/{id}) are shown in the same mailbox, in the thread of the administration. */
const MUR={list:null,link:undefined,mail:null,seekers:null,qs:null,st:{},links:null,busy:false,msg:'',sel:null,pick:null,chg:false,lastPush:'',pushAt:0};
const murMe=()=>AUTH.user&&MUR.list?MUR.list.find(m=>m.id===AUTH.user.uid&&m.on!==false)||null:null;
const murById=id=>(MUR.list||[]).find(m=>m.id===id)||null;
const murOn=()=>(MUR.list||[]).filter(m=>m.on!==false);
const myGuide=()=>MUR.link&&MUR.link.m?murById(MUR.link.m):null;
const myName=()=>{const m=murMe();return (m&&m.name)||S.name||(AUTH.user&&AUTH.user.displayName)||''};
const mlMs=t=>typeof tsMs==='function'?tsMs(t):0;
const mlWhen=t=>{const m=mlMs(t);if(!m)return '…';const d=new Date(m),td=new Date();
  return d.toDateString()===td.toDateString()?d.toLocaleTimeString(LOC[LANG],{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString(LOC[LANG],{day:'numeric',month:'short'})};
async function murBoot(){if(!(window.FB&&FB.murList&&AUTH.user&&AUTH.state==='in'))return;const uid=AUTH.user.uid;
  try{MUR.list=await FB.murList()}catch(e){MUR.list=MUR.list||[]}
  try{MUR.link=await FB.linkGet(uid)}catch(e){MUR.link=MUR.link===undefined?null:MUR.link}
  if(MUR.link&&MUR.link.m&&(S.name||'')&&MUR.link.n!==S.name)FB.linkName(uid,S.name).then(()=>{MUR.link.n=S.name}).catch(()=>{});
  await mailLoad();if(typeof taskLoad==='function')await taskLoad();statePush(true);render()}
async function mailLoad(){if(!(window.FB&&FB.mailMine&&AUTH.user))return;
  try{MUR.mail=isAdmin()?await FB.mailAll():await FB.mailMine(AUTH.user.uid,MUR.link&&MUR.link.m)}catch(e){MUR.mail=MUR.mail||[]}
  mailBadge();if(['mail','mailt','home','mrsd','mrsds'].includes(screen))render()}
/* every letter as one list; the old admin letters too */
function mailAllItems(){const me=AUTH.user?AUTH.user.uid:'';const L=(MUR.mail||[]).slice();
  if(!isAdmin())(typeof INBOX!=='undefined'?INBOX:[]).forEach(m=>L.push({id:'ib-'+m.id,ib:m.id,read:m.read,from:'',fn:'',fr:'a',to:me,text:m.text,k:'msg',at:m.createdAt}));
  return L.sort((a,b)=>mlMs(a.at)-mlMs(b.at))}
/* which conversation a letter belongs to */
function mailKey(m){const me=AUTH.user?AUTH.user.uid:'';
  if(isAdmin()){if(m.to==='all')return 'all';if(m.to==='admins')return 'u:'+m.from;if(m.fr==='a')return 'u:'+m.to;return null}
  if(m.fr==='a'||m.to==='admins')return 'a';
  if(String(m.to).startsWith('g:'))return m.from===me?'grp':'u:'+m.from;
  const o=m.from===me?m.to:m.from;return o&&o!==me?'u:'+o:null}
const mailMine=m=>isAdmin()?(m.fr==='a'):(AUTH.user&&m.from===AUTH.user.uid);
function mailThreads(){const T={},me=AUTH.user?AUTH.user.uid:'';
  mailAllItems().forEach(m=>{const k=mailKey(m);if(!k)return;(T[k]=T[k]||{key:k,msgs:[]}).msgs.push(m)});
  const g=myGuide();if(!isAdmin()){T.a=T.a||{key:'a',msgs:[]};if(g&&!T['u:'+g.id])T['u:'+g.id]={key:'u:'+g.id,msgs:[]}}
  if(isAdmin())T.all=T.all||{key:'all',msgs:[]};
  if(murMe())T.grp=T.grp||{key:'grp',msgs:[]};
  const seen=S.mailSeen||{};
  return Object.values(T).map(t=>{const last=t.msgs[t.msgs.length-1],sn=seen[t.key]||0;
    t.unread=t.msgs.filter(m=>!mailMine(m)&&(m.ib?!m.read:mlMs(m.at)>sn)).length;t.last=last;t.title=mailTitle(t);return t})
   .sort((a,b)=>(b.unread>0)-(a.unread>0)||(b.last?mlMs(b.last.at):0)-(a.last?mlMs(a.last.at):0))}
function mailTitle(t){if(t.key==='a')return {t:'الإدارة',s:'رسائل عامة وخاصة من إدارة التطبيق',ic:'admin'};
  if(t.key==='all')return {t:'رسالة عامة إلى الجميع',s:'تصل إلى علبة كل الأعضاء',ic:'all'};
  if(t.key==='grp')return {t:'رسالة إلى كل السالكين التابعين لك',s:'تصل إلى علبة كل من اختارك مرشدًا',ic:'all'};
  const id=t.key.slice(2),g=murById(id),me=AUTH.user?AUTH.user.uid:'';
  const theirs=t.msgs.find(m=>m.from===id&&m.fn);
  const sk=(MUR.seekers||[]).find(x=>x.id===id)||((adminData&&adminData.users)||[]).find(u=>u.id===id);
  const nm=(g&&MUR.link&&MUR.link.m===id&&g.name)||(theirs&&theirs.fn)||(sk&&(sk.n||sk.aName||sk.name))||(g&&g.name)||'—';
  return {t:nm,s:MUR.link&&MUR.link.m===id?'مرشدي':isAdmin()?'عضو':g?'مرشد':'سالك',ic:MUR.link&&MUR.link.m===id?'guide':'user',raw:1}}
const mailUnread=()=>!AUTH.user?0:mailThreads().reduce((n,t)=>n+t.unread,0);
function mailBadge(){const b=document.getElementById('mailBadge');if(b)b.hidden=!mailUnread()}
const ML_IC={admin:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/>',all:'<path d="M4 10v4h3l6 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  guide:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6M12 14l-1.5 3 1.5 3 1.5-3z"/>',user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>',
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>'};
const mlIc=k=>`<span class="ml-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ML_IC[k]||ML_IC.user}</svg></span>`;
function mailHomeBtn(){return `<button class="h2-ib" data-go="mail" aria-label="${esc(Tx('علبة الرسائل'))}"><svg viewBox="0 0 24 24">${ML_IC.mail}</svg><i class="badge" id="mailBadge"${mailUnread()?'':' hidden'}></i></button>`}
/* ---- the mailbox ---- */
function viewMail(){if(AUTH.state!=='in'||!AUTH.user)return `<section class="box pad"><p>علبة الرسائل للأعضاء: سجّل الدخول بحسابك لتصلك رسائل الإدارة ومرشدك، وتراسلهم.</p><div class="btns"><button class="btn ok" data-go="profile">الحساب</button></div></section>`;
  if(MUR.mail===null&&!MUR.busy){MUR.busy=true;setTimeout(()=>murBoot().then(()=>{MUR.busy=false}),0)}
  const T=mailThreads(),g=myGuide();
  const guideCard=!isAdmin()&&!murMe()&&!g&&murOn().length?`<button class="box ml-guide" data-go="murshidi">${mlIc('guide')}<span><b>اختر مرشدك</b><small>مرشد يتابع حالك الروحية، ويجيب أسئلتك، ويوجّهك. يمكنك أيضًا أن تسير دون مرشد.</small></span><svg class="h2-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>`:'';
  return `<section class="ml">${guideCard}${MUR.mail===null?'<p class="muted">جارٍ التحميل…</p>':''}
   <div class="box ml-list">${T.map(t=>{const L=t.last,ti=t.title;return `<button class="ml-th${t.unread?' new':''}" data-mlopen="${esc(t.key)}">${mlIc(ti.ic)}
     <span class="ml-tt"><span class="ml-tr"><b${ti.raw?' class="notr" dir="auto"':''}>${ti.raw?esc(ti.t):ti.t}</b><small>${L?mlWhen(L.at):''}</small></span><small class="ml-s">${L?`<span class="notr" dir="auto">${esc(L.text.slice(0,90))}</span>`:ti.s}</small></span>${t.unread?`<i class="ml-n" dir="ltr">${t.unread}</i>`:''}</button>`}).join('')}</div>
   <div class="btns"><button class="btn small" data-mlreload="1">تحديث</button>${!isAdmin()?`<button class="btn small" data-go="murshidi">مرشدي</button>`:''}${murMe()?`<button class="btn small" data-go="mrsd">لوحة المرشد</button>`:''}</div></section>`}
function viewMailT(){const k=MUR.sel;if(!k||AUTH.state!=='in')return viewMail();const T=mailThreads().find(t=>t.key===k)||{key:k,msgs:[],title:mailTitle({key:k,msgs:[]})};
  /* reading the thread marks it seen */
  S.mailSeen=S.mailSeen||{};const now=Date.now();if((S.mailSeen[k]||0)<now-1000){S.mailSeen[k]=now;save()}
  T.msgs.filter(m=>m.ib&&!m.read).forEach(m=>{m.read=true;const o=(INBOX||[]).find(x=>x.id===m.ib);if(o)o.read=true;FB.readInbox(m.ib).catch(()=>{})});setTimeout(mailBadge,0);
  const ti=T.title,can=mailCan(k);
  const bub=m=>{const mine=mailMine(m),who=mine?'':m.fr==='a'?Tx('الإدارة'):m.fn||'';
    const chg=m.k==='chg'?`<div class="ml-chg"><b>طلب تغيير المرشد</b><small><span>المطلوب:</span> <span class="notr" dir="auto">${esc(m.want?(murById(m.want)||{}).name||'—':Tx('بدون مرشد'))}</span></small>${isAdmin()?(MUR.chgDone&&MUR.chgDone[m.id]?'<small class="logged">✓ نُفّذ الطلب</small>':`<button class="btn small ok" data-mlchg="${esc(m.id)}">نفّذ الطلب</button>`):''}</div>`:'';
    return `<div class="ml-b${mine?' me':''}${m.to==='all'?' all':''}">${who&&!mine?`<small class="ml-who notr" dir="auto">${esc(who)}</small>`:''}${m.to==='all'&&!isAdmin()?'<small class="ml-who">رسالة عامة</small>':''}${String(m.to).startsWith('g:')&&!mine?'<small class="ml-who">رسالة إلى كل السالكين</small>':''}${chg}<p class="notr" dir="auto">${esc(m.text)}</p><small class="ml-at">${mlWhen(m.at)}</small>${isAdmin()&&m.id&&!m.ib?`<button class="ml-del" data-mldel="${esc(m.id)}" aria-label="${esc(Tx('حذف'))}">×</button>`:''}</div>`};
  return `<section class="ml mlt"><div class="ml-hd">${mlIc(ti.ic)}<span><b${ti.raw?' class="notr" dir="auto"':''}>${ti.raw?esc(ti.t):ti.t}</b><small>${ti.s}</small></span></div>
   <div class="ml-msgs">${T.msgs.length?T.msgs.map(bub).join(''):'<p class="muted ml-empty">لا رسائل بعد. اكتب أول رسالة.</p>'}</div>
   ${can?`<div class="box pad ml-cmp"><label class="sr" for="mlT">رسالتك</label><textarea id="mlT" dir="auto" rows="3" maxlength="2000" placeholder="${esc(Tx('اكتب رسالتك…'))}"></textarea><div class="btns"><button class="btn ok" data-mlsend="${esc(k)}">أرسل</button></div>${MUR.msg?`<p class="logged">${esc(MUR.msg)}</p>`:''}</div>`:''}</section>`}
/* who may write in a thread, and as whom */
function mailCan(k){if(isAdmin())return k==='all'||k.startsWith('u:')?{fr:'a',to:k==='all'?'all':k.slice(2)}:null;
  if(k==='a')return {fr:murMe()?'m':'s',to:'admins'};if(k==='grp')return murMe()?{fr:'m',to:'g:'+AUTH.user.uid}:null;const id=k.slice(2);
  if(MUR.link&&MUR.link.m===id)return {fr:'s',to:id};
  if(murMe()&&(MUR.seekers||[]).some(x=>x.id===id))return {fr:'m',to:id};
  return null}
async function mailSend(k,text,extra){const c=mailCan(k);if(!c||!text)return false;
  await FB.mailSend(Object.assign({from:AUTH.user.uid,fn:myName(),fr:c.fr,to:c.to,text},extra||{}));await mailLoad();return true}
/* ---- choosing a guide ---- */
function viewMurshidi(){if(AUTH.state!=='in'||!AUTH.user)return `<section class="box pad"><p>سجّل الدخول بحسابك لتختار مرشدك.</p></section>`;
  if(MUR.list===null&&!MUR.busy){MUR.busy=true;setTimeout(()=>murBoot().then(()=>{MUR.busy=false}),0);return '<p class="muted">جارٍ التحميل…</p>'}
  const g=myGuide(),L=murOn().filter(m=>m.id!==AUTH.user.uid);
  const card=(m,act)=>`<div class="box pad mr-c${MUR.pick===m.id?' on':''}">${mlIc('guide')}<div><b class="notr" dir="auto">${esc(m.name||'—')}</b>${m.bio?`<p class="notr" dir="auto">${esc(m.bio)}</p>`:''}</div>${act||''}</div>`;
  if(g){const others=L.filter(m=>m.id!==g.id);
    return `<section class="mr"><p class="muted">مرشدك يرى ملخّص حالك الروحية (تقدّمك في الطريق، والجوارح، وصلواتك ومحاسبتك في الأسبوع)، ولا يرى ما تكتبه في محاسبتك ولا ملاحظاتك.</p>
     ${card(g,`<div class="btns"><button class="btn ok small" data-mlopen="u:${esc(g.id)}">راسله</button><button class="btn small" data-go="ask">اسأله</button></div>`)}
     <details class="box pad mr-chg"${MUR.chg?' open':''}><summary><b>اطلب تغيير المرشد</b></summary><p class="meta">يصل طلبك إلى الإدارة، وهي التي تغيّر المرشد.</p>
      <label class="muted" for="mrW">المرشد الذي تريده</label><select id="mrW"><option value="">بدون مرشد</option>${others.map(m=>`<option value="${esc(m.id)}">${esc(m.name||'—')}</option>`).join('')}</select>
      <label class="muted" for="mrR">السبب</label><textarea id="mrR" dir="auto" rows="3" maxlength="1000" placeholder="${esc(Tx('اذكر سبب طلبك…'))}"></textarea>
      <div class="btns"><button class="btn ok" data-mrchg="1">أرسل الطلب</button></div></details>${MUR.msg?`<p class="logged">${esc(MUR.msg)}</p>`:''}</section>`}
  return `<section class="mr"><p class="muted">اختر مرشدًا يتابع حالك الروحية ويجيب أسئلتك ويراسلك. هذا اختيار لا يلزمك: يمكنك أن تسير دون مرشد. وإن أردت تغييره بعد ذلك فبطلب إلى الإدارة.</p>
   ${L.length?L.map(m=>card(m,MUR.pick===m.id?`<div class="btns"><button class="btn ok small" data-mrok="${esc(m.id)}">تأكيد الاختيار</button><button class="btn small" data-mrpick="">إلغاء</button></div>`:`<div class="btns"><button class="btn small" data-mrpick="${esc(m.id)}">اختره مرشدًا</button></div>`)).join(''):'<p class="muted">لم تُعيّن الإدارة مرشدين بعد.</p>'}
   ${MUR.msg?`<p class="logged">${esc(MUR.msg)}</p>`:''}</section>`}
/* ---- the seeker's summary for his guide ---- */
function stateCalc(){const P=pathData(),w=pathWhere(P),T=typeof tqV3==='function'&&tqV3(S.tq)?S.tq:null;let tq=null;
  if(T){const st=tqStart(T);tq={at:T.at||'',k:st?st.k:'done',g:st&&st.g||'',ph:st&&st.ph||''}}
  const mh=typeof mhState==='function'?mhState():{};
  return {pc:pathPct(P),w:w?w.x.id:'',st:P.map(G=>G.steps.map(x=>[x.id,x.n,x.goal,x.done?1:0])),org:ORGANS.map(g=>typeof rmpOrgLv==='function'?rmpOrgLv(g.id):0),tq,
    d7:lastDays(7).map(d=>[d,Math.min(5,((S.log[d]||{}).prayers||[]).length),mh[d]&&mh[d].saved?1:0]),last:TODAY,wk:wkHist(pathPct(P))}}
/* the progress at the start of each week, kept on the phone (the last 6 weeks), so the guide sees the change */
function wkKey(d){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-((x.getDay()+1)%7));return x.toISOString().slice(0,10)}
function wkHist(pc){const k=wkKey(TODAY);S.pcw=S.pcw||{};if(S.pcw[k]==null){S.pcw[k]=pc;const ks=Object.keys(S.pcw).sort();ks.slice(0,-6).forEach(x=>delete S.pcw[x]);save()}
  return Object.keys(S.pcw).sort().map(x=>[x,S.pcw[x]])}
function statePush(force){if(!(window.FB&&FB.stateSet&&AUTH.user&&AUTH.state==='in'&&MUR.link&&MUR.link.m))return;
  let s;try{s=stateCalc()}catch(e){return}const j=JSON.stringify(s);if(!force&&j===MUR.lastPush)return;if(!force&&Date.now()-MUR.pushAt<5*6e4)return;
  MUR.lastPush=j;MUR.pushAt=Date.now();FB.stateSet(AUTH.user.uid,s,S.name||'').catch(()=>{})}
setInterval(()=>{if(document.visibilityState==='visible')statePush(false)},6e4);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){MUR.pushAt=0;statePush(false)}});
/* ---- the guide's panel ---- */
async function mrsdLoad(){const me=murMe();if(!me)return;
  try{MUR.seekers=(await FB.linksOf(me.id)).sort((a,b)=>String(a.n||'').localeCompare(String(b.n||'')))}catch(e){MUR.seekers=MUR.seekers||[];MUR.msg='تعذّر التحميل: '+(e.code||e.message)}
  try{MUR.mt=await FB.tasksOfM(me.id)}catch(e){MUR.mt=MUR.mt||[]}
  try{MUR.qs=(await FB.qsOfM(me.id)).sort((a,b)=>mlMs(b.createdAt)-mlMs(a.createdAt))}catch(e){MUR.qs=MUR.qs||[]}
  await Promise.all((MUR.seekers||[]).map(async x=>{try{MUR.st[x.id]=await FB.stateGet(x.id)}catch(e){}}));
  if(['mrsd','mrsds','mail','mailt'].includes(screen))render()}
const stepT=()=>{const o={};try{pathData().forEach(G=>G.steps.forEach(x=>{o[x.id]=x.t}))}catch(e){}return o};
function viewMrsd(){const me=murMe();if(!me)return '<section class="box pad"><p class="muted">هذه اللوحة خاصة بالمرشدين الذين عيّنتهم الإدارة.</p></section>';
  if(MUR.seekers===null){MUR.seekers=undefined;setTimeout(mrsdLoad,0)}
  const L=MUR.seekers||[],T=stepT(),open=(MUR.qs||[]).filter(q=>!q.answer).length,th=mailThreads();
  return `<section class="mr"><div class="mr-sum"><span><b dir="ltr">${L.length}</b><small>سالك</small></span><span><b dir="ltr">${open}</b><small>سؤال ينتظر</small></span><span><b dir="ltr">${th.filter(t=>t.key.startsWith('u:')).reduce((n,t)=>n+t.unread,0)}</b><small>رسالة جديدة</small></span></div>
   <div class="btns" style="margin:12px 0 0"><button class="btn ok" data-mlopen="grp">رسالة إلى كل السالكين التابعين لك</button></div>
   ${typeof wkReport==='function'&&L.length?wkReport(L):''}
   <div class="sh" style="margin:18px 2px 10px"><h2>السالكون التابعون لك</h2></div>
   ${MUR.seekers===undefined?'<p class="muted">جارٍ التحميل…</p>':L.length?`<div class="box ml-list">${L.map(x=>{const st=MUR.st[x.id],s=st&&st.s,un=(th.find(t=>t.key==='u:'+x.id)||{}).unread||0,q=(MUR.qs||[]).filter(z=>z.uid===x.id&&!z.answer).length;
     return `<button class="ml-th" data-mrsk="${esc(x.id)}">${mlIc('user')}<span class="ml-tt"><span class="ml-tr"><b class="notr" dir="auto">${esc(x.n||(st&&st.n)||'—')}</b><small>${st?mlWhen(st.at):''}</small></span>
      <small class="ml-s">${s?`<span dir="ltr">${s.pc}%</span> · <span>${T[s.w]||'—'}</span>`:'<span>لم يصل ملخّص حاله بعد</span>'}${q?` · <span>${q}</span> <span>سؤال</span>`:''}</small></span>${un?`<i class="ml-n" dir="ltr">${un}</i>`:''}</button>`}).join('')}</div>`:'<p class="muted">لم يختَرك أي سالك بعد.</p>'}
   <div class="sh" style="margin:22px 2px 10px"><h2>أسئلة السالكين</h2><span>${open}</span></div>${mrQBlock(MUR.qs||[])}
   <div class="btns"><button class="btn small" data-mrreload="1">تحديث</button></div>${MUR.msg?`<p class="logged">${esc(MUR.msg)}</p>`:''}</section>`}
function mrQBlock(L){return L.length?L.map(q=>`<div class="box pad ask-q${q.answer?' ok':''}"><div class="ask-h"><b class="notr" dir="auto">${esc(q.name||'—')}</b><small>${mlWhen(q.createdAt)}</small></div><p class="notr ask-t" dir="auto">${esc(q.text)}</p>
   <textarea id="mrq-${esc(q.id)}" dir="auto" rows="3" maxlength="4000" placeholder="${esc(Tx('اكتب الجواب…'))}">${esc(q.answer||'')}</textarea><div class="btns"><button class="btn small ok" data-mrans="${esc(q.id)}">${q.answer?'تحديث الجواب':'أرسل الجواب'}</button></div></div>`).join(''):'<p class="muted">لا توجد أسئلة.</p>'}
function viewMrsdS(){const me=murMe(),id=MUR.sk;if(!me||!id)return viewMrsd();if(MUR.seekers===null){MUR.seekers=undefined;setTimeout(mrsdLoad,0)}const x=(MUR.seekers||[]).find(z=>z.id===id)||{id},st=MUR.st[id],s=st&&st.s,T=stepT();
  if(!st&&!MUR['ld'+id]){MUR['ld'+id]=1;FB.stateGet(id).then(v=>{MUR.st[id]=v;render()}).catch(()=>{})}
  const lv=['—','✓','✓✓'],stages=['جبل الشروط الأربعة','جسر التزكية','جبل الأهداف الأربعة'];
  const body=!s?'<p class="muted">لم يصل ملخّص حاله بعد. يصل حين يفتح السالك التطبيق.</p>':`
   <div class="box pad mr-st"><div class="rmp-mr"><span class="rmp-ring"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="32"/><circle class="on" cx="38" cy="38" r="32" stroke-dasharray="${(2*Math.PI*32*s.pc/100).toFixed(1)} 201" transform="rotate(-90 38 38)"/></svg><b dir="ltr">${s.pc}%</b></span>
    <span class="rmp-mt"><small>المحطة الحالية</small><b>${T[s.w]||'بلغ آخر الخريطة'}</b><small><span>آخر تحديث:</span> <span>${mlWhen(st.at)}</span></small></span></div></div>
   ${(s.st||[]).map((G,i)=>`<div class="box pad mr-sg"><b>${stages[i]}</b>${G.map(([k,n,g,d])=>`<div class="mr-row${d?' ok':''}"><span>${T[k]||k}</span><small dir="ltr">${d?'✓':n+' / '+g}</small></div>`).join('')}</div>`).join('')}
   <div class="box pad mr-sg"><b>الجوارح السبع</b><div class="rmp-og">${ORGANS.map((g,i)=>{const v=(s.org||[])[i]||0;return `<span class="rmp-o"><small>${g.name}</small><span aria-label="${esc(Tx(['لم تبدأ','طُهّرت','طُهّرت ونُوّرت'][v]))}"><i class="t${v>=1?' on':''}"></i><i class="n${v>=2?' on':''}"></i></span></span>`}).join('')}</div>
    ${s.tq?`<p class="meta"><span>تقييمه الروحي:</span> <span dir="ltr">${esc(s.tq.at)}</span> · <span>${s.tq.k==='done'?'أتمّ مراحل التزكية':s.tq.k==='org'?(s.tq.ph==='n'?'يبدأ من تنوير':'يبدأ من تطهير'):s.tq.k==='aql'?'يبدأ من تزكية العقل':'يبدأ من تزكية القلب'}</span>${s.tq.k==='org'&&s.tq.g?` <span>${(ORGANS.find(o=>o.id===s.tq.g)||{}).name||''}</span>`:''}</p>`:''}</div>
   <div class="box pad mr-sg"><b>آخر سبعة أيام</b><div class="mr-d7">${(s.d7||[]).slice().reverse().map(([d,p,m])=>`<span><i style="height:${p*20}%"></i><small dir="ltr">${String(d).slice(8)}</small>${m?'<em aria-label="محاسبة">☾</em>':''}</span>`).join('')}</div><p class="meta">طول العمود: عدد الصلوات المسجّلة في اليوم (من 5) · ☾ محاسبة الليلة.</p></div>`;
  const q=(MUR.qs||[]).filter(z=>z.uid===id);
  return `<section class="mr"><div class="ml-hd">${mlIc('user')}<span><b class="notr" dir="auto">${esc(x.n||(st&&st.n)||'—')}</b><small>سالك تابع لك</small></span><button class="btn ok small" data-mlopen="u:${esc(id)}">راسله</button></div>
   ${typeof mtBlock==='function'?mtBlock(id):''}${body}${q.length?`<div class="sh" style="margin:18px 2px 10px"><h2>أسئلته</h2></div>${mrQBlock(q)}`:''}</section>`}
/* ---- the admin: guides and assignments ---- */
async function admMurLoad(){try{MUR.list=await FB.murList();MUR.links=await adminTry(()=>FB.linksAll())}catch(e){MUR.links=MUR.links||[];adminData.msg='تعذّر تحميل المرشدين: '+(e.code||e.message)+' — تأكّد من تحديث قواعد Firestore.'}render()}
function admMurBlock(){if(MUR.links===null){MUR.links=undefined;setTimeout(admMurLoad,0)}if(MUR.links===undefined)return '<p class="muted" style="margin:0">جارٍ التحميل…</p>';
  const U=adminData.users||[],un=id=>{const u=U.find(z=>z.id===id);return u?(uName(u)||u.email||'—'):'—'},L=MUR.list||[],K=MUR.links||[];
  const opt=(arr,sel,none)=>(none?`<option value="">${esc(Tx(none))}</option>`:'')+arr.map(([v,t])=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(t)}</option>`).join('');
  return `<p class="muted" style="margin:0 0 8px">المرشد يرى ملخّص الحالة الروحية للسالكين الذين اختاروه، ويجيب أسئلتهم، ويراسلهم.</p>
   ${L.length?`<div class="ad-list">${L.map(m=>`<div class="ad-row mr-ad"><div><b class="notr" dir="auto">${esc(m.name||'—')}</b><small><span>${K.filter(k=>k.m===m.id).length}</span> <span>سالك</span>${m.on===false?' · <span>موقوف</span>':''}</small>${m.bio?`<small class="notr" dir="auto">${esc(m.bio)}</small>`:''}</div>
     <div class="btns"><button class="btn small" data-admon="${esc(m.id)}">${m.on===false?'تفعيل':'إيقاف'}</button><button class="btn small dl-del" data-admdel="${esc(m.id)}">حذف</button></div></div>`).join('')}</div>`:'<p class="muted">لا يوجد مرشدون بعد.</p>'}
   <details class="ad-add"><summary>＋ عيّن مرشدًا من الأعضاء</summary><label class="muted" for="amU">العضو</label><select id="amU">${opt(U.filter(u=>!L.some(m=>m.id===u.id)).map(u=>[u.id,(uName(u)||'—')+' · '+(u.email||'')]),'','اختر')}</select>
    <label class="muted" for="amN">الاسم الظاهر للسالكين</label><input id="amN" type="text" dir="auto" maxlength="100"><label class="muted" for="amB">تعريف قصير (اختياري)</label><textarea id="amB" dir="auto" rows="2" maxlength="300"></textarea>
    <div class="btns"><button class="btn ok" data-admadd="1">عيّنه مرشدًا</button></div></details>
   <h4 class="st-h">من يرشد من</h4>${K.length?`<div class="ad-list">${K.map(k=>`<div class="ad-row mr-ad"><div><b class="notr" dir="auto">${esc(k.n||un(k.id))}</b><small><span>مرشده:</span> <span class="notr" dir="auto">${esc((L.find(m=>m.id===k.m)||{}).name||'—')}</span></small></div><button class="btn small dl-del" data-admunl="${esc(k.id)}">إلغاء الربط</button></div>`).join('')}</div>`:'<p class="muted">لم يختر أي سالك مرشدًا بعد.</p>'}
   <details class="ad-add"><summary>＋ عيّن لسالك مرشده أو غيّره</summary><label class="muted" for="alU">السالك</label><select id="alU">${opt(U.map(u=>[u.id,(uName(u)||'—')+' · '+(u.email||'')]),'','اختر')}</select>
    <label class="muted" for="alM">المرشد</label><select id="alM">${opt(L.filter(m=>m.on!==false).map(m=>[m.id,m.name||'—']),'','بدون مرشد')}</select><div class="btns"><button class="btn ok" data-admlink="1">احفظ</button></div></details>
   <div class="btns"><button class="btn small" data-go="mail">علبة الرسائل</button><button class="btn small" data-admreload="1">تحديث</button></div>`}
async function admSetLink(uid,m){const U=adminData.users||[],u=U.find(z=>z.id===uid),cur=(MUR.links||[]).find(k=>k.id===uid);
  if(m)await adminTry(()=>FB.linkSet(uid,m,(cur&&cur.n)||(u&&(u.name||uName(u)))||''));else await adminTry(()=>FB.linkDel(uid))}
/* ---- clicks ---- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-mlopen],[data-mlsend],[data-mlreload],[data-mldel],[data-mlchg],[data-mrpick],[data-mrok],[data-mrchg],[data-mrsk],[data-mrans],[data-mrreload],[data-admadd],[data-admon],[data-admdel],[data-admunl],[data-admlink],[data-admreload]');if(!b)return;
  e.preventDefault();e.stopPropagation();const d=b.dataset;MUR.msg='';
  try{
  if(d.mlopen!==undefined){MUR.sel=d.mlopen;go('mailt');setTimeout(()=>{const s=SCR();s.scrollTo(0,s.scrollHeight)},60);return}
  if(d.mlreload){MUR.mail=null;render();await murBoot();return}
  if(d.mlsend){const t=(document.getElementById('mlT').value||'').trim();if(!t)return;b.disabled=true;await mailSend(d.mlsend,t);MUR.msg='';render();setTimeout(()=>{const s=SCR();s.scrollTo(0,s.scrollHeight)},60);return}
  if(d.mldel){await adminTry(()=>FB.mailDel(d.mldel));MUR.mail=(MUR.mail||[]).filter(m=>m.id!==d.mldel);render();return}
  if(d.mlchg){const m=(MUR.mail||[]).find(x=>x.id===d.mlchg);if(!m)return;if(!adminData.users)adminData.users=await adminTry(()=>FB.listUsers());
    await admSetLink(m.from,m.want||'');await FB.mailSend({from:AUTH.user.uid,fn:Tx('الإدارة'),fr:'a',to:m.from,text:m.want?Tx('غُيّر مرشدك كما طلبت.')+' '+((murById(m.want)||{}).name||''):Tx('أُلغي ربطك بالمرشد كما طلبت.')});
    MUR.chgDone=MUR.chgDone||{};MUR.chgDone[m.id]=1;MUR.links=null;await mailLoad();MUR.msg='';render();return}
  if(d.mrpick!==undefined){MUR.pick=d.mrpick||null;render();return}
  if(d.mrok){b.disabled=true;await FB.linkSet(AUTH.user.uid,d.mrok,S.name||'');MUR.link={m:d.mrok,n:S.name||''};MUR.pick=null;statePush(true);MUR.msg=Tx('صار لك مرشد. يمكنك الآن مراسلته وسؤاله.');render();return}
  if(d.mrchg){const r=(document.getElementById('mrR').value||'').trim(),w=document.getElementById('mrW').value||'';if(!r){MUR.chg=true;MUR.msg=Tx('اذكر سبب طلبك.');render();return}
    b.disabled=true;await FB.mailSend({from:AUTH.user.uid,fn:myName(),fr:'s',to:'admins',k:'chg',want:w,text:r});MUR.chg=false;MUR.msg=Tx('وصل طلبك إلى الإدارة.');await mailLoad();render();return}
  if(d.mrsk){MUR.sk=d.mrsk;go('mrsds');return}
  if(d.mrans){const t=(document.getElementById('mrq-'+d.mrans).value||'').trim();if(!t)return;b.disabled=true;await FB.answerQ(d.mrans,t,myName());const q=(MUR.qs||[]).find(x=>x.id===d.mrans);if(q)q.answer=t;MUR.msg=Tx('أُرسل الجواب.');render();return}
  if(d.mrreload){MUR.seekers=null;MUR.st={};render();return}
  if(d.admreload){MUR.links=null;render();return}
  if(d.admadd){const uid=document.getElementById('amU').value,n=(document.getElementById('amN').value||'').trim(),bio=(document.getElementById('amB').value||'').trim();if(!uid){adminData.msg='اختر العضو أولًا.';render();return}
    const u=(adminData.users||[]).find(z=>z.id===uid);await adminTry(()=>FB.murSet(uid,{name:n||(u&&(uName(u)||u.name))||'',bio,on:true}));MUR.links=null;adminData.msg='عُيّن المرشد.';render();return}
  if(d.admon){const m=murById(d.admon);if(!m)return;await adminTry(()=>FB.murSet(m.id,{name:m.name,bio:m.bio,on:m.on===false}));MUR.links=null;render();return}
  if(d.admdel){await adminTry(()=>FB.murDel(d.admdel));MUR.links=null;adminData.msg='حُذف المرشد. السالكون المرتبطون به يبقون دون مرشد حتى يُعيَّن لهم غيره.';render();return}
  if(d.admunl){await admSetLink(d.admunl,'');MUR.links=null;render();return}
  if(d.admlink){const uid=document.getElementById('alU').value,m=document.getElementById('alM').value;if(!uid){adminData.msg='اختر السالك أولًا.';render();return}await admSetLink(uid,m);MUR.links=null;adminData.msg='حُفظ.';render();return}
  }catch(x){const t='تعذّر: '+(x.code||x.message);if(screen==='admin')adminData.msg=t;else MUR.msg=t;render()}},true);
/* the mailbox refreshes itself while it is open */
setInterval(()=>{if(document.visibilityState==='visible'&&AUTH.state==='in'&&AUTH.user&&MUR.mail!==null&&(['mail','mailt','mrsd'].includes(screen)||Date.now()%(5*6e4)<6e4))mailLoad()},6e4);
