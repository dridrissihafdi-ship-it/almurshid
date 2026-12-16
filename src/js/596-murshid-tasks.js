/* ---------- the guide's tasks (تكليفات) and his weekly report ----------
   tasks/{id} {m: the guide, u: the seeker, t: the task, k: 'd' every day | 'o' once, a: first day, b: last day, done: {day:true}}
   The seeker ticks them in «اليوم»; the guide sees what was done, in the seeker's page and in the report of the week. */
const TK={list:null,busy:false};
const tkDays=(a,b)=>{const o=[];let d=new Date(a+'T12:00:00');const e=new Date(b+'T12:00:00');while(d<=e&&o.length<400){o.push(d.toISOString().slice(0,10));d.setDate(d.getDate()+1)}return o};
const tkAdd=(day,n)=>{const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const tkLive=x=>x.a<=TODAY&&(x.k==='o'?true:x.b>=TODAY);
const tkDoneToday=x=>x.k==='o'?Object.keys(x.done||{}).length>0:!!(x.done||{})[TODAY];
/* how far a task went: [done, out of] (the days already passed, for a daily one) */
function tkProg(x,upTo){const D=x.done||{};if(x.k==='o')return [Object.keys(D).length?1:0,1];
  const end=(upTo||TODAY)<x.b?(upTo||TODAY):x.b,days=x.a<=end?tkDays(x.a,end):[];return [days.filter(d=>D[d]).length,days.length]}
async function taskLoad(){if(!(window.FB&&FB.tasksOfU&&AUTH.user&&AUTH.state==='in'))return;
  if(!(MUR.link&&MUR.link.m)){TK.list=[];return}
  try{TK.list=(await FB.tasksOfU(AUTH.user.uid)).filter(x=>x.m===MUR.link.m).sort((a,b)=>String(a.a).localeCompare(String(b.a)))}catch(e){TK.list=TK.list||[]}
  if(screen==='home')render()}
/* «اليوم»: the tasks of the guide for today */
function taskCard(){if(!TK.list||!TK.list.length)return '';const L=TK.list.filter(x=>tkLive(x)&&!(x.k==='o'&&tkDoneToday(x)&&!(x.done||{})[TODAY]));if(!L.length)return '';
  const g=typeof myGuide==='function'?myGuide():null,n=L.filter(tkDoneToday).length;
  return `<section class="box pad tk-card"><div class="tk-h">${typeof mlIc==='function'?mlIc('guide'):''}<span><b>تكليفات مرشدك</b><small>${g?`<span class="notr" dir="auto">${esc(g.name||'')}</span> · `:''}<span dir="ltr">${n} / ${L.length}</span></small></span></div>
   <div class="tk-list">${L.map(x=>{const on=tkDoneToday(x),[d,of]=tkProg(x);return `<button class="tk-i${on?' on':''}" data-tkdo="${esc(x.id)}" aria-pressed="${on}"><i aria-hidden="true">${on?'✓':''}</i>
     <span><b class="notr" dir="auto">${esc(x.t)}</b><small>${x.k==='o'?'<span>مرة واحدة</span>':`<span>كل يوم حتى</span> <span dir="ltr">${x.b.slice(5).replace('-','/')}</span> · <span dir="ltr">${d} / ${of}</span>`}</small></span></button>`}).join('')}</div></section>`}
/* ---- the guide's side: in the seeker's page ---- */
const TK_SUG=['محاسبة النفس كل ليلة قبل النوم','مئة استغفار كل يوم','صلاة الضحى','ورد القرآن اليومي','أذكار الصباح والمساء','صلاة الفجر في وقتها'];
function mtBlock(uid){const L=(MUR.mt||[]).filter(x=>x.u===uid).sort((a,b)=>String(b.a).localeCompare(String(a.a)));
  return `<div class="sh" style="margin:6px 2px 10px"><h2>تكليفاته</h2></div>
   ${L.length?`<div class="box pad mr-sg">${L.map(x=>{const [d,of]=tkProg(x),pc=of?Math.round(d/of*100):0,end=x.k==='d'&&x.b<TODAY;
     return `<div class="tk-m"><div><b class="notr" dir="auto">${esc(x.t)}</b><small>${x.k==='o'?(d?'<span>✓ أنجزه</span>':'<span>مرة واحدة · لم ينجزه بعد</span>'):`<span>كل يوم</span> <span dir="ltr">${x.a.slice(5).replace('-','/')} – ${x.b.slice(5).replace('-','/')}</span> · <span dir="ltr">${d} / ${of}</span>${end?' · <span>انتهى</span>':''}`}</small>
      ${x.k==='d'?`<i class="tk-bar" aria-hidden="true"><i style="width:${pc}%"></i></i>`:''}</div><button class="btn small dl-del" data-tkdel="${esc(x.id)}">حذف</button></div>`}).join('')}</div>`:'<p class="muted">لا تكليفات بعد.</p>'}
   <details class="box pad tk-new"><summary><b>＋ كلّفه بعمل</b></summary>
    <div class="tk-sug">${TK_SUG.map(t=>`<button class="chip" data-tksug="${esc(t)}">${t}</button>`).join('')}</div>
    <label class="muted" for="tkT">التكليف</label><textarea id="tkT" dir="auto" rows="2" maxlength="200" placeholder="${esc(Tx('مثال: محاسبة النفس كل ليلة قبل النوم'))}"></textarea>
    <label class="muted" for="tkK">المدة</label><select id="tkK"><option value="d7">كل يوم، لمدة أسبوع</option><option value="d14">كل يوم، لمدة أسبوعين</option><option value="d30">كل يوم، لمدة شهر</option><option value="o">مرة واحدة</option></select>
    <div class="btns"><button class="btn ok" data-tkadd="${esc(uid)}">أضف التكليف</button></div><p class="meta">يظهر التكليف للسالك في صفحة «اليوم»، وتصله رسالة به.</p></details>`}
/* ---- the report of the week: each seeker in one line, those who need a word first ---- */
function wkLine(x){const st=MUR.st[x.id],s=st&&st.s;if(!s)return {x,need:1,why:'لم يصل ملخّص حاله',act:0,pr:0,mh:0,tk:null,dl:null,ago:99};
  const ago=Math.max(0,Math.round((Date.now()-((typeof tsMs==='function'?tsMs(st.at):0)||0))/864e5));
  const d7=s.d7||[],act=d7.filter(d=>d[1]>0||d[2]).length,pr=d7.reduce((n,d)=>n+d[1],0),mh=d7.filter(d=>d[2]).length;
  const T=(MUR.mt||[]).filter(t=>t.u===x.id&&t.k==='d'&&t.a<=TODAY&&t.b>=tkAdd(TODAY,-6));let td=0,tof=0;T.forEach(t=>{const D=t.done||{};tkDays(t.a<tkAdd(TODAY,-6)?tkAdd(TODAY,-6):t.a,t.b<TODAY?t.b:TODAY).forEach(d=>{tof++;if(D[d])td++})});
  const wk=s.wk||[],dl=wk.length>1?s.pc-wk[wk.length-2][1]:null;
  const why=ago>=3?'لم يفتح التطبيق منذ أيام':act<3?'قليل النشاط هذا الأسبوع':pr<18?'صلواته المسجّلة قليلة':tof&&td/tof<.5?'لم يُنجز أكثر تكليفاته':'';
  return {x,need:why?1:0,why,act,pr,mh,tk:tof?[td,tof]:null,dl,ago}}
function wkReport(L){const R=L.map(wkLine).sort((a,b)=>b.need-a.need),fri=new Date().getDay()===5,nd=R.filter(r=>r.need).length;
  return `<section class="box pad wk-rep"><div class="wk-h"><b>${fri?'تقرير الجمعة':'تقرير الأسبوع'}</b><small><span>آخر سبعة أيام</span> · <span dir="ltr">${nd}</span> <span>يحتاجون كلمة منك</span></small></div>
   ${R.map(r=>`<button class="wk-r${r.need?' need':''}" data-mrsk="${esc(r.x.id)}"><span class="wk-n"><b class="notr" dir="auto">${esc(r.x.n||(MUR.st[r.x.id]&&MUR.st[r.x.id].n)||'—')}</b>${r.why?`<small>${r.why}</small>`:'<small class="ok">على الطريق</small>'}</span>
     <span class="wk-s"><span title="${esc(Tx('أيام النشاط'))}"><b dir="ltr">${r.act}/7</b><small>نشاط</small></span><span><b dir="ltr">${r.pr}/35</b><small>صلوات</small></span><span><b dir="ltr">${r.mh}/7</b><small>محاسبة</small></span>${r.tk?`<span><b dir="ltr">${r.tk[0]}/${r.tk[1]}</b><small>تكليفات</small></span>`:''}${r.dl!=null?`<span><b dir="ltr" class="${r.dl>0?'up':r.dl<0?'dn':''}">${r.dl>0?'+':''}${r.dl}%</b><small>الطريق</small></span>`:''}</span></button>`).join('')}</section>`}
/* ---- clicks ---- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tkdo],[data-tkdel],[data-tkadd],[data-tksug]');if(!b)return;e.preventDefault();e.stopPropagation();const d=b.dataset;
  try{
  if(d.tksug){const t=document.getElementById('tkT');if(t){t.value=d.tksug;t.focus()}return}
  if(d.tkdo){const x=(TK.list||[]).find(z=>z.id===d.tkdo);if(!x)return;const D=Object.assign({},x.done||{});
    if(D[TODAY])delete D[TODAY];else{if(x.k==='o')Object.keys(D).forEach(k=>delete D[k]);D[TODAY]=true}
    const ks=Object.keys(D).sort();ks.slice(0,-110).forEach(k=>delete D[k]);
    const old=x.done;x.done=D;render();try{await FB.taskDone(x.id,D);statePush&&statePush(true)}catch(err){x.done=old;render()}return}
  if(d.tkdel){b.disabled=true;await FB.taskDel(d.tkdel);MUR.mt=(MUR.mt||[]).filter(x=>x.id!==d.tkdel);render();return}
  if(d.tkadd){const t=(document.getElementById('tkT').value||'').trim(),k=document.getElementById('tkK').value;if(!t)return;b.disabled=true;
    const n=k==='o'?6:+k.slice(1)-1,o={m:AUTH.user.uid,u:d.tkadd,t,k:k==='o'?'o':'d',a:TODAY,b:tkAdd(TODAY,n)};
    const ref=await FB.taskAdd(o);MUR.mt=(MUR.mt||[]).concat([Object.assign({id:ref.id,done:{}},o)]);
    try{await FB.mailSend({from:AUTH.user.uid,fn:myName(),fr:'m',to:d.tkadd,text:Tx('كلّفك مرشدك:')+' '+t+(o.k==='d'?' — '+Tx('كل يوم حتى')+' '+o.b:'')})}catch(err){}
    MUR.msg=Tx('أُضيف التكليف، ووصلته رسالة به.');render();return}
  }catch(x){MUR.msg='تعذّر: '+(x.code||x.message);render()}},true);
