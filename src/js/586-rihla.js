/* ---------- «رحلة السالك»: a two-minute film of the path (mountain of the four conditions → bridge of tazkiya → the four goals).
   Arabic narration; subtitles in the reader's language (media/rihla_<lang>.vtt). */
function rihlaCard(cls){return `<button class="box rh-card ${cls||''}" data-rihla="1"><span class="rh-th"><img src="il/rihla_poster.webp" alt="" loading="lazy"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></i></span><span class="rh-tx"><b>شاهد رحلة السالك</b><small>دقيقتان: من جبل الشروط إلى مرضاة الله</small></span></button>`}
function rihlaOpen(){rihlaClose();const lg=['ar','en','fr','es','ru','ur'].includes(LANG)?LANG:'ar';
  const o=document.createElement('div');o.className='rh-ov';o.id='rhOv';
  o.innerHTML=`<button class="rh-x" data-rhx="1" aria-label="إغلاق">✕</button><video id="rhV" src="media/rihla.mp4" poster="il/rihla_poster.webp" controls playsinline autoplay preload="auto"><track kind="subtitles" src="media/rihla_${lg}.vtt" srclang="${lg}" label="${lg}" default></video>`;
  document.body.appendChild(o);const v=o.querySelector('video');
  try{v.textTracks[0].mode='showing'}catch(e){}
  v.addEventListener('ended',()=>setTimeout(rihlaClose,600));try{keepAwake(true)}catch(e){}
  try{const p=v.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function rihlaClose(){const o=document.getElementById('rhOv');if(!o)return;const v=o.querySelector('video');try{v.pause()}catch(e){}o.remove();try{keepAwake(false)}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest('[data-rihla]')){e.preventDefault();e.stopPropagation();rihlaOpen();return}
  if(e.target.closest('[data-rhx]')||e.target.id==='rhOv'){e.stopPropagation();rihlaClose()}},true);
