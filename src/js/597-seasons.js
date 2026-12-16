/* ---------- the seasons of the year (مواسم السنة) ----------
   One card at the top of «اليوم» when a season of worship is here (or tomorrow): its virtue, in a sound hadith or a verse,
   and what to do in it. The Hijri date follows Umm al-Qura, moved by the admin's day offset for his country (CONTENT.hjo). */
const SN_OFF=()=>{const o=+((typeof CONTENT!=='undefined'&&CONTENT&&CONTENT.hjo)||0);return o>=-2&&o<=2?o:0};
function snHj(day){const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+SN_OFF());
  try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric',day:'numeric'}).formatToParts(d).map(q=>[q.type,q.value]));return {m:+p.month,d:+p.day}}catch(e){return {m:0,d:0}}}
const SN=[
 {k:'eid_a',img:'rm_kaaba',when:h=>h.m===12&&h.d===10,t:'عيد الأضحى',s:'تقبّل الله منا ومنكم',hd:'﴿فَصَلِّ لِرَبِّكَ وَانْحَرْ﴾',src:'الكوثر: 2',acts:['صلاة العيد والتكبير','الأضحية لمن قدر عليها','صلة الأرحام وإدخال السرور']},
 {k:'tashriq',img:'madina_maghrib',when:h=>h.m===12&&h.d>=11&&h.d<=13,t:'أيام التشريق',s:'أيام ذكر لله، لا صيام فيها',hd:'«أيامُ التشريق أيامُ أكلٍ وشربٍ وذكرٍ لله»',src:'رواه مسلم',acts:['التكبير بعد الصلوات','الإكثار من ذكر الله','الأكل من الأضحية وإطعام الناس']},
 {k:'arafa',img:'rm_kaaba',when:h=>h.m===12&&(h.d===9||h.d===8),t:h=>h.d===8?'غدًا يوم عرفة':'يوم عرفة',s:'خير يوم طلعت فيه الشمس من أيام السنة',hd:'«صيامُ يومِ عرفة أحتسبُ على الله أن يكفّر السنةَ التي قبله والسنةَ التي بعده»',src:'رواه مسلم',acts:['صيامه لغير الحاج','الإكثار من الدعاء، وخيره دعاء يوم عرفة','التهليل: لا إله إلا الله وحده لا شريك له']},
 {k:'dhul',img:'rm_kaaba',when:(h,w,hr,h1)=>h.m===12&&h.d<=7||h1.m===12&&h1.d===1,t:h=>h.m===11?'غدًا تبدأ العشر من ذي الحجة':'العشر الأوائل من ذي الحجة',s:'أفضل أيام الدنيا',hd:'«ما من أيامٍ العملُ الصالحُ فيهن أحبُّ إلى الله من هذه الأيام» يعني أيام العشر',src:'رواه البخاري',acts:['التكبير والتهليل والتحميد','الصيام، وآكده يوم عرفة','الصدقة وكل عمل صالح']},
 {k:'ashura',img:'madina_fajr',when:h=>h.m===1&&h.d>=8&&h.d<=10,t:h=>h.d===8?'غدًا تاسوعاء، وبعده عاشوراء':h.d===9?'اليوم تاسوعاء، وغدًا عاشوراء':'اليوم عاشوراء',s:'يوم نجّى الله فيه موسى وقومه',hd:'«صيامُ يومِ عاشوراء أحتسبُ على الله أن يكفّر السنةَ التي قبله»',src:'رواه مسلم',acts:['صيام العاشر','وصيام التاسع معه، فقد قال ﷺ: «لئن بقيتُ إلى قابلٍ لأصومنّ التاسع»','التوبة واستقبال العام بعزم جديد']},
 {k:'muharram',img:'m_lamp',when:h=>h.m===1&&h.d<=7,t:'شهر الله المحرّم',s:'بداية العام الهجري، وأحد الأشهر الحُرُم',hd:'«أفضلُ الصيامِ بعد رمضان شهرُ الله المحرّم»',src:'رواه مسلم',acts:['الإكثار من الصيام فيه','محاسبة العام الماضي وتجديد التوبة','التهيّؤ لصيام تاسوعاء وعاشوراء']},
 {k:'shawwal',img:'rm_after',when:h=>h.m===10&&h.d>=2&&h.d<=15,t:'ستٌّ من شوال',s:'تُتمّ بها أجر رمضان',hd:'«من صام رمضانَ ثم أتبعه ستًّا من شوال كان كصيام الدهر»',src:'رواه مسلم',acts:['صيام ستة أيام، متتابعة أو متفرقة','الثبات على ما اعتدته في رمضان']},
 {k:'shaban',img:'rm_ten',when:h=>h.m===8&&h.d<=5,t:'شهر شعبان',s:'شهر الاستعداد لرمضان',hd:'قالت عائشة رضي الله عنها: «ما رأيته ﷺ أكثرَ صيامًا منه في شعبان»',src:'رواه البخاري',acts:['الإكثار من الصيام','قضاء ما فات من رمضان الماضي','تعويد النفس على القيام والقرآن']},
 {k:'bid',img:'madina_isha',when:(h,w,hr,h1)=>h.m!==9&&!(h.m===12&&h.d===13)&&(h1.d===13&&h1.m!==9||h.d>=13&&h.d<=15),t:h=>h.d<13?'غدًا تبدأ الأيام البيض':'الأيام البيض',s:'الثالث عشر والرابع عشر والخامس عشر من كل شهر هجري',hd:'«صيامُ ثلاثةِ أيامٍ من كل شهرٍ صيامُ الدهرِ كلِّه»',src:'متفق عليه',acts:['صيام الأيام الثلاثة','قيام ليلة منها والقمر بدر']},
 {k:'jumua',img:'m_mosque',when:(h,w,hr)=>w===5||w===4&&hr>=17,t:(h,w)=>w===4?'ليلة الجمعة':'يوم الجمعة',s:'سيّد الأيام',hd:'«إنّ من أفضل أيامكم يومَ الجمعة… فأكثروا عليّ من الصلاة فيه»',src:'رواه أبو داود',acts:['الإكثار من الصلاة على النبي ﷺ','قراءة سورة الكهف','الغُسل والتبكير إلى الجمعة','الدعاء في آخر ساعة بعد العصر']},
 {k:'monthu',img:'rm_first',when:(h,w,hr)=>h.m!==9&&((w===1||w===4)&&hr<18||(w===0||w===3)&&hr>=12),t:(h,w)=>w===0?'غدًا الاثنين':w===3?'غدًا الخميس':w===1?'اليوم الاثنين':'اليوم الخميس',s:'يومان تُعرض فيهما الأعمال',hd:'«تُعرض الأعمالُ يومَ الاثنين والخميس، فأحبُّ أن يُعرض عملي وأنا صائم»',src:'رواه الترمذي',acts:['الصيام إن استطعت','محاسبة النفس على أعمال الأيام الماضية']},
 {k:'hurum',img:'m_path',when:h=>(h.m===7||h.m===11)&&h.d<=3,t:h=>h.m===7?'شهر رجب':'شهر ذي القعدة',s:'من الأشهر الحُرُم',hd:'﴿مِنْهَا أَرْبَعَةٌ حُرُمٌ ۚ ذَٰلِكَ الدِّينُ الْقَيِّمُ ۚ فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾',src:'التوبة: 36',acts:['اجتناب المعاصي فيها أشدّ','الإكثار من العمل الصالح']}];
/* the season of the day: the first that fits, unless the seeker closed it today */
function seasonNow(){const h=snHj(TODAY),h1=snHj(addDays(TODAY,1)),n=new Date(),w=n.getDay(),hr=n.getHours(),hid=(S.snHide||{});
  for(const x of SN){if(x.when(h,w,hr,h1)&&hid[x.k]!==TODAY)return {x,h,w}}return null}
function seasonCard(){if(S.demo)return '';const c=seasonNow();if(!c)return '';const {x,h,w}=c,t=typeof x.t==='function'?x.t(h,w):x.t;
  const ar=LANG==='ar';
  return `<section class="box sn-card"><div class="sn-im"><img src="il/${x.img}.webp" alt="" loading="lazy" decoding="async"><span class="sn-tag">موسم عبادة</span>
    <button class="sn-x" data-snhide="${x.k}" aria-label="${esc(Tx('إخفاء اليوم'))}">×</button></div>
   <div class="sn-b"><h2>${t}</h2><p class="sn-s">${x.s}</p>
    <blockquote class="sn-hd">${ar?`<span class="notr" lang="ar">${x.hd}</span>`:`<span>${x.hd}</span>`}<cite>${x.src}</cite></blockquote>
    <ul class="sn-acts">${x.acts.map(a=>`<li>${a}</li>`).join('')}</ul></div></section>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-snhide]');if(!b)return;e.preventDefault();e.stopPropagation();S.snHide=S.snHide||{};S.snHide[b.dataset.snhide]=TODAY;save();render()},true);
/* the admin: how many days his country's Hijri date differs from Umm al-Qura */
function snAdminBlock(){const o=SN_OFF(),h=snHj(TODAY);
  return `<p class="meta">مواسم العبادة (العشر، عرفة، عاشوراء، الأيام البيض…) تُحسب بتقويم أم القرى. إن كان التاريخ الهجري في بلدك يختلف عنه، حدّد الفرق هنا فيصل إلى كل السالكين. اليوم عندنا: <b dir="ltr">${h.d}/${h.m}</b> (يوم/شهر).</p>
   <div class="btns">${[-2,-1,0,1,2].map(v=>`<button class="btn small${v===o?' ok':''}" data-snoff="${v}" dir="ltr">${v>0?'+':''}${v}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-snoff]');if(!b)return;e.preventDefault();e.stopPropagation();adminSave({hjo:+b.dataset.snoff},'حُفظ فرق التاريخ الهجري.').then(()=>render())},true);
