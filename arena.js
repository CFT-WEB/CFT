/* Neónová aréna: vzhľad, animácie, sneh. Vypnutie: odstrániť <script src="arena.js"> z index.html */
addEventListener('load',()=>{
const css=document.createElement('style');
css.textContent=`
:root,:root[data-theme]{--bg:#160a33!important;--band:#21104a!important;--surf:#2a1660!important;--tint:#3d2388!important;--line:#6b46c9!important;--muted:#cfc0f5!important;--orange:#3df5e0!important}
body{background:radial-gradient(ellipse 60% 45% at 10% 0,#ff2e9355,transparent 70%),radial-gradient(ellipse 60% 45% at 90% 0,#19d3ff55,transparent 70%),radial-gradient(ellipse at 50% 110%,#7b3cff66,transparent 60%),#160a33 fixed!important}
body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:repeating-linear-gradient(90deg,#ffffff07 0 2px,transparent 2px 70px),repeating-linear-gradient(0deg,#ffffff07 0 2px,transparent 2px 70px)}
.hero{background:radial-gradient(ellipse at 50% 120%,#7b3cff,transparent 65%),linear-gradient(160deg,#3b0f5e,#160a33 55%,#0b3a5c)!important;border-bottom:6px solid #3df5e0!important;box-shadow:0 0 30px #3df5e0aa!important}
.hero h1{text-shadow:none;filter:drop-shadow(0 0 18px #ff2e93aa)}
.hero .stats>div,.hero .cd{background:#ffffff14!important;border:1px solid #3df5e077;border-radius:16px;padding:10px;backdrop-filter:blur(8px)}
.hero .ball{animation:skok 2.4s ease-in-out infinite;filter:drop-shadow(0 0 24px #3df5e0)}
@keyframes skok{50%{transform:translateY(-22px) rotate(160deg)}}
.hero .b1{background:linear-gradient(90deg,#ff2e93,#ff8a3d)!important;color:#fff!important;border-color:transparent!important;animation:pulz 1.8s infinite}
@keyframes pulz{50%{transform:scale(1.07);box-shadow:0 0 28px #ff2e93}}
nav{background:#160a33dd!important;box-shadow:0 2px 0 #ff2e93,0 8px 30px #ff2e9355!important}
section>.wrap>h2{filter:drop-shadow(0 0 12px #19d3ff88)}
.card{border:2px solid transparent!important;border-radius:22px!important;background:linear-gradient(150deg,#35197a,#1d0f48) padding-box,linear-gradient(135deg,#3df5e0,#7b3cff 50%,#ff2e93) border-box!important;box-shadow:0 14px 34px #0008,0 0 24px #7b3cff55!important;transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-6px);box-shadow:0 20px 40px #000a,0 0 34px #3df5e088!important}
#all-players .card:hover{transform:translateY(-10px) rotate(-2deg) scale(1.03)}
#all-players .card::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#3df5e035 50%,transparent 60%);transform:translateX(-120%);animation:lesk 4s infinite;pointer-events:none}
@keyframes lesk{45%,100%{transform:translateX(120%)}}
#tables tbody tr{transition:background .2s,transform .2s}#tables tbody tr:hover{background:#ffffff1f;transform:translateX(5px)}
#tables tr.first td:first-child::after{content:" 👑"}
@media(max-width:760px){
#dock{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom,0px))!important;border-radius:24px;background:#21104aee!important;border:1px solid #3df5e0!important;box-shadow:0 0 24px #3df5e066}
#dock .on{background:linear-gradient(135deg,#7b3cff,#ff2e93)!important;color:#fff!important}
}
#sneh{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}
#sneh i{position:absolute;top:-20px;font-style:normal;color:#3df5e0;animation:pad linear infinite}
@keyframes pad{to{transform:translate(40px,110vh) rotate(360deg)}}
#sneh-btn{position:fixed;left:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:6;min-height:44px;padding:8px 14px;border-radius:99px;border:2px solid #3df5e0;background:#21104a;color:#fff;font:600 14px Barlow,sans-serif;cursor:pointer}
@media(prefers-reduced-motion:reduce){.card::before,.hero .ball,.hero .b1{animation:none!important}}
/* neón a lesk */
:root,:root[data-theme]{--ink:#e3d4ff!important}
.card{color:#e3d4ff}
#sheet a{color:#3df5e0!important}
section>.wrap>h2,#prehlad h2,.hero h1{background:linear-gradient(100deg,#3df5e0,#ffe14d 20%,#ff2e93 40%,#b36bff 60%,#19d3ff 80%,#3df5e0)!important;background-size:300% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;text-shadow:none!important;filter:drop-shadow(0 0 10px #ff2e93aa) drop-shadow(0 0 22px #19d3ff66);animation:duha 6s linear infinite!important}
@keyframes duha{to{background-position:-300% 0}}
.card h3{color:#3df5e0!important;text-shadow:0 0 8px #3df5e0,0 0 20px #3df5e088}
button,.b1,.b2,.b1btn,.b2btn{position:relative;overflow:hidden;border:2px solid #3df5e0!important;box-shadow:0 0 10px #3df5e0aa,inset 0 0 10px #3df5e044!important}
.b1,.b1btn{background:linear-gradient(90deg,#ff2e93,#7b3cff,#19d3ff)!important;color:#fff!important;text-shadow:0 1px 3px #000a}
.cta a:hover{background:#ff2e93!important;border-color:#ff2e93!important;color:#fff!important}
.b1::after,.b1btn::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,#ff9bd088 50%,transparent 65%);transform:translateX(-120%);animation:lesk 3s infinite;pointer-events:none}
input,select,textarea{border:2px solid #7b3cff!important;box-shadow:0 0 10px #7b3cff77!important}
table{box-shadow:0 0 18px #19d3ff55}th{color:#3df5e0!important;text-shadow:0 0 10px #3df5e0}
nav a:hover,#sheet a{text-shadow:0 0 10px #ff2e93}
#dock span{filter:drop-shadow(0 0 6px #3df5e0)}
#prehlad a{border:2px solid #b36bff!important;box-shadow:0 0 14px #b36bff88!important}
.card{animation:ziara 3s ease-in-out infinite alternate}
@keyframes ziara{from{filter:drop-shadow(0 0 2px #3df5e066)}to{filter:drop-shadow(0 0 12px #ff2e9377)}}
@media(prefers-reduced-motion:reduce){section>.wrap>h2,#prehlad h2,.hero h1{animation:none!important}.card,.b1::after,.b1btn::after{animation:none!important}}`;
document.head.append(css);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const snow=document.createElement('div');snow.id='sneh';snow.setAttribute('aria-hidden','true');
for(let k=0;k<28;k++){const i=document.createElement('i');i.textContent='❄';i.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*14}px;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*18}s`;snow.append(i)}
const btn=document.createElement('button');btn.id='sneh-btn';btn.type='button';
let on=!calm;try{const v=localStorage.getItem('cft_sneh');if(v)on=v==='1'}catch{}
const set=()=>{snow.hidden=!on;snow.style.display=on?'':'none';btn.textContent=on?'❄ Vypnúť sneh':'❄ Zapnúť sneh'};
btn.onclick=()=>{on=!on;try{localStorage.setItem('cft_sneh',on?'1':'0')}catch{}set()};
set();document.body.append(snow,btn);
if(calm)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(40px) scale(.95)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'})}),{threshold:.1});
document.querySelectorAll('.card,section>.wrap>h2').forEach(e=>io.observe(e));
});
