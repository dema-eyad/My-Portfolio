const root=document.documentElement;
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}
document.getElementById('theme').onclick=()=>{
  const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;
  try{localStorage.setItem('theme',t)}catch{}
};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.cr').forEach(el=>io.observe(el));
document.getElementById('top').onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
