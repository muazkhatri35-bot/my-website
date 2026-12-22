/* Scroll-driven 3D: blocks swing in from depth as you scroll down or up, on every page. */
(()=>{
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const SEL=['h2','.eyebrow','.glance>div','.card','.proc>div','.case','.strip','.book','details.q','.flow li','.tl li','.why li','.ticks li','.values li','.chips li','.gloss>div','.cline','.lightcard','.holo','.tabs','.article>p','.ticker','.row'].map(s=>'[data-view] '+s).join(',')+',footer>*';
let items=[],queued=false;
const top=n=>{let y=0;for(;n;n=n.offsetParent)y+=n.offsetTop;return y};
function collect(){
  const all=[...document.querySelectorAll(SEL)].filter(n=>!n.closest('.hero,.mz-marquee,#mzSheet,#mzChat')&&n.offsetParent);
  /* animate the outermost match only, so effects do not stack */
  items=all.filter(n=>!all.some(p=>p!==n&&p.contains(n))).map(n=>{n.classList.add('mz3d');const r=n.getBoundingClientRect();return{n,side:r.width>innerWidth*.6?0:(r.left+r.width/2<innerWidth/2?-1:1)}});
  sched();
}
const clamp=v=>v<0?0:v>1?1:v,ease=v=>1-Math.pow(1-v,3);
function paint(){
  queued=false;
  const H=innerHeight,end=document.documentElement.scrollHeight-H;
  for(const{n,side}of items){
    if(!n.offsetParent)continue;
    const y=top(n)-scrollY,h=n.offsetHeight;
    if(y>H+200||y+h<-200)continue;
    let enter=ease(clamp((H-y)/(H*.34)));
    if(scrollY>=end-2)enter=1;
    const leave=scrollY<4?1:ease(clamp((y+h-40)/(H*.22)));
    const i=1-enter,o=1-leave,s=n.style;
    s.setProperty('--sx',(i*62-o*48).toFixed(1)+'deg');
    s.setProperty('--zs',(1-i*.16-o*.1).toFixed(3));
    s.setProperty('--sr',(side*i*38).toFixed(1)+'deg');
    s.setProperty('--sz',(-i*320-o*220).toFixed(0)+'px');
    s.setProperty('--px',(side*i*90).toFixed(0)+'px');
    s.setProperty('--py',(i*70).toFixed(0)+'px');
    s.opacity=(.08+.92*Math.min(enter,.25+.75*leave)).toFixed(2);
  }
}
const sched=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
addEventListener('scroll',sched,{passive:true});
addEventListener('resize',collect);
const main=document.getElementById('main');
if(main){let t;new MutationObserver(m=>{if(m.some(x=>x.type==='attributes'||[...x.addedNodes].some(n=>n.nodeType===1))){clearTimeout(t);t=setTimeout(collect,80)}}).observe(main,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})}
collect();
})();
