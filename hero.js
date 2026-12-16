/* hero: photographic exploded watch assembles on scroll */
const sc=document.getElementById('scene'),bt=document.getElementById('beat'),all=document.getElementById('all');
const G=k=>document.getElementById('p_'+k);
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,fa2=n=>n.toLocaleString('fa-IR'),cl=t=>Math.min(1,Math.max(0,t));
const P=[
{k:'brT',n:'بند بالا',s:0,e:.22,dx:-5,dy:323},
{k:'bezel',n:'بزل الماس‌نشان',s:.1,e:.32,dx:0,dy:280,sx:1,sy:1.137,cx:356.5,cy:352.5},
{k:'dial',n:'صفحه و عقربه‌ها',s:.22,e:.44,dx:0,dy:37},
{k:'mov',n:'موومنت',s:.34,e:.54,dx:0,dy:-185},{k:'stem',n:'',s:.34,e:.54,dx:-82,dy:-185,fade:1},
{k:'case',n:'بدنه',s:.44,e:.64,dx:0,dy:-345},
{k:'cry',n:'شیشه یاقوت',s:.54,e:.72,dx:4,dy:-585,fo:1},
{k:'brB',n:'بند پایین',s:.62,e:.82,dx:1,dy:-525}
].map(o=>({...o,el:G(o.k)}));
const byK={};P.forEach(o=>byK[o.k]=o);
let lastBeat='';
function tick(){const r=sc.getBoundingClientRect(),h=sc.offsetHeight-innerHeight,p=cl(-r.top/h);
 let started=0,act=null,done=0;
 P.forEach(o=>{const e=ease(cl((p-o.s)/(o.e-o.s))),f=1-e;o.t=e;
  let tr=`translate(${(o.dx*e).toFixed(1)} ${(o.dy*e).toFixed(1)})`;
  if(o.sx){const sx=1+(o.sx-1)*e,sy=1+(o.sy-1)*e;tr=`translate(${(o.dx*e).toFixed(1)} ${(o.dy*e).toFixed(1)}) translate(${o.cx} ${o.cy}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-o.cx} ${-o.cy})`}
  o.el.setAttribute('transform',tr);
  if(o.fade)o.el.style.opacity=1-cl((e-.75)/.25);if(o.fo)o.el.style.opacity=1-cl((e-.5)/.45);
  if(p>o.s&&o.n){started++;act=o}});
 document.getElementById('glass').style.opacity=cl((byK.cry.t-.5)/.45);
 const u=ease(cl((p-.84)/.14)),S=1+.85*u,cx=360,cy=667,mx=cx+(567-cx)*u,my=cy+(768-cy)*u;
 all.setAttribute('transform',`translate(${mx.toFixed(1)} ${my.toFixed(1)}) scale(${S.toFixed(3)}) translate(${-cx} ${-cy})`);
 const msg=p<.01?'اسکرول کنید تا ساعت قطعه‌قطعه سوار شود ↓':p>.97?'<b>ساعت کامل شد.</b> مجموعه را ببینید ↓':`<b>${fa2(started)} از ۷</b> · ${act.n}`;if(msg!==lastBeat)bt.innerHTML=lastBeat=msg}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
const hin=document.getElementById('hin'),mn2=document.getElementById('mn2'),secin=document.getElementById('secin'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function clock(){const d=new Date(),s=d.getSeconds()+(rm?0:d.getMilliseconds()/1000),m=d.getMinutes()+s/60,h=(d.getHours()%12)+m/60;
 hin.setAttribute('transform',`rotate(${(h*30).toFixed(2)})`);mn2.setAttribute('transform',`rotate(${(m*6).toFixed(2)})`);secin.setAttribute('transform',`rotate(${(s*6).toFixed(2)})`);
 rm?setTimeout(clock,1000):requestAnimationFrame(clock)}
clock();
