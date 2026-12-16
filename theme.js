(()=>{
 const root=document.documentElement;
 const btn=document.getElementById('themeToggle');
 const saved=localStorage.getItem('zamansanj-theme');
 const apply=theme=>{root.dataset.theme=theme;const light=theme==='light';btn.innerHTML=light?'🌙 <span>تاریک</span>':'☀️ <span>روشن</span>';btn.setAttribute('aria-label',light?'فعال‌کردن حالت تاریک':'فعال‌کردن حالت روشن');btn.title=light?'حالت تاریک':'حالت روشن'};
 apply(saved==='light'?'light':'dark');
 btn.addEventListener('click',()=>{const next=root.dataset.theme==='light'?'dark':'light';apply(next);localStorage.setItem('zamansanj-theme',next)});
})();
