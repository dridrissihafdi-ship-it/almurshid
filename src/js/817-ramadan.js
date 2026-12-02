/* ---------- «رمضان» (in «عبادات»): the spiritual side of the month, from the booklet
   «كيف تقضي نهارك وليلك في شهر رمضان المبارك — الجوانب الروحية» (أحمد الدباغ), with the counsels of
   سيدي عبد العزيز الدباغ and سيدي عبد القادر الجيلاني. Four tabs: the day, the spiritual fast (eight levels),
   the last ten nights, and after Ramadan. The day's deeds are ticked in the day's log like the other awrad. */
const RM_TABS=['day','fiqh','levels','ashr','after'],RM_TL=['يومك','فقه الصيام','الصوم الروحي','العشر الأواخر','بعد رمضان'];
const RM_DAY=[{id:'r_sawm',t:'صيام اليوم',s:'صُم بقلبك وروحك، لا بالإمساك وحده'},
 {id:'r_tarawih',t:'صلاة التراويح',s:'بإخلاص وانشراح، فهي لا تأتي إلا مرة في السنة'},
 {id:'r_quran',t:'نصف ساعة مع القرآن',s:'تقرأ وتتأمل معانيه، فالقرآن ينير هذا الشهر أكثر من أي شهر'},
 {id:'r_shukr',t:'صلاة الشكر',s:'صباحًا ومساءً، تسأل الله فيها المغفرة وتشكره على نعمه'},
 {id:'r_tasbih',t:'صلاة التسبيح',s:'دبر صلاة الظهر'},
 {id:'r_adhkar',t:'أذكار الصباح والمساء',s:'مع التأمل في معانيها'},
 {id:'r_munajat',t:'15 دقيقة مناجاة',s:'تختلي فيها بربك وتعرض عليه ذنوبك، فهو الرحيم المعطي'},
 {id:'r_salat300',t:'الصلاة على النبي ﷺ',s:'300 مرة صباحًا و300 مرة مساءً'},
 {id:'r_iftar',t:'صدقة أو عون',s:'لإخوانك وجيرانك ومن يحتاجك، بالمال وبكل ما تملك'},
 {id:'r_usra',t:'20 دقيقة مع أهلك',s:'حديث أو سيرة أو فقه الصيام'},
 {id:'r_dua',t:'الدعاء قبل الإفطار',s:'«للصائم عند فطره دعوة ما تُردّ»'}];
const RM_LV=[['الصوم الظاهري','أمسك عن الأكل والشرب والجماع من الفجر إلى المغرب، وأحسن صلواتك الخمس، ولا تضيّع التراويح.'],
 ['صوم المراقبة','راقب لسانك وعينيك ورجليك، وامتنع عن ذنوبها.'],
 ['صوم الجوارح','امتنع عن ذنوب أعضائك كلها: السمع والبصر والكلام والأكل والمشي إلى الحرام.'],
 ['صوم القلب','استعمل قلبك وناد به ربك في كل عبادة، واستعمل أعضاءك لفعل الخير وفاءً بحقوق الله وحقوق الخلق.'],
 ['صوم العقل','راقب عقلك كي لا ترتكب ذنبًا ولا تخطط له.'],
 ['صوم التفكر','استعمل عقلك وقلبك لتذكر الآخرة ويوم الحساب، وللتفكر في كل ما خلق الله.'],
 ['صوم المحبة','ركّز قلبك وعقلك على محبة الله ومحبة رسوله ﷺ، وتأمل حياة خاتم الرسل.'],
 ['صوم الاستغراق','أن تذوب في حب الله وحب نبيه ﷺ، وأن تكون مع الله بقلبك وعقلك وفكرك طوال صومك.']];
const RM_TA=['الصوم الروحي صوم عن الذنوب فعلًا وفكرًا، تخطيطًا وتنفيذًا.','هو صوم تستحضر فيه معية الله قبل كل قول أو فعل، وأثناءه، وبعده.','هو صوم العقل والنفس أيضًا، لا صوم البدن عن الشهوات فقط.','هو مرتبط بالتوبة قبل بدايته وبعد نهايته، نيةً وصلاةً وفعلًا.','مدرسة الصبر: لا بالإمساك وحده، بل بهجر كل ما يبعدك عن ربك.','مدرسة الرضا: ترتقي بالصبر إلى القبول دون انزعاج في الحس أو النفس أو العقل.','يفتح روحك على المحتاجين والجائعين والعاجزين والتائهين.'];
const RM_WIRD=[['الله، الله',45],['اللهم يا رب بجاه سيدنا محمد ابن عبد الله ﷺ، اجمع بيني وبين سيدنا محمد ابن عبد الله ﷺ في الدنيا قبل الآخرة',30],['الله هو',15],['يا الله، يا رحمن، يا رحيم',15],['مراقبة',10],['مناجاة',15]];
const RM_WN=['','','مع تمارين التنفس','وأنت تتأمل معاني الذات الإلهية','تستحضر وجود الله، وتتخيل نورًا يخترق قلبك','تخاطب ربك بقلبك وروحك، وتسأله المغفرة والهداية'];
function rmS(){S.ram=S.ram||{};return S.ram}
function viewRamadan(){S.gTab=S.gTab||{};let tb=S.gTab.ramadan||'day';if(!RM_TABS.includes(tb))tb='day';
  const tabs=`<div class="rtabs sl-tabs sl-t4" role="tablist">${RM_TABS.map((t,j)=>`<button role="tab" class="${tb===t?'on':''}" aria-selected="${tb===t}" data-rmtab="${t}">${RM_TL[j]}</button>`).join('')}</div>`;
  const src=`<p class="meta sl-src rm-src"><span>من كتيّب «كيف تقضي نهارك وليلك في شهر رمضان المبارك: الجوانب الروحية»</span> · <span>أحمد الدباغ</span></p>`;
  return `<section class="um gd sl rm">${tabs}${tb==='fiqh'?rmFiqh():tb==='levels'?rmLevels():tb==='ashr'?rmAshr():tb==='after'?rmAfter():rmDay()}${src}</section>`}
const rmBox=(t,b,im)=>`<article class="box sl-c tts-s">${im?ilSvg(im,'sl-img'):''}<div class="sl-cb"><h3>${t}</h3>${b}</div></article>`;
const rmList=a=>`<ul class="rm-ul">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
/* the Hijri date follows Umm al-Qura, shifted by the seeker's own setting (Morocco often starts a day after) */
function rmHj(dt){const x=new Date(dt.getTime()-(rmS().adj||0)*864e5);try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric',month:'numeric',day:'numeric'}).formatToParts(x).map(q=>[q.type,q.value]));return{y:parseInt(p.year,10),m:+p.month,d:+p.day}}catch(e){return{y:0,m:0,d:0}}}
const rmD=t=>new Date(t+'T12:00:00'),rmDiff=(a,b)=>Math.round((rmD(b)-rmD(a))/864e5);
/* the Ramadan that contains this date, or the next one: {s:first day, e:last day} */
function rmRange(from){const h=rmHj(rmD(from));let st=null;
  if(h.m===9)st=addDays(from,1-h.d);else for(let i=1;i<400;i++){const t=addDays(from,i),q=rmHj(rmD(t));if(q.m===9){st=addDays(t,1-q.d);break}}
  if(!st)return null;let e=addDays(st,29);if(rmHj(rmD(addDays(st,29))).m!==9)e=addDays(st,28);return{s:st,e}}
/* the last Ramadan that has begun (the current one, or the one before) */
function rmPrev(){for(let i=0;i<400;i++){const t=addDays(TODAY,-i);if(rmHj(rmD(t)).m===9)return rmRange(t)}return null}
const rmDays=n=>n===1?'يوم':n===2?'يومان':n<=10?'أيام':'يومًا';
const rmFmt=t=>{try{return rmD(t).toLocaleDateString(LOC[LANG]||'ar',{weekday:'long',day:'numeric',month:'long'})}catch(e){return t}};
function rmAdj(){const a=rmS().adj||0;return `<div class="rm-adj"><span class="meta">بداية الشهر في بلدك</span><div class="rm-adjb">${[[-1,'قبل أم القرى بيوم'],[0,'حسب أم القرى'],[1,'بعد أم القرى بيوم']].map(([v,t])=>`<button class="${a===v?'on':''}" data-rmadj="${v}">${t}</button>`).join('')}</div></div>`}
function rmKh(R){const K=rmS();if(!K.kh||K.kh.s!==R.s)K.kh={s:R.s,kt:(K.kh&&K.kh.kt)||1,j:0};return K.kh}
function rmKhBox(R,n){const K=rmKh(R),len=rmDiff(R.s,R.e)+1,tot=30*K.kt,left=Math.max(1,len-n+1),need=Math.max(0,tot-K.j),per=Math.ceil(need/left*2)/2,pc=Math.min(100,K.j/tot*100);
  return rmBox('ختمتي في رمضان',`<div class="rm-kt">${[1,2,3].map(k=>`<button class="${K.kt===k?'on':''}" data-rmkt="${k}"><b dir="ltr">${k}</b> <span>${k===1?'ختمة':'ختمات'}</span></button>`).join('')}</div>
   <div class="rm-bar"><i style="width:${pc.toFixed(1)}%"></i></div>
   <p class="rm-kn"><span>قرأت</span> <b dir="ltr">${K.j}</b> <span>من</span> <b dir="ltr">${tot}</b> <span>جزءًا</span></p>
   <p class="meta">${need<=0?'<span>أتممت ختمتك، تقبّل الله منك</span>':`<span>الباقي من الشهر</span> <b dir="ltr">${left}</b> <span>${rmDays(left)}</span> · <span>تحتاج نحو</span> <b dir="ltr">${per}</b> <span>جزء في اليوم</span>`}</p>
   <div class="btns"><button class="btn small" data-rmj="-0.5"${K.j<=0?' disabled':''} aria-label="${esc(Tx('أنقص نصف جزء'))}">−</button><button class="btn small" data-rmj="0.5">+ <span>نصف جزء</span></button><button class="btn small ok" data-rmj="1">+ <span>جزء</span></button><button class="btn small" data-go="quran">المصحف</button></div>`,'')}
/* how the month went: each deed's days, the khatma, and the level of the spiritual fast from first to last */
function rmReport(R){if(!R)return '';const end=TODAY<R.e?TODAY:R.e,D=rmDiff(R.s,end)+1;if(D<1)return '';
  const cnt=id=>{let c=0;for(let i=0;i<D;i++){const l=S.log[addDays(R.s,i)];if(l&&(l.awrad||[]).includes(id))c++}return c};
  const rows=RM_DAY.map(x=>{const c=cnt(x.id);return `<li><span>${x.t}</span><span class="rm-rb"><i style="width:${(c/D*100).toFixed(0)}%"></i></span><b dir="ltr">${c}/${D}</b></li>`}).join('');
  const K=rmS().kh&&rmS().kh.s===R.s?rmS().kh:null,H=rmS().lvh||{},lv=Object.keys(H).filter(k=>k>=addDays(R.s,-15)&&k<=addDays(R.e,3)).sort(),l0=lv.length?H[lv[0]]:null,l1=lv.length?H[lv[lv.length-1]]:null;
  return rmBox(TODAY>R.e?'تقرير رمضان':'تقرير رمضان حتى الآن',`<ul class="rm-rep">${rows}</ul>${K?`<p><span>الختمة:</span> <b dir="ltr">${K.j}</b> <span>من</span> <b dir="ltr">${30*K.kt}</b> <span>جزءًا</span></p>`:''}${l1!=null?`<p><span>الصوم الروحي:</span> ${l0!==l1?`<span>من</span> <b>${RM_LV[l0][0]}</b> <span>إلى</span> `:''}<b>${RM_LV[l1][0]}</b></p>`:''}`,'')}
const RM_SHB=['صم ما تيسّر من شعبان، فقد كان النبي ﷺ يكثر الصيام فيه.','اقضِ ما عليك من رمضان الماضي قبل دخول الشهر.','جدّد توبتك، وصِل رحمك، وصفِّ قلبك من الخصومات.','ابدأ وردك من القرآن الآن ولو قليلًا، ليسهل عليك في رمضان.','عوّد نفسك على ركعات من الليل قبل الفجر.','خفّف تدريجيًا من المنبّهات والسهر.','تعلّم فقه الصيام، وعلّمه أهلك.','حدّد نيتك وأهدافك: ختمة، ومستوى من الصوم الروحي تطمح إليه، وصدقة تخصّصها.'];
const RM_ODD=[21,23,25,27,29];
function rmDay(){const L=dayLog(),R=rmRange(TODAY);if(!R)return '';const inR=TODAY>=R.s,P=inR?null:rmPrev(),ed=P?rmDiff(P.e,TODAY):99,eid=ed>=1&&ed<=3;let pt=null;try{pt=ptDay()}catch(e){}
  const n=inR?rmDiff(R.s,TODAY)+1:0,toR=inR?0:rmDiff(TODAY,R.s),shb=!inR&&rmHj(rmD(TODAY)).m===8;
  const head=inR?`<div class="box pad rm-h"><b><span>رمضان</span> · <span>اليوم</span> <span dir="ltr">${n}</span></b>${pt?`<span class="rm-t"><span>السحور حتى</span> <b dir="ltr">${hm(pt.fajr)}</b> · <span>الإفطار</span> <b dir="ltr">${hm(pt.maghrib)}</b></span>`:''}${rmAdj()}</div>`
    :`<div class="box pad rm-h rm-cd"><span class="meta">بقي على رمضان</span><b class="rm-cdn"><span dir="ltr">${toR}</span> <span>${rmDays(toR)}</span></b><span class="meta"><span>يبدأ تقريبًا</span> <span class="notr">${rmFmt(R.s)}</span></span>${rmAdj()}</div>`;
  const odd=inR&&n>=20&&RM_ODD.includes(n+1)?`<div class="box pad rm-odd"><b><span>الليلة بعد المغرب</span> <span>ليلة</span> <span dir="ltr">${n+1}</span> <span>من ليالي الوتر</span></b><p class="meta">تحرَّ فيها ليلة القدر: أحيِها بالصلاة والقرآن والذكر، وأكثر من الدعاء.</p><button class="btn small" data-rmtab="ashr">ليالي الوتر</button></div>`:'';
  const zk=inR&&n>=26?`<div class="box pad rm-odd"><b>زكاة الفطر</b><p class="meta">أخرجها عنك وعمن تنفق عليهم قبل صلاة العيد.</p><button class="btn small" data-rmzk="1">احسبها</button></div>`:'';
  const eidB=eid?`<div class="box pad rm-eid"><b>عيد مبارك</b><p>تقبّل الله منا ومنكم. صلِّ ركعتي التوبة وأربع ركعات الشكر، واثبت على ما جنيته من صومك.</p><button class="btn small" data-rmtab="after">بعد رمضان</button></div>${rmReport(P)}`:'';
  const plan=inR?'':rmBox(shb?'أنت في شعبان: خطة الاستعداد':'خطة الاستعداد لرمضان',rmList(RM_SHB),'');
  const list=inR?`<div class="sh"><h3>أعمال اليوم</h3></div>${wirdList(RM_DAY,L)}${rmKhBox(R,n)}`
    :`<div class="sh"><h3>أعمال اليوم في رمضان</h3></div><p class="meta" style="margin:-4px 2px 8px">تعلّمها كل يوم عند دخول الشهر.</p><ul class="rm-ul rm-pre">${RM_DAY.map(x=>`<li><b>${x.t}</b> <small>${x.s}</small></li>`).join('')}</ul>`;
  return head+odd+zk+eidB+plan+`<div class="box pad rm-hd"><p class="ar-q" lang="ar" dir="rtl">قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ وَالْجَهْلَ، فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ»</p><small>رواه البخاري</small></div>
   ${list}
   ${rmBox('افتتح شهرك بركعتي التوبة','<p>في أول يوم من رمضان، صلِّ ركعتين بعد طهارة حسنة، واسأل ربك بقلب صادق أن يغفر لك ما وقعت فيه عن علم أو عن جهل، ثم خاطبه بقلب مخلص نادم.</p>','m_door')}
   ${rmBox('المفاتيح الثلاثة','<p>استحضر عند بداية كل عمل ونهايته، اعتقادًا وإحساسًا:</p><p class="rm-keys"><b>الله شاهدي، الله سامعي، الله معي</b></p><p>واجعلها مفاتيح عباداتك بيقين صادق.</p>','m_lamp')}
   ${rmBox('رمضان بداية التغيير','<p>كثير منا يقرر التغيير غدًا ثم يرمي كل شيء وراءه. وأي شهر أفضل من رمضان لبدايته؟</p>'+rmList(['راقب لسانك وعينيك، ولا تنخرط في الأحاديث التافهة.','كن أكثر طيبة وتواضعًا في هذا الشهر.','خطط لرمضان واستعد له، وذكّر من حولك بمواقيت الصلاة.','ابتعد عن السلبيين والمحبطين، وكن مع من يذكّرونك بالله ورسوله ﷺ.','تبنَّ سنة النبي ﷺ في أكلك وشربك وحديثك ولباسك.','ساعد أهلك في البيت حتى يتفرغوا لعبادتهم، فهذا ليس شهر إعداد أصناف المأكولات.','اجعل لنفسك ختمة: 30 دقيقة كل يوم تكفيك، تقرأ وتتأمل.']),'m_path')}`}
/* a short reminder of the fiqh of fasting in the Maliki school */
const RM_FQ=[['على من يجب الصوم؟',['يجب على المسلم البالغ العاقل القادر المقيم.','ويُشترط لصحته: الإسلام، والنقاء من الحيض والنفاس.','ويجوز الفطر للمسافر سفرَ قصر، وللمريض الذي يشق عليه الصوم، ويقضيان.']],
 ['فرائض الصوم',['النية: تبييتها قبل الفجر، وتكفي عند المالكية نية واحدة في أول ليلة للشهر كله، ما لم ينقطع التتابع بسفر أو مرض أو حيض فتُجدَّد.','الإمساك عن الأكل والشرب والجماع، وعن إيصال أي شيء إلى الحلق أو المعدة، من طلوع الفجر الصادق إلى غروب الشمس.']],
 ['سنن الصيام ومستحباته',['السحور وتأخيره ما لم يُخشَ طلوع الفجر.','تعجيل الفطر بعد تحقق الغروب، على رطب أو تمر أو ماء.','كفّ اللسان عن اللغو والغيبة، والجوارح عن الآثام.','الإكثار من تلاوة القرآن والذكر والصدقة، وقيام رمضان.','الاعتكاف في العشر الأواخر لمن قدر عليه.']],
 ['مكروهات الصيام',['ذوق الطعام أو الملح ونحوه، ثم مجّه.','مضغ العلك.','المبالغة في المضمضة والاستنشاق.','مقدمات الجماع من قبلة أو نظر أو فكر مع الأمن من الإنزال، وتحرم إن لم يأمن.','السواك بالعود الرطب الذي يتحلل منه شيء.','الإكثار من النوم وفضول الكلام.']],
 ['ما يفسد الصوم ويوجب القضاء',['الأكل والشرب عمدًا، ووصول أي شيء إلى الحلق من الفم أو الأنف أو الأذن أو العين، أو إلى المعدة.','من أكل أو شرب ناسيًا في رمضان: يُتمّ صومه ويقضي يومًا، ولا كفارة عليه، وهذا مذهب المالكية.','القيء عمدًا، أما القيء الغالب فلا شيء فيه ما لم يرجع منه شيء.','خروج المني بلذة، وكذلك المذي بسبب المقدمات.','من أكل أو شرب شاكًّا في طلوع الفجر أو في غروب الشمس: عليه القضاء.','نزول دم الحيض أو النفاس ولو قبل الغروب بلحظة.','رفض النية وقطعها أثناء النهار.']],
 ['ما لا يفسد الصوم',['بلع الريق، والغبار والذباب الغالب.','الاحتلام، والإصباح جنبًا.']],
 ['الكفارة',['تجب مع القضاء على من أفطر في رمضان عمدًا، مختارًا، عالمًا بالحرمة، منتهكًا لحرمة الشهر: بأكل أو شرب أو جماع أو إنزال مني عمدًا أو رفض للنية.','وهي على التخيير عند المالكية: إطعام ستين مسكينًا، لكل مسكين مُدّ، وهو الأفضل؛ أو صيام شهرين متتابعين؛ أو عتق رقبة.','وتتعدد بتعدد الأيام، ولا كفارة في قضاء رمضان ولا في غيره من الصيام.']],
 ['أصحاب الأعذار',['المسافر والمريض: يفطران ويقضيان.','الحائض والنفساء: يحرم عليهما الصوم ويقضيان.','الحامل إن خافت على نفسها أو جنينها: تفطر وتقضي، ولا فدية عليها.','المرضع إن خافت على ولدها: تفطر وتقضي، وتُطعم مُدًّا عن كل يوم.','الشيخ الكبير والمريض الذي لا يُرجى برؤه: يفطران ولا قضاء عليهما، ويُستحب لهما إطعام مُدّ عن كل يوم.','من أخّر القضاء حتى دخل رمضان آخر بلا عذر: يقضي ويُطعم مُدًّا عن كل يوم.']]];
function rmFiqh(){const z=Math.max(1,rmS().zp||1);
  return `<div class="box pad rm-hd"><p>خلاصة فقه الصيام على مذهب الإمام مالك، للتذكير. وفي المسائل الخاصة بحالك استفتِ عالمًا تثق به.</p></div>
   ${RM_FQ.map(([t,a])=>rmBox(t,rmList(a),'')).join('')}
   <div id="rmZakat">${rmBox('زكاة الفطر',rmList(['واجبة على كل مسلم قادر عليها، عن نفسه وعمن تلزمه نفقته: زوجته وأولاده الصغار ووالداه الفقيران.','مقدارها صاع عن كل شخص، أي أربعة أمداد، من غالب قوت البلد كالقمح أو الشعير أو التمر أو الأرز.','تجب بغروب شمس آخر يوم من رمضان، أو بطلوع فجر يوم العيد، على قولين في المذهب.','يُستحب إخراجها بعد فجر يوم العيد وقبل الخروج إلى الصلاة، ويجوز تقديمها بيوم أو يومين.','لا تسقط بالتأخير، بل تبقى دينًا في الذمة، ويأثم من أخّرها عن يوم العيد بلا عذر.','ويعلن المجلس العلمي الأعلى بالمغرب كل سنة قيمتها نقدًا لمن أراد إخراجها مالًا.'])+`<div class="rm-zk"><span>عدد الأشخاص</span><div class="sbt-mm"><button class="btn" data-rmzp="-1" aria-label="${esc(Tx('ناقص واحد'))}">−</button><b dir="ltr">${z}</b><button class="btn" data-rmzp="1" aria-label="${esc(Tx('زائد واحد'))}">+</button></div>
     <p><b dir="ltr">${z}</b> <span>صاع</span> = <b dir="ltr">${z*4}</b> <span>أمداد</span> · <span>نحو</span> <b dir="ltr">${(z*2).toLocaleString('en')}–${(z*2.5).toLocaleString('en')}</b> <span>كغ</span></p><small class="meta">الوزن تقريبي، ويختلف بحسب نوع الحبوب.</small></div>`,'')}</div>`}
function rmLevels(){const R=rmS(),me=R.lvl==null?-1:R.lvl;
  return `<div class="box pad rm-hd"><p>يخبرنا سيدي عبد العزيز الدباغ أن عباد الله في صومهم الروحي مرتقيات لا حدود لها، ويعلّمنا ثماني مستويات للصوم في هذا الشهر، حتى نصل إلى أقصى ثمرة من صومنا. اختر المستوى الذي تعيشه الآن، واجعل هدفك المستوى الذي يليه.</p></div>
   <ol class="rm-lv">${RM_LV.map(([t,b],i)=>`<li class="${i===me?'on':''}${i<me?' done':''}"><button data-rmlv="${i}" aria-pressed="${i===me}"><i dir="ltr">${i+1}</i><span><b>${t}</b><small>${b}</small></span>${i===me?'<em>أنا هنا</em>':i===me+1&&me>=0?'<em class="nx">هدفي</em>':''}</button></li>`).join('')}</ol>
   ${rmBox('تأملات في الصوم الروحي',rmList(RM_TA),'taammulat')}
   ${rmBox('كن من أولئك الذين يرجون أقصى الاستفادة','<p>إن ربك يمنحك نفحات روحية كل سنة، فاغتنمها وقدّم أفضل ما لديك. وإن ربك يطلب منك أن تثبت على ما جنيته من صومك الروحي سنة كاملة بعد رمضان، وأن تمتنع عن العودة إلى ذنوبك، فاستشر شيخك الروحي لينصحك بالمستوى الموافق لك.</p>','m_heart')}`}
function rmAshr(){const R=rmRange(TODAY),n=R&&TODAY>=R.s?rmDiff(R.s,TODAY)+1:0,nx=RM_ODD.find(o=>o>n&&o-n<=10&&n>=19)||0;
  return `<div class="box pad rm-hd"><p class="rm-qt">«يا عباد الله، انغمسوا في التوبة خلال العشر الأواخر، والشهر يشارف على نهايته»</p><small>سيدي عبد العزيز الدباغ، بتصرف</small></div>
   ${rmBox('ليالي الوتر وليلة القدر',`<div class="rm-odds">${RM_ODD.map(o=>`<span class="${o===nx?'on':''}${o<=n?' past':''}" dir="ltr">${o}</span>`).join('')}</div>${nx?`<p class="rm-kn"><span>الليلة القادمة من الوتر:</span> <b><span>ليلة</span> <span dir="ltr">${nx}</span></b></p>`:''}<p>قال رسول الله ﷺ: «تحرّوا ليلة القدر في الوتر من العشر الأواخر من رمضان» (رواه البخاري).</p><p>وعلّم ﷺ السيدة عائشة أن تقول فيها:</p><p class="ar-q" lang="ar" dir="rtl">اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي</p><small>رواه الترمذي</small>`+rmList(['أحيِ الليلة بالصلاة والقرآن والذكر والدعاء.','أيقظ أهلك، فقد كان ﷺ يوقظ أهله في العشر.','أكثر من الاستغفار والتوبة، واسأل الله العفو والعافية.']),'taammulat')}
   ${rmBox('ورد العشر الأواخر','<p>المؤمنون الباحثون عن حقيقة وجودهم يعينهم هذا الورد في توبتهم، لنشكر المولى عز وجل عبر أعمالنا وأذكارنا:</p><ol class="rm-wd">'+RM_WIRD.map(([t,m],i)=>`<li><b class="notr" lang="ar" dir="rtl">${t}</b><span class="rm-min"><b dir="ltr">${m}</b> <span>دقيقة</span></span>${RM_WN[i]?`<small>${RM_WN[i]}</small>`:''}</li>`).join('')+'</ol><button class="btn ok" data-rmwird="1">ابدأ هذا الورد في سبحة الوقت</button>','')}
   ${rmBox('إن لم تستطع الاعتكاف','<p>من كان ذا رغبة صادقة في الاعتكاف ومنعته مشاغل أسرية أو مهنية، فلا ييأس، وليحاول:</p>'+rmList(['أن يقضي معظم وقته في المسجد، أو في مسجد بيته، أو في الزاوية.','أن يكثر من الأعمال التي تقربه إلى الله حين يكون في أحدها.','أن يقطع ما يلهيه من شؤون العالم الخارجي، ويكثر من ذكر الله: الله، الله، الله.','أن يذكر الله أينما حل وارتحل، بقلبه وذهنه لا بلسانه فقط.','أن يخصص 15 دقيقة لمناجاة ربه بقلبه، ويضع أموره كلها بين يديه.'])+'<p>وقد يجعل الله انشغالك بالدنيا عبادة في هذه العشر: حاجة تقضيها لأخيك، أو كربة تفرجها، أو حرفة تعلّمها، أو صدقة جارية، أو فرحة تدخلها على أسرة كاملة.</p>','khalwa')}
   ${rmBox('تأمل الحضور عند الكعبة','<p>«يا عباد الله، استعملوا المفاتيح الثلاثة: الله شاهدي، الله سامعي، الله معي، بإحساس ويقين أنكم بحضرة ربنا.»</p>'+rmList(['تخيل أنك تجلس قبالة الكعبة.','تخيل اسم «الله» محفورًا أينما وليت بصرك.','تخيل نورًا يأتيك من اسم «الله» يخترق قلبك.','استشعر هذا النور يسري في بدنك كله، وبدنك ينطق باسم «الله».','ثم تخيل أبواب رحمة الله تُفتح لك، وزخات من نور تصيب جسمك.']),'um_kaaba')}
   ${rmBox('تأمل الصلاة على النبي ﷺ','<p>«صلِّ على النبي ﷺ بسخاء خلال شهر رمضان، 300 مرة صباحًا ومساءً، فهو الذي هدى الأمة.» (سيدي عبد القادر الجيلاني، بتصرف)</p>'+rmList(['تخيل أنك في المسجد النبوي.','تخيل جلوسك عنده ﷺ، تبعث بالسلام والصلاة عليه.','تخيل نورًا يخترق قلبك.','تخيل اسمه الشريف ﷺ ينقش في قلبك، ونوره يسري في بدنك شيئًا فشيئًا، وينيره بحب الحبيب المصطفى ﷺ.']),'m_mosque')}`}
function rmAfter(){const R=rmPrev();
  return `${rmReport(R)}<div class="box pad rm-hd"><p>يا عبد الله، يا باحثًا عن الحقيقة: توجّه إلى الله بقلب مفتوح، وتب إليه واستغفره من كل عيب أو نقص شاب صيامك، ثم ثبّت صيامك الروحي وقوّه بهذه الأعمال مباشرة بعد رمضان:</p></div>
   ${rmBox('ركعتا التوبة يوم العيد','<p>صلِّ ركعتي توبة يوم العيد.</p>','m_door')}
   ${rmBox('أربع ركعات شكر','<p>صلِّ أربع ركعات شكرًا لله على رحماته التي تفضل بها عليك خلال الشهر المبارك.</p>','m_heart')}
   ${rmBox('استمر على السنن','<p>استمر على السنن النبوية التي اكتسبتها في رمضان: أحصها، ورتبها بعمل اليوم والليلة، وراقب قيامك بها يوميًا، ففيها تقوية محبتك لرسولنا الحبيب ﷺ.</p><button class="btn small" data-go="duas">سنن الرسول ﷺ</button>','m_path')}
   ${rmBox('«يا الله» 300 مرة يوميًا','<p>حتى تنمّي الرحمات التي تلقيتها طيلة الشهر، اذكر «يا الله» 300 مرة يوميًا بعد رمضان، وأنت تتفكر في صفات الله عز وجل.</p><p>«وأنت تذكر الله، تخيل أنك تحت عرشه سبحانه، وكل أسمائه المقدسة تلج قلبك، وأن نور اسم الله يحميك ويباركك من داخلك.» (سيدي عبد العزيز الدباغ)</p><button class="btn small ok" data-rmyallah="1">أضفه إلى السبحة</button>','m_lamp')}
   <div class="box pad rm-hd rm-end"><p>عسى الله أن يحمي وييسر على كل إنس أو جن تتبع نهج رسول الله ﷺ، وأن يصبح من كُمّل عباد الله الصالحين.</p></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rmtab],[data-rmlv],[data-rmwird],[data-rmyallah],[data-rmadj],[data-rmkt],[data-rmj],[data-rmzp],[data-rmzk]');if(!b)return;const d=b.dataset;e.stopPropagation();
  if(d.rmtab){S.gTab=S.gTab||{};S.gTab.ramadan=d.rmtab;save();render();try{SCR().scrollTo(0,0)}catch(x){}return}
  const keep=()=>{const y=SCR().scrollTop;render();SCR().scrollTo(0,y)};
  if(d.rmadj!==undefined){rmS().adj=+d.rmadj;save();try{pushSync()}catch(x){}keep();return}
  if(d.rmkt){const R=rmRange(TODAY);if(R){rmKh(R).kt=+d.rmkt;save()}keep();return}
  if(d.rmj){const R=rmRange(TODAY);if(R){const K=rmKh(R);K.j=Math.max(0,Math.min(30*K.kt,K.j+(+d.rmj)))}save();keep();return}
  if(d.rmzp){const R=rmS();R.zp=Math.max(1,Math.min(30,(R.zp||1)+(+d.rmzp)));save();keep();return}
  if(d.rmzk){S.gTab=S.gTab||{};S.gTab.ramadan='fiqh';save();render();setTimeout(()=>{const z=document.getElementById('rmZakat');if(z)z.scrollIntoView({block:'start'})},60);return}
  if(d.rmlv!==undefined){const R=rmS(),k=+d.rmlv;R.lvl=R.lvl===k?null:k;if(R.lvl!=null){R.lvh=R.lvh||{};R.lvh[TODAY]=k}save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
  if(d.rmwird){const T=sbtS();try{sbtHalt()}catch(x){}if(!T.bak)T.bak=T.list;T.list=RM_WIRD.map(([t,m])=>({t,m}));T.cur=0;T.day[TODAY]={};save();go('subhat');return}
  if(d.rmyallah){const B=sb();let i=B.list.findIndex(x=>x.t==='يا الله');if(i<0){B.list.push({t:'يا الله',n:300});i=B.list.length-1}B.cur=i;save();go('subha');return}},true);
VIEWS.ramadan=viewRamadan;
/* the Ramadan days are sent with the reminders, so the server knows when to remind of suhoor, the iftar du'a and the odd nights */
function rmPush(){try{const R=rmRange(TODAY);return R?{s:R.s,e:R.e}:null}catch(e){return null}}
