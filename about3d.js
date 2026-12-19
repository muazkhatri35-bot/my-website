/* About page: name sits behind the photo and moves with depth (scroll, pointer, idle sway). */
(()=>{
'use strict';
const stage=document.querySelector('.mz-stage');
if(!stage)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)return;
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let tx=0,ty=0,cx=0,cy=0,sp=0,csp=0,visible=false,raf=0;

stage.addEventListener('pointermove',e=>{
  const r=stage.getBoundingClientRect();
  tx=((e.clientX-r.left)/r.width-.5)*2;
  ty=((e.clientY-r.top)/r.height-.5)*2;
},{passive:true});
stage.addEventListener('pointerleave',()=>{tx=0;ty=0},{passive:true});

function progress(){
  const r=stage.getBoundingClientRect(),vh=innerHeight;
  /* -1 when the stage is just below the screen, +1 when it has just left the top */
  return clamp(((vh/2)-(r.top+r.height/2))/(vh/2+r.height/2),-1,1);
}

function frame(t){
  raf=0;
  if(!visible)return;
  sp=progress();
  cx=lerp(cx,tx,.08);cy=lerp(cy,ty,.08);csp=lerp(csp,sp,.1);
  const sway=Math.sin(t/1800)*.35;
  stage.style.setProperty('--px',cx.toFixed(4));
  stage.style.setProperty('--py',cy.toFixed(4));
  stage.style.setProperty('--sp',csp.toFixed(4));
  stage.style.setProperty('--sw',sway.toFixed(4));
  raf=requestAnimationFrame(frame);
}

const start=()=>{if(!raf&&visible)raf=requestAnimationFrame(frame)};
new IntersectionObserver(([en])=>{visible=en.isIntersecting;start()},{threshold:0}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});
})();
