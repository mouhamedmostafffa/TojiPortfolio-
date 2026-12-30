(()=>{try{if(!localStorage.getItem('toji_burgundy')){localStorage.setItem('toji_theme_preset','burgundy');localStorage.setItem('toji_accent','burgundy');localStorage.setItem('toji_burgundy','1')}}catch{}
addEventListener('DOMContentLoaded',()=>{try{if(localStorage.getItem('toji_theme_preset')==='burgundy')document.body.classList.add('preset-burgundy')}catch{}})})();
addEventListener('load',()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bg=document.createElement('div');bg.className='fx-bg';bg.innerHTML='<i></i><i></i>';const bar=document.createElement('div');bar.className='fx-bar';document.body.append(bg,bar);
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`},{passive:true});
const CARDS='.bento-item,.project-card,.glass-panel,.links-grid>*,.songs-grid>*,.projects-grid>*';
addEventListener('pointermove',e=>{const c=e.target.closest?.(CARDS);if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')},{passive:true});
if(calm)return;
const io=new IntersectionObserver(es=>es.filter(x=>x.isIntersecting).forEach((x,i)=>{io.unobserve(x.target);x.target.animate([{opacity:0,transform:'translateY(46px) scale(.96)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'none'}],{duration:800,delay:i*110,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}),{threshold:.08});
const seen=new WeakSet(),scan=()=>document.querySelectorAll('.section-heading,.hero-content,'+CARDS+',.contact-form,.guestbook-form').forEach(el=>{if(!seen.has(el)&&!el.matches('.modern-nav,.floating-dock,.pages-menu')){seen.add(el);io.observe(el)}});
scan();let t;new MutationObserver(()=>{t||=setTimeout(()=>{t=0;scan()},400)}).observe(document.body,{childList:true,subtree:true})});
