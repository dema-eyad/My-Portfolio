const root=document.documentElement,intro=document.getElementById('intro'),title=intro.querySelector('h2');
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}
document.getElementById('theme').onclick=()=>{
  const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;
  try{localStorage.setItem('theme',t)}catch{}
};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let n=0;
title.dataset.text.split(' ').forEach((word,i)=>{
  if(i)title.append(' ');
  const w=document.createElement('span');w.style.cssText='display:inline-block;white-space:nowrap;opacity:1;animation:none';
  for(const c of word){const s=document.createElement('span');s.textContent=c;s.style.setProperty('--n',n++);w.append(s)}
  title.append(w);
});
const show=()=>{intro.classList.add('gone');document.body.classList.add('ready')};
if(reduce||location.hash.length>1)show();else{setTimeout(()=>intro.classList.add('fade'),2600);setTimeout(show,3400)}
if(!reduce&&matchMedia('(pointer:fine)').matches){
  const f=document.querySelector('.float');
  addEventListener('pointermove',e=>{
    f.style.setProperty('--x',(e.clientX/innerWidth-.5)*14+'px');
    f.style.setProperty('--y',(e.clientY/innerHeight-.5)*10+'px');
  });
}
