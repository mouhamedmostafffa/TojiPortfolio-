const C=TOJI_CONTENT,G=TOJI_CONFIG,R=document.documentElement;
const TPL=document.querySelector('template')?.innerHTML||'';
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('lang','ar'),mode=get('mode','dark'),color=get('color','#8a2b40');
const t=v=>v&&typeof v=='object'?v[lang]||v.en||'':v||'';
const e=v=>String(t(v)).replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
const wa=m=>`https://wa.me/${G.phone}${m?'?text='+encodeURIComponent(m):''}`;
const list=(a,f)=>(a||[]).map(f).join('');
const P0=document.body.dataset.page?'index.html':'';
function draw(){const ar=lang=='ar',w=(a,b)=>ar?a:b,M=C.marketing,S=M.services,P=M.pricing,F=M.faq;
R.lang=lang;R.dir=ar?'rtl':'ltr';R.dataset.mode=mode;R.style.setProperty('--a',color);
document.body.innerHTML=`<header class="top"><b>${e(G.nickname)}</b><span class="nav-actions"></span><button id="l" aria-label="language">${w('EN','ع')}</button><button id="m" aria-label="theme">◐</button></header>
<main><section class="hero" id="home"><div class="tile"><p>${e(G.name)}</p><h1>${e(G.nickname)}</h1><p>${e(G.status)}</p>
<div class="btns">${list((C.ctaButtons||[]).filter(b=>b.enabled!==false),(b,i)=>`<a class="btn ${i?'':'main'}" href="${e(b.url||wa(t(b.message)))}">${e(b.label)}</a>`)}</div></div><img src="${e(G.image)}" alt="${e(G.name)}"></section>
<section id="work"><h2>${w('الأعمال','Work')}</h2>${list(C.workCards,c=>`<article class="tile row">${/\.(webp|png|jpe?g|svg)$/i.test(c.banner)?`<img src="${e(c.banner)}" alt="">`:''}<div><h3>${e(c.title)}</h3><p>${e(c.copy)}</p><span class="tags">${list(c.tags,x=>e(x)+' ')}</span></div></article>`)}</section>
<section id="price"><h2>${e(P?.title)}</h2><div class="grid">${list(P?.items,p=>`<article class="tile"><h3>${e(p.name)}</h3><div class="price">${e(p.price)}</div><ul>${list(p.features,x=>`<li>${e(x)}</li>`)}</ul><div class="btns"><a class="btn" href="${wa(t(p.name))}">${w('اطلبها','Order')}</a></div></article>`)}</div></section>
<section id="services"><h2>${e(S?.title)}</h2><div class="tile">${list(S?.items,s=>`<details><summary>${e(s.title)}</summary><p>${e(s.copy)}</p></details>`)}</div></section>
${F?`<section id="faq"><h2>${e(F.title)}</h2><div class="tile">${list(F.items,q=>`<details><summary>${e(q.q||q.question||q.title)}</summary><p>${e(q.a||q.answer||q.copy)}</p></details>`)}</div></section>`:''}
<section id="contact"><h2>${w('كلمني','Contact')}</h2><div class="tile"><div class="btns">${list([['quote','اطلب عرض سعر','Get a quote'],['book','احجز مكالمة','Book a call'],['guestbook','سجل الزوار','Guestbook'],['messages','الرسايل','Messages']],([u,a,b])=>`<a class="btn main" href="${u}.html">${w(a,b)}</a>`)}</div><div class="btns">${list(C.quickMessages,q=>`<a class="btn" href="${wa(t(q.message))}">${e(q.label)}</a>`)}</div>
<div class="btns">${list(Object.entries(G.socials||{}),([k,u])=>`<a class="btn" href="${e(u)}">${e(k)}</a>`)}</div>
<div class="btns">${list(['#8a2b40','#1f5f8b','#1d6b4f','#8a4b16','#5b3a8e'],c=>`<button class="dot" style="--c:${c}" data-c="${c}" aria-label="${c}"></button>`)}</div></div></section></main>
<nav class="tabs">${list([['home','الرئيسية','Home'],['work','الأعمال','Work'],['pricing.html','الأسعار','Pricing'],['blog.html','المدونة','Blog'],['contact','كلمني','Contact']],([id,a,b],i)=>`<a href="${id.includes('.')?id:P0+'#'+id}" class="${(document.body.dataset.page?id.startsWith(document.body.dataset.page):!i)?'on':''}">${w(a,b)}</a>`)}</nav>`;
l.onclick=()=>{put('lang',ar?'en':'ar');location.reload()};m.onclick=()=>{put('mode',mode=mode=='dark'?'light':'dark');R.dataset.mode=mode};
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{put('color',color=b.dataset.c);R.style.setProperty('--a',color)});}
draw();
addEventListener('scroll',()=>{if(P0)return;let id='home';document.querySelectorAll('#home,#work,#contact').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight/2)id=s.id});document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.hash=='#'+id))},{passive:true});
