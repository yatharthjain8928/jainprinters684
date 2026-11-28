const waNumber='919214495684';
const toggle=document.getElementById('menuToggle');const nav=document.getElementById('navLinks');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}));}
document.querySelectorAll('.year').forEach(n=>n.textContent=new Date().getFullYear());
// Progressive reveal and staggered entrances for a more considered, editorial feel.
const motionGroups=[
  '.section-head',
  '.strip-item',
  '.card',
  '.gallery-item',
  '.contact-card,.quote-card',
  '.cta-panel',
  '.feature-img',
  '.founder-grid > *,.two-col > *,.dark-grid > *',
  '.hero-chip,.hero-year',
  '.contact-row'
];
motionGroups.forEach(selector=>{
  document.querySelectorAll(selector).forEach((el,index)=>{
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay',Math.min(index,7)*65+'ms');
  });
});
const prefersReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=(!prefersReducedMotion&&'IntersectionObserver'in window)
  ?new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}
  }),{threshold:.08,rootMargin:'0px 0px -7% 0px'})
  :null;
document.querySelectorAll('.reveal').forEach(el=>{
  if(observer)observer.observe(el);
  else el.classList.add('visible');
});

// A fine brand-coloured progress rule makes long pages feel more polished.
const progress=document.createElement('div');
progress.className='site-progress';
progress.setAttribute('aria-hidden','true');
document.body.appendChild(progress);
let progressTicking=false;
function updateProgress(){
  const root=document.documentElement;
  const total=root.scrollHeight-window.innerHeight;
  const amount=total>0?Math.min(1,Math.max(0,window.scrollY/total)):0;
  progress.style.transform='scaleX('+amount+')';
  progressTicking=false;
}
window.addEventListener('scroll',()=>{
  if(!progressTicking){progressTicking=true;requestAnimationFrame(updateProgress);}
},{passive:true});
updateProgress();
const params=new URLSearchParams(location.search);const chosen=params.get('service');const selector=document.getElementById('serviceType');if(chosen&&selector){const match=[...selector.options].find(o=>o.text.toLowerCase()===chosen.toLowerCase()||o.text.toLowerCase().includes(chosen.toLowerCase()));if(match)selector.value=match.value;}
const toast=document.getElementById('toast');let toastTimer;function showToast(text){if(!toast)return;toast.textContent=text;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3500);}
const form=document.getElementById('quoteForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim(),service=form.elements.service.value,brief=form.elements.brief.value.trim();if(!name||!phone||!service){showToast('Please complete the required fields.');return;}if(phone.replace(/\D/g,'').length<7){showToast('Please enter a valid phone number.');return;}const message=['Hello Jain Printers, I would like to request a quote.','',`Name: ${name}`,`My phone: ${phone}`,`Service: ${service}`,`Requirement: ${brief||'Please contact me to discuss.'}`].join('\n');const target='https://wa.me/'+waNumber+'?text='+encodeURIComponent(message);const tab=window.open(target,'_blank');if(tab){tab.opener=null;showToast('WhatsApp opened. Review your enquiry and tap Send.');}else{location.href=target;}});}
const lightbox=document.getElementById('lightbox'),lbImage=document.getElementById('lightboxImage');function closeLb(){if(!lightbox)return;lightbox.classList.remove('open');document.body.style.overflow='';lbImage.src='';}document.querySelectorAll('.gallery-item').forEach(btn=>btn.addEventListener('click',()=>{lbImage.src=btn.dataset.image;lbImage.alt=btn.dataset.caption||'Jain Printers project';lightbox.classList.add('open');document.body.style.overflow='hidden';}));const lbClose=document.getElementById('lightboxClose');if(lbClose)lbClose.addEventListener('click',closeLb);if(lightbox)lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLb();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLb();});

// Close the mobile navigation when tapping outside it and keep its state in sync.
if(toggle&&nav){document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&e.target!==toggle){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';}});}
// Ensure the image lightbox restores page scrolling and safely handles focus.

/* Jain Printers CMYK Joy: small shimmering arcade particles + playful sound */
(function(){
 if(document.querySelector('.jp-joy-float'))return;
 const b=document.createElement('button');b.type='button';b.className='jp-joy-float';b.setAttribute('aria-label','Celebrate with CMYK colour drops');b.title='Tap for a colourful celebration';b.innerHTML='😊';document.body.append(b);
 const palette=['#00AEEF','#EC008C','#FFF200','#222222','#00AEEF','#EC008C'];
 let canvas=null,ctx=null,particles=[],raf=0,audioCtx=null;
 function playSprinkle(){
   try{
     audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
     if(audioCtx.state==='suspended')audioCtx.resume();
     const now=audioCtx.currentTime;
     const buffer=audioCtx.createBuffer(1,audioCtx.sampleRate*.22,audioCtx.sampleRate),data=buffer.getChannelData(0);
     for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length);
     const noise=audioCtx.createBufferSource();noise.buffer=buffer;
     const filter=audioCtx.createBiquadFilter();filter.type='highpass';filter.frequency.setValueAtTime(900,now);filter.frequency.exponentialRampToValueAtTime(3500,now+.18);
     const ng=audioCtx.createGain();ng.gain.setValueAtTime(.0001,now);ng.gain.exponentialRampToValueAtTime(.22,now+.015);ng.gain.exponentialRampToValueAtTime(.0001,now+.22);
     noise.connect(filter);filter.connect(ng);ng.connect(audioCtx.destination);noise.start(now);noise.stop(now+.23);
     for(let i=0;i<9;i++){const t=now+.025+i*.027+Math.random()*.025,osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
       osc.type=i%3===0?'triangle':'sine';osc.frequency.setValueAtTime([880,1174.66,1567.98,2093][Math.floor(Math.random()*4)],t);
       osc.frequency.exponentialRampToValueAtTime(osc.frequency.value*.82,t+.11);gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.13,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+.16);
       osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+.17);
     }
   }catch(e){/* Audio is optional; animation still works. */}
 }
 function celebrate(){
   playSprinkle();
   if(!ctx){canvas=document.createElement('canvas');canvas.className='jp-joy-canvas';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);ctx=canvas.getContext('2d');}
   const dpr=Math.min(window.devicePixelRatio||1,2),w=window.innerWidth,h=window.innerHeight;
   canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
   const rect=b.getBoundingClientRect(),ox=rect.left+rect.width/2,oy=rect.top+rect.height/2;
   const count=Math.min(240,Math.max(140,Math.floor(w*h/4800)));
   for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=3+Math.random()*11,kind=Math.random();
     particles.push({x:ox,y:oy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,size:1.2+Math.random()*4.2,color:palette[Math.floor(Math.random()*palette.length)],life:1,decay:.012+Math.random()*.018,rotation:Math.random()*6.28,spin:(Math.random()-.5)*.3,shape:kind<.45?'spark':kind<.78?'drop':'confetti',twinkle:Math.random()*6.28});
   }
   for(let k=0;k<6;k++){const x=Math.random()*w,y=Math.random()*h*.88;for(let n=0;n<10;n++){const a=Math.random()*6.28,s=1.5+Math.random()*6;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,size:1+Math.random()*3.4,color:palette[Math.floor(Math.random()*palette.length)],life:1,decay:.016+Math.random()*.018,rotation:Math.random()*6.28,spin:(Math.random()-.5)*.4,shape:'spark',twinkle:Math.random()*6.28});}}
   if(!raf)raf=requestAnimationFrame(draw);
 }
 function draw(){
   const w=window.innerWidth,h=window.innerHeight;ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life>0);
   for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.vx*=.994;p.rotation+=p.spin;p.twinkle+=.18;p.life-=p.decay;
     const shimmer=.35+.65*Math.abs(Math.sin(p.twinkle));ctx.globalAlpha=Math.max(0,p.life)*shimmer;ctx.fillStyle=p.color;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);
     if(p.shape==='spark'){const r=p.size*(.6+shimmer*.7);ctx.shadowColor=p.color;ctx.shadowBlur=5+shimmer*8;ctx.beginPath();ctx.moveTo(0,-r*1.8);ctx.lineTo(r*.45,0);ctx.lineTo(0,r*1.8);ctx.lineTo(-r*.45,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(0,0,r*.55,0,Math.PI*2);ctx.fill();}
     else if(p.shape==='drop'){ctx.beginPath();ctx.ellipse(0,0,p.size*.55,p.size,0,0,Math.PI*2);ctx.fill();}
     else{ctx.fillRect(-p.size/2,-p.size/3,p.size,p.size*.65);}
     ctx.restore();
   }
   ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(draw);else{raf=0;ctx.clearRect(0,0,w,h);}
 }
 b.addEventListener('click',celebrate);
})();
