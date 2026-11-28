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

/* Jain Printers: full-screen flowing CMYK sprinkle + crisp tactile click */
(function(){
 if(document.querySelector('.jp-joy-float'))return;
 const b=document.createElement('button');b.type='button';b.className='jp-joy-float';b.setAttribute('aria-label','Celebrate with CMYK colour drops');b.title='A little colour, a little calm';b.innerHTML='😊';document.body.append(b);
 const palette=['#00AEEF','#EC008C','#FFF200','#30354A'];
 let canvas=null,ctx=null,particles=[],raf=0,lastTap=0;\n const joyAudio=new Audio('/assets/sub_0987654321-sound-1-167181.mp3');joyAudio.preload='auto';joyAudio.volume=0.85;
 function keyboardClick(){
  try{
   audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
   if(audioCtx.state==='suspended')audioCtx.resume();
   const t=audioCtx.currentTime;
   const len=Math.floor(audioCtx.sampleRate*.055),buffer=audioCtx.createBuffer(1,len,audioCtx.sampleRate),data=buffer.getChannelData(0);
   for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.5);
   const src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();
   src.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(3200,t);filter.frequency.exponentialRampToValueAtTime(700,t+.045);
   gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.075,t+.002);gain.gain.exponentialRampToValueAtTime(.0001,t+.055);
   src.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);src.start(t);src.stop(t+.06);
  }catch(e){}
 }
 function celebrate(){
  const nowPerf=performance.now();if(nowPerf-lastTap<140)return;lastTap=nowPerf;keyboardClick();
  if(!ctx){canvas=document.createElement('canvas');canvas.className='jp-joy-canvas';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);ctx=canvas.getContext('2d',{alpha:true});}
  const dpr=Math.min(window.devicePixelRatio||1,1.5),w=window.innerWidth,h=window.innerHeight;
  canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  // Spread across the whole viewport, then drift gently like a falling/confetti sprinkle.
  particles=[];const count=Math.min(680,Math.max(380,Math.round(w*h/1800)));
  for(let i=0;i<count;i++){
   particles.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*1.45,vy:.35+Math.random()*1.9,size:2.5+Math.random()*4.1,color:palette[Math.floor(Math.random()*palette.length)],life:1,decay:.018+Math.random()*.009,rotation:Math.random()*6.28,spin:(Math.random()-.5)*.045,twinkle:Math.random()*6.28,stretch:.75+Math.random()*.6,phase:Math.random()*Math.PI*2});
  }
  if(!raf)raf=requestAnimationFrame(draw);
 }
 function draw(){
  const w=window.innerWidth,h=window.innerHeight;ctx.clearRect(0,0,w,h);
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){
   p.x+=p.vx+Math.sin(p.phase+p.twinkle*.025)*.22;p.y+=p.vy;p.vy+=.008;p.vx*=.997;p.rotation+=p.spin;p.twinkle+=.13;p.life-=p.decay;
   const alpha=Math.max(0,p.life)*(.88+.12*Math.sin(p.twinkle));
   ctx.globalAlpha=alpha;ctx.fillStyle=p.color;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.scale(p.stretch,1);
   ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*.82,0,0,Math.PI*2);ctx.fill();
   if(p.size>4&&Math.sin(p.twinkle)>0.96){ctx.globalAlpha=alpha*.45;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-p.size*.25,-p.size*.3,p.size*.18,0,Math.PI*2);ctx.fill();}
   ctx.restore();
  }
  ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(draw);else{raf=0;ctx.clearRect(0,0,w,h);}
 }
 b.addEventListener('click',celebrate);
})();