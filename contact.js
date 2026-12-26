// Paste your Formspree URL here, e.g. 'https://formspree.io/f/xxxxxxx'
const FORM_ENDPOINT='https://formspree.io/f/xkjbkqpd';
(()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.cr').forEach(el=>io.observe(el));
document.getElementById('top').onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const form=document.getElementById('cform'),status=form.querySelector('.status'),btn=form.querySelector('.send');
const rules={
  name:v=>v.length<2&&'Please enter your full name.',
  email:v=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)&&'Please enter a valid email address.',
  subject:v=>v.length<3&&'Subject needs at least 3 characters.',
  message:v=>v.length<10&&'Message needs at least 10 characters.'
};
const check=el=>{const m=rules[el.name](el.value.trim())||'';el.setAttribute('aria-invalid',!!m);document.getElementById(el.id+'-e').textContent=m;return !m};
const fields=Object.keys(rules).map(n=>document.getElementById(n));
fields.forEach(el=>el.addEventListener('input',()=>el.getAttribute('aria-invalid')==='true'&&check(el)));
form.addEventListener('submit',async e=>{
  e.preventDefault();status.textContent='';
  const bad=fields.filter(el=>!check(el));
  if(bad.length){bad[0].focus();return}
  if(!FORM_ENDPOINT){
    const [n,m,s,t]=fields.map(el=>encodeURIComponent(el.value.trim()));
    status.innerHTML='Online sending isn’t set up yet, so nothing was sent. <a>Send it from your email app</a>.';
    status.querySelector('a').href=`mailto:demaeyad098@gmail.com?subject=${s}&body=${t}%0A%0A${n} (${m})`;
    return;
  }
  btn.disabled=true;status.textContent='Sending…';
  try{
    const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
    if(!r.ok)throw 0;
    form.reset();status.textContent='Your message was sent. Thank you!';
  }catch{status.textContent='Sending failed. Please try again or email me directly.'}
  btn.disabled=false;
});
})();
