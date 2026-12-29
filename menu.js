addEventListener('load',()=>{
const IC={timy:'👥',hraci:'🏑',pravidla:'📜',zapasy:'📅',tabulka:'📊',statistiky:'📈',pickem:'🎯',pickem2:'🏆',playoff:'🥇',sutaze:'🎁',zivo:'🔴',hlasovanie:'🗳️',simulacia:'🎲',hry:'🎮',stream:'📹',ai:'🤖',chat:'💬',kontakt:'✉️',rating:'⭐',strelci:'🥅',hokej:'🏒','card-s':'🪪'};
const css=document.createElement('style');
css.textContent='#prehlad{padding:22px 0}#prehlad h2{margin-bottom:14px}#prehlad .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}#prehlad a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:92px;padding:12px 6px;text-align:center;text-decoration:none;color:var(--ink);background:var(--surf);border:2px solid var(--line);border-radius:14px;font-weight:700;line-height:1.15;overflow-wrap:anywhere}#prehlad a span{font-size:32px}#prehlad a:hover,#prehlad a:focus-visible{border-color:var(--orange)}@media(max-width:520px){#prehlad .g{grid-template-columns:repeat(3,1fr)}#prehlad a{font-size:15px}}';
document.head.append(css);
const box=document.createElement('div');box.id='prehlad';box.innerHTML='<div class="wrap"><h2>Čo tu nájdeš</h2><div class="g"></div></div>';
document.querySelector('.hero').after(box);
const g=box.querySelector('.g');let last='';
function draw(){
  const list=[...document.querySelectorAll('section[id]')].filter(s=>!s.hidden&&getComputedStyle(s).display!=='none').map(s=>{const h=s.querySelector('h2');return h&&[s.id,h.textContent.trim()]}).filter(Boolean);
  const key=JSON.stringify(list);if(key===last)return;last=key;
  g.replaceChildren(...list.map(([id,name])=>{const a=document.createElement('a'),i=document.createElement('span');a.href='#'+id;i.textContent=IC[id]||'📌';i.setAttribute('aria-hidden','true');a.append(i,name);return a}));
  const sheet=document.getElementById('sheet');
  if(sheet)for(const [id,name] of list)if(!sheet.querySelector('a[href="#'+id+'"]')){const a=document.createElement('a');a.href='#'+id;a.textContent=name;sheet.append(a)}
}
draw();setInterval(draw,2000);
});
