/* Mini pages with ratings, one simple message sender, and the "Let's talk" AI assistant. */
(()=>{
'use strict';
const PHONE='918104833268',MAIL='muazkhatri35@gmail.com';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='text')n.textContent=v;else if(k.startsWith('on'))n[k]=v;else n.setAttribute(k,v)}n.append(...kids.filter(Boolean));return n};
const store={get(k){try{return localStorage.getItem(k)}catch(_){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
async function mail(subject,fields){
  try{
    const body={_subject:subject,_template:'table',_captcha:'false',_honey:'',...fields,page:location.href};
    if(/^\S+@\S+\.\S+$/.test(fields.contact||''))body._replyto=body.email=fields.contact;
    const r=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>({}));return r.ok&&String(j.success)!=='false';
  }catch(_){return false}
}

/* ---------- popup shell ---------- */
let box=null,back=null;
let onClose=null;
function close(){if(onClose){const f=onClose;onClose=null;try{f()}catch(_){}}if(!box)return;box.remove();box=null;document.documentElement.classList.remove('mz-lock');if(back&&back.isConnected)back.focus({preventScroll:true})}
function sheet(id,label,...kids){
  const keep=box?back:document.activeElement;close();back=keep;
  const panel=el('div',{class:'mz-panel',role:'dialog','aria-modal':'true','aria-label':label,tabindex:'-1'},el('button',{type:'button',class:'mz-x','aria-label':'Close',text:'×',onclick:close}),...kids);
  box=el('div',{id,class:'mz-veil',onclick:e=>{if(e.target===box)close()}},panel);
  document.body.append(box);document.documentElement.classList.add('mz-lock');panel.focus({preventScroll:true});return panel;
}
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('popstate',close);

/* ---------- simple sender: pick a channel, write, send ---------- */
function sender(topic='',draft=''){
  const step=el('div'),pick=via=>{
    step.textContent='';
    const text=el('textarea',{rows:'4',maxlength:'1500',placeholder:'Write your message here'});text.value=draft||(topic?`Hi Muaz, I want to know more about "${topic}". `:'');
    const name=el('input',{maxlength:'80',placeholder:'Your name',autocomplete:'name'});
    const reach=el('input',{maxlength:'120',placeholder:'Your email or phone (so Muaz can reply)'});
    const out=el('p',{class:'mz-status',role:'status'});
    const go=el('button',{type:'button',class:'btn',text:via==='whatsapp'?'Send on WhatsApp':'Send email'});
    go.onclick=async()=>{
      const m=text.value.trim();
      if(!m){out.textContent='Please write your message first.';text.focus();return}
      if(via==='whatsapp'){
        const url=`https://wa.me/${PHONE}?text=${encodeURIComponent((name.value.trim()?`Hi, I am ${name.value.trim()}.\n`:'')+m)}`;
        if(!window.open(url,'_blank'))location.href=url;
        out.textContent='WhatsApp is opening with your message. Press Send there to deliver it.';return;
      }
      if(!name.value.trim()||!reach.value.trim()){out.textContent='Please add your name and your email or phone.';return}
      go.disabled=true;out.textContent='Sending…';
      const ok=await mail('New message from MMK Digital website',{name:name.value.trim(),contact:reach.value.trim(),topic,message:m});
      go.disabled=false;
      if(ok){text.value='';out.textContent='Sent ✓ Your message has been delivered to Muaz’s email.';return}
      out.textContent='It could not be sent automatically. ';
      out.append(el('a',{href:`mailto:${MAIL}?subject=${encodeURIComponent('Message from your website')}&body=${encodeURIComponent(m+'\n\n'+name.value+'\n'+reach.value)}`,text:'Tap here to send it from your email app.'}));
    };
    step.append(el('button',{type:'button',class:'mz-link',text:'← Change channel',onclick:()=>{draft=text.value;start()}}),name,via==='email'?reach:null,text,go,out);
  };
  const start=()=>{step.textContent='';step.append(el('p',{text:'How would you like to send your message?'}),el('div',{class:'mz-choice'},
    el('button',{type:'button',class:'mz-big',onclick:()=>pick('whatsapp')},el('strong',{text:'WhatsApp'}),el('span',{text:'Chat on 8104833268'})),
    el('button',{type:'button',class:'mz-big',onclick:()=>pick('email')},el('strong',{text:'Email'}),el('span',{text:MAIL}))))};
  start();
  sheet('mzSheet','Send a message',el('small',{text:'MMK Digital'}),el('h2',{text:'Message Muaz'}),step);
}

/* ---------- mini pages ---------- */
const INFO={};
`Digital Marketing Specialist|Muaz Khatri founded MMK Digital and is the person who plans and does the work. You talk to him directly from the first message to the report.|One point of contact;Plain explanations of each step;Honest advice on what is worth doing
Five core services|SEO, search ads, content, email and analytics cover being found, being chosen and keeping customers. You can start with only one.|Pick one service or combine them;Start where your biggest gap is;Add more only when it makes sense
Clear and measurable|Before work starts we agree what success means, such as calls, enquiries or sales, and track that.|A written goal;Numbers you can check yourself;Plain-language notes on what changed
Open to new projects|The first chat is free and without pressure. Tell Muaz about your business and what you want to improve.|Free first chat;No jargon;You decide whether to go ahead
Reach the right people|Digital marketing lets you choose who sees your message, so money is not spent on people who will never buy.|Target by location and interest;Target by the words people search;Learn which audience responds
Measure what works|Visits, clicks, enquiries and sales can be tracked, so decisions come from evidence instead of guesses.|See which activity brings results;Stop what does not work;Put more into what does
Start at your size|A small shop and a large company can both use digital marketing. A small test is a sensible first step.|Begin with a small budget;Learn before spending more;Grow at your own pace
Stay connected|Useful content and timely messages remind customers about you after their first visit.|Helpful posts and guides;Permission-based email;A reason for customers to come back
Discover|This is when someone first learns you exist, through search, social media or an advert.|Show up where people look;A clear first message;Pages that load well on phones
Consider|The visitor compares you with others. Clear information helps them decide.|Answers to common questions;Honest details about what you offer;Easy ways to contact you
Act|The visitor calls, messages, books or buys. This step should be as easy as possible.|One clear next step;Short forms;WhatsApp and call options
Return|A happy customer comes back and may tell others.|Follow-up messages;Useful updates;Offers only to people who agreed to get them
Innovation|Trying new ideas in small, safe tests, and keeping only what proves useful.|Small experiments;Clear results;No change just for show
Precision|Careful setup: the right audience, the right words and correct tracking.|Accurate tracking;Focused targeting;Checked details
Growth|Steady improvement over time, based on what the numbers show.|Review regularly;Improve the weakest step;Build on what works
Trust|No invented results and no hidden tactics.|Honest reporting;Real reviews only;No guaranteed rankings
Excellence|Doing the basics properly every time.|Clear pages;Useful content;Care with every detail
Listen|It starts with your business: who your customers are, what you want and what you have tried.|Your goals in your words;Questions about your customers;A review of past efforts
Audit|Muaz checks your website, search presence and tracking to find what to fix first.|Website check;Search check;Tracking check
Plan|You get a clear, prioritised plan so you know what happens and in what order.|Services that fit your goal;Steps in order;Agreed measures
Build|The agreed work is set up and run: pages, content, ads, emails and tracking.|Work you can see;Tracking from the start;Updates as things go live
Report|Regular plain-language updates show what happened and what to do next.|What worked;What did not;The next step
Direct access|You speak with the person doing your work, not a chain of account managers.|Quick, clear conversations;Nothing lost in handovers;You can ask why at any time
Fundamentals first|Good pages, correct tracking and useful content make every later step work better and cost less.|Fix the basics;Track before spending;Then expand
Honest reporting|You see the good and the bad in words you understand, with the numbers that matter to your goal.|No confusing jargon;No hiding weak results;Clear recommendations
Ethical methods|Marketing that respects your customers protects your name too.|Permission-based email;Genuine reviews;No promises nobody can keep
Our mission|To help businesses build a clear and meaningful presence online.|A message people understand;Channels that suit your customers;Progress you can measure
Our vision|To grow into an agency that businesses trust for honest, measurable digital marketing.|Trust earned through results you can check;Always learning;Long working relationships
Always learning|Platforms and search rules change, so Muaz keeps studying and testing.|Current methods;Small tests first;Shared lessons
Clear communication|You should always know what is being done and why.|Simple words;Written summaries;Room for your questions
Results guide decisions|Data decides what continues and what changes.|Agreed measures;Regular review;Adjustments based on evidence
Building MMK Digital|MMK Digital is Muaz's agency, built to help businesses market honestly and clearly.|Founder-led;Five focused services;Direct contact
Working in digital marketing|Muaz works in digital marketing alongside his studies, learning through hands-on work.|Practical experience;Current tools;Continuous practice
First-year college student|Muaz is in his first year of college, so he brings fresh learning and is open about where he is in his journey.|Study and practice together;Curious and careful;Honest about limits
Honest numbers|Reports show what the data says, including what did not work.|No invented results;Clear sources;Next actions
Plain language|If you cannot understand the plan, it is not finished.|No jargon wall;Reasons for each step;Costs in time and money
Ethical marketing|Only methods you would be comfortable telling your customers about.|Permission first;Real reviews;No guarantee claims
Always improving|What works today is tested again tomorrow.|Regular review;New ideas tried carefully;Proven changes applied
Communication|Clear messages and a written summary after calls, so nothing is forgotten.|Agreed channel;Written notes;No unexplained terms
Reporting|Updates on the measures we agreed, what changed and what is recommended next.|Regular updates;Simple format;A clear next step
Boundaries|If something is outside Muaz's skills or not worth your money, he will say so.|Straight answers;No unnecessary services;Your budget respected
Free first chat|A relaxed first talk about your business and goal.|No charge;No pressure;No jargon
Clear plan|A short written plan with the steps, the measures and who does what.|Steps in order;What will be measured;Who does what
Careful setup|Tracking is set up first so later decisions rest on real numbers.|Analytics connected;Goals defined;Setup tested
Regular reports|Plain-language updates on what happened and what to do next.|Easy to read;Linked to your goal;Actionable
You write to me|Send a few lines by WhatsApp, email, LinkedIn or the form.|Your business;Your goal;How to reach you
I reply|Muaz asks about your goal, your customers and what you have tried.|A few simple questions;No commitment;Space for your questions
You get a plan|A simple suggestion for where to start, with the measures to track.|A starting point;Clear measures;You decide
I confirm|Muaz reads your request and replies with any questions.|Your request reviewed;Questions about your goal;A booking is confirmed only after his reply
We talk|A short call or chat to agree scope, priorities and timing.|Scope;Priorities;Timing
On-page SEO|Improving the words and structure on your pages so people and search engines understand them.|Titles and headings;Helpful text;Internal links
Technical SEO|Fixing things behind the page that affect how it is found and used.|Speed;Mobile layout;Indexing
Authority and local presence|Helping your business look reliable and appear in local searches.|Business profile;Accurate details;Genuine reviews and mentions
Brings people to you|Useful content gives people a reason to find and visit you.|Answers to real questions;Search visits;Shareable posts
Builds trust|Explaining things honestly shows you know your work.|Clear guides;Real examples;Consistent voice
Supports buying decisions|Good content answers doubts before a customer asks.|Comparisons;FAQs;How-to pages
Keeps working|A helpful article can keep bringing visitors after it is published.|Lasting topics;Refresh when needed;Reuse in email and social
Welcome emails|The first message a new subscriber gets. It introduces you.|Say who you are;Set expectations;Offer a useful first step
Newsletters|Regular updates that keep your business in mind.|Useful news;Short and readable;Easy unsubscribe
Promotional emails|Offers sent to people who agreed to receive them.|Honest subject line;Clear offer;Sensible frequency
Automated follow-ups|Messages sent automatically after an action, such as a sign-up or enquiry.|Saves time;Arrives at the right moment;Reviewed and improved`.split('\n').forEach(l=>{const[t,d,p]=l.split('|');INFO[t]={d,p:p.split(';')}});
const WHY=['You deal directly with Muaz, the person doing the work','You get plain-language reports, including what did not work','No guaranteed-ranking promises or hidden tactics','You can start small with one service'];
const SEL='.glance>div,.card,.proc>div,.flow li,.tl li,.why li,.values li';
const titleOf=n=>{const t=$('h3,h4,b,strong',n);return(t?t.textContent:n.childNodes[0]?.textContent||n.textContent).replace(/\s+/g,' ').trim()};

function miniPage(title,original){
  const info=INFO[title];
  const stars=el('div',{class:'mz-stars',role:'group','aria-label':'Rate this information'}),out=el('p',{class:'mz-status',role:'status'});
  const note=el('input',{maxlength:'300',placeholder:'Optional: what else would you like to know?'});
  let score=+store.get('mzRate:'+title)||0;
  const draw=()=>$$('button',stars).forEach((b,i)=>{b.textContent=i<score?'★':'☆';b.setAttribute('aria-pressed',i<score)});
  for(let i=1;i<=5;i++)stars.append(el('button',{type:'button','aria-label':i+' out of 5',onclick:()=>{score=i;draw()}}));
  draw();
  const rate=el('button',{type:'button',class:'btn ghost sm',text:'Send my rating'});
  rate.onclick=async()=>{
    if(!score){out.textContent='Tap a star first.';return}
    store.set('mzRate:'+title,score);rate.disabled=true;out.textContent='Sending…';
    const ok=await mail('New rating from MMK Digital website',{topic:title,rating:score+' / 5',comment:note.value.trim()});
    rate.disabled=false;out.textContent=ok?'Thank you! Your rating was sent to Muaz.':'Sorry, your rating could not be sent just now. Please try again later.';
  };
  const list=items=>el('ul',{class:'mz-list-pts'},...items.map(t=>el('li',{text:t})));
  sheet('mzSheet',title,el('small',{text:'Know more'}),el('h2',{text:title}),
    el('p',{text:info?info.d:original}),
    info?el('h3',{text:'What this means for you'}):null,info?list(info.p):null,
    el('h3',{text:'Why work with me'}),list(WHY),
    el('div',{class:'mz-actions'},el('button',{type:'button',class:'btn',text:'Message Muaz',onclick:()=>sender(title)}),el('button',{type:'button',class:'btn ghost',text:'Ask Zaaz',onclick:()=>chat(`Tell me more about "${title}"`)})),
    el('h3',{text:'Was this clear? Rate it'}),stars,note,rate,out);
}
function mark(){
  $$('[data-view] '+SEL.split(',').join(',[data-view] ')).forEach(n=>{
    if(n.dataset.mz||n.tagName==='A'||!INFO[titleOf(n)])return;
    n.dataset.mz=titleOf(n);n.classList.add('mz-more');n.tabIndex=0;n.setAttribute('role','button');
    n.append(el('span',{class:'mz-hint',text:'Know more ↗','aria-hidden':'true'}));
  });
}
const openCard=n=>{const c=n.cloneNode(true);$('.mz-hint',c)?.remove();miniPage(n.dataset.mz,c.textContent.trim())};
document.addEventListener('click',e=>{const n=e.target.closest('.mz-more');if(n&&!e.target.closest('a,button,input,textarea'))openCard(n)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('mz-more')){e.preventDefault();openCard(e.target)}});

/* ---------- AI assistant ---------- */
const history=[];
/* if the AI service is unavailable, answer from the FAQ already on the site */
function fromFaq(q){
  const words=s=>new Set((s.toLowerCase().match(/[a-z]{3,}/g)||[]).filter(w=>!['the','and','you','your','for','are','can','how','what','with','does','will'].includes(w)));
  const want=words(q);let best=null,score=0;
  $$('details.q').forEach(d=>{const s=words($('summary',d).textContent);const n=[...want].filter(w=>s.has(w)).length;if(n>score){score=n;best=$('p',d)?.textContent}});
  return best||'I cannot answer that right now. Please send your question to Muaz and he will reply.';
}
async function chat(first){
  const log=el('div',{class:'mz-log','aria-live':'polite'});
  const add=(who,text)=>{const m=el('div',{class:'mz-msg '+who,text});log.append(m);log.scrollTop=log.scrollHeight;return m};
  const input=el('input',{maxlength:'500',placeholder:'Type your question…','aria-label':'Your question'});
  const send=el('button',{class:'btn sm',text:'Ask'});
  let busy=false,voiceOn=false,listening=false,rec=null,idle=0,lang=store.get('mzLang')||'en-IN';
  const ask=async q=>{
    q=q.trim();if(!q||busy)return;busy=true;send.disabled=true;input.value='';
    add('me',q);history.push({role:'user',content:q});
    const wait=add('bot mz-typing','Zaaz is typing…');let answer='';
    try{
      const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-6),voice:voiceOn,lang:lang.slice(0,2)})});
      if(r.ok&&r.body){
        /* the reply is streamed: show each piece as soon as it arrives */
        const rd=r.body.getReader(),dec=new TextDecoder();
        for(;;){const {done,value}=await rd.read();if(done)break;answer+=dec.decode(value,{stream:true});wait.classList.remove('mz-typing');wait.textContent=answer;log.scrollTop=log.scrollHeight}
        answer=answer.trim();
      }
    }catch(_){}
    if(!answer)answer=fromFaq(q);
    history.push({role:'assistant',content:answer});wait.classList.remove('mz-typing');wait.textContent=answer;log.scrollTop=log.scrollHeight;busy=false;send.disabled=false;
    if(voiceOn){status.textContent='Zaaz is speaking…';await say(answer);if(voiceOn)listen()}
  };

  /* ---------- voice: speak to Zaaz and hear it answer ---------- */
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,TTS='speechSynthesis'in window;
  const status=el('p',{class:'mz-status mz-voice-status',role:'status','aria-live':'polite'});
  const mic=el('button',{type:'button',class:'btn sm mz-mic','aria-label':'Talk to Zaaz with your voice','aria-pressed':'false',title:'Talk to Zaaz',text:'🎤'});
  const langSel=el('select',{class:'mz-lang','aria-label':'Voice language'},el('option',{value:'en-IN',text:'English'}),el('option',{value:'hi-IN',text:'हिन्दी'}));
  langSel.value=lang;
  langSel.onchange=()=>{lang=langSel.value;store.set('mzLang',lang);if(voiceOn){stopSpeak();stopListen();listen()}};
  const stopSpeak=()=>{if(TTS)speechSynthesis.cancel()};
  const stopListen=()=>{listening=false;try{rec&&rec.abort()}catch(_){}rec=null;mic.classList.remove('on')};
  const voiceOff=msg=>{voiceOn=false;stopSpeak();stopListen();mic.classList.remove('on');mic.setAttribute('aria-pressed','false');mic.textContent='🎤';status.textContent=msg||''};
  const pickVoice=()=>{const vs=speechSynthesis.getVoices();return vs.find(v=>v.lang.replace('_','-')===lang)||vs.find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)))||null};
  const say=text=>new Promise(res=>{
    if(!TTS||!voiceOn)return res();
    stopSpeak();
    /* read phone numbers digit by digit, drop links and symbols */
    const clean=text.replace(/https?:\/\/\S+/g,'').replace(/\b(\d{10})\b/g,m=>m.split('').join(' ')).replace(/[*_#`]/g,'').trim();
    const u=new SpeechSynthesisUtterance(clean);u.lang=lang;const v=pickVoice();if(v)u.voice=v;u.rate=1;u.pitch=1;
    u.onend=u.onerror=()=>res();speechSynthesis.speak(u);
  });
  function listen(){
    if(!voiceOn||busy||listening)return;
    let heard='',finalText='';
    try{rec=new SR()}catch(_){voiceOff('Voice is not available here. You can still type your question.');return}
    rec.lang=lang;rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
    rec.onstart=()=>{listening=true;mic.classList.add('on');status.textContent='Listening… speak now';input.value=''};
    rec.onresult=e=>{
      heard=[...e.results].map(r=>r[0].transcript).join('').trim();input.value=heard;
      if(e.results[e.results.length-1].isFinal)finalText=heard;
    };
    rec.onerror=e=>{
      if(e.error==='not-allowed'||e.error==='service-not-allowed')voiceOff('The microphone is blocked. Allow microphone access for this site, or type your question.');
      else if(e.error==='audio-capture')voiceOff('No microphone was found. You can still type your question.');
      else if(e.error==='network')voiceOff('Voice needs an internet connection. You can still type your question.');
    };
    rec.onend=()=>{
      listening=false;mic.classList.remove('on');rec=null;
      if(!voiceOn)return;
      const q=(finalText||heard).trim();
      if(q){idle=0;input.value='';ask(q)}
      else if(++idle>=2)voiceOff('I did not hear anything, so I stopped. Tap the mic to talk again.');
      else listen();
    };
    try{rec.start()}catch(_){rec=null;listening=false}
  }
  mic.onclick=async()=>{
    if(voiceOn){voiceOff('Voice conversation ended.');return}
    if(!SR){status.textContent='Talking needs Chrome, Edge or Safari. You can still type your question.';return}
    voiceOn=true;idle=0;mic.classList.add('on');mic.setAttribute('aria-pressed','true');mic.textContent='⏹';
    if(busy)return;
    /* the greeting plays from this tap, which phones require before any speech */
    status.textContent='Zaaz is speaking…';
    await say(lang==='hi-IN'?'नमस्ते, मैं ज़ाज़ हूँ। बोलिए, मैं सुन रहा हूँ।':'Hi, I am Zaaz. Go ahead, I am listening.');
    if(voiceOn)listen();
  };
  const form=el('form',{class:'mz-ask',onsubmit:e=>{e.preventDefault();if(voiceOn)voiceOff();ask(input.value)}},input,mic,send);
  const chips=el('div',{class:'mz-chips'},...['Which service do I need?','How do I book a service?','How do we start?','Kya aap meri shop ke liye help kar sakte ho?'].map(q=>el('button',{type:'button',text:q,onclick:()=>ask(q)})));
  sheet('mzChat','Ask Zaaz',el('small',{text:'Zaaz · AI assistant · tap 🎤 to talk · answers can be wrong'}),el('h2',{text:'Curious? Ask Zaaz anything'}),log,chips,form,el('div',{class:'mz-voicebar'},status,langSel),
    el('button',{type:'button',class:'mz-link',text:'Talk to Muaz directly →',onclick:()=>sender('',history.filter(m=>m.role==='user').slice(-1)[0]?.content||'')}));
  onClose=()=>voiceOff();
  add('bot','Hi! I am Zaaz, the MMK Digital AI assistant. Ask me anything about our services, booking or how this website works. What would you like to grow: your visitors, enquiries or sales?');
  history.slice(-6).forEach(m=>add(m.role==='user'?'me':'bot',m.content));
  if(typeof first==='string')ask(first);else input.focus({preventScroll:true});
}

/* "Let's talk" opens the assistant. window capture runs before the page-change handler. */
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.talk');if(a){e.preventDefault();e.stopImmediatePropagation();chat()}},true);
$$('a.talk').forEach(a=>a.classList.add('mz-curious'));
document.body.append(el('button',{type:'button',id:'mzFab',class:'btn',text:'✉ Message me',onclick:()=>sender()}));
document.body.append(el('button',{type:'button',id:'mzTalk',class:'btn mz-curious-fab',text:"Let’s talk ?",onclick:()=>chat()}));
const contact=$('[data-view=contact] .contact-grid');
if(contact)contact.before(el('div',{class:'mz-quick'},el('h2',{text:'Send a message in one step'}),el('p',{text:'Choose WhatsApp or Email. It takes less than a minute.'}),el('button',{type:'button',class:'btn',text:'Choose and send',onclick:()=>sender()})));
mark();
const main=$('#main');if(main){let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(mark,120)}).observe(main,{subtree:true,childList:true})}
})();
