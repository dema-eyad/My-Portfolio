(()=>{
const s=document.getElementById('skills');
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){s.classList.add('on');o.disconnect()}},{threshold:.3}).observe(s);
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
s.addEventListener('pointermove',e=>{
  const r=s.getBoundingClientRect();
  s.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*10+'px');
  s.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*7+'px');
});
})();
