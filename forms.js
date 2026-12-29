const OPT=`<option value="Personal portfolio">Personal portfolio</option><option value="Business landing page">Business landing page</option><option value="Creator link hub">Creator link hub</option><option value="Other">Other</option>`;
const F={quote:['QuoteAPI','send','اطلب عرض سعر','Get a quote',['name','contact','projectType','budget','description']],
book:['BookingAPI','send','احجز مكالمة','Book a call',['name','contact','preferredDate','preferredTime','message']],
guestbook:['GuestbookAPI','create','سجل الزوار','Guestbook',['name','message','mood']]};
const N={name:['الاسم','Name'],contact:['واتساب أو إيميل','WhatsApp or email'],projectType:['نوع المشروع','Project type'],budget:['الميزانية','Budget'],description:['التفاصيل','Details'],preferredDate:['اليوم','Date'],preferredTime:['الوقت','Time'],message:['الرسالة','Message'],mood:['إيموجي','Emoji']};
(()=>{const main=document.querySelector('main'),i=lang=='ar'?0:1,w=(a,b)=>i?b:a;
if(TPL){main.innerHTML=TPL;return}
const f=F[document.body.dataset.page];if(!f)return;
const field=k=>`<label>${N[k][i]}${k=='projectType'?`<select name="${k}">${OPT}</select>`:/description|message/.test(k)?`<textarea name="${k}" rows="4" required></textarea>`:`<input name="${k}" ${/budget|mood/.test(k)?'':'required'}>`}</label>`;
main.innerHTML=`<h2>${f[2+i]}</h2><form class="tile">${f[4].map(field).join('')}<button class="btn main">${w('ابعت','Send')}</button><p role="status"></p></form><div class="grid" id="gb"></div>`;
const form=main.querySelector('form'),st=form.querySelector('[role=status]'),btn=form.querySelector('button');
const gb=async()=>{if(f[1]!='create')return;const box=document.getElementById('gb');try{const r=await TojiAPI.GuestbookAPI.getPublic(100);box.innerHTML=list(r.data,m=>`<article class="tile"><h3>${e(m.mood)} ${e(m.name)}</h3><p>${e(m.message)}</p></article>`)}catch{box.textContent=w('ماحملش.','Could not load.')}};
form.onsubmit=async ev=>{ev.preventDefault();btn.disabled=true;try{await TojiAPI[f[0]][f[1]](Object.fromEntries(new FormData(form)));form.reset();st.textContent=w('اتبعت.','Sent.');gb()}catch(x){st.textContent=w('ماتبعتش. ','Not sent. ')+(x.message||'')}btn.disabled=false};gb()})();
