/* Svetlá aréna: vzhľad a animácie. Vypnutie: odstrániť <script src="arena.js"> z index.html */
addEventListener('load',()=>{
const css=document.createElement('style');
css.textContent=`
body{background:linear-gradient(180deg,#eaf7ff,#cfe8fb 50%,#eef9ff) fixed!important}
section>.wrap>h2,#prehlad h2{background:linear-gradient(100deg,#0a2158 30%,#1677d9 45%,#d7263d 55%,#0a2158 70%)!important;background-size:250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
section>.wrap>h3,section>.wrap>p,section>.wrap>.lead,section>.wrap>.note,#odpocet .wrap>div{color:#0a2158!important}
#odpocet strong{color:#d7263d!important}
.card{color:#f4f7ff;border-radius:20px!important;box-shadow:0 0 0 4px #fff,0 16px 34px #0a215840!important;transition:transform .25s}
.card:hover{transform:translateY(-6px)}
#all-players .card:hover{transform:translateY(-10px) rotate(-2deg) scale(1.03)}
#all-players .card::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#ffffff45 50%,transparent 60%);transform:translateX(-120%);animation:lesk 4s infinite;pointer-events:none}
@keyframes lesk{45%,100%{transform:translateX(120%)}}
#tables tbody tr{transition:background .2s,transform .2s}#tables tbody tr:hover{background:#ffffff1f;transform:translateX(5px)}
#tables tr.first td:first-child::after{content:" 👑"}
.hero{background:radial-gradient(ellipse at 50% 0,#fff,#bfe3ff)!important;border-bottom:10px solid #d7263d!important;box-shadow:0 6px 0 #1677d9!important}
.hero .rink g{stroke:#1677d9!important;opacity:.6}
.hero h1{background:linear-gradient(100deg,#0a2158 30%,#d7263d 45%,#1677d9 55%,#0a2158 70%)!important;background-size:250% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
.hero small,.hero .tag{color:#0a2158!important}
.hero .b2{color:#0a2158!important;border-color:#0a2158!important}
.hero .stats>div,.hero .cd{background:#0a2158!important;color:#fff;border-radius:14px;padding:10px}
.hero .ball{animation:skok 2.4s ease-in-out infinite}
@keyframes skok{50%{transform:translateY(-22px) rotate(160deg)}}
.hero .b1{animation:pulz 1.8s infinite}
@keyframes pulz{50%{transform:scale(1.07)}}
nav{background:#0a2158ee!important}
@media(max-width:760px){
#dock{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important;border-radius:24px;background:#fff!important;box-shadow:0 8px 26px #0a215855}
#dock a,#dock button{color:#0a2158!important}
#dock .on{background:#0a2158!important;color:#fff!important}
#dock .on span{animation:skok2 .8s ease-in-out infinite alternate;display:inline-block}
}
@keyframes skok2{to{transform:translateY(-5px)}}
#sneh{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}
#sneh i{position:absolute;top:-20px;font-style:normal;color:#5aaee8;animation:pad linear infinite}
@keyframes pad{to{transform:translate(40px,110vh) rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#sneh{display:none}.card::before,.hero .ball,.hero .b1,#dock span,section h2,.hero h1{animation:none!important}}`;
document.head.append(css);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const snow=document.createElement('div');snow.id='sneh';snow.setAttribute('aria-hidden','true');
for(let k=0;k<28;k++){const i=document.createElement('i');i.textContent='❄';i.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*14}px;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*18}s`;snow.append(i)}
document.body.append(snow);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(40px) scale(.95)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'})}),{threshold:.1});
document.querySelectorAll('.card,section>.wrap>h2').forEach(e=>io.observe(e));
});
