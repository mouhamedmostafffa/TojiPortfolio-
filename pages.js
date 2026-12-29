const cache={},base=draw,page=document.body.dataset.page||'home';
const load=(k,f)=>cache[k]??=f().then(r=>r.data).catch(x=>{delete cache[k];throw x});
const date=d=>d?new Date(d).toLocaleDateString(lang=='ar'?'ar-EG':'en-GB',{dateStyle:'medium'}):'';
const img=u=>/^(https?:|data:image|assets\/)/.test(u||'')?`<img src="${e(u)}" alt="" onerror="this.remove()">`:'';
const packs=a=>list(a,p=>`<article class="tile ${p.highlighted?'hot':''}"><h3>${e(p.name)}</h3><div class="price">${e(p.price)} <small>${e(p.period)}</small></div><p>${e(p.description)}</p><ul>${list(p.features,x=>`<li>${e(x)}</li>`)}</ul><div class="btns"><a class="btn main" href="${wa(t(p.name))}">${e(p.ctaText)||(lang=='ar'?'اطلبها':'Order')}</a></div></article>`);
async function render(){const ar=lang=='ar',w=(a,b)=>ar?a:b,main=document.querySelector('main'),api=()=>window.TojiAPI;
if(page=='home'){try{const a=await load('price',()=>api().PricingAPI.getPublic());if(a?.length)document.querySelector('#price .grid').innerHTML=packs(a)}catch{}return}
if(!["pricing","blog","post"].includes(page))return;const head={pricing:w('الأسعار','Pricing'),blog:w('المدونة','Blog'),post:''}[page];
const show=h=>main.innerHTML=(head?`<h2>${head}</h2>`:'')+h;
show(`<p role="status">${w('بيحمّل…','Loading…')}</p>`);
try{
if(page=='pricing'){const a=await load('price',()=>api().PricingAPI.getPublic());show(a?.length?`<div class="grid">${packs(a)}</div>`:`<p>${w('مفيش باقات لسه.','No packages yet.')}</p>`)}
if(page=='blog'){const a=await load('blog',()=>api().BlogAPI.getPublic());show(a?.length?`<div class="posts">${list(a,p=>`<a class="tile" href="blog-post.html?slug=${encodeURIComponent(p.slug)}">${img(p.coverImage)}<span class="tags">${date(p.createdAt)}</span><h3>${e(p.title)}</h3><p>${e(p.excerpt)}</p></a>`)}</div>`:`<p>${w('مفيش بوستات لسه.','No posts yet.')}</p>`)}
if(page=='post'){const s=new URLSearchParams(location.search).get('slug'),p=await load('post',()=>api().BlogAPI.getBySlug(s));
show(`<article class="tile read"><a class="tags" href="blog.html">${w('المدونة','Blog')}</a><h1>${e(p.title)}</h1><span class="tags">${date(p.createdAt)} ${list(p.tags,x=>e(x)+' ')}</span>${img(p.coverImage)}${list(String(t(p.content)).split(/\n+/),x=>`<p>${e(x)}</p>`)}</article>`)}
}catch{show(`<div class="tile"><p>${w('ماحملش.','Could not load.')}</p><button class="btn" onclick="draw()">${w('حاول تاني','Retry')}</button></div>`)}}
draw=()=>{base();render()};draw();
