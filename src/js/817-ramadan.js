/* ---------- «رمضان» (in «عبادات»), from «الدليل الجامع لأعمال شهر رمضان» (the Ramadan booklet, the Ramadan deeds leaflet,
   the i'tikaf leaflet and the Laylat al-Qadr leaflet, under Sheikh Ahmad Dabbagh). Three tabs: the fiqh of fasting,
   the spiritual fast (a heart that follows the seeker's level, with a daily plan rising to levels 7 and 8 in the last ten),
   and after Ramadan. The month's deeds live in «أعمال اليوم» as «وضع رمضان», offered when the month comes. */
const RM_TABS=['fiqh','ruh','after'],RM_TL=['فقه الصيام','الصوم الروحي','بعد رمضان'];
/* images: the new pictures (rm_*) are used as soon as they are added to il/, until then the nearest existing one */
const RM_IM={kaaba:'rm_kaaba',rawda:'rm_rawda',tasbih:'rm_tasbih',first:'rm_first',ten:'rm_ten',qadr:'rm_qadr',fiqh:'rm_fiqh',ruh:'rm_ruh',after:'rm_after',family:'rm_family'};
Object.assign(IL_ALIAS,{rm_kaaba:['rm_kaaba','um_kaaba'],rm_rawda:['rm_rawda','m_mosque'],rm_tasbih:['rm_tasbih','m_lamp'],rm_first:['rm_first','m_door'],rm_ten:['rm_ten','khalwa'],rm_qadr:['rm_qadr','taammulat'],rm_fiqh:['rm_fiqh','m_path'],rm_ruh:['rm_ruh','m_heart'],rm_after:['rm_after','m_lamp'],rm_family:['rm_family','m_path']});
function rmS(){S.ram=S.ram||{};return S.ram}
const rmBox=(t,b,im)=>`<article class="box sl-c tts-s">${im?ilSvg(im,'sl-img'):''}<div class="sl-cb"><h3>${t}</h3>${b}</div></article>`;
const rmList=a=>`<ul class="rm-ul">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const rmOl=a=>`<ol class="rm-ul">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const rmQ=(t,src)=>`<div class="rm-hd"><p class="ar-q" lang="ar" dir="rtl">${t}</p>${src?`<small>${src}</small>`:''}</div>`;
const rmDet=(t,b)=>`<details class="rm-det"><summary>${t}</summary><div>${b}</div></details>`;
function rmHj(dt){const x=new Date(dt.getTime()-(rmS().adj||0)*864e5);try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric',month:'numeric',day:'numeric'}).formatToParts(x).map(q=>[q.type,q.value]));return{y:parseInt(p.year,10),m:+p.month,d:+p.day}}catch(e){return{y:0,m:0,d:0}}}
const rmD=t=>new Date(t+'T12:00:00'),rmDiff=(a,b)=>Math.round((rmD(b)-rmD(a))/864e5);
/* the Ramadan that contains this date, or the next one: {s:first day, e:last day} */
function rmRangeU(from){const h=rmHj(rmD(from));let st=null;
  if(h.m===9)st=addDays(from,1-h.d);else for(let i=1;i<400;i++){const t=addDays(from,i),q=rmHj(rmD(t));if(q.m===9){st=addDays(t,1-q.d);break}}
  if(!st)return null;let e=addDays(st,29);if(rmHj(rmD(addDays(st,29))).m!==9)e=addDays(st,28);return{s:st,e}}
/* the last Ramadan that has begun (the current one, or the one before) */
function rmPrev(){for(let i=0;i<400;i++){const t=addDays(TODAY,-i);if(rmHj(rmD(t)).m===9)return rmRange(t)}return null}
const rmDays=n=>n===1?'يوم':n===2?'يومان':n<=10?'أيام':'يومًا';
const rmFmt=t=>{try{return rmD(t).toLocaleDateString(LOC[LANG]||'ar',{weekday:'long',day:'numeric',month:'long'})}catch(e){return t}};
/* the admin may fix the start (and the end) of Ramadan for everyone (content/main → rm); otherwise Umm al-Qura with the seeker's own shift */
function rmAdm(){const A=(typeof CONTENT!=='undefined'&&CONTENT&&CONTENT.rm)||null;if(!A||!/^\d{4}-\d\d-\d\d$/.test(A.s||''))return null;const e=/^\d{4}-\d\d-\d\d$/.test(A.e||'')&&rmDiff(A.s,A.e)>=27&&rmDiff(A.s,A.e)<=29?A.e:(()=>{const U=rmRangeU(addDays(A.s,-2));return U&&Math.abs(rmDiff(A.s,U.s))<=3?addDays(A.s,rmDiff(U.s,U.e)):addDays(A.s,29)})();return{s:A.s,e}}
function rmRange(from){const A=rmAdm();if(A&&from>=A.s&&from<=A.e)return{s:A.s,e:A.e,off:1};const R=rmRangeU(from);if(R&&A&&Math.abs(rmDiff(A.s,R.s))<=3&&from<=A.e)return{s:A.s,e:A.e,off:1};return R}
function rmAdj(){if(rmAdm())return `<p class="meta rm-adj">بداية الشهر محددة من إدارة التطبيق.</p>`;const a=rmS().adj||0;return `<div class="rm-adj"><span class="meta">بداية الشهر في بلدك</span><div class="rm-adjb">${[[-1,'قبل أم القرى بيوم'],[0,'حسب أم القرى'],[1,'بعد أم القرى بيوم']].map(([v,t])=>`<button class="${a===v?'on':''}" data-rmadj="${v}">${t}</button>`).join('')}</div></div>`}
/* the Ramadan days are sent with the reminders, so the server knows when to remind of suhoor, the iftar du'a and the odd nights */
function rmPush(){try{const R=rmRange(TODAY);return R?{s:R.s,e:R.e}:null}catch(e){return null}}
/* where the month stands today: {R:range, inR, n:day of Ramadan, toR:days left before it} */
function rmNow(){const R=rmRange(TODAY);if(!R)return {R:null,inR:false,n:0,toR:0};const inR=TODAY>=R.s;return {R,inR,n:inR?rmDiff(R.s,TODAY)+1:0,toR:inR?0:rmDiff(TODAY,R.s)}}
/* ===== 1. the fiqh of fasting (Maliki): definition, then the obligatory, the required, the sunnah, the disliked, the invalidators ===== */
const RM_FQ=[
 ['الفرض',['النية: تبييتها قبل الفجر، وتكفي عند المالكية نية واحدة في أول ليلة للشهر كله، ما لم ينقطع التتابع بسفر أو مرض أو حيض فتُجدَّد.','الإمساك عن الأكل والشرب والجماع، وعن إيصال أي شيء إلى الحلق أو المعدة، من طلوع الفجر الصادق إلى غروب الشمس.']],
 ['الواجب',['حفظ الجوارح من المحرمات كالغيبة والنميمة والكذب وقول الزور، وهو واجب في كل وقت ويتأكد في الصيام.','تجديد النية إذا انقطع التتابع بسفر أو مرض أو حيض.','الإمساك بقية اليوم لمن أفطر ناسيًا، ولمن ثبت عنده دخول رمضان أثناء النهار.','قضاء ما أفطره من أيام رمضان، لعذر أو لغير عذر.','الكفارة على من انتهك حرمة الشهر عمدًا، كما في المبطلات.'],'عند المالكية الفرض والواجب بمعنى واحد، والمقصود هنا ما يلزم الصائم زيادةً على ركني الصوم:'],
 ['السنة والمستحب',['السحور وتأخيره ما لم يُخشَ طلوع الفجر.','تعجيل الفطر بعد تحقق الغروب، على رطب أو تمر أو ماء.','الدعاء عند الفطر، فللصائم عند فطره دعوة لا تُردّ.','كفّ اللسان عن اللغو والغيبة، والجوارح عن الآثام.','الإكثار من تلاوة القرآن والذكر والصدقة، وقيام رمضان بالتراويح.','الاعتكاف في العشر الأواخر لمن قدر عليه.']],
 ['المكروه',['ذوق الطعام أو الملح ونحوه، ثم مجّه.','مضغ العلك.','المبالغة في المضمضة والاستنشاق.','مقدمات الجماع من قبلة أو نظر أو فكر مع الأمن من الإنزال، وتحرم إن لم يأمن.','السواك بالعود الرطب الذي يتحلل منه شيء.','الإكثار من النوم وفضول الكلام.']]];
const RM_MB=[
 ['ما يوجب القضاء فقط',['الأكل والشرب ناسيًا في رمضان: يُتمّ صومه ويقضي يومًا، ولا كفارة عليه، وهذا مذهب المالكية.','وصول أي شيء إلى الحلق من الفم أو الأنف أو الأذن أو العين، أو إلى المعدة.','القيء عمدًا، أما القيء الغالب فلا شيء فيه ما لم يرجع منه شيء.','خروج المذي بسبب المقدمات.','من أكل أو شرب شاكًّا في طلوع الفجر أو في غروب الشمس: عليه القضاء.','نزول دم الحيض أو النفاس ولو قبل الغروب بلحظة.','الفطر لعذر كالسفر والمرض.']],
 ['ما يوجب القضاء والكفارة',['تجب مع القضاء على من أفطر في رمضان عمدًا، مختارًا، عالمًا بالحرمة، منتهكًا لحرمة الشهر: بأكل أو شرب أو جماع أو إنزال مني عمدًا أو رفض للنية.','وهي على التخيير عند المالكية: إطعام ستين مسكينًا، لكل مسكين مُدّ، وهو الأفضل؛ أو صيام شهرين متتابعين؛ أو عتق رقبة.','وتتعدد بتعدد الأيام، ولا كفارة في قضاء رمضان ولا في غيره من الصيام.']],
 ['ما لا يبطل الصوم',['بلع الريق، والغبار والذباب الغالب.','الاحتلام، والإصباح جنبًا.']],
 ['أصحاب الأعذار',['المسافر والمريض: يفطران ويقضيان.','الحائض والنفساء: يحرم عليهما الصوم ويقضيان.','الحامل إن خافت على نفسها أو جنينها: تفطر وتقضي، ولا فدية عليها.','المرضع إن خافت على ولدها: تفطر وتقضي، وتُطعم مُدًّا عن كل يوم.','الشيخ الكبير والمريض الذي لا يُرجى برؤه: يفطران ولا قضاء عليهما، ويُستحب لهما إطعام مُدّ عن كل يوم.','من أخّر القضاء حتى دخل رمضان آخر بلا عذر: يقضي ويُطعم مُدًّا عن كل يوم.']]];
function rmFiqh(){
  return rmBox('تعريف رمضان',`<p>الصيام لغةً: الإمساك. وشرعًا: الإمساك عن شهوتي البطن والفرج وما يقوم مقامهما، بنية، من طلوع الفجر الصادق إلى غروب الشمس.</p><p>ورمضان هو الشهر التاسع من الشهور الهجرية، فُرض صومه في السنة الثانية للهجرة، وهو ركن من أركان الإسلام الخمسة.</p>${rmQ('﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾','البقرة: 183')}<p>ويثبت دخوله برؤية الهلال، أو بإكمال شعبان ثلاثين يومًا. ويجب صومه على المسلم البالغ العاقل القادر المقيم، ويُشترط لصحته النقاء من الحيض والنفاس.</p>`,RM_IM.fiqh)
   +`<p class="meta rm-note">خلاصة على مذهب الإمام مالك، للتذكير. وفي المسائل الخاصة بحالك استفتِ عالمًا تثق به.</p>`
   +RM_FQ.map(([t,a,pre],i)=>rmBox(`<span class="rm-num" dir="ltr">${i+1}</span> ${t}`,(pre?`<p>${pre}</p>`:'')+rmList(a),'')).join('')
   +rmBox(`<span class="rm-num" dir="ltr">5</span> المبطلات`,RM_MB.map(([t,a])=>`<h4 class="rm-h4">${t}</h4>${rmList(a)}`).join(''),'')}
/* ===== 2. the spiritual fast: eight levels, each holding the ones before it ===== */
const RM_LV=[['الصوم الظاهري','الإمساك عن الأكل والشرب والجماع من الفجر إلى المغرب، مع الصلوات الخمس والتراويح.','زيادة طفيفة في التقوى.'],
 ['صوم المراقبة','مراقبة ذنوب اللسان والعينين والقدمين والامتناع عنها.','تُحجب ثلاث قنوات للمرض، فيقلّ سواد القلب.'],
 ['صوم الجوارح','الامتناع عن ذنوب جميع الأعضاء: السمع والبصر واللسان واليد والمشي إلى الحرام.','تُسدّ قنوات الشر كلها، فيبقى القلب طاهرًا ويظهر أثر الذكر والصلاة.'],
 ['صوم القلب','استعمال القلب في كل العبادات، والأعضاء في الخير وأداء حقوق الله وحقوق الخلق.','ارتفاع واضح في التقوى.'],
 ['صوم العقل','الامتناع عن الأفكار الآثمة، فلا ترتكب ذنبًا ولا تخطط له.','درع يحمي العقل من الوساوس.'],
 ['صوم التفكر','استعمال القلب والعقل في تذكّر الآخرة ويوم الحساب، والتفكر في خلق الله.','القلب والعقل مشغولان بالله.'],
 ['صوم المحبة','التركيز الحق على محبة الله ومحبة رسوله ﷺ، والتفكر في حياة خاتم الأنبياء ﷺ.','القلب مملوء بالله ورسوله ﷺ.'],
 ['صوم الاستغراق','الفناء كليًا في حب الله ورسوله ﷺ، وأن تكون بقلبك وعقلك وروحك في حضرة الله طوال الصوم.','أعلى مستوى من التقوى.']];
const RM_SIFAT=['صوم عن الذنوب فعلًا وقولًا وفكرًا، تخطيطًا وتنفيذًا.','صوم يستحضر معية الله في كل واقع أو قول أو فعل، قبل القيام به وأثناءه وبعده.','صوم العقل والنفس أيضًا، وليس صوم البطن والفرج فقط.','مرتبط بالتوبة في بدايته ونهايته: نيةً وصلاةً وفعلًا.','مدرسة للصبر: بالإمساك، وبهجر كل ما يبعدك عن ربك ماديًا أو معنويًا.','مدرسة للرضا الذي يرتقي بالصبر إلى مراقٍ أعلى، ولو مع عجز حسي أو نفسي.','يفتح روحك على أرواح المحتاجين والجائعين والعاجزين والحائرين والضالين والمخطئين.'];
/* the month's road: which level each day aims at, so that levels 7 and 8 are lived in the last ten */
const RM_PLAN=[[1,2],[3,5],[6,8],[9,11],[12,14],[15,20],[21,25],[26,30]];
const RM_PR=[
 [['صلِّ الصلوات الخمس في وقتها، والتراويح كل ليلة.','تسحّر وعجّل الفطر، وجدّد نية صومك كل ليلة.','ابدأ وردك من القرآن: 30 دقيقة على الأقل.'],'هل حفظت صومك الظاهري وصلواتك كاملة اليوم؟'],
 [['اجعل لسانك في الذكر والصلاة على النبي ﷺ بدل اللغو.','غضّ بصرك عن الحرام وعن الشاشات الفارغة.','لا تمشِ إلا إلى خير: مسجد أو رحم أو حاجة مسلم.'],'ما الذنب الذي امتنعت عنه اليوم بلسانك أو عينك أو قدمك؟'],
 [['احفظ سمعك فلا تستمع إلى غيبة أو لهو محرم.','احفظ يدك عن الأذى والحرام، واجعلها في العطاء.','قبل كل فعل اسأل نفسك: هل يرضي الله؟'],'هل بقيت جارحة لم تصمها اليوم؟'],
 [['استحضر المفاتيح الثلاثة في كل عبادة: الله شاهدي، الله سامعي، الله معي.','أدِّ كل يوم حقًا من حقوق الخلق: صلة أو مساعدة أو صدقة.','صلِّ التوبة والشكر بقلب حاضر.'],'في أي عبادة حضر قلبك أكثر اليوم؟'],
 [['لاحظ الخاطر قبل أن يصير فعلًا، واطرده بالاستعاذة والذكر.','لا تخطط لما لا يرضي الله، ولو في خيالك.','اختم يومك بمحاسبة لأفكارك قبل النوم.'],'ما الخاطر الذي رددته اليوم قبل أن يصير فعلًا؟'],
 [['خصّص وقتًا للتفكر في الآخرة ويوم الحساب.','تأمل كل يوم آية من آيات الله في خلقه.','اقرأ القرآن بتدبّر، وقف عند آيات الآخرة.'],'ماذا تحب أن تجد في صحيفتك يوم الحساب من يومك هذا؟'],
 [['أكثر من الصلاة على النبي ﷺ مع تأمل المسجد النبوي.','اقرأ من سيرته ﷺ، وتأمل خُلُقه في يومك.','ورد العشر: «الله، الله»، والدعاء بأن يجمعك الله به ﷺ.'],'هل امتلأ قلبك اليوم بمحبة الله ورسوله ﷺ أكثر من أمس؟'],
 [['كن بقلبك وعقلك وروحك في حضرة الله طوال الصوم.','أحيِ الليل، وتحرَّ ليلة القدر في الوتر.','ورد العشر كاملًا، مع المراقبة والمناجاة.'],'كم من يومك كنت فيه في حضرة الله؟']];
const rmStage=n=>Math.max(0,RM_PLAN.findIndex(([a,b])=>n>=a&&n<=b));
/* the level of the heart: what was recorded today, else the last recorded in this Ramadan, else the one chosen */
function rmLvl(){const H=rmS().lvh||{},k=Object.keys(H).filter(d=>d<=TODAY).sort().pop();return H[TODAY]!=null?H[TODAY]:k&&rmDiff(k,TODAY)<40?H[k]:(rmS().lvl!=null?rmS().lvl:-1)}
/* the heart, drawn like «قلبك ومجاريه» in التزكية: the channels of the tongue, eyes and feet close at level 2, all at level 3,
   then the light grows with each level, and a shield guards the mind from level 5 */
function rmHeart(lv){const P=[.05,.12,.24,.38,.5,.62,.74,.87,1][lv+1],shut=g=>lv>=2||(lv>=1&&['lisan','ayn','qadam'].includes(g));
  const POS={lisan:[[40,28],[15,12]],ayn:[[33,42],[11,35]],udhun:[[35,58],[11,58]],yad:[[43,70],[20,85]],qadam:[[57,72],[66,90]],batn:[[66,52],[88,57]],farj:[[61,32],[85,16]]};
  let st='',gl='',nd='';ORGANS.forEach(g=>{const [[ix,iy],[lx,ly]]=POS[g.id],c=shut(g.id);
    if(!c)st+=`<i style="left:${ix}%;top:${iy}%;opacity:${lv<0?.9:.75}"></i>`;else gl+=`<i style="left:${ix}%;top:${iy}%;opacity:${Math.min(1,.4+lv*.09).toFixed(2)}"></i>`;
    nd+=`<span class="hq-n ${c?(lv>=3?'done':'tanwir'):''}" style="left:${lx}%;top:${ly}%"><i></i><b>${g.name}</b><small>${c?'صائمة':'مفتوحة'}</small></span>`});
  return `<div class="hq rm-hq${lv>=4?' shield':''}" style="--p:${P}" role="img" aria-label="${esc(Tx('حالة القلب'))}"><div class="hq-glow"></div><img class="hq-rays" src="rays.webp" alt="" aria-hidden="true"><div class="hq-h"><img src="heart.webp" alt="" aria-hidden="true"><div class="hq-dark"></div><div class="hq-st">${st}</div><div class="hq-gl">${gl}</div></div>${nd}</div>`}
let rmPrevLv=null;
function rmRuh(){const {R,inR,n}=rmNow(),lv=rmLvl(),td=(rmS().lvh||{})[TODAY],sg=inR?rmStage(n):-1,up=rmPrevLv!=null&&lv>rmPrevLv,from=rmPrevLv==null||rmPrevLv<0?3:Math.round((rmPrevLv+1)/8*100);rmPrevLv=lv;
  const heart=`<div class="box pad heart-box rm-heart${up?' rm-up':''}" style="--from:${from}%"><div class="rm-lvt">${lv<0?'<b>لم تحدد مستواك بعد</b>':`<span>المستوى</span> <b dir="ltr">${lv+1}</b> · <b>${RM_LV[lv][0]}</b>`}</div>${rmHeart(lv)}
    <div class="hq-bar"><span>التقوى</span><i><b style="width:${lv<0?3:Math.round((lv+1)/8*100)}%"></b></i><em dir="ltr">${lv<0?0:lv+1}/8</em></div>
    <p class="heart-msg">${lv<0?'اختر المستوى الذي تعيشه، ليظهر أثره على قلبك.':RM_LV[lv][2]}</p>
    <p class="meta">${inR?'سجّل المستوى الذي عشته اليوم:':'اختر المستوى الذي تعيشه الآن:'}</p><div class="rm-rec">${RM_LV.map((x,i)=>`<button class="${(inR?td:lv)===i?'on':''}" data-rmrec="${i}" aria-label="${esc(Tx(x[0]))}" title="${esc(Tx(x[0]))}" dir="ltr">${i+1}</button>`).join('')}</div></div>`;
  const today=inR?(()=>{const [pr,q]=RM_PR[sg],[a,b]=RM_PLAN[sg];
    return `<div class="box pad rm-plan-d"><div class="rm-pdh"><span><span>خطة اليوم</span> <b dir="ltr">${n}</b></span><span class="rm-tg"><span>هدفك:</span> <span>المستوى</span> <b dir="ltr">${sg+1}</b></span></div><h3>${RM_LV[sg][0]}</h3><p>${RM_LV[sg][1]}</p>
      ${wirdList(pr.map((t,k)=>({id:'rp'+k,t,s:''})),dayLog())}<p class="rm-mq"><b>محاسبة المساء:</b> <span>${q}</span></p></div>`})():'';
  const road=`<div class="sh"><h3>طريقك في الشهر</h3></div><p class="meta" style="margin:-4px 2px 8px">كل مستوى يشمل ما قبله. تتدرج فيها أيام الشهر، حتى تعيش المستويين 7 و8 في العشر الأواخر.</p>
   <ol class="rm-lv">${RM_LV.map(([t,w,e],i)=>`<li class="${i===sg?'on':''}${inR&&i<sg?' done':''}"><div class="rm-lvb"><i dir="ltr">${i+1}</i><span><b>${t}</b><small class="rm-days"><span>الأيام</span> <span dir="ltr">${RM_PLAN[i][0]}–${RM_PLAN[i][1]}</span></small><small>${w}</small><small class="rm-le">${e}</small></span>${i===sg?'<em>اليوم</em>':''}</div></li>`).join('')}</ol>`;
  return heart+today+road+rmBox('صفات الصوم الروحي',`<p>يعلّمنا سيدنا عبد العزيز الدباغ هذه المستويات لنبلغ أقصى استفادة من صومنا.</p>${rmList(RM_SIFAT)}`,RM_IM.ruh)}
/* ===== 3. after Ramadan ===== */
function rmAfter(){const {R,inR}=rmNow();
  return rmReport(inR?R:rmPrev())+`<div class="box pad rm-hd"><p>المقبول من رمضان من ثبت بعده. ابدأ بالتوجه إلى الله بقلب مفتوح، واستغفره من كل عيب أو نقص شاب صيامك.</p></div>`
   +rmBox('يوم العيد: ركعتا التوبة','<p>صلِّ ركعتي توبة يوم العيد.</p>',RM_IM.after)
   +rmBox('صلاة الشكر','<p>أربع ركعات شكرًا لله على رحماته في الشهر المبارك.</p>','')
   +rmBox('السنن المكتسبة','<p>أحصِ السنن النبوية التي اكتسبتها، ورتّبها بعمل اليوم والليلة، وراقب قيامك بها يوميًا.</p><button class="btn small" data-go="duas">سنن الرسول ﷺ</button>','')
   +rmBox('ذكر الاسم: «يا الله» 300 مرة','<p>قل «يا الله» 300 مرة يوميًا بعد رمضان، متفكرًا في صفات الله، لتنمو الرحمات التي تلقيتها.</p><button class="btn small ok" data-rmyallah="1">أضفه إلى السبحة</button>','')
   +rmBox('الصوم الروحي طوال السنة','<p>استحضر معية الله، وامتنع عن المعاصي قلبيًا وذهنيًا، وابذل مجهودًا أكبر للثبات على ما جنيته، ولا تعد إلى ذنوبك.</p>','')
   +`<div class="box pad rm-hd"><p>«يا عبد الله، وأنت تذكر الله تخيّل أنك تحت عرشه سبحانه، وكل أسمائه المقدسة تثلج قلبك، وأن نورها ينير كل جسدك، وأن نور اسم الله يحميك ويباركك من داخلك. حافظ على هذا الصوم الروحي طوال السنة، حتى يمنحك الرب رضاه ونعيم قربه، ويقرّب محبة الحبيب المصطفى ﷺ أكثر فأكثر إلى قلبك وحياتك.»</p><small>سيدنا عبد العزيز الدباغ رحمه الله، ما معناه</small></div>
   <div class="box pad rm-hd rm-end"><p>نسأل الله أن ييسّر لنا اتباع نهج رسوله ﷺ، وأن يجعلنا من عباده الصالحين.</p></div>`}
/* the screen: the month's state on top, then the three tabs */
function viewRamadan(){S.gTab=S.gTab||{};let tb=S.gTab.ramadan||'fiqh';if(!RM_TABS.includes(tb))tb='fiqh';const {R,inR,n,toR}=rmNow();let pt=null;try{pt=ptDay()}catch(e){}
  const on=rmMode();
  const head0=!R?'':inR?`<div class="box pad rm-h"><b><span>رمضان</span> · <span>اليوم</span> <span dir="ltr">${n}</span></b>${pt?`<span class="rm-t"><span>السحور حتى</span> <b dir="ltr">${hm(pt.fajr)}</b> · <span>الإفطار</span> <b dir="ltr">${hm(pt.maghrib)}</b></span>`:''}${on?'<button class="btn small" data-go="aamal">أعمال رمضان في «أعمال اليوم»</button>':'<button class="btn small ok" data-go="aamal" data-rmmode="1">شغّل وضع رمضان</button>'}${rmAdj()}</div>`
    :`<div class="box pad rm-h rm-cd"><span class="meta">بقي على رمضان</span><b class="rm-cdn"><span dir="ltr">${toR}</span> <span>${rmDays(toR)}</span></b><span class="meta"><span>يبدأ تقريبًا</span> <span class="notr">${rmFmt(R.s)}</span></span><button class="btn small" data-rmpv="1">معاينة وضع رمضان</button>${rmAdj()}</div>`;
  const head=!R?'':`<div class="rm-hero"><img src="il/rm_qadr.webp" alt="" aria-hidden="true"><div class="rm-hero-in">${rmMoon(inR?n/29.5:.035)}${head0.replace(/^<div class="box pad rm-h( rm-cd)?">/,'<div class="rm-h rm-cd">')}</div></div>`;
  const rep=tb==='after'?'':rmEidReport();
  const tabs=`<div class="rtabs sl-tabs sl-t4" role="tablist">${RM_TABS.map((t,j)=>`<button role="tab" class="${tb===t?'on':''}" aria-selected="${tb===t}" data-rmtab="${t}">${RM_TL[j]}</button>`).join('')}</div>`;
  const src=`<p class="meta sl-src rm-src">المصادر: كتيّب رمضان، ونشرة أعمال رمضان، ونشرة الاعتكاف، ونشرة ليلة القدر، بإشراف الشيخ أحمد الدباغ.</p>`;
  return `<section class="um gd sl rm">${head}${rep}${tabs}${tb==='ruh'?rmRuh():tb==='after'?rmAfter():rmFiqh()}${src}</section>`}
/* ===== «وضع رمضان» in «أعمال اليوم»: offered when the month comes (or the night before), or previewed from the Ramadan screen ===== */
function rmMode(){const {R,inR,toR}=rmNow(),r=rmS();return !!(r.pv||(R&&r.mode===R.s&&(inR||toR<=1)))}
const RM_DAY=[{id:'r_tawba',t:'صلاة التوبة وصلاة الشكر',s:'ركعتان لكلٍّ منهما، صباحًا ومساءً: استغفارًا، وشكرًا لله على هذا الشهر'},
 {id:'r_tasbih',t:'صلاة التسبيح',s:'كل يوم بعد صلاة الظهر'},
 {id:'r_tarawih',t:'صلاة التراويح',s:'كل ليلة، بإخلاص وانشراح، فقد لا تتكرر هذه الفرصة'},
 {id:'r_quran',t:'قراءة القرآن',s:'30 دقيقة على الأقل وإلى ساعة، مع التأمل في معانيه؛ وتكفي 30 دقيقة يوميًا لختمه في الشهر'},
 {id:'r_salat300',t:'الصلاة على النبي ﷺ',s:'300 مرة صباحًا و300 مساءً'},
 {id:'r_adhkar',t:'أذكار الصباح والمساء',s:'يوميًا، مع التفكر في معانيها'},
 {id:'r_munajat',t:'المناجاة',s:'15 دقيقة، تخلو فيها بربك، تعرض عليه ذنوبك بقلبك وتسأله المغفرة'},
 {id:'r_tahajjud',t:'قيام الليل (التهجد)',s:'8 ركعات على الأقل؛ أطل الركوع والسجود، وتخيّل أنك جالس في حضرة الله'},
 {id:'r_tahd',t:'أذكار التهجد',s:'100 مرة لكلٍّ منها'},
 {id:'r_bad',t:'ذكر الله في بداية كل عمل ونهايته',s:'دائمًا، واستحضر معية ربك في كل ما تفعله'},
 {id:'r_usra',t:'20 دقيقة مع أسرتك',s:'حديث أو أقوال من سير الصالحين ومدارستها'},
 {id:'r_sadaqa',t:'صدقة أو عون',s:'لإخوانك وجيرانك ومن لا يملك شيئًا، ماديًا ومعنويًا'}];
const RM_FIRST=[{id:'rf1',t:'صلِّ ركعتي التوبة',s:'قدّم ذنوبك إلى الله واستغفره، وقل: ظلمت نفسي وظلمت الآخرين'},{id:'rf2',t:'خاطب ربك بقلب مخلص نادم',s:'واسأله أن يغفر لك ما وقعت فيه عن علم أو جهل'},{id:'rf3',t:'انوِ ألّا تذنب',s:'على الأقل في هذا الشهر'},{id:'rf4',t:'خطّط للشهر',s:'أخبر أهل عملك ورؤساءك بمواقيت صلاتك، وادعهم إلى الطريق المستقيم'}];
const RM_TQ=['الله أكبر','الحمد لله','سبحان الله وبحمده','سبحان الملك القدوس','أستغفر الله','لا إله إلا الله','اللهم إني أعوذ بك من ضيق الدنيا يوم القيامة'];
const RM_SULUK=['تبنَّ نمط العيش النبوي في المأكل والمشرب وسائر الحياة، واسأل الله أن يجعل سنته حاضرة في حياتك بعد رمضان.','احفظ صومك الروحي مهما كان مستواك، وسجّله كل يوم في «الصوم الروحي».','استثمر وقتك بحكمة؛ فرمضان لا يأتي إلا مرة في السنة، وقد لا تراه بعد عامك هذا.','راقب لسانك وعينيك، ولا تنخرط في الأحاديث التافهة.','أكثر من الطيبة والتواضع، فربك الكريم أرحم ما يكون في هذا الشهر.','ابتعد عن السلبيين والمحبطين والمستهزئين، واجعل نفسك مع من يذكّرونك بالله ورسوله ﷺ.','تأمل حياة النبي ﷺ، وصلِّ عليه وأنت تعمل، واقرأ سيرته في أوقات فراغك.','اربط ذكرك برضا الله، ويضاعف السالكون في دورة التطهير الذاتي المدة التي يؤدون فيها أذكارهم.','حدّث علمك بفقه الصيام: الفرض، والواجب، والسنة، والمكروه، والمبطلات.'];
const RM_FAM=['ساعد أهلك في البيت حتى يتمكنوا من عبادتهم؛ فالمرأة مطالبة بالعبادة مثلك، وليس من الحكمة أن تبقى رهينة المطبخ ليلًا ونهارًا.','علّم أسرتك فقه صيام رمضان.','اجلس مع أسرتك 20 دقيقة يوميًا لقراءة حديث أو أقوال من سير الصالحين ومدارستها.','جُل مع أسرتك في سيرة النبي ﷺ.','اجعل السنة نمط حياة تفيد به من يرونك ويسمعونك، وادعهم لاكتشافها في المأكل والمشرب والحديث والملبس.'];
const RM_NAS=['ساعد عند الحاجة إخوانك وجيرانك وكل من له حق عليك.','تصدّق، وتبرّع للجمعيات الخيرية، وساعد من لا يملك شيئًا؛ تأمل نعم الله عليك، وأعِن ماديًا ومعنويًا.'];
const RM_TAAM=[['التأمل الأول: أمام الكعبة',RM_IM.kaaba,['تخيّل أنك جالس أمام الكعبة، وأن اسم «الله» محفور أينما وجّهت بصرك.','تخيّل نورًا يأتي من اسم «الله» ويخترق قلبك.','استشعر هذا النور يسري في كل بدنك، وبدنك ينطق باسم «الله».','تخيّل أبواب الرحمة تُفتح لك، ودفعات من النور تصيب جسمك.'],'من كان قلبه صادقًا ودعا الله بإخلاص، سُتفتح له أبواب النبي الحبيب ﷺ ليدخلها.',''],
 ['التأمل الثاني: في المسجد النبوي',RM_IM.rawda,['تخيّل أنك في المسجد النبوي، جالس عند الروضة الشريفة، تبعث بالسلام والصلاة عليه ﷺ.','تخيّل نورًا ينبع من قبره الشريف ويخترق قلبك.','تخيّل اسمه الشريف ﷺ يُنقش في قلبك، ونوره يسري في بدنك شيئًا فشيئًا وينيره بحبه.'],'من صلّى عليه ﷺ بقلب صادق وروح نقية كان مع الحبيب، فليس المقياس أن ترى النبي ﷺ أو أن يراك أحد المشايخ، بل صدق المحبة.','«أيها الباحث عن الحقيقة، صلِّ على النبي ﷺ وأرسل صلاتك عليه بسخاء خلال شهر رمضان» (مولانا سيدي عبد القادر الجيلاني، بتصرف)'],
 ['التأمل الثالث: مع التسبيح والاستغفار',RM_IM.tasbih,['تخيّل جسدك كالورقة تُكتب بها مشاعرك في اتباع أمر الله، وكلمات التسبيح تمحو بدورها التقصير وتملأ الجسد بالنور.','تخيّل أن الظلام يخرج منك، والنور يجري فيك ويطهّر نفسك.'],'','']];
/* the last ten: every deed the seeker may commit to, with the time of day it is placed in by default */
const RM_SLOTS=[['fajr','بعد الفجر'],['duha','الضحى'],['dhuhr','بعد الظهر'],['asr','بعد العصر'],['maghrib','بعد المغرب'],['isha','بعد العشاء والتراويح'],['sahar','السحر، قبل الفجر']];
const RM_TEN=[['w1','الله، الله','45 دقيقة: ذكر الاسم المفرد','fajr',45],['w2','دعاء الجمع بالنبي ﷺ','30 دقيقة: «اللهم يا رب بجاه سيدنا محمد ابن عبد الله ﷺ، اجمع بيني وبين سيدنا محمد ابن عبد الله ﷺ في الدنيا قبل الآخرة»','asr',30],
 ['w3','الله هو','15 دقيقة: «الله» مع الشهيق، و«هو» مع الزفير','dhuhr',15],['w4','يا الله، يا رحمن، يا رحيم','15 دقيقة، مع التأمل في معاني الذات الإلهية','maghrib',15],
 ['w5','المراقبة','10 دقائق: استحضر أنك في حضرة ربك، وتخيّل نورًا يخترق قلبك','sahar',10],['w6','المناجاة','15 دقيقة: خاطب ربك بقلبك وروحك، واسأله المغفرة والهداية','sahar',15],
 ['q1','صلوات ليلة القدر','ثماني ركعات: التوبة، والشكر، والاستخارة، والحاجة','isha'],['q2','تسبيحات ليلة القدر','بعد الصلوات: الصلاة على النبي ﷺ، والاستغفار، و«اللهم إنك عفو»، و«يا الله يا رحمن يا رحيم»، والحوقلة','isha'],
 ['q3','أذكار ليلة القدر','«الله» 20 دقيقة، و«اللهم إنك عفو» 20 دقيقة، والمناجاة 10 دقائق','sahar'],['t1','قيام الليل (التهجد)','8 ركعات على الأقل','sahar'],['t2','قراءة القرآن','30 دقيقة إلى ساعة','duha'],['t3','الصلاة على النبي ﷺ','300 مرة صباحًا و300 مساءً','fajr']];
const RM_QT=[['اللهم صلِّ على سيدنا محمد',10],['أستغفر الله الذي لا إله إلا هو الحي القيوم وأتوب إليه',33],['اللهم إنك عفو تحب العفو فاعف عني',33],['يا الله، يا رحمن، يا رحيم',33],['لا حول ولا قوة إلا بالله',33]];
const RM_ODD=[21,23,25,27,29];
function rmTen(){const r=rmS();r.ten=r.ten||{};if(!r.ten.sel){r.ten.sel={};RM_TEN.forEach(x=>{if(/^w|^q/.test(x[0]))r.ten.sel[x[0]]=x[3]})}return r.ten}
function rmAamal(){if(typeof aDate!=='undefined'&&aDate)return '';const {R,inR,n,toR}=rmNow(),r=rmS();if(!R)return '';
  if(!r.pv&&(inR||toR===1)&&r.mode!==R.s){if(r.modeNo===R.s)return '';
    return `<div class="box pad rm-offer">${ilSvg(RM_IM.first,'sl-img')}<b>${inR?'رمضان مبارك، دخل شهر رمضان':'رمضان غدًا، والليلة أول لياليه'}</b><p>شغّل وضع رمضان لتظهر هنا أعمال الشهر: ما تفعله في أول ليلة، والأعمال اليومية، والتأملات القلبية، وبرنامج العشر الأواخر.</p><div class="btns"><button class="btn ok" data-rmmode="1">شغّل وضع رمضان</button><button class="btn" data-rmmode="0">ليس الآن</button></div></div>`}
  if(!rmMode())return '';
  const ten=inR&&n>=21,dft=ten?'ten':'day',S2=S.gTab||(S.gTab={});let at=S2.rmA||dft;if(!['day','taam','ten'].includes(at))at=dft;
  const L0=dayLog(),dn=RM_DAY.filter(x=>L0.awrad.includes(x.id)).length;
  const head=`<div class="rm-amh">${rmRing(dn,RM_DAY.length)}<b>وضع رمضان</b><span>${r.pv?'<span>معاينة</span>':inR?`<span>اليوم</span> <b dir="ltr">${n}</b>`:'<span>الليلة أول ليلة من رمضان</span>'}</span><button class="btn small" data-rmmode="0">${r.pv?'إنهاء المعاينة':'إيقاف'}</button></div>`;
  const tabs=`<div class="rtabs sl-tabs sl-t4 rm-at" role="tablist">${[['day','أعمال الشهر'],['taam','التأملات القلبية'],['ten','العشر الأواخر']].map(([k,t])=>`<button role="tab" class="${at===k?'on':''}" data-rmat="${k}">${t}</button>`).join('')}</div>`;
  return `<section class="rm-am">${head}${rmNowCard()}${rmTenWelcome()}${tabs}${at==='taam'?rmTaam():at==='ten'?rmTenView():rmMonth()}</section>`}
function rmMonth(){const {inR,n,toR}=rmNow(),r=rmS(),L=dayLog(),first=r.pv||toR===1||(inR&&n<=1);
  return (first?rmBox('ما تفعله في أول ليلة من رمضان',`${wirdList(RM_FIRST,L)}${rmDet('صلاة التوبة',`<p>ركعتان بعد الطهارة. قال ﷺ: «ما من عبد يذنب ذنبًا فيحسن الطهور، ثم يقوم فيصلي ركعتين، ثم يستغفر الله، إلا غفر الله له»، ثم قرأ:</p>${rmQ('﴿وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ﴾','آل عمران: 135')}`)}`,RM_IM.first):'')
   +rmQ('قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ وَالْجَهْلَ، فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ»','رواه البخاري')
   +`<div class="sh"><h3>الأعمال اليومية طوال الشهر</h3></div>${rmDayGroups(L)}`+rmEveBox()
   +rmBox('أذكار التهجد',`<p>بعد ركعات التهجد، اذكر كل ذكر 100 مرة، وتخيّل أنك جالس في حضرة الله تعالى:</p><ul class="rm-tq">${RM_TQ.map(t=>`<li><b class="notr" lang="ar" dir="rtl">${t}</b><span dir="ltr">×100</span></li>`).join('')}</ul><button class="btn small ok" data-rmtq="1">أضفها إلى السبحة</button>`,'')
   +rmFold('صفة صلاة التسبيح','<p>أربع ركعات، فيها 300 تسبيحة.</p>','<p>أربع ركعات، تقرأ في كل ركعة الفاتحة وسورة، ثم تقول: «سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر» 15 مرة وأنت قائم، ثم 10 في الركوع، و10 بعد الرفع منه، و10 في السجود، و10 بين السجدتين، و10 في السجدة الثانية، و10 بعد الرفع منها. فذلك 75 في كل ركعة.</p><small class="meta">رواه أبو داود والترمذي وابن ماجه عن ابن عباس رضي الله عنهما</small>','')
   +rmBox('المفاتيح الثلاثة','<p>اعتقادًا وإحساسًا، فهي مفاتيح عباداتك:</p>'+rmOl(['الله شاهدي (يراني).','الله سامعي (يسمعني).','الله معي، وأنا في حضرته.']),'')
   +rmBox('أعمال القلب والسلوك',rmList(RM_SULUK)+'<div class="btns"><button class="btn small" data-rmgo="ruh">الصوم الروحي</button><button class="btn small" data-rmgo="fiqh">فقه الصيام</button></div>','')
   +rmBox('رمضان مع الأسرة والمجتمع','<p>رمضان شهر حبس النفس عن شهوتي الأكل والشرب والاجتهاد في العبادة، وليس شهر إعداد أصناف المأكولات.</p><h4 class="rm-h4">مع الأسرة</h4>'+rmList(RM_FAM)+'<h4 class="rm-h4">مع الناس</h4>'+rmList(RM_NAS),RM_IM.family)}
function rmTaam(){return `<div class="box pad rm-hd"><p>تُؤدّى هذه التأملات في أوقات الذكر والمراقبة طوال الشهر، وهي أساس المراقبة في العشر الأواخر.</p></div>`
  +RM_TAAM.map(([t,im,st,end,q],i)=>rmBox(t,(q?`<p class="rm-qt">${q}</p>`:'')+rmOl(st)+(end?`<p class="rm-end2">${end}</p>`:'')+`<div class="btns"><button class="btn ok" data-rmfs="${i}">ابدأ التأمل</button>${rmAud('taam'+(i+1))?'<span class="rm-aud-tag">مع التسجيل الصوتي</span>':''}</div>`,im)).join('')}
function rmTenView(){const {inR,n}=rmNow(),T=rmTen(),L=dayLog(),nx=inR&&n>=19?(RM_ODD.find(o=>o>n)||0):0;
  const itk=`<div class="rm-ch2"><button class="${T.itk==='y'?'on':''}" data-rmitk="y">سأعتكف العشر الأواخر</button><button class="${T.itk==='n'?'on':''}" data-rmitk="n">لن أستطيع الاعتكاف</button></div>`;
  const itkB=T.itk==='y'?rmItk():T.itk==='n'?rmNoItk():'';
  const sel=RM_TEN.map(([id,t,s,sl])=>{const on=T.sel[id]!=null;return `<div class="rm-ts${on?' on':''}"><button class="rm-tck" data-rmtsel="${id}" aria-pressed="${on}"><i>${on?'✓':''}</i><span><b>${t}</b><small>${s}</small></span></button>${on?`<select data-rmtslot="${id}" aria-label="${esc(Tx('الوقت'))}">${RM_SLOTS.map(([k,v])=>`<option value="${k}"${T.sel[id]===k?' selected':''}>${v}</option>`).join('')}</select>`:''}</div>`}).join('');
  const prog=RM_SLOTS.map(([k,v])=>{const its=RM_TEN.filter(x=>T.sel[x[0]]===k);return its.length?`<h4 class="rm-h4">${v}</h4>${wirdList(its.map(x=>({id:'rt_'+x[0],t:x[1],s:x[2]})),L)}`:''}).join('');
  const hasW=RM_TEN.some(x=>x[4]&&T.sel[x[0]]!=null);
  return `<div class="box pad rm-hd"><p class="rm-qt">«يا عباد الله، انغمسوا في التوبة خلال العشر الأواخر، والشهر يشارف على نهايته»</p><small>سيدنا الغوث عبد العزيز الدباغ، بتصرف</small></div>
   <div class="box pad"><div class="rm-odds">${RM_ODD.map(o=>`<span class="${o===nx?'on':''}${inR&&o<=n?' past':''}" dir="ltr">${o}</span>`).join('')}</div><p class="meta" style="text-align:center;margin:0"><span>ليالي الوتر التي تُتحرّى فيها ليلة القدر</span>${nx?` · <span>القادمة:</span> <b><span>ليلة</span> <span dir="ltr">${nx}</span></b>`:''}</p></div>
   <div class="sh"><h3><span dir="ltr">1</span> · <span>الاعتكاف</span></h3></div><div class="box pad">${ilSvg(RM_IM.ten,'sl-img')}<p>هل ستعتكف في العشر الأواخر؟</p>${itk}</div>${itkB}
   <div class="sh"><h3><span dir="ltr">2</span> · <span>اختر أعمالك ووزّعها على يومك</span></h3></div><p class="meta" style="margin:-4px 2px 8px">اختر ما ستلتزم به في العشر، وضع كل عمل في وقته بين الصلوات.</p><div class="box pad rm-tsl">${sel}</div>
   <div class="sh"><h3><span dir="ltr">3</span> · <span>برنامجي في العشر</span></h3></div>${inR&&n>=21||rmS().pv?'':'<p class="meta" style="margin:-4px 2px 8px">يبدأ ليلة 21، وتعلّم أعمالك هنا كل يوم.</p>'}<div class="box pad rm-prog">${prog||'<p class="meta">لم تختر أعمالًا بعد.</p>'}${hasW?'<button class="btn ok" data-rmtw="1">ابدأ ورد العشر في سبحة الوقت</button>':''}<p class="meta">وأثناء ذلك كله استعمل المفاتيح الثلاثة: الله يراك، الله يسمعك، الله معك.</p></div>
   ${rmQadr()}`}
function rmQadr(){return `<div class="sh"><h3>ليلة القدر</h3></div>`
  +rmFold('فضل ليلة القدر','<p>هي خير من ألف شهر، وتُتحرّى في الليالي الوترية من العشر الأواخر.</p>',`<p>هي مجد رمضان، ومرتبطة بنزول القرآن، وهي خير من ألف شهر (نحو 83 سنة و4 أشهر)، كما في سورة القدر. عاشت الأمم السابقة مئات السنين، وأعطى الله هذه الأمة ليلةً تتجاوز بها عبادة عمر كامل.</p>${rmList(['قال ﷺ: «إن هذا الشهر قد حضركم، وفيه ليلة خير من ألف شهر، من حُرمها فقد حُرم الخير كله، ولا يُحرم خيرها إلا محروم» (رواه ابن ماجه).','وقال ﷺ: «من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه» (رواه البخاري).'])}<h4 class="rm-h4">متى تكون؟</h4><p>الراجح أنها في إحدى الليالي الوترية من العشر الأواخر: 21، 23، 25، 27، 29، والرأي العام يرجّح ليلة 27، وليس ذلك مؤكدًا. قال ﷺ: «تحرّوا ليلة القدر في العشر الأواخر من رمضان» (رواه البخاري). ولذلك كان النبي ﷺ وأصحابه يعتكفون العشر كلها.</p>`,RM_IM.qadr)
  +rmBox('صلوات ليلة القدر',rmOl(['ركعتان صلاة التوبة: بالتوبة الصادقة والندم والتضرع عن الماضي، والاستغفار من القصور في اتباع أمر الله وسنة نبيه ﷺ.','ركعتان صلاة الشكر: على النعم، وعلى رمضان وبركاته، وليلة القدر، والمرشدين الذين ذكّروك بالله.','ركعتان صلاة الاستخارة: تسأل الله أن يوفقك لما يرضيه، وأن يهديك إلى المرشد الذي يدلّك عليه.','ركعتان صلاة الحاجة: تستجدي فيها القرب والرضا، وأن يخرج من قلبك كل تعلّق بغير الله.'])+'<p><b>ما يُقرأ في كل ركعة:</b> الفاتحة مرة، وآية الكرسي مرة، وسورة القدر 7 مرات، وسورة الإخلاص 7 مرات.</p>','')
  +rmBox('التسبيحات بعد الصلوات',`<ul class="rm-tq">${RM_QT.concat([RM_QT[0]]).map(([t,c])=>`<li><b class="notr" lang="ar" dir="rtl">${t}</b><span dir="ltr">×${c}</span></li>`).join('')}</ul><button class="btn small ok" data-rmqt="1">أضفها إلى السبحة</button>`,'')
  +rmBox('أذكار ليلة القدر',rmOl(['«الله، الله، الله»، 20 دقيقة: بكل الجسد والقلب والعقل. تخيّل أنك في حضرته، وسل نفسك: كيف سألقاه؟ أبقلب فارغ أم مملوء بمحبته؟ ثم تخيّل نور اسمه يدخل قلبك وروحك ويهيمن على كل أعضائك.','«اللهم إنك عفو تحب العفو فاعفُ عني»، 20 دقيقة: هو الدعاء الذي علّمه النبي ﷺ لأمنا عائشة رضي الله عنها حين سألته ماذا تقول إن علمت ليلة القدر. تخيّل أنك ساجد في حضرة الله، تستجدي عفوه عن كل تقصير ونقص، وانوِ ألّا تنظر إلى الوراء.','المناجاة، 10 دقائق: اعترف بعيوبك في حضرة الله، واستجدِ حلولًا لمشكلاتك وللمعاصي التي تعرض لك، وللعقبات في طريق وصولك إليه.'])+'<div class="btns"><button class="btn small ok" data-rmfs="3">تأمل بملء الشاشة</button><button class="btn small" data-rmqa="1">ابدأها في سبحة الوقت</button></div>','')
  +rmFold('ليلة القدر بداخلنا','','<p>ليلة القدر سعيٌ منا لإيجاد قوة التغيير، وهي حاضرة ببركتها عندما تدخل قلبك القوة التي تغيّر حياتك لتتبع السنة النبوية. كثيرون يبحثون عنها في الأماكن ولا يجدونها، لأنهم لم يبحثوا عنها في قلوبهم.</p><p><b>من ألطف النيات لها:</b> «إن شاء الله أنوي التغيير في أسلوب حياتي، وأن أطهّر جسدي وعقلي وقلبي وروحي ما حييت، لأنال رضا ربي عز وجل».</p>','')}
function rmItk(){return rmFold('الاعتكاف: فضله وأحكامه','<p>سنة دائمة لرسول الله ﷺ في العشر الأواخر.</p>',`<p>الاعتكاف في العشر الأواخر عادة دائمة لرسول الله ﷺ، وكان يزيد فيها من عبادته أكثر من أي أيام أخرى من السنة، كما روت السيدة عائشة رضي الله عنها.</p><h4 class="rm-h4">من فضائله</h4>${rmList(['من اعتكف العشر الأواخر من رمضان كان له أجر حجتين وعمرتين (البيهقي).','من اعتكف بإيمان واحتساب غُفر له ما تقدم من ذنبه (الديلمي).','المعتكف المنغمس في العبادة ينال ثواب ليلة القدر أيًّا كانت، إن شاء الله.'])}
   <p><b>تعريفه:</b> البقاء في مسجد تُقام فيه صلاة الجماعة بنية الاعتكاف.</p><p><b>شروطه:</b> الإسلام، والعقل، والطهارة من الجنابة، والنية: «نويت سنة الاعتكاف لله عز وجل».</p>
   ${rmDet('أحكام مختلفة',rmOl(['الدخول والخروج: من نوى اعتكاف السنة في العشر الأواخر يدخل المسجد قبل غروب شمس يوم 20 رمضان (ليلة 21)، وينتهي اعتكافه برؤية هلال العيد.','الصمت: لا يلزم الصمت طوال الاعتكاف، بل هو مكروه. تحدّث بالخير، وامتنع عن الجدال والأحاديث غير المجدية.','الأعمال: يُستحب أداء الأعمال والأذكار المذكورة في هذا البرنامج.','ترك المسجد بلا سبب، ولو لفترة وجيزة، عمدًا أو سهوًا، يكسر الاعتكاف ويوجب القضاء، حتى لو خرجت قدم واحدة. والقضاء يوم واحد فقط، في أي وقت من السنة.','الاضطرار للخروج: إذا اضطر المرء للخروج بطل اعتكافه. ومن خرج لسبب مشروع فأوقفه شخص أو مرض فأخّره، بطل اعتكافه كذلك.','الأسباب المبيحة للخروج فقط: قضاء الحاجة، والوضوء عند الحاجة، والغسل الواجب، وإحضار الطعام إذا لم يكن هناك من يقدمه.','صلاة الجمعة: إذا لم تُقم في مسجد الاعتكاف، يجوز الخروج لها إلى مسجد آخر، بوقت يكفي للسنة والخطبة، ولا حرج إن بقي هناك قليلًا بعدها.','الأعمال غير الضرورية: لا يُخرج لها استقلالًا (كغسل الثياب أو التبريد)، لكن يجوز أداؤها أثناء خروج مشروع؛ كمن يخرج للحاجة فينظف أسنانه في الطريق.','غسل التبريد: لا يجوز إلا إن كان واجبًا، ومن اشتدت حاجته (رائحة شديدة أو مرض جلدي) يستشير أحد العلماء. ويمكنه أثناء خروجه للحاجة صبّ الماء على جسمه بسرعة دون صابون.','الوضوء للعبادة: من لم يكن على وضوء وأراد عبادة تتطلب الوضوء (كالنفل وتلاوة القرآن)، فلا حرج أن يخرج ليتوضأ.'])+'<p class="meta rm-note">هذه الأحكام كما وردت في نشرة الاعتكاف. وفي المذهب المالكي تفاصيل تختلف، كاعتكاف من تتخلل اعتكافَه جمعةٌ في الجامع، فاستفتِ عالمًا تثق به.</p>')}`,'')}
function rmNoItk(){return rmFold('لمن لم يستطع الاعتكاف','<p>لا تيأس؛ فالله يمنح عباده سبلًا بديلة: المسجد ما استطعت، والذكر أينما كنت، و15 دقيقة مناجاة.</p>',`<p>من منعته مشاغل الأسرة أو العمل فلا ييأس؛ فالله واهب الحسنات يمنح عباده سبلًا بديلة. قال سيدنا عبد العزيز الدباغ ما معناه: فليحاول ما يلي:</p>${rmOl(['أن يقضي معظم وقته بالمسجد، أو مسجد بيته، أو بالزاوية.','أن يقوّي عدد الأعمال التي تقرّبه إلى الله حين يتواجد بالمسجد أو الزاوية.','أن يقطع ما يمكن من شؤون العالم الخارجي التي تلهيه، ويكثر من ذكر: الله، الله، الله.','أن يكثر من الذكر أينما حلّ وارتحل، بقلبه وذهنه لا بلسانه فقط.','أن يخصص 15 دقيقة لمناجاة ربه بقلبه، ويضع أموره كلها بين يديه سبحانه.'])}<p>وقد يجعل الله انشغالك بالدنيا في هذه العشر عبادة: تتميّز في عملك، وتقضي حوائج الناس، وتفرّج كربة مؤمن، أو تعلّمه حرفة، أو تُحدث صدقة جارية، أو تُدخل الفرحة على أسرة بكاملها.</p>`,'')}
/* ===== events ===== */
function rmToSbt(list){const T=sbtS();try{sbtHalt()}catch(x){}if(!T.bak)T.bak=T.list;{const {R,inR}=rmNow();if(R&&!rmS().pv)T.bakTil=R.e}T.list=list.map(([t,m])=>({t,m}));T.cur=0;T.day[TODAY]={};save();go('subhat')}
function rmToSub(list){const B=sb();let f=-1;list.forEach(([t,n])=>{let i=B.list.findIndex(x=>x.t===t);if(i<0){B.list.push({t,n});i=B.list.length-1}if(f<0)f=i});B.cur=f;save();go('subha')}
document.addEventListener('change',e=>{const s=e.target.closest('[data-rmtslot]');if(!s)return;rmTen().sel[s.dataset.rmtslot]=s.value;save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rmtab],[data-rmrec],[data-rmyallah],[data-rmadj],[data-rmmode],[data-rmpv],[data-rmat],[data-rmitk],[data-rmtsel],[data-rmtw],[data-rmqt],[data-rmqa],[data-rmtq],[data-rmgo]');if(!b)return;const d=b.dataset;e.stopPropagation();e.preventDefault();
  const keep=()=>{const y=SCR().scrollTop;render();SCR().scrollTo(0,y)},r=rmS();S.gTab=S.gTab||{};
  if(d.rmtab){S.gTab.ramadan=d.rmtab;save();render();try{SCR().scrollTo(0,0)}catch(x){}return}
  if(d.rmgo){S.gTab.ramadan=d.rmgo;save();go('ramadan');return}
  if(d.rmadj!==undefined){r.adj=+d.rmadj;save();try{pushSync()}catch(x){}keep();return}
  if(d.rmrec!==undefined){const k=+d.rmrec,{inR}=rmNow();if(inR){r.lvh=r.lvh||{};if(r.lvh[TODAY]===k)delete r.lvh[TODAY];else r.lvh[TODAY]=k}r.lvl=k;save();keep();return}
  if(d.rmmode!==undefined){const {R}=rmNow();if(d.rmmode==='1'){if(R)r.mode=R.s;delete r.modeNo}else{if(r.pv)delete r.pv;else if(R){delete r.mode;r.modeNo=R.s}}save();if(d.go&&screen!==d.go)go(d.go);else keep();return}
  if(d.rmpv){r.pv=true;save();go('aamal');return}
  if(d.rmat){S.gTab.rmA=d.rmat;save();keep();return}
  if(d.rmitk){rmTen().itk=rmTen().itk===d.rmitk?null:d.rmitk;save();keep();return}
  if(d.rmtsel){const T=rmTen(),x=RM_TEN.find(q=>q[0]===d.rmtsel);if(T.sel[d.rmtsel]!=null)delete T.sel[d.rmtsel];else T.sel[d.rmtsel]=x[3];save();keep();return}
  if(d.rmtw){const T=rmTen();rmToSbt(RM_SLOTS.flatMap(([k])=>RM_TEN.filter(x=>x[4]&&T.sel[x[0]]===k)).map(x=>[x[0]==='w2'?'اللهم يا رب بجاه سيدنا محمد ابن عبد الله ﷺ، اجمع بيني وبين سيدنا محمد ابن عبد الله ﷺ في الدنيا قبل الآخرة':x[0]==='w5'?'مراقبة':x[0]==='w6'?'مناجاة':x[1],x[4]]));return}
  if(d.rmqa){rmToSbt([['الله، الله، الله',20],['اللهم إنك عفو تحب العفو فاعف عني',20],['مناجاة',10]]);return}
  if(d.rmqt){rmToSub(RM_QT);return}
  if(d.rmtq){rmToSub(RM_TQ.map(t=>[t,100]));return}
  if(d.rmyallah){rmToSub([['يا الله',300]]);return}},true);
VIEWS.ramadan=viewRamadan;
{const v0=VIEWS.aamal;VIEWS.aamal=()=>{rmBakCheck();const h=v0();let x='';try{x=rmAamal()}catch(e){}setTimeout(()=>{try{document.documentElement.dataset.rm=rmMode()?'1':''}catch(e){}},0);return x?x+h:h}}
