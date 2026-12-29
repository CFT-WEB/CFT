addEventListener('load',()=>{
const css=document.createElement('style');
css.textContent='#odpocet{text-align:center;padding:18px 0 0}#odpocet strong{display:block;font-size:clamp(32px,9vw,60px);line-height:1.1;color:var(--orange);font-variant-numeric:tabular-nums}#totop{position:fixed;right:14px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:48px;height:48px;border-radius:50%;border:2px solid var(--orange);background:var(--surf);color:var(--ink);font-size:24px;z-index:6;cursor:pointer}#totop[hidden]{display:none}';
document.head.append(css);
const box=document.createElement('div');box.id='odpocet';
box.innerHTML='<div class="wrap"><div></div><strong></strong><button type="button" class="b1btn">📤 Poslať kamarátom</button></div>';
document.querySelector('.hero').after(box);
const label=box.querySelector('.wrap div'),time=box.querySelector('strong'),share=box.querySelector('button');
const start=new Date('2026-12-31T10:30:00+01:00').getTime();
function tick(){
  const s=Math.floor((start-Date.now())/1000);
  if(s<=0){label.textContent='Turnaj CFT';time.textContent=s>-43200?'Hrá sa!':'Ďakujeme za účasť';return}
  const p=n=>String(n).padStart(2,'0');
  label.textContent='Do začiatku turnaja zostáva';
  time.textContent=Math.floor(s/86400)+' d '+p(Math.floor(s%86400/3600))+' h '+p(Math.floor(s%3600/60))+' min '+p(s%60)+' s';
}
tick();setInterval(tick,1000);
share.onclick=async()=>{
  const url=location.origin+location.pathname;
  try{
    if(navigator.share)await navigator.share({title:'CFT florbalový turnaj',url});
    else{await navigator.clipboard.writeText(url);share.textContent='Odkaz skopírovaný'}
  }catch(e){}
};
const up=document.createElement('button');up.id='totop';up.type='button';up.textContent='↑';up.setAttribute('aria-label','Späť hore');up.hidden=true;
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
document.body.append(up);
addEventListener('scroll',()=>up.hidden=scrollY<600,{passive:true});
});
