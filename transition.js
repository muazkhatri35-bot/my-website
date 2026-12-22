/* Page change: 3D tiles fly in and cover the screen, the page switches behind them, then they flip away through a warp tunnel. */
(()=>{
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate)return;
const box=document.createElement('div');box.id='mzWarp';box.setAttribute('aria-hidden','true');
const grid=document.createElement('div');grid.className='tiles';
const cv=document.createElement('canvas'),g=cv.getContext('2d');
const logo=new Image();logo.src='/logo-mark.png';logo.alt='';
box.append(grid,cv,logo);document.body.append(box);
const tn=(h,a)=>window.mzTheme?mzTheme.tone(h,a):h,COLB=['#18011F','#4a0663','#B600A8','#7621B0','#2a0a3d','#BE4C00','#0C0C0C','#12031a'];
let COLS=COLB.map(c=>tn(c));addEventListener('mz-theme',()=>{COLS=COLB.map(c=>tn(c));if(typeof build==='function')build()});
let busy=false,tiles=[],C=0,R=0;
function build(){
  C=innerWidth<700?4:8;R=innerWidth<700?8:5;
  grid.style.setProperty('--c',C);grid.style.setProperty('--r',R);grid.textContent='';
  tiles=Array.from({length:C*R},(_,i)=>{
    const n=document.createElement('i'),x=i%C,y=(i/C)|0;
    n.style.background=`linear-gradient(135deg,${COLS[(x+y*3)%COLS.length]},#0C0C0C 90%)`;
    n._d=Math.hypot(x-(C-1)/2,(y-(R-1)/2))/Math.hypot(C/2,R/2); /* 0 centre, 1 corner */
    n._x=x-(C-1)/2;n._y=y-(R-1)/2;grid.append(n);return n});
}
const run=(n,frames,opt)=>n.animate(frames,{fill:'both',...opt});
const cover=()=>Promise.all(tiles.map(n=>run(n,[
  {transform:`translate3d(${n._x*60}px,${n._y*60}px,700px) rotateX(${n._y*50}deg) rotateY(${-n._x*50}deg) rotateZ(90deg)`,opacity:0},
  {transform:'none',opacity:1}],{duration:300,delay:(1-n._d)*120,easing:'cubic-bezier(.3,.7,.3,1)'}).finished));
const reveal=()=>Promise.all(tiles.map((n,i)=>run(n,[
  {transform:'none',opacity:1},
  {transform:`translate3d(0,0,120px) rotateY(${i%2?100:-100}deg)`,opacity:1,offset:.45},
  {transform:`translate3d(${n._x*220}px,${n._y*220}px,-600px) rotateX(${i%2?220:-220}deg) rotateY(${i%3?180:-180}deg) scale(.1)`,opacity:0}],
  {duration:620,delay:n._d*230,easing:'cubic-bezier(.6,0,.4,1)'}).finished));
/* hyperspace streaks and rings */
function warp(ms){
  const w=innerWidth,h=innerHeight;cv.width=w;cv.height=h;
  const stars=Array.from({length:w<700?90:200},(_,i)=>({a:Math.random()*6.283,r:Math.random(),c:['#fff',tn('#e02fc4'),tn('#8f3fd6'),tn('#ff8a2a')][i%4]}));
  const t0=performance.now(),M=Math.hypot(w,h)/2;
  (function f(now){
    const p=Math.min(1,(now-t0)/ms);g.clearRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.globalAlpha=Math.sin(p*Math.PI);
    for(const s of stars){const d=((s.r+p*1.8)%1)**2,a=s.a+p*1.2,len=.02+d*.25;g.strokeStyle=s.c;g.lineWidth=1+d*3;
      g.beginPath();g.moveTo(Math.cos(a)*d*M,Math.sin(a)*d*M);g.lineTo(Math.cos(a)*(d+len)*M,Math.sin(a)*(d+len)*M);g.stroke()}
    for(let k=0;k<3;k++){const q=(p*1.6+k/3)%1;g.strokeStyle=[tn('#e02fc4'),tn('#8f3fd6'),tn('#ff8a2a')][k];g.lineWidth=6*(1-q);g.beginPath();g.arc(0,0,q*q*M,0,6.283);g.stroke()}
    g.restore();if(p<1)requestAnimationFrame(f);else g.clearRect(0,0,w,h);
  })(t0);
}
async function go(path){
  busy=true;build();box.classList.add('on');
  try{
    warp(1250);
    run(logo,[{opacity:0,transform:'rotateY(-360deg) scale(.2)'},{opacity:1,transform:'rotateY(0) scale(1)',offset:.35},{opacity:1,transform:'none',offset:.6},{opacity:0,transform:'scale(3)'}],{duration:1000});
    await cover();
    history.pushState(null,'',path);window.mzNav.route();
    const view=document.querySelector('[data-view]:not([hidden])');
    if(view&&view.dataset.view!=='about')run(view,[{transform:'perspective(1200px) translateZ(-420px) rotateX(14deg)'},{transform:'perspective(1200px) translateZ(0) rotateX(0)'}],{duration:750,delay:80,easing:'cubic-bezier(.16,.84,.24,1)',fill:'backwards'});
    await reveal();
  }finally{box.classList.remove('on');grid.textContent='';busy=false}
}
/* take over in-site links before the old handler sees them */
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.classList.contains('skip')||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||!window.mzNav)return;
  const h=a.getAttribute('href');let path=null;
  if(h&&h.length>1&&h[0]==='#')path=window.mzNav.pathFor(h);else if(h&&h[0]==='/'&&h[1]!=='/')path=h;
  if(!path)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!busy&&new URL(path,location.href).href!==location.href)go(path);
},true);
})();
