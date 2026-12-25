/* bottom sheets */
function sheetOpen(html,cls){let o=document.getElementById('bsheet');if(!o){o=document.createElement('div');o.id='bsheet';document.body.appendChild(o);
    o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-bsx]')){sheetClose();return}})}
  if(o.hidden||!o.classList.contains('on'))sheetBack=document.activeElement;
  o.className=cls||'';o.dir=RTL()?'rtl':'ltr';o.innerHTML=`<div class="bs" role="dialog" aria-modal="true" tabindex="-1"><i class="bs-grab" data-bsx="1" aria-hidden="true"></i>${html}</div>`;i18nApply(o);latDigits(o);o.hidden=false;
  const bs=o.querySelector('.bs'),h=bs.querySelector('h2,h3');if(h){h.id=h.id||'bs-t';bs.setAttribute('aria-labelledby',h.id)}
  requestAnimationFrame(()=>{o.classList.add('on');try{bs.focus({preventScroll:true})}catch(e){}})}
/* the sheet as a dialog: Escape closes it, Tab stays inside it, and focus returns to the button that opened it */
let sheetBack=null;
document.addEventListener('keydown',e=>{const o=document.getElementById('bsheet');if(!o||o.hidden||!o.classList.contains('on'))return;
  if(e.key==='Escape'){e.preventDefault();sheetClose();return}
  if(e.key==='Tab'){const f=[...o.querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
    const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===o.querySelector('.bs'))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function sheetClose(){const o=document.getElementById('bsheet');if(!o||o.hidden)return;o.classList.remove('on');setTimeout(()=>{o.hidden=true},220);const b=sheetBack;sheetBack=null;if(b&&b.isConnected&&b.focus)try{b.focus({preventScroll:true})}catch(e){}}
