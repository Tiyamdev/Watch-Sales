/* shop: render tiers + cart */
const M=document.getElementById('main');
M.innerHTML=T.map(t=>`<section class="tier" id="${t.id}"><aside><h2>${t.h}</h2><div class="rng">${t.r}</div></aside><div class="list">${W.filter(w=>w.t===t.k).sort((a,b)=>b.p-a.p).map(w=>`<article class="item"><div class="pic"><img src="${w.img}" alt="${w.b} ${w.n}" loading="lazy" decoding="async"></div><div><div class="brand">${w.b}</div><h3>${w.n}</h3><div class="spec">${w.s.map(x=>`<span>${x}</span>`).join('')}</div><div class="buy"><div class="price">${usd(w.p)}<small>قیمت بازار</small></div><button class="add" data-id="${w.id}">افزودن به سبد</button></div></div></article>`).join('')}</div></section>`).join('');
/* cart */
const cart={};const dr=document.getElementById('dr');
const setD=o=>{dr.classList.toggle('open',o);dr.inert=!o};setD(false);
addEventListener('keydown',e=>{if(e.key==='Escape')setD(false)});
const sync=()=>{const ids=Object.keys(cart);document.getElementById('cn').textContent=fa(ids.reduce((a,i)=>a+cart[i],0));
 document.getElementById('rows').innerHTML=ids.length?ids.map(i=>{const w=W[i];return `<div class="row"><img src="${w.img}" alt=""><div>${w.b} ${w.n}<div class="p">${usd(w.p)} × ${cart[i]}</div></div><button data-rm="${i}" aria-label="حذف">×</button></div>`}).join(''):'<div class="empty">سبد خالی است. از مجموعه یک ساعت انتخاب کنید.</div>';
 document.getElementById('tt').textContent=usd(ids.reduce((a,i)=>a+W[i].p*cart[i],0))};
document.addEventListener('click',e=>{const a=e.target.closest('[data-id]'),r=e.target.closest('[data-rm]');
 if(a){cart[a.dataset.id]=(cart[a.dataset.id]||0)+1;sync();setD(true)}
 if(r){delete cart[r.dataset.rm];sync()}});
document.getElementById('cb').onclick=()=>setD(true);
document.getElementById('cx').onclick=()=>setD(false);
document.getElementById('co').onclick=()=>{document.getElementById('rows').innerHTML='<div class="empty">سفارش شما ثبت شد (نمایشی). همکاران ما برای تأیید قیمت و پرداخت تماس می‌گیرند.</div>';Object.keys(cart).forEach(k=>delete cart[k]);document.getElementById('cn').textContent=fa(0);document.getElementById('tt').textContent='$0'};
sync();
