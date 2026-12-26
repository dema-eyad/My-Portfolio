(()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('#projects .rv').forEach(el=>io.observe(el));
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
document.querySelectorAll('.pj').forEach(c=>{
  c.addEventListener('pointermove',e=>{
    const r=c.getBoundingClientRect();
    c.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*4+'px');
    c.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*3+'px');
  });
  c.addEventListener('pointerleave',()=>{c.style.removeProperty('--px');c.style.removeProperty('--py')});
});
})();
