/* ---------- swipe between stages: on every screen made of numbered stages (umrah, wudu, salat, what to hold in mind during wudu),
   a horizontal swipe goes to the next or the previous stage. In Arabic and Urdu the next stage comes from the left, as a page turns.
   Swipes from the very left edge stay the "back" gesture. */
let stgSw=null;
function stgDots(){const d=document.querySelector('#app .um-dots');return d&&d.offsetParent?d:null}
function stgCard(){return document.querySelector('#app .um-card,#app .wdi-c')}
document.addEventListener('touchstart',e=>{stgSw=null;if(e.touches.length!==1||!stgDots())return;const t=e.target,x=e.touches[0].clientX;
  if(x<32||x>innerWidth-8)return;
  if(t.closest('input,textarea,select,[contenteditable],.rtabs,#bsheet,.dr,iframe,video,canvas'))return;if(typeof swbScrollable==='function'&&swbScrollable(t))return;
  stgSw={x,y:e.touches[0].clientY,t:Date.now(),h:null}},{passive:true});
document.addEventListener('touchmove',e=>{if(!stgSw||e.touches.length!==1){stgSw=null;return}const dx=e.touches[0].clientX-stgSw.x,dy=e.touches[0].clientY-stgSw.y;
  if(stgSw.h===null&&(Math.abs(dx)>10||Math.abs(dy)>10))stgSw.h=Math.abs(dx)>Math.abs(dy)*1.4;
  if(stgSw.h===false){stgSw=null;return}
  if(stgSw.h){const c=stgCard();if(c){c.style.transition='none';c.style.transform=`translateX(${(dx*.35).toFixed(1)}px)`;c.style.opacity=String(1-Math.min(Math.abs(dx),200)/600)}}},{passive:true});
function stgReset(c){if(!c)return;c.style.transition='transform .2s ease,opacity .2s ease';c.style.transform='';c.style.opacity='';setTimeout(()=>{c.style.transition=''},220)}
document.addEventListener('touchend',e=>{if(!stgSw)return;const s=stgSw;stgSw=null;if(!s.h)return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
  const old=stgCard();if(Math.abs(dx)<55||Math.abs(dy)>Math.abs(dx)*.7||Date.now()-s.t>1200){stgReset(old);return}
  const D=stgDots(),b=D?[...D.querySelectorAll('button')]:[],i=b.findIndex(x=>x.classList.contains('on')),rtl=getComputedStyle(D||document.body).direction==='rtl'||LANG==='ar'||LANG==='ur';
  const nxt=rtl?dx>0:dx<0,j=i+(nxt?1:-1);
  if(i<0||j<0||j>=b.length){stgReset(old);try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}return}
  b[j].click();const c=stgCard();if(c&&c!==old){c.style.setProperty('--sx',(dx>0?-48:48)+'px');c.classList.remove('stg-in');void c.offsetWidth;c.classList.add('stg-in')}else stgReset(old)},{passive:true});
document.addEventListener('touchcancel',()=>{if(stgSw&&stgSw.h)stgReset(stgCard());stgSw=null},{passive:true});
