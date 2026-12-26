(()=>{
const s=document.getElementById('about'),more=s.querySelector('.more');
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){s.classList.add('in');o.disconnect()}},{threshold:.25}).observe(s);
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
s.addEventListener('pointermove',e=>{
  const r=s.getBoundingClientRect();
  s.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*14+'px');
  s.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*10+'px');
});
more.addEventListener('pointermove',e=>{
  const r=more.getBoundingClientRect();
  more.style.translate=`${(e.clientX-r.left-r.width/2)*.12}px ${(e.clientY-r.top-r.height/2)*.25}px`;
});
more.addEventListener('pointerleave',()=>more.style.translate='');
})();
