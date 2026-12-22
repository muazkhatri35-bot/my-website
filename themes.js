/* Three colour templates. Every purple/pink colour in the site is written as a hue shift of the original
   (see themes.css), so a theme is just two numbers. This file picks the theme, remembers it, and gives
   canvas code a tone() helper because canvases cannot read CSS variables. */
(()=>{
'use strict';
const root=document.documentElement;
const THEMES={
  ocean:{name:'Ocean',hs:-100,hs2:0,meta:'#06121c',sw:['#38bdf8','#fb923c']},
  forest:{name:'Forest',hs:-150,hs2:15,meta:'#07130d',sw:['#34d399','#e6c36a']},
  ember:{name:'Ember',hs:75,hs2:25,meta:'#160a06',sw:['#fb7a3c','#f5c542']}
};
let cur='ocean';
try{const v=localStorage.getItem('mz-theme');if(THEMES[v])cur=v}catch(e){}
const hsl=hex=>{hex=hex.replace('#','');if(hex.length===3)hex=hex.replace(/./g,'$&$&');
  const r=parseInt(hex.slice(0,2),16)/255,g=parseInt(hex.slice(2,4),16)/255,b=parseInt(hex.slice(4,6),16)/255;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
  if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}
  return[h,s,l]};
const api=window.mzTheme={
  get name(){return cur},list:THEMES,
  tone(hex,a=1){
    const[h,s,l]=hsl(hex),t=THEMES[cur];let sh=0;
    if(s>=.12&&h>=250&&h<=345)sh=t.hs;else if(s>=.5&&h>=10&&h<=50&&l>.2)sh=t.hs2;
    return `hsla(${(h+sh+360)%360|0},${Math.round(s*100)}%,${Math.round(l*100)}%,${a})`;
  },
  set(n){
    if(!THEMES[n])return;cur=n;root.dataset.theme=n;
    try{localStorage.setItem('mz-theme',n)}catch(e){}
    const m=document.querySelector('meta[name=theme-color]');if(m)m.content=THEMES[n].meta;
    document.querySelectorAll('.mz-themes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===n));
    dispatchEvent(new CustomEvent('mz-theme',{detail:n}));
  }
};
root.dataset.theme=cur;
function mount(){
  const bar=document.querySelector('header .bar');if(!bar||bar.querySelector('.mz-themes'))return;
  const box=document.createElement('div');box.className='mz-themes';box.setAttribute('role','group');box.setAttribute('aria-label','Colour theme');
  for(const[k,t]of Object.entries(THEMES)){
    const b=document.createElement('button');b.type='button';b.dataset.t=k;b.title=t.name+' theme';b.setAttribute('aria-label',t.name+' theme');
    b.setAttribute('aria-pressed',k===cur);b.style.setProperty('--c1',t.sw[0]);b.style.setProperty('--c2',t.sw[1]);
    b.addEventListener('click',()=>api.set(k));box.append(b);
  }
  const talk=bar.querySelector('.talk');bar.insertBefore(box,talk||null);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=THEMES[cur].meta;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
