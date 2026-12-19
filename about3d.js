/* About page: the name travels from right to left behind the photo as the page scrolls. */
(()=>{
'use strict';
const wrap=document.querySelector('.mz-scroll');
const stage=wrap&&wrap.querySelector('.mz-stage');
const name=stage&&stage.querySelector('.mz-name');
if(!stage||!name)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
wrap.classList.add('mz-live');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let cur=0,raf=0,visible=false,tw=0,sw=0;

function measure(){sw=stage.clientWidth;tw=name.scrollWidth}
function target(){
  const r=wrap.getBoundingClientRect(),top=parseFloat(getComputedStyle(stage).top)||0;
  const span=r.height-stage.offsetHeight;
  return span>0?clamp((top-r.top)/span,0,1):0;
}
function frame(){
  raf=0;
  if(!visible)return;
  const t=target();
  cur+=(t-cur)*.14;
  if(Math.abs(t-cur)<.0004)cur=t;
  /* name starts just entering from the right edge and ends just leaving past the left edge */
  const x0=sw*.88,x1=-tw+sw*.12;
  stage.style.setProperty('--nx',(x0+(x1-x0)*cur).toFixed(1)+'px');
  stage.style.setProperty('--ps',(1+.18*cur).toFixed(4));
  if(cur!==t)raf=requestAnimationFrame(frame);
}
const kick=()=>{if(visible&&!raf)raf=requestAnimationFrame(frame)};
new IntersectionObserver(([en])=>{visible=en.isIntersecting;if(visible){measure();kick()}},{threshold:0}).observe(wrap);
addEventListener('scroll',kick,{passive:true});
addEventListener('resize',()=>{measure();kick()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measure();kick()});
measure();
})();
