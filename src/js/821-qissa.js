/* ---------- «قصتنا بأكملها»: the whole journey, from «كان الله ولم يكن شيء غيره» to the life that does not end:
   the world of souls and the covenant, this world (and how little of it is left for worship), the barzakh, and the
   eternal abode. One way, no return, no second chance. ---------- */
const QS_Q=(t,src)=>`<div class="qs-q"><p class="ar-q" lang="ar" dir="rtl">${t}</p>${src?`<small>${src}</small>`:''}</div>`;
/* a lifetime of 60 years, as the starter card divides it */
const QS_LIFE=[['نوم',22,'#5a6b8c'],['الطفولة',13,'#7d5a9c'],['العمل والدراسة',15,'#3f8a6b'],['الحمّام',2,'#3b7fb8'],['القلق والمشاكل',1,'#a3493f'],['بلا فعل شيء',1,'#6d655a'],['العمر الفعلي للعبادة',6,'#e8b931']];
const QS_ST=[
 {k:'adam',orb:'o-void',n:'قبل الوجود',t:'كان الله ولم يكن شيء غيره',
  b:`<figure class="qs-img"><img src="il/qs02.webp" alt="" loading="lazy" decoding="async"></figure><p>قبل أن نكون، كان الله وحده، ولم يكن شيء غيره. لم نكن شيئًا يُذكر، ثم شاء الله أن يخلقنا، فكان وجودنا كله فضلًا منه وابتداءً بالكرم.</p>`
   +QS_Q('«كَانَ اللَّهُ وَلَمْ يَكُنْ شَيْءٌ غَيْرُهُ، وَكَانَ عَرْشُهُ عَلَى الْمَاءِ، وَكَتَبَ فِي الذِّكْرِ كُلَّ شَيْءٍ، وَخَلَقَ السَّمَاوَاتِ وَالْأَرْضَ»','صحيح البخاري 3191')
   +QS_Q('﴿هَلْ أَتَىٰ عَلَى الْإِنسَانِ حِينٌ مِّنَ الدَّهْرِ لَمْ يَكُن شَيْئًا مَّذْكُورًا﴾','الإنسان: 1')},
 {k:'arwah',orb:'o-souls',n:'عالم الأرواح',t:'عالم الذر والعهد الأول',
  b:`<figure class="qs-img"><img src="il/qs03.webp" alt="" loading="lazy" decoding="async"></figure><p>ثم خلق الله الأرواح قبل الأجساد، وجمعها في عالم الذر، وأشهدها على نفسها: ألستُ بربكم؟ فقالت كلها: بلى. ذلك هو العهد الأول، وكل ما في الطريق بعده تجديد لهذا العهد ووفاء به.</p>`
   +QS_Q('﴿وَإِذْ أَخَذَ رَبُّكَ مِن بَنِي آدَمَ مِن ظُهُورِهِمْ ذُرِّيَّتَهُمْ وَأَشْهَدَهُمْ عَلَىٰ أَنفُسِهِمْ أَلَسْتُ بِرَبِّكُمْ ۖ قَالُوا بَلَىٰ ۛ شَهِدْنَا﴾','الأعراف: 172')
   +`<figure class="qs-img"><img src="il/qs04.webp" alt="" loading="lazy" decoding="async"></figure><p>وفي ذلك العالم عُرضت الأمانة، فحملها الإنسان. والأمانة عهد سماوي: أن تعبد الله وحده، وأن تحفظ ما استُودعت من قلب وجوارح وعمر.</p>`
   +QS_Q('﴿إِنَّا عَرَضْنَا الْأَمَانَةَ عَلَى السَّمَاوَاتِ وَالْأَرْضِ وَالْجِبَالِ فَأَبَيْنَ أَن يَحْمِلْنَهَا وَأَشْفَقْنَ مِنْهَا وَحَمَلَهَا الْإِنسَانُ﴾','الأحزاب: 72')},
 {k:'dunya',orb:'o-earth',n:'الحياة الدنيا',t:'فترة قصيرة من الوجود حتى الموت',here:1,
  b:`<figure class="qs-img"><img src="il/qs05.webp" alt="" loading="lazy" decoding="async"></figure><p>ثم نزلت الروح إلى الجسد، وبدأ الاختبار. الدنيا ليست دار بقاء، بل قاعة امتحان قصيرة، يُسأل فيها كل واحد: هل يفي بالعهد الذي أعطاه؟</p>`
   +QS_Q('﴿الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا﴾','الملك: 2')
   +QS_Q('«أَعْمَارُ أُمَّتِي مَا بَيْنَ السِّتِّينَ إِلَى السَّبْعِينَ، وَأَقَلُّهُمْ مَنْ يَجُوزُ ذَلِكَ»','سنن الترمذي 3550، وابن ماجه 4236')},
 {k:'barzakh',orb:'o-barzakh',n:'البرزخ',t:'حياة البرزخ بعد الموت',
  b:`<figure class="qs-img"><img src="il/qs07.webp" alt="" loading="lazy" decoding="async"></figure><p>بالموت ينتهي الاختبار، وتنتقل الروح إلى العالم الوسيط: البرزخ. ليس فيه عمل جديد، بل فيه ما قدّمت. الروح الطاهرة في أعلاه، في نور وسعة، والروح غير الطاهرة في أسفله، في ضيق وظلمة، إلى يوم البعث.</p>`
   +QS_Q('﴿حَتَّىٰ إِذَا جَاءَ أَحَدَهُمُ الْمَوْتُ قَالَ رَبِّ ارْجِعُونِ لَعَلِّي أَعْمَلُ صَالِحًا فِيمَا تَرَكْتُ ۚ كَلَّا ۚ إِنَّهَا كَلِمَةٌ هُوَ قَائِلُهَا ۖ وَمِن وَرَائِهِم بَرْزَخٌ إِلَىٰ يَوْمِ يُبْعَثُونَ﴾','المؤمنون: 99–100')
   +`<figure class="qs-img"><img src="il/qs08.webp" alt="" loading="lazy" decoding="async"></figure><p>ثم يكون يوم الحساب: تُنصب الموازين، ويُمدّ الصراط فوق جهنم، ويجوزه كل واحد بقدر ما حمل من نور.</p>`
   +QS_Q('﴿وَنَضَعُ الْمَوَازِينَ الْقِسْطَ لِيَوْمِ الْقِيَامَةِ فَلَا تُظْلَمُ نَفْسٌ شَيْئًا﴾','الأنبياء: 47')},
 {k:'abad',orb:'o-abad',n:'الحياة الأبدية',t:'الجنة أو النار، إلى الأبد',
  b:`<figure class="qs-img"><img src="il/qs09.webp" alt="" loading="lazy" decoding="async"></figure><p>ثم الحياة التي لا تنتهي: الروح الطاهرة في الجنة إلى الأبد، والروح غير الطاهرة في الجحيم. لا عودة منها، ولا فرصة ثانية. كل ما قبلها كان طريقًا إليها.</p>`
   +QS_Q('﴿فَرِيقٌ فِي الْجَنَّةِ وَفَرِيقٌ فِي السَّعِيرِ﴾','الشورى: 7')
   +QS_Q('﴿قَدْ أَفْلَحَ مَن زَكَّاهَا وَقَدْ خَابَ مَن دَسَّاهَا﴾','الشمس: 9–10')}];
function qsLife(){const tot=QS_LIFE.reduce((a,x)=>a+x[1],0);
  return `<div class="qs-life"><p class="qs-lt">عمر من ستين سنة، كيف يذهب؟</p><figure class="qs-img"><img src="il/qs06.webp" alt="" loading="lazy" decoding="async"></figure>
   <div class="qs-bar" role="img" aria-label="${esc(Tx('توزيع عمر من ستين سنة'))}">${QS_LIFE.map(([t,n,c])=>`<i style="flex:${n};background:${c}"${n===6?' class="gold"':''}></i>`).join('')}</div>
   <ul class="qs-lg">${QS_LIFE.map(([t,n,c])=>`<li${n===6?' class="gold"':''}><i style="background:${c}"></i><span>${t}</span><b dir="ltr">${n}</b></li>`).join('')}</ul>
   <div class="qs-six"><b dir="ltr">6</b><p><span>سنوات فقط</span> <span>من ستين، هي ما يبقى فعلًا لعبادة الله واجتياز الاختبار، إذا عشنا عمر أمة سيدنا محمد ﷺ بين الستين والسبعين.</span></p></div>
   ${qsAge()}
   <div class="qs-lesson"><b>ماذا نستنتج؟</b>
    <p>الوقت أثمن ما نملك، وهو أقصر مما نظن. لا تضيّع الساعة، فهي جزء من سنواتك الست.</p>
    <p>وبالنية الصالحة يتّسع هذا العمر: نومك بنية التقوّي على الطاعة عبادة، وعملك بنية الكسب الحلال وإعالة أهلك عبادة، وأكلك بذكر الله وشكره عبادة. «إنما الأعمال بالنيات».</p>
    <p>فاجعل لكل يوم أعماله، وحاسب نفسك كل ليلة، قبل أن يأتي يوم لا رجوع بعده.</p>
    <div class="btns"><button class="btn ok" data-go="aamal">أعمال يومي</button><button class="btn" data-go="muhasaba">محاسبة الليلة</button></div></div></div>`}
function qsAge(){const a=Math.max(7,Math.min(80,+S.qsAge||30)),left=Math.max(0,65-a),eff=left*.1,d=Math.round(eff*365);
  return `<div class="qs-age"><p class="qs-lt">وأنت؟</p>
   <div class="qs-ag"><button class="btn small" data-qsage="-1" aria-label="${esc(Tx('أنقص'))}">−</button><span><span>عمري</span> <b dir="ltr">${a}</b> <span>سنة</span></span><button class="btn small" data-qsage="1" aria-label="${esc(Tx('زد'))}">+</button></div>
   ${left?`<p><span>إن عشت إلى الخامسة والستين، فقد بقي لك نحو</span> <b dir="ltr">${left}</b> <span>سنة،</span> <span>صافيها لعبادة الله نحو</span> <b dir="ltr">${d}</b> <span>يومًا فقط.</span></p>`:'<p>كل يوم بعد الستين زيادة من الله وفرصة جديدة، فاغتنمها كلها.</p>'}
   <small class="meta">تقدير للتأمل لا للحساب: الآجال بيد الله وحده، وقد يكون الموت أقرب مما نظن.</small></div>`}
function viewQissa(){
  return `<section class="qst">
   <div class="qs-hero"><figure class="qs-img"><img src="il/qs01.webp" alt="" decoding="async"></figure><h2>قصتنا بأكملها</h2><p>من «كان الله ولم يكن شيء غيره» إلى الحياة التي لا تنتهي.</p><div class="qs-way"><span>رحلة ذات اتجاه واحد</span><i aria-hidden="true"></i><span>لا عودة، ولا فرصة ثانية</span></div></div>
   <nav class="qs-map" aria-label="${esc(Tx('مراحل القصة'))}">${QS_ST.map((x,i)=>`<button data-qsto="${x.k}"><i class="qs-orb ${x.orb}" aria-hidden="true"></i><span>${x.n}</span></button>`).join('')}</nav>
   <ol class="qs-tl">${QS_ST.map((x,i)=>`<li class="qs-st" id="qs-${x.k}"><div class="qs-h"><i class="qs-orb big ${x.orb}" aria-hidden="true"></i><div><small><span>المرحلة</span> <span dir="ltr">${i+1}</span> · <span>${x.n}</span></small><h3>${x.t}</h3>${x.here?'<em class="qs-here">أنت هنا</em>':''}</div></div>
    <div class="box pad qs-b">${x.b}${x.k==='dunya'?qsLife():''}${x.k==='barzakh'?'<button class="btn small" data-go="qiyama">يوم القيامة بالتفصيل</button>':''}</div></li>`).join('')}</ol>
   <div class="box pad qs-end"><figure class="qs-img"><img src="il/qs10.webp" alt="" loading="lazy" decoding="async"></figure><p class="ar-q" lang="ar" dir="rtl">﴿أَفَحَسِبْتُمْ أَنَّمَا خَلَقْنَاكُمْ عَبَثًا وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ﴾</p><small>المؤمنون: 115</small>
    <p>أنت الآن في المرحلة الوحيدة التي يمكنك فيها أن تختار. ما قبلها مضى، وما بعدها نتيجتها.</p>
    <div class="btns"><button class="btn ok" data-go="tawba">ابدأ بالتوبة</button><button class="btn" data-go="tazkiya">طريق التزكية</button></div></div>
  </section>`}
VIEWS.qissa=viewQissa;TITLES.qissa='قصتنا بأكملها';VERSES.qissa='﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ﴾';
SMT.qissa='قصتنا بأكملها';IL_ALIAS.qissa='qs01';IL_IMG.add('qs01');if(!HUBS.h_ilm.includes('qissa'))HUBS.h_ilm.unshift('qissa');if(!HT_ALL.includes('qissa'))HT_ALL.push('qissa');
document.addEventListener('click',e=>{const b=e.target.closest('[data-qsage],[data-qsto]');if(!b||screen!=='qissa')return;e.preventDefault();
  if(b.dataset.qsage){S.qsAge=Math.max(7,Math.min(80,(+S.qsAge||30)+(+b.dataset.qsage)));save();const y=SCR().scrollTop;render();SCR().scrollTo(0,y);return}
  if(b.dataset.qsto){const el=document.getElementById('qs-'+b.dataset.qsto);if(el){const s=SCR();s.scrollTo({top:el.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-70,behavior:'smooth'})}}});
