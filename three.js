/* Self-contained 3D (no external images or libraries): particle object in each hero, floating solids behind the page, card tilt. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),dpr=()=>Math.min(devicePixelRatio||1,2);
const N=innerWidth<700?650:1100;
const COLB=['#D7E2EA','#B600A8','#8f3fd6','#e8681c'],tn=(h,a)=>window.mzTheme?mzTheme.tone(h,a):h;
let COL=COLB.map(c=>tn(c));addEventListener('mz-theme',()=>{COL=COLB.map(c=>tn(c))});

/* ---------- shapes: point i of n, roughly inside a unit sphere ---------- */
const SHAPES={
  globe(i,n){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;return[r*Math.cos(a),y,r*Math.sin(a)]},
  knot(i,n){const t=i/n*TAU,r=.62+.25*Math.cos(3*t),j=(i*7%13)/13*TAU,k=.11;return[r*Math.cos(2*t)+k*Math.cos(j),.34*Math.sin(3*t)*1.3+k*Math.sin(j),r*Math.sin(2*t)+k*Math.cos(j*2)]},
  cube(i,n){const f=i%6,m=Math.ceil(Math.sqrt(n/6)),k=(i/6)|0,u=(k%m)/(m-1)*2-1,v=((k/m)|0)/(m-1)*2-1,s=f%2?.66:-.66,a=u*.66,b=v*.66;return f<2?[s,a,b]:f<4?[a,s,b]:[a,b,s]},
  helix(i,n){const h=i%2,t=i/n,a=t*TAU*3+h*Math.PI,rung=i%11<3,q=rung?(i%7)/6*2-1:1;return[Math.cos(a)*.52*q,t*1.9-.95,Math.sin(a)*.52*q]},
  torus(i,n){const u=i*2.39996,v=i/n*TAU,r=.24;return[(.72+r*Math.cos(u))*Math.cos(v),r*Math.sin(u),(.72+r*Math.cos(u))*Math.sin(v)]},
  wave(i,n){const m=Math.ceil(Math.sqrt(n)),x=(i%m)/(m-1)*2-1,z=((i/m)|0)/(m-1)*2-1;return[x*.95,0,z*.95]}
};
const ORDER=['globe','knot','cube','helix','torus','wave'];
const FIRST={home:'globe',about:'knot',services:'cube','content-marketing':'helix','web-analytics':'wave',seo:'helix',sem:'torus','email-marketing':'knot',work:'cube',insights:'wave',articles:'torus',posts:'knot',contact:'globe'};
const LABELS=['SEO','SEM','CONTENT','EMAIL','ANALYTICS'];

const objects=$$('[data-view] .hero .scene').map(scene=>{
  const view=scene.closest('[data-view]').dataset.view,cv=document.createElement('canvas');
  cv.className='mz-obj';scene.classList.add('mz-3d');scene.append(cv);
  const o={cv,g:cv.getContext('2d'),shape:FIRST[view]||'globe',yaw:0,pitch:-.35,spin:.35,tx:0,ty:0,drag:null,W:0,born:false};
  o.pts=Array.from({length:N},(_,i)=>({x:rnd(-3,3),y:rnd(-3,3),z:rnd(-3,3),c:i%9<5?0:1+i%3,s:rnd(1.5,3)}));
  const retarget=()=>o.pts.forEach((p,i)=>p.t=SHAPES[o.shape](i,N));retarget();
  let down=0;
  cv.addEventListener('pointerdown',e=>{o.drag=[e.clientX,e.clientY];down=e.clientX;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!o.drag)return;const dx=e.clientX-o.drag[0];o.yaw+=dx*.01;o.spin=dx*.25;o.pitch=Math.max(-1.2,Math.min(1.2,o.pitch+(e.clientY-o.drag[1])*.006));o.drag=[e.clientX,e.clientY]});
  cv.addEventListener('pointerup',e=>{o.drag=null;
    /* a tap (not a drag) bursts the particles and builds the next shape */
    if(Math.abs(e.clientX-down)<6){o.shape=ORDER[(ORDER.indexOf(o.shape)+1)%ORDER.length];retarget();o.pts.forEach(p=>{p.x*=rnd(1.6,2.6);p.y*=rnd(1.6,2.6);p.z*=rnd(1.6,2.6)});o.spin=4}});
  cv.addEventListener('pointercancel',()=>o.drag=null);
  return o;
});

function drawObject(o,t,dt){
  const w=o.cv.clientWidth,h=o.cv.clientHeight;if(!w)return;
  if(o.W!==w){o.W=w;o.cv.width=w*dpr();o.cv.height=h*dpr();o.g.setTransform(dpr(),0,0,dpr(),0,0)}
  const g=o.g;g.clearRect(0,0,w,h);
  if(!o.drag){o.spin+=(.35-o.spin)*Math.min(1,dt*2);o.yaw+=o.spin*dt}
  const yaw=o.yaw+o.tx*.6,pit=o.pitch+o.ty*.35,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  const R=Math.min(w,h)*.34,cx=w/2,cyy=h/2;
  const proj=(x,y,z)=>{const X=x*cy+z*sy,Z0=z*cy-x*sy,Y=y*cp-Z0*sp,Z=y*sp+Z0*cp,k=3.2/(3.2+Z);return[cx+X*R*k,cyy+Y*R*k,Z,k]};
  const glow=g.createRadialGradient(cx,cyy,0,cx,cyy,R*1.5);glow.addColorStop(0,tn('#b600a8',.22));glow.addColorStop(1,tn('#b600a8',0));
  g.fillStyle=glow;g.fillRect(0,0,w,h);
  g.globalCompositeOperation='lighter';
  const ease=calm?1:Math.min(1,dt*3.2);
  for(const p of o.pts){
    let[x,y,z]=p.t;if(o.shape==='wave')y=Math.sin(x*4+t*2)*.16+Math.cos(z*4+t*1.4)*.16;
    p.x+=(x-p.x)*ease;p.y+=(y-p.y)*ease;p.z+=(z-p.z)*ease;
    const[px,py,pz,k]=proj(p.x,p.y,p.z),s=p.s*k*(w<360?.85:1.1);
    g.globalAlpha=Math.max(.14,Math.min(1,.62-pz*.5));g.fillStyle=COL[p.c];g.fillRect(px-s/2,py-s/2,s,s);
  }
  /* three orbit rings, each with a satellite */
  for(let r=0;r<3;r++){
    const rad=1.18+r*.11,a=[1.1,-.5,.25][r],ca=Math.cos(a),sa=Math.sin(a);
    const at=u=>{const x=Math.cos(u)*rad,z=Math.sin(u)*rad;return proj(x*ca,x*sa,z)};
    g.globalAlpha=.28;g.strokeStyle=COL[r+1];g.lineWidth=1;g.beginPath();
    for(let i=0;i<=80;i++){const q=at(i/80*TAU);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke();
    const q=at(t*(.9-r*.2)+r*2);g.globalAlpha=1;g.fillStyle=COL[r+1];g.beginPath();g.arc(q[0],q[1],4*q[3],0,TAU);g.fill();
  }
  g.globalCompositeOperation='source-over';
  /* service names orbiting in depth */
  g.textAlign='center';g.textBaseline='middle';
  LABELS.map((n,i)=>{const u=t*.45+i/LABELS.length*TAU,x=Math.cos(u)*1.3,z=Math.sin(u)*1.3,k=3.2/(3.2+z*.8);return{n,x:cx+x*R*k*.98,y:cyy+(Math.sin(u)*.42+Math.sin(u*2)*.08)*R,z,k}})
  .sort((a,b)=>b.z-a.z).forEach(l=>{
    const fs=Math.max(9,w*.024)*l.k;g.font=`600 ${fs}px Kanit, sans-serif`;
    const bw=g.measureText(l.n).width+fs*1.6,bh=fs*2,x=Math.max(bw/2,Math.min(w-bw/2,l.x));
    g.globalAlpha=Math.max(.25,Math.min(1,.7-l.z*.4));g.fillStyle=tn('#17131c');g.strokeStyle='#D7E2EA';g.lineWidth=1;
    g.beginPath();if(g.roundRect)g.roundRect(x-bw/2,l.y-bh/2,bw,bh,bh/2);else g.rect(x-bw/2,l.y-bh/2,bw,bh);g.fill();g.stroke();
    g.fillStyle='#fff';g.fillText(l.n,x,l.y+1);
  });
  g.globalAlpha=1;
}

/* ---------- floating wireframe solids behind every page ---------- */
const bg=document.createElement('canvas');bg.id='mzBg';bg.setAttribute('aria-hidden','true');document.body.prepend(bg);
const bx=bg.getContext('2d');
const P=(1+Math.sqrt(5))/2;
const solid=v=>{const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);let min=1e9;v.forEach((a,i)=>v.slice(i+1).forEach(b=>min=Math.min(min,d(a,b))));
  const e=[];v.forEach((a,i)=>v.forEach((b,j)=>{if(j>i&&d(a,b)<min*1.01)e.push([i,j])}));const m=Math.hypot(...v[0]);return{v:v.map(p=>p.map(c=>c/m)),e}};
const SOLIDS=[
  solid([-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x,y,z])))),
  solid([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]),
  solid([-1,1].flatMap(a=>[-P,P].flatMap(b=>[[0,a,b],[a,b,0],[b,0,a]])))
];
const SPOTS=[[.05,.18],[.93,.3],[.12,.78],[.86,.85],[.5,.08],[.97,.6],[.03,.48],[.62,.95],[.3,.55]];
const floats=SPOTS.slice(0,innerWidth<700?5:9).map((s,i)=>({x:s[0],y:s[1],m:SOLIDS[i%3],r:rnd(24,innerWidth<700?38:70),d:rnd(.3,1),a:rnd(0,TAU),b:rnd(0,TAU),c:COL[1+i%3]}));
let mx=0,my=0,BW=0,BH=0;
function drawBg(t){
  if(BW!==innerWidth||BH!==innerHeight){BW=innerWidth;BH=innerHeight;bg.width=BW*dpr();bg.height=BH*dpr();bx.setTransform(dpr(),0,0,dpr(),0,0)}
  bx.clearRect(0,0,BW,BH);
  if($('[data-view=about]:not([hidden])'))return;
  for(const f of floats){
    const span=BH+200,y=(((f.y*BH-scrollY*f.d*.45+100)%span)+span)%span-100+Math.sin(t*.7+f.a)*14,x=f.x*BW+mx*40*f.d;
    const a=f.a+t*.4*f.d+scrollY*.002,b=f.b+t*.55*f.d,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const q=f.m.v.map(([X,Y,Z])=>{const x1=X*ca+Z*sa,z1=Z*ca-X*sa,y1=Y*cb-z1*sb,z2=Y*sb+z1*cb,k=3/(3+z2);return[x+x1*f.r*k,y+(y1+my*.2)*f.r*k]});
    bx.globalAlpha=.16+.28*f.d;bx.strokeStyle=f.c;bx.lineWidth=1.3;bx.beginPath();
    for(const[i,j]of f.m.e){bx.moveTo(q[i][0],q[i][1]);bx.lineTo(q[j][0],q[j][1])}bx.stroke();
  }
  bx.globalAlpha=1;
}

/* ---------- pointer: look-at for the object, 3D tilt on cards ---------- */
let card=null;
const untilt=()=>{if(card){card.style.removeProperty('--tiltx');card.style.removeProperty('--tilty');card=null}};
if(fine&&!calm){
  addEventListener('pointermove',e=>{
    mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;
    const c=e.target.closest&&e.target.closest('.card,.case,.proc>div');if(c!==card)untilt();if(!c)return;card=c;
    const r=c.getBoundingClientRect(),k=r.width>600?5:14;
    c.style.setProperty('--tiltx',((.5-(e.clientY-r.top)/r.height)*k).toFixed(2)+'deg');
    c.style.setProperty('--tilty',(((e.clientX-r.left)/r.width-.5)*k).toFixed(2)+'deg');
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',untilt);
}

let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000),t=calm?1:now/1000;last=now;
  drawBg(t);
  for(const o of objects){
    if(!o.cv.offsetParent)continue;
    const r=o.cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;
    o.tx+=(mx-o.tx)*Math.min(1,dt*3);o.ty+=(my-o.ty)*Math.min(1,dt*3);
    drawObject(o,t,calm?0:dt);
  }
  if(!calm)requestAnimationFrame(frame);
}
if(calm){/* reduced motion: still 3D, redrawn only when needed */
  const still=()=>requestAnimationFrame(frame);['scroll','resize','hashchange','pointerup'].forEach(n=>addEventListener(n,()=>setTimeout(still,50)));still();
}else requestAnimationFrame(frame);
})();
