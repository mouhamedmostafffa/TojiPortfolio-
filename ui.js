(()=>{const b=document.body,n=document.createElement('nav');n.className='ux-nav';
const P=[['index','الرئيسية','Home'],['index.html#work','الأعمال','Work'],['pricing','الأسعار','Pricing'],['blog','المدونة','Blog'],['messages','الرسايل','Messages'],['book','احجز','Book']];
const draw=()=>{const en=document.documentElement.lang==='en',here=(location.pathname.split('/').pop()||'index').replace('.html','')+location.hash;
n.innerHTML=P.map(([u,a,e])=>`<a href="${u.includes('.')?u:u+'.html'}"${here===u.replace('.html','')?' aria-current="page"':''}>${en?e:a}</a>`).join('');
if(document.querySelector('.floating-dock')){const t=document.createElement('button');t.type='button';t.textContent=en?'Tools':'أدوات';t.onclick=()=>b.classList.toggle('tools');n.append(t)}};
draw();b.append(n);b.classList.add('has-ux');addEventListener('hashchange',draw);new MutationObserver(draw).observe(document.documentElement,{attributeFilter:['lang']})})();
