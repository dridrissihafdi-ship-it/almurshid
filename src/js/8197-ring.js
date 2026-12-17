/* ---------- the dhikr ring (SR16 and the rings of the same family, app RWFit) ----------
   Bluetooth LE: service A00A, the app writes to B002, the ring answers on B003.
   Frame: AB | type (01 command, 11 answer, 21 push) | length (2) | CRC-16/ARC (2) | key (2) | flag | payload.
   Each touch on the ring sends key 0x0253 with [0][time 4][count 4]: the subha moves with the finger.
   What was counted while the app was closed stays in the ring, hour by hour (key 0x0517): shown as «today on the ring».
   Bluetooth on the web: Chrome (Android, computer), Bluefy on iPhone, or Safari with a Web Bluetooth extension. */
const RG={dev:null,wr:null,on:false,busy:false,bat:null,goal:null,last:null,today:null,buf:[]};
const RG_SVC=0xa00a,RG_WR='0000b002-0000-1000-8000-00805f9b34fb',RG_NT='0000b003-0000-1000-8000-00805f9b34fb';
/* Chrome gives navigator.bluetooth; on iPhone the WebBLE extension for Safari gives navigator.webble, the same API */
/* the extension was first called WebBLE (navigator.webble), now beacio (navigator.beacio): the same Web Bluetooth API */
const rgBT=()=>{const ok=x=>x&&typeof x.requestDevice==='function'?x:null;return ok(navigator.bluetooth)||ok(navigator.beacio)||ok(navigator.webble)};
const rgIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const rgHome=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
function rgCrc(d){let c=0;for(const b of d){c^=b;for(let i=0;i<8;i++)c=c&1?(c>>>1)^0xA001:c>>>1}return c}
function rgFrame(type,body){const c=rgCrc(body),n=body.length;return new Uint8Array([0xAB,type,n>>8,n&255,c>>8,c&255,...body])}
async function rgWrite(f){if(!RG.wr)return;try{await RG.wr.writeValueWithResponse(f)}catch(e){try{await RG.wr.writeValueWithoutResponse(f)}catch(e2){for(let i=0;i<f.length;i+=20)await RG.wr.writeValueWithoutResponse(f.slice(i,i+20))}}}
const rgSend=body=>rgWrite(rgFrame(1,body));
const u32=(p,i)=>((p[i]<<24)|(p[i+1]<<16)|(p[i+2]<<8)|p[i+3])>>>0;
function rgNow(){const d=new Date();return[d.getFullYear()-2000,d.getMonth()+1,d.getDate(),d.getHours(),d.getMinutes(),d.getSeconds()]}
/* one whole frame from the ring */
function rgOnFrame(f){const type=f[1],key=f[6]<<8|f[7],flag=f[8],p=f.slice(9);
  if(type===1)rgWrite(rgFrame(0x11,[f[6],f[7],flag]));
  if(key===0x0253&&p.length>=9){const c=u32(p,5);rgLive(c);return}
  if(key===0x0203&&p.length){RG.bat=p[0];rgPaint();return}
  if(key===0x0260&&p.length>=4){RG.goal=u32(p,0);rgPaint();return}
  if(key===0x0517&&flag===0x10){/* hourly items: seconds since 2000 (local) + count; today's sum */
    const t0=new Date();t0.setHours(0,0,0,0);const from=Math.round(t0.getTime()/1000-946684800-t0.getTimezoneOffset()*60);let s=0;
    for(let i=0;i+8<=p.length;i+=8){if(u32(p,i)>=from)s+=u32(p,i+4)}RG.today=s;rgPaint()}}
/* the bytes of a notification, whatever form the browser or the extension gives them in */
function rgBytes(v){if(!v)return null;if(v instanceof ArrayBuffer)return new Uint8Array(v);if(ArrayBuffer.isView(v))return new Uint8Array(v.buffer,v.byteOffset,v.byteLength);
  if(Array.isArray(v))return Uint8Array.from(v);if(typeof v==='string'&&/^[0-9a-f\s]+$/i.test(v)){const h=v.replace(/\s/g,'');return Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16))}return null}
RG.log=[];RG.t=0;
function rgOnNote(ev){const v=rgBytes((ev&&ev.target&&ev.target.value)||(ev&&ev.value)||(ev&&ev.detail&&(ev.detail.value||ev.detail))||(RG.nt&&RG.nt.value));if(!v||!v.length)return;
  const now=Date.now();if(now-RG.t>1500&&v[0]===0xAB)RG.buf=[];RG.t=now;/* a stale half frame never blocks the next touch */
  RG.log.unshift(Array.from(v,x=>x.toString(16).padStart(2,'0')).join(' '));RG.log.length=Math.min(RG.log.length,8);
  const b=RG.buf;b.push(...v);
  while(b.length>=6){const s=b.indexOf(0xAB);if(s<0){b.length=0;return}if(s>0)b.splice(0,s);if(b.length<6)return;
    const n=b[2]<<8|b[3];if(n>600){b.shift();continue}if(b.length<6+n)return;const f=new Uint8Array(b.splice(0,6+n));
    if(rgCrc(f.slice(6))===(f[4]<<8|f[5]))rgOnFrame(f);else b.unshift(...f.slice(1))}}
/* the ring's own counter goes up by one for each touch: the subha takes the difference */
function rgLive(c){const L=RG.last;RG.last=c;RG.cnt=c;/* each push is a touch: the first one after linking counts as one */let d=L==null?1:c-L;if(d<0)d=1;if(d<=0||d>50)return;
  if(RG.today!=null)RG.today+=d;
  for(let k=0;k<d;k++){if(screen==='subha')sbTick();else{const B=sb(),T=B.day[TODAY];T[B.cur]=(T[B.cur]||0)+1;save()}}
  RG.sk=rgKey();rgPaint();rgLivePaint()}
function rgLivePaint(){const e=document.getElementById('rgLive');if(!e)return;e.hidden=!RG.on;const b=e.querySelector('b');if(b)b.textContent=RG.cnt!=null?RG.cnt:'—';
  e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}
function rgLiveTag(){return '';`<span class="rg-live" id="rgLive"${RG.on?'':' hidden'}><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13.5" rx="7.5" ry="6.5"/><ellipse cx="12" cy="13.5" rx="4.6" ry="3.8"/></svg><span>${Tx('الخاتم')}</span> <b dir="ltr">${RG.cnt!=null?RG.cnt:'—'}</b></span>`}
async function rgConnect(){const BT=rgBT();if(!BT){rgSheet();return}if(RG.busy)return;RG.busy=true;rgPaint();
  try{const dev=await BT.requestDevice({filters:[{services:[RG_SVC]},{namePrefix:'SR'}],optionalServices:[RG_SVC]});
    await rgOpen(dev);try{localStorage.setItem('murshid-ring',dev.name||'1')}catch(e){}}
  catch(e){if(!/cancel/i.test(e.message||''))edToast(Tx('تعذّر الاتصال بالخاتم. أغلق التطبيقات الأخرى المتصلة به وحاول من جديد.'))}
  RG.busy=false;rgPaint()}
async function rgOpen(dev){RG.dev=dev;dev.addEventListener('gattserverdisconnected',()=>{RG.on=false;RG.wr=null;RG.last=null;rgPaint()});
  const g=await dev.gatt.connect(),s=await g.getPrimaryService(RG_SVC);RG.wr=await s.getCharacteristic(RG_WR);
  const nt=await s.getCharacteristic(RG_NT);RG.nt=nt;nt.addEventListener('characteristicvaluechanged',rgOnNote);await nt.startNotifications();
  RG.syncing=true;RG.on=true;RG.buf=[];rgPaint();
  /* set its clock, then ask: battery, goal, today's count */
  RG.syncing=true;const q=[[2,1,0,...rgNow()],[2,3,0x10],[2,0x60,0x10],[5,0x17,0x10]];try{for(const b of q){await rgSend(b);await new Promise(r=>setTimeout(r,350))}}finally{RG.syncing=false}RG.sk=null}
/* a ring already allowed comes back without the chooser where the browser allows it (Chrome) */
async function rgAuto(){const BT=rgBT();if(RG.on||RG.busy||!BT||!BT.getDevices)return;let had='';try{had=localStorage.getItem('murshid-ring')}catch(e){}if(!had)return;
  try{const L=await BT.getDevices();const d=L.find(x=>/^SR/i.test(x.name||'')||x.name===had);if(!d)return;RG.busy=true;await rgOpen(d)}catch(e){}RG.busy=false;rgPaint()}
function rgOff(){try{RG.dev&&RG.dev.gatt.disconnect()}catch(e){}RG.on=false;rgPaint()}
async function rgGoal(n){if(!RG.on)return;const a=[n>>>24&255,n>>>16&255,n>>>8&255,n&255];await rgSend([2,0x60,0,...a]);RG.goal=n;rgPaint();edToast(Tx('صار هدف الخاتم')+' '+n)}
/* the small ring button on the subha, and its sheet */
function rgBtn(){return `<button class="tsb-x rg-b${RG.on?' on':''}" data-rg="1" aria-label="${esc(Tx('الخاتم'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="13.5" rx="7.5" ry="6.5"/><ellipse cx="12" cy="13.5" rx="4.6" ry="3.8"/><path d="M9.5 6.5 12 3.5l2.5 3"/></svg></button>`}
function rgBody(){const BT=rgBT();
  if(!BT&&rgIOS())return `<p class="rg-p">${Tx('Safari على الآيفون لا يتصل بالبلوتوث وحده. لربط الخاتم اختر طريقة:')}</p>
    <ol class="rg-ul"><li><b>${Tx('إضافة beacio في Safari')} <span dir="ltr">(iOS 26)</span></b>: ${Tx('ثبّتها وفعّلها من Réglages ← Apps ← Safari ← Extensions، ثم في Safari اضغط زر الإضافات بجانب العنوان واسمح لـ beacio على هذا الموقع، وأعد فتح هذه النافذة.')}
      <a class="btn small rg-a" href="https://apps.apple.com/app/id6761301368" target="_blank" rel="noopener">${Tx('beacio في App Store')}</a></li>
     <li><b>${Tx('متصفح Bluefy')}</b>: ${Tx('افتح almurshidapp.com فيه.')} <a class="btn small rg-a" href="https://apps.apple.com/app/id1492822055" target="_blank" rel="noopener">${Tx('Bluefy في App Store')}</a></li></ol>
    ${rgHome()?`<p class="meta">${Tx('أنت الآن في المرشد المفتوح من الشاشة الرئيسية، والإضافات لا تعمل هنا: افتح almurshidapp.com في Safari نفسه.')}</p>`:''}`;
  if(!BT)return `<p class="rg-p">${Tx('هذا المتصفح لا يتصل بالبلوتوث، فلا يصل إلى الخاتم.')}</p>
    <ul class="rg-ul"><li>${Tx('على أندرويد أو الحاسوب: افتح المرشد في Google Chrome.')}</li><li>${Tx('على الآيفون: افتح المرشد في Safari مع إضافة beacio، أو في متصفح Bluefy.')}</li></ul>`;
  if(!RG.on)return `<p class="rg-p">${Tx('اربط خاتم التسبيح، فيتحرك عدّاد السبحة مع كل لمسة على الخاتم.')}</p>
    <button class="btn ok rg-go" data-rgc="1"${RG.busy?' disabled':''}>${RG.busy?Tx('جارٍ الاتصال…'):Tx('اربط خاتمك')}</button>
    <p class="meta">${Tx('أغلق تطبيق الخاتم (RWFit) قبل الربط، فالخاتم يقبل اتصالًا واحدًا.')}</p>`;
  return `<div class="rg-st"><span class="rg-dot"></span><b>${esc(RG.dev&&RG.dev.name||'')}</b> · ${Tx('متصل')}${RG.bat!=null?` · <span dir="ltr">🔋 ${RG.bat}%</span>`:''}</div>
   <div class="rg-n"><div><b dir="ltr">${RG.today!=null?RG.today:'—'}</b><small>${Tx('على الخاتم اليوم')}</small></div><div><b dir="ltr">${RG.goal!=null?RG.goal:'—'}</b><small>${Tx('هدف الخاتم')}</small></div></div>
   <p class="rg-l">${Tx('هدف الخاتم')}</p><div class="rg-q">${[33,99,100,1000].map(n=>`<button class="btn small${RG.goal===n?' ok':''}" data-rgg="${n}" dir="ltr">${n}</button>`).join('')}</div>
   <p class="meta">${Tx('كل لمسة على الخاتم تُحسب للذكر الظاهر في السبحة. وما سبّحته والتطبيق مغلق يبقى محفوظًا في الخاتم.')}</p>
   <details class="rg-dbg"><summary>${Tx('ما يصل من الخاتم')}</summary><pre dir="ltr">${RG.log.length?RG.log.join('\n'):'—'}</pre></details>
   <button class="btn rg-off" data-rgx="1">${Tx('قطع الاتصال')}</button>`}
function rgSheet(){sheetOpen(`<div class="bs-top"><h2>${Tx('خاتم التسبيح')}</h2><button class="qa-ed" data-bsx="1">${Tx('إغلاق')}</button></div><div class="rg-box" id="rgBox">${rgBody()}</div>`)}
function rgPaint(){const b=document.getElementById('rgBox');if(b)b.innerHTML=rgBody();rgLivePaint();document.querySelectorAll('.rg-b').forEach(x=>x.classList.toggle('on',RG.on))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rg],[data-rgc],[data-rgx],[data-rgg]');if(!b)return;e.stopPropagation();const d=b.dataset;
  if(d.rg){rgSheet();return}if(d.rgc){rgConnect();return}if(d.rgx){rgOff();return}if(d.rgg){rgGoal(+d.rgg)}},true);

/* ---------- the ring follows the subha ----------
   When the dhikr changes, or its count changes on the screen (a tap, −1, reset, next stage),
   the ring is cleared, given the count shown on the screen (key 0x0276) and the dhikr's number as its goal (0x0260). */
const rgB4=n=>[n>>>24&255,n>>>16&255,n>>>8&255,n&255];
function rgShown(){const a=document.getElementById('sbNum'),o=document.getElementById('sbOf');if(!a)return null;
  return{n:parseInt(a.textContent,10)||0,of:parseInt((o&&o.textContent||'').replace(/[^0-9]/g,''),10)||0}}
function rgKey(){const v=rgShown();return v?sb().cur+':'+v.n+':'+v.of:null}
const rgWait=ms=>new Promise(r=>setTimeout(r,ms));
async function rgSync(){const v=rgShown();if(!v||!RG.on)return;RG.syncing=true;
  try{await rgSend([2,0x6F,0,0]);await rgWait(150);
    if(v.n>0){await rgSend([2,0x76,0,...rgB4(v.n)]);await rgWait(150)}
    if(v.of>0&&v.of!==RG.goal){await rgSend([2,0x60,0,...rgB4(v.of)]);RG.goal=v.of}
    RG.last=v.n;RG.cnt=v.n}catch(e){}
  RG.syncing=false;rgPaint()}
setInterval(()=>{if(!RG.on||RG.syncing||screen!=='subha')return;const k=rgKey();if(!k||k===RG.sk)return;
  if(RG.pend!==k){RG.pend=k;RG.pt=Date.now();return}if(Date.now()-RG.pt<450)return;RG.sk=k;rgSync()},200);
