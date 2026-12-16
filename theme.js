/* Effects only: 3D objects, magnet, scroll marquee, letter reveal, stacking cards. Page text is not changed. */
(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const mk=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};

/* two image rows that move with scroll, below the home ticker */
const ticker=$('[data-view=home] .ticker');let marquee=null;
if(ticker){
  const names='space-voyage-preview-eECLH3Yc codenest-preview-Cgppc2qV vex-ventures-preview-BczMFIiw stellar-ai-v2-preview-DjvxjG3C asme-preview-B_nGDnTP transform-data-preview-Cx5OU29N vitara-preview-Cjz2QYyU terra-preview-BFjrCr7T skyelite-preview-DHaZIgUv aethera-preview-DknSlcTa designpro-preview-D8c5_een stellar-ai-preview-D3HL6bw1 xportfolio-preview-D4A8maiC orbit-web3-preview-BXt4OttD nexora-preview-cx5HmUgo evr-ventures-preview-DZxeVFEX planet-orbit-preview-DWAP8Z1P new-era-preview-CocuDUm9 wealth-preview-B70idl_u luminex-preview-CxOP7ce6 celestia-preview-0yO3jXO8'.split(' ');
  marquee=mk('div','mz-marquee');marquee.setAttribute('aria-hidden','true');
  const tilt=mk('div','mz-tilt');marquee.append(tilt);
  for(const list of[names.slice(0,11),names.slice(11)]){
    const row=mk('div','mz-row');
    for(const n of[...list,...list,...list]){
      const img=mk('img');img.alt='';img.loading='lazy';img.width=420;img.height=270;
      img.onerror=()=>{img.remove();if(!marquee.querySelector('img'))marquee.remove()};img.src=`https://motionsites.ai/assets/hero-${n}.gif`;row.append(img);
    }
    tilt.append(row);
  }
  ticker.after(marquee);
}

/* services on Home */
const svc=$('#homeSvc');if(svc)svc.closest('section').classList.add('mz-white');

/* letter-by-letter reveal (same words, split into letters) */
const types=calm?[]:[...$$('[data-view=about] .mx .lede'),...$$('[data-view=home] .mx .lede')].filter(p=>!p.children.length).map(p=>{
  const text=p.textContent,chars=[];p.dataset.sp='1';p.textContent='';p.classList.add('mz-type');p.setAttribute('aria-label',text);
  text.split(/(\s+)/).forEach(w=>{
    if(!w.trim()){p.append(w);return}
    const word=mk('b');word.setAttribute('aria-hidden','true');
    for(const c of w){const s=mk('span');s.textContent=c;word.append(s);chars.push(s)}
    p.append(word);
  });
  return{p,chars};
});

const stack=$('.stack'),cases=stack?$$(':scope>.case',stack):[];
cases.forEach((c,i)=>c.style.setProperty('--i',i));

let queued=false;
function paint(){
  queued=false;if(calm)return;
  const H=innerHeight;
  if(marquee&&marquee.offsetParent){
    const off=(H-marquee.getBoundingClientRect().top)*.3;
    $$('.mz-row',marquee).forEach((r,i)=>r.style.transform=`translateX(${(i?-1:1)*(off-200)-r.scrollWidth/3}px)`);
  }
  for(const{p,chars}of types){
    if(!p.offsetParent)continue;
    const r=p.getBoundingClientRect(),q=Math.max(0,Math.min(1,(H*.8-r.top)/(H*.6+r.height)));
    /* finish when the page cannot scroll any further */
    const done=scrollY+H>=document.documentElement.scrollHeight-4;
    chars.forEach((c,i)=>c.style.opacity=done?1:Math.max(.2,Math.min(1,.2+.8*(q*chars.length-i))));
  }
  if(stack&&stack.offsetParent){
    stack.classList.toggle('mz-stick',cases.every(c=>c.offsetHeight<H-170));
    const on=stack.classList.contains('mz-stick');
    cases.forEach((c,i)=>{
      /* shrink as the later cards slide over this one */
      let covered=0;
      for(let j=i+1;j<cases.length;j++){const gap=cases[j].getBoundingClientRect().top-c.getBoundingClientRect().top;covered+=Math.max(0,Math.min(1,1-(gap-28*(j-i))/c.offsetHeight))}
      c.style.scale=on?(1-.03*covered).toFixed(4):'';
    });
  }
}
const sched=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
addEventListener('scroll',sched,{passive:true});addEventListener('resize',sched);
const main=$('#main');if(main)new MutationObserver(()=>setTimeout(sched,60)).observe(main,{attributes:true,attributeFilter:['hidden'],subtree:true});
sched();
})();
