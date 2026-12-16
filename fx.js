/* MMK Digital - immersion layer (runs on top of the site's own scripts). Skipped for prefers-reduced-motion. */
(()=>{
'use strict';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,fine=matchMedia('(pointer:fine)').matches,small=innerWidth<760;
root.classList.add('fx-on');
const mk=(tag,cls,parent=document.body)=>{const n=document.createElement(tag);if(cls)n.className=cls;n.setAttribute('aria-hidden','true');parent.append(n);return n};
const rnd=(a,b)=>a+Math.random()*(b-a);
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const seeded=(k,i)=>{let x=hash(k+':'+i);x^=x<<13;x^=x>>>17;x^=x<<5;return((x>>>0)%10000)/10000};

/* page -> accent hue, entrance, burst */
const PAGES={
 home:{h:215,e:'zoom',b:'ring'},about:{h:268,e:'flip',b:'iris'},services:{h:172,e:'rise3d',b:'scan'},
 'content-marketing':{h:38,e:'swing',b:'pulse'},'web-analytics':{h:190,e:'drop',b:'scanx'},seo:{h:140,e:'zoom',b:'iris'},
 sem:{h:12,e:'skew',b:'scan'},'email-marketing':{h:318,e:'flip',b:'pulse'},work:{h:44,e:'rise3d',b:'ring'},
 insights:{h:222,e:'swing',b:'scanx'},articles:{h:245,e:'drop',b:'iris'},posts:{h:98,e:'skew',b:'pulse'},
 write:{h:34,e:'zoom',b:'scan'},post:{h:205,e:'flip',b:'ring'},ask:{h:176,e:'swing',b:'iris'},
 booking:{h:48,e:'rise3d',b:'pulse'},contact:{h:300,e:'zoom',b:'ring'}};
const ENTERS=['zoom','flip','swing','drop','rise3d','skew'].map(n=>'fxE-'+n);

/* ---------- layers ---------- */
const aur=mk('div');aur.id='fxa';for(let i=0;i<3;i++)aur.append(document.createElement('i'));
const shapesBox=mk('div');shapesBox.id='fxs';
const cvW=mk('canvas');cvW.id='fxw';
const cvT=mk('canvas');cvT.id='fxTop';
const burstEl=mk('div');burstEl.id='fxBurst';
const gW=cvW.getContext('2d'),gT=cvT.getContext('2d');
let W=0,H=0,DPR=Math.min(devicePixelRatio||1,1.5);
function size(){W=innerWidth;H=innerHeight;for(const c of[cvW,cvT]){c.width=W*DPR;c.height=H*DPR;c.style.width=W+'px';c.style.height=H+'px'}gW.setTransform(DPR,0,0,DPR,0,0);gT.setTransform(DPR,0,0,DPR,0,0)}
size();addEventListener('resize',size);

/* 3D shapes */
const TYPES=['cube','gyro','slab','cube','gyro','slab','cube','gyro'];
const SH=TYPES.slice(0,small?4:8).map((t,i)=>{
  const n=mk('div','fx3 '+t,shapesBox),s=Math.round(rnd(54,t==='gyro'?150:110));
  n.style.setProperty('--s',s+'px');n.style.setProperty('--d',rnd(18,40).toFixed(1)+'s');
  const sp=document.createElement('div');sp.className='sp';
  sp.innerHTML=t==='cube'?'<b></b>'.repeat(6):t==='gyro'?'<b></b>'.repeat(4):'<b></b>'.repeat(3);
  n.append(sp);
  return{n,x:50,y:50,tx:50,ty:50,d:rnd(.25,1),i};
});
function arrange(name){SH.forEach(o=>{const left=o.i%2===0;o.tx=left?3+seeded(name,o.i)*15:80+seeded(name,o.i)*16;o.ty=seeded(name,o.i+20)*100})}
SH.forEach(o=>{o.x=o.tx=o.i%2?88:10;o.y=o.ty=(o.i+.5)/SH.length*100});

/* warp starfield: ambient drift, streaks with scroll speed, hyperspace burst on page change */
const STARS=Array.from({length:small?70:150},()=>({x:rnd(-1,1),y:rnd(-1,1),z:rnd(.04,1),k:Math.random()}));
let hue=215,hueT=215,vel=0,lastSY=scrollY,burst=0,mx=0,my=0,smx=0,smy=0,curName='home';

/* pointer */
addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=e.clientY/H*2-1;if(fine&&e.pointerType!=='touch')trail(e.clientX,e.clientY)},{passive:true});

/* ---------- top canvas: comet trail, click shockwaves, sparks ---------- */
const parts=[],rings=[];let lastTx=-99,lastTy=-99;
function trail(x,y){
  if(Math.hypot(x-lastTx,y-lastTy)<9)return;lastTx=x;lastTy=y;
  for(let i=0;i<2;i++)parts.push({x,y,vx:rnd(-.6,.6),vy:rnd(-.6,.6),l:1,dec:rnd(1.3,2.2),s:rnd(1.2,3),h:hue+rnd(-20,50),g:.02});
  if(parts.length>260)parts.splice(0,parts.length-260);
}
function boom(x,y,big){
  rings.push({x,y,r:6,l:1},{x,y,r:2,l:1,slow:1});
  const n=big?38:20;
  for(let i=0;i<n;i++){const a=Math.random()*6.283,v=rnd(1.5,big?9:6);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,dec:rnd(.9,1.8),s:rnd(1.5,3.6),h:i%3?hue+rnd(-10,60):42,g:.08})}
}
addEventListener('pointerdown',e=>{if(e.button>0)return;boom(e.clientX,e.clientY,!!(e.target.closest&&e.target.closest('.btn,a,button')))},{passive:true});

/* ---------- parallax + scroll-depth targets ---------- */
let heroA=null,heroB=null,secs=[];
function bind(view){
  heroA=$('.hero>div:first-child',view);heroB=$('.hero .scene',view);
  secs=$$(':scope > section:not(.hero), :scope > .ticker',view);
  lastSY=-1;
}

/* ---------- main loop ---------- */
let t0=performance.now();
function frame(t){
  const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;
  const sy=scrollY,v=(sy-lastSY)/Math.max(dt,.001);
  vel+=((lastSY<0?0:v)-vel)*Math.min(1,dt*7);
  const moved=Math.abs(sy-lastSY)>.1;lastSY=sy;
  smx+=(mx-smx)*Math.min(1,dt*4);smy+=(my-smy)*Math.min(1,dt*4);
  let dh=((hueT-hue+540)%360)-180;hue=(hue+dh*Math.min(1,dt*2.2)+360)%360;
  root.style.setProperty('--fx-h',hue.toFixed(1));
  burst*=Math.pow(.02,dt);

  /* starfield */
  gW.clearRect(0,0,W,H);
  const cx=W/2+smx*-22,cy=H*.46+smy*-16,f=Math.min(W,H)*.62;
  const sp=.012+burst*1.5+Math.abs(vel)*.00022,dir=vel<0?-1:1,len=.003+sp*.16;
  gW.lineCap='round';
  for(const s of STARS){
    s.z-=(.012+burst*1.5*(s.k+.3))*dt*1+dir*Math.abs(vel)*.00022*dt;
    if(s.z<.03){s.z=1;s.x=rnd(-1,1);s.y=rnd(-1,1)}else if(s.z>1){s.z=.04;s.x=rnd(-1,1);s.y=rnd(-1,1)}
    const x1=cx+s.x/s.z*f*.5,y1=cy+s.y/s.z*f*.5;
    if(x1<-40||x1>W+40||y1<-40||y1>H+40)continue;
    const z2=Math.min(1.4,s.z+len*(.5+s.k)),x0=cx+s.x/z2*f*.5,y0=cy+s.y/z2*f*.5,a=Math.min(1,(1-s.z)*1.15);
    gW.strokeStyle=`hsla(${(hue+s.k*70-10)|0},90%,${72+s.k*14|0}%,${(a*.85).toFixed(2)})`;
    gW.lineWidth=.5+(1-s.z)*1.6;
    gW.beginPath();gW.moveTo(x0,y0);gW.lineTo(x1,y1);gW.stroke();
  }

  /* shapes: lerp to this page's formation, parallax with scroll + mouse, wrap around */
  const span=H+320;
  for(const o of SH){
    o.x+=(o.tx-o.x)*Math.min(1,dt*1.6);o.y+=(o.ty-o.y)*Math.min(1,dt*1.6);
    const px=o.x/100*W+smx*60*o.d,base=o.y/100*H-sy*o.d*.38+smy*40*o.d;
    const py=((base+160)%span+span)%span-160;
    o.n.style.transform=`translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,${(o.d*160-80).toFixed(0)}px) rotate(${(sy*o.d*.06).toFixed(1)}deg)`;
  }

  /* hero parallax (mouse + scroll) */
  if(heroA)heroA.style.translate=`${(smx*-10).toFixed(1)}px ${(sy*.1+smy*-6).toFixed(1)}px`;
  if(heroB)heroB.style.translate=`${(smx*16).toFixed(1)}px ${(sy*-.05+smy*10).toFixed(1)}px`;

  /* scroll-linked depth for sections */
  if(moved||burst>.02)for(const s of secs){
    const r=s.getBoundingClientRect();
    if(r.bottom<-H*.4||r.top>H*1.4){if(s._fx){s.style.translate='';s.style.scale='';s._fx=0}continue}
    const p=Math.max(-1,Math.min(1,(r.top+r.height/2-H/2)/H));
    s.style.translate=`0 ${(p*-26).toFixed(1)}px`;
    s.style.scale=(1-Math.min(1,Math.abs(p))*.035).toFixed(4);
    s._fx=1;
  }

  /* top canvas */
  gT.clearRect(0,0,W,H);
  if(parts.length||rings.length){
    gT.globalCompositeOperation='lighter';
    for(let i=rings.length-1;i>=0;i--){
      const r=rings[i];r.r+=(r.slow?5:9)*(r.l*.9+.2)*dt*60/ (r.slow?1.4:1);r.l-=dt*(r.slow?1.1:1.6);
      if(r.l<=0){rings.splice(i,1);continue}
      gT.strokeStyle=`hsla(${(hue+20)|0},95%,72%,${(r.l*.8).toFixed(2)})`;gT.lineWidth=r.slow?1:2.2*r.l+.4;
      gT.beginPath();gT.arc(r.x,r.y,r.r,0,6.283);gT.stroke();
    }
    for(let i=parts.length-1;i>=0;i--){
      const p=parts[i];p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=p.g*dt*60;p.vx*=.985;p.l-=p.dec*dt;
      if(p.l<=0){parts.splice(i,1);continue}
      gT.fillStyle=`hsla(${p.h|0},95%,${60+p.l*20|0}%,${(p.l*.9).toFixed(2)})`;
      gT.beginPath();gT.arc(p.x,p.y,p.s*(.4+p.l*.6),0,6.283);gT.fill();
    }
    gT.globalCompositeOperation='source-over';
  }
  requestAnimationFrame(frame);
}

/* ---------- text decode ---------- */
const GL='!<>-_\\/[]{}=+*^?#01';
function scramble(node,txt,ms=800,delay=0){
  if(node._sc)cancelAnimationFrame(node._sc);
  const start=performance.now()+delay;
  const step=t=>{
    const p=Math.max(0,Math.min(1,(t-start)/ms));let s='';
    for(let i=0;i<txt.length;i++){const c=txt[i];s+=c===' '||i<txt.length*p?c:GL[Math.random()*GL.length|0]}
    node.nodeValue=p<1?s:txt;
    node._sc=p<1?requestAnimationFrame(step):0;
  };
  node._sc=requestAnimationFrame(step);
}
const textOnly=el=>el.childNodes.length===1&&el.firstChild.nodeType===3?el.firstChild:null;
if(fine)document.addEventListener('pointerover',e=>{
  const a=e.target.closest&&e.target.closest('#nav a, .tabs a, footer a');if(!a||a.contains(e.relatedTarget))return;
  const n=textOnly(a);if(!n)return;
  const orig=a.dataset.fxo||(a.dataset.fxo=n.nodeValue);scramble(n,orig,420);
});

/* headings glow when they scroll into view */
const lit=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const h=en.target;h.classList.add('fx-lit');setTimeout(()=>h.classList.remove('fx-lit'),1400);lit.unobserve(h)}}),{threshold:.6});

/* ---------- page change ---------- */
function onView(name,first){
  const view=$(`[data-view="${name}"]`);if(!view)return;
  const P=PAGES[name]||PAGES.home;curName=name;hueT=P.h;document.body.dataset.fxp=name;
  ENTERS.forEach(c=>view.classList.remove(c));void view.offsetWidth;view.classList.add('fxE-'+P.e);
  setTimeout(()=>view.classList.remove('fxE-'+P.e),1500);
  burstEl.classList.remove('go');void burstEl.offsetWidth;burstEl.dataset.k=P.b;burstEl.classList.add('go');
  burst=1;arrange(name);bind(view);
  $$('.eyebrow',view).forEach((e,i)=>{const n=textOnly(e);if(n)scramble(n,n.nodeValue,900,300+i*120)});
  $$('h2',view).forEach(h=>{if(!h._lit){h._lit=1;lit.observe(h)}});
}
let lastShown=null;
const sched=()=>{const v=$('[data-view]:not([hidden])');if(!v||v.dataset.view===lastShown)return;lastShown=v.dataset.view;onView(lastShown)};
new MutationObserver(()=>requestAnimationFrame(sched)).observe($('#main'),{attributes:true,attributeFilter:['hidden'],subtree:true});

/* ---------- intro (once per session) ---------- */
function intro(){
  let seen=false;try{seen=sessionStorage.getItem('fxIntro')==='1';sessionStorage.setItem('fxIntro','1')}catch(e){}
  if(seen)return false;
  const box=mk('div');box.id='fxIntro';
  box.innerHTML='<div class="pn l"></div><div class="pn r"></div><div class="core"><img src="/logo-mark.png" alt=""><div class="word">'+[...'MMK DIGITAL'].map((c,i)=>c===' '?'<span style="--i:'+i+'">&nbsp;</span>':'<span style="--i:'+i+'">'+c+'</span>').join('')+'</div><div class="tag">Innovate. Create. Elevate.</div><div class="ld"><i></i></div></div>';
  setTimeout(()=>box.remove(),2600);
  return true;
}

/* ---------- go ---------- */
const hadIntro=intro();
bind($('[data-view]:not([hidden])')||document.body);
lastShown=null;
if(hadIntro){const v=$('[data-view]:not([hidden])');if(v){lastShown=v.dataset.view;hueT=hue=(PAGES[lastShown]||PAGES.home).h;arrange(lastShown);bind(v);setTimeout(()=>onView(lastShown),1450)}}
else sched();
requestAnimationFrame(frame);
})();
