/* data: products, tiers, helpers */
const IM=[
 "assets/products/submariner-date-126610ln.webp",
 "assets/products/speedmaster-professional-moonwatch.webp",
 "assets/products/carrera-automatic.webp",
 "assets/products/prospex-diver-s-200m.webp",
 "assets/products/ga-2100-1a1.webp",
 "assets/products/prx-powermatic-80.webp",
 "assets/products/santos-de-cartier-automatic.webp",
 "assets/products/khaki-field-mechanical.webp",
 "assets/products/eco-drive-diver-s-200m.webp",
 "assets/products/conquest-automatic.webp",
 "assets/products/presage-automatic.webp",
 "assets/products/classic-petite.webp"
];
const W=[
{b:"Rolex",n:"Submariner Date 126610LN",p:14200,t:"lux",s:["۴۱ میلی‌متر","اتوماتیک","۳۰۰ متر"]},
{b:"Omega",n:"Speedmaster Professional Moonwatch",p:6800,t:"lux",s:["۴۲ میلی‌متر","کوک دستی","کرونوگراف"]},
{b:"Cartier",n:"Santos de Cartier Automatic",p:7800,t:"lux",s:["بدنه مربع","اتوماتیک","استیل"]},
{b:"TAG Heuer",n:"Carrera Automatic",p:3400,t:"mid",s:["۴۰ میلی‌متر","اتوماتیک","صفحه آبی"]},
{b:"Longines",n:"Conquest Automatic",p:1750,t:"mid",s:["۴۱ میلی‌متر","اتوماتیک","۳۰ متر"]},
{b:"Seiko",n:"Prospex Diver's 200m",p:1150,t:"mid",s:["۴۰ میلی‌متر","اتوماتیک","۲۰۰ متر"]},
{b:"Tissot",n:"PRX Powermatic 80",p:775,t:"mid",s:["۴۰ میلی‌متر","اتوماتیک","ذخیره ۸۰ ساعته"]},
{b:"Seiko",n:"Presage Automatic",p:480,t:"entry",s:["۴۰ میلی‌متر","اتوماتیک","بند چرم"]},
{b:"Hamilton",n:"Khaki Field Mechanical",p:575,t:"entry",s:["۳۸ میلی‌متر","کوک دستی","نایلون"]},
{b:"Citizen",n:"Eco-Drive Diver's 200m",p:380,t:"entry",s:["۴۴ میلی‌متر","نور خورشیدی","۲۰۰ متر"]},
{b:"Daniel Wellington",n:"Classic Petite",p:190,t:"entry",s:["۳۲ میلی‌متر","کوارتز","بند چرم"]},
{b:"Casio G-Shock",n:"GA-2100-1A1",p:110,t:"entry",s:["۴۵ میلی‌متر","کوارتز","۲۰۰ متر"]}
];
const imgIdx={"Submariner Date 126610LN":0,"Speedmaster Professional Moonwatch":1,"Carrera Automatic":2,"Prospex Diver's 200m":3,"GA-2100-1A1":4,"PRX Powermatic 80":5,"Santos de Cartier Automatic":6,"Khaki Field Mechanical":7,"Eco-Drive Diver's 200m":8,"Conquest Automatic":9,"Presage Automatic":10,"Classic Petite":11};
W.forEach((w,i)=>{w.id=i;w.img=IM[imgIdx[w.n]]});
const fa=n=>n.toLocaleString('fa-IR'),usd=n=>'$'+n.toLocaleString('en-US');
const T=[{k:"lux",id:"lux",h:"لوکس و سرمایه‌ای",r:"$6,800 – $14,200"},
{k:"mid",id:"mid",h:"میان‌رده سوئیسی و ژاپنی",r:"$775 – $3,400"},
{k:"entry",id:"entry",h:"روزمره و اقتصادی",r:"$110 – $575"}];
