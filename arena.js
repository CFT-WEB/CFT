/* Modrý vzhľad a veľký odpočet (neón je v histórii Gitu) */
addEventListener('load',()=>{
const s=document.createElement('style');
s.textContent=`
body::after{display:none!important}
section>.wrap>h2,#hokej>.wrap>h2,.hero h1{background:linear-gradient(100deg,#fff,#8fc2ff)!important;-webkit-background-clip:text!important;background-clip:text!important;animation:none!important}
section>.wrap>h2::after{background:#4d9bff!important;box-shadow:none!important}
.hero .cd{display:grid!important;width:100%;max-width:680px;margin-inline:auto;background:#0b2a6b!important;border:2px solid #4d9bff!important;box-shadow:0 14px 34px #0007}
.hero .cd div{min-width:0;font-size:clamp(14px,3vw,20px)!important;color:#cfe2ff!important}
.hero .cd b{font-size:clamp(48px,13vw,104px)!important;line-height:1;color:#fff!important;text-shadow:none!important}
#odpocet strong{font-size:clamp(40px,10vw,80px)!important;color:#fff!important}
.hero .wrap>*{min-width:0;max-width:100%;box-sizing:border-box}
.hero .cd{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:760px){.hero h1{font-size:12vw!important}.hero .cd b{font-size:12vw!important}}`;
document.head.append(s);
});
