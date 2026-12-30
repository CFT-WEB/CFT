/* Modrý vzhľad a veľký odpočet (neón je v histórii Gitu) */
addEventListener('load',()=>{
const s=document.createElement('style');
s.textContent=`
body::after{display:none!important}
section>.wrap>h2,#hokej>.wrap>h2,.hero h1{background:linear-gradient(100deg,#fff,#8fc2ff)!important;-webkit-background-clip:text!important;background-clip:text!important;animation:none!important}
section>.wrap>h2::after{background:#4d9bff!important;box-shadow:none!important}
.hero .cd{display:grid!important;width:100%;max-width:680px;margin-inline:auto;background:#0b2a6b!important;border:2px solid #4d9bff!important;box-shadow:0 14px 34px #0007}
.hero .cd div{min-width:0;font-size:clamp(14px,3vw,20px)!important;color:#cfe2ff!important}
.hero .cd b{font-size:clamp(48px,6.5vw,92px)!important;line-height:1;color:#fff!important;text-shadow:none!important}
#odpocet strong{font-size:clamp(40px,10vw,80px)!important;color:#fff!important}
@media(max-width:760px){.hero .wrap>*:not(.ball){min-width:0;max-width:100%;box-sizing:border-box}.hero #ball{max-width:220px}}
.hero .cd{grid-template-columns:repeat(4,minmax(0,1fr))}
.hero .cd{animation:ramik 2s ease-in-out infinite alternate}
@keyframes ramik{from{box-shadow:0 0 12px #4d9bff66,0 14px 34px #0007}to{box-shadow:0 0 44px #4d9bff,inset 0 0 26px #4d9bff77}}
.hero .cd b{text-shadow:0 0 18px #7fc0ff!important}
#ball{animation:kyv 3.2s ease-in-out infinite}
@keyframes kyv{0%,100%{transform:rotate(-16deg) translate(-14px,0)}25%{transform:rotate(0) translate(0,-16px)}50%{transform:rotate(16deg) translate(14px,0)}75%{transform:rotate(0) translate(0,-16px)}}
#zivo #l-clock{font-size:clamp(72px,19vw,150px)!important}
#l-next{margin:8px 0 14px}#l-next small{display:block;color:#cfe2ff;font-size:16px}#l-next strong{display:block;font-size:clamp(24px,6vw,40px);line-height:1.25}#l-next p{margin:10px 0 0;color:#cfe2ff}
@media(prefers-reduced-motion:reduce){#ball,.hero .cd{animation:none}}
.spark{display:none!important}
@media(min-width:761px){.hero h1{font-size:clamp(56px,7vw,100px)!important}.hero .wrap{grid-template-columns:minmax(0,1.5fr) minmax(280px,1fr)!important}.hero .wrap>*:not(.ball){min-width:0}}
@media(max-width:760px){.hero h1{font-size:12vw!important}.hero .cd{grid-template-columns:repeat(2,minmax(0,1fr))}.hero .cd b{font-size:23vw!important}}`;
document.head.append(s);
/* bez snehu, ohňostroj ostáva */
const sky=document.getElementById('sky');if(sky)sky.getContext('2d').arc=()=>{};
/* číslica v odpočte pri zmene poskočí */
const cd=document.getElementById('cd-main'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let old=[];
if(cd&&!calm)new MutationObserver(()=>{cd.querySelectorAll('b').forEach((b,i)=>{if(old[i]!==b.textContent){old[i]=b.textContent;b.animate([{transform:'scale(1.3)',color:'#8fd0ff'},{transform:'none'}],{duration:450,easing:'ease-out'})}})}).observe(cd,{subtree:true,childList:true,characterData:true});
/* Naživo: keď sa nehrá, ukáže ďalší zápas */
const clock=document.getElementById('l-clock');
if(clock){const box=document.createElement('div');box.id='l-next';clock.before(box);let last='';
const draw=()=>{const live=document.getElementById('l-top').innerHTML!=='';box.hidden=live;if(live)return;
const rest=getAllMatches().filter(m=>!matchResults[m.key]?.completed),[a,b]=rest;
const e=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const h=a?`<small>Ďalší zápas · ${e(a.group)} · ${e(a.time)}</small><strong>${e(a.a)} vs ${e(a.b)}</strong>${b?`<p>Potom: ${e(b.a)} vs ${e(b.b)} (${e(b.time)})</p>`:''}`:'<small>Všetky vypísané zápasy sú odohrané.</small>';
if(h!==last){last=h;box.innerHTML=h}};
draw();setInterval(draw,1000)}
});
