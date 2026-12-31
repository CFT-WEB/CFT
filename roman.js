/* Romanov kútik: oznam, meškanie, hráč zápasu, otázky pre Romana, môj tím */
addEventListener('load',()=>{
const $=id=>document.getElementById(id);
const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
const store={get(){try{return localStorage.getItem('cft_team')||''}catch{return ''}},set(v){try{localStorage.setItem('cft_team',v)}catch{}}};
document.head.append(el('style','#romanbar{position:sticky;top:64px;z-index:5;background:#FFB52E;color:#111;text-align:center;font-weight:700;padding:10px}#romankutik .card{margin-bottom:12px}#romankutik input,#romankutik select{width:100%;margin:6px 0}'));
const bar=el('div');bar.id='romanbar';bar.hidden=true;document.querySelector('nav').after(bar);
document.querySelector('footer').insertAdjacentHTML('beforebegin',`<section id="romankutik"><div class="wrap"><h2>Romanov kútik</h2>
<div class="card"><h3>Môj tím</h3><select id="rk-team"></select><p id="rk-next"></p></div>
<div class="card"><h3>Hráči zápasov</h3><div id="rk-mvps"></div></div>
<div class="card"><h3>Otázky pre Romana</h3><p class="note">Otázku aj tvoje meno uvidia všetci.</p><input id="rk-q" maxlength="200" placeholder="Napíš otázku"><button class="b1btn" id="rk-send" type="button">Poslať</button><p id="rk-msg" role="status"></p><div id="rk-list"></div></div>
<div class="card" id="rk-adm" hidden><h3>Roman: ovládanie</h3><input id="rk-oz" maxlength="160" placeholder="Oznam navrchu stránky (prázdny = skryť)"><input id="rk-delay" type="number" min="0" placeholder="Meškanie v minútach"><button class="b1btn" data-rk="info" type="button">Zverejniť</button><select id="rk-m"></select><select id="rk-p"></select><button class="b1btn" data-rk="mvp" type="button">Vyhlásiť hráča zápasu</button></div>
</div></section>`);
let X={},qs=[];
const fill=(s,list)=>{const v=s.value;s.replaceChildren(...list.map(([val,t])=>new Option(t,val)));if(v)s.value=v};
function draw(){
  const ms=getAllMatches(),teams=[...new Set(Object.values(groups).flat().map(t=>t.n))];
  const oz=X.oznam||(Date.now()<new Date('2026-12-31T10:30:00+01:00')?'Všetci príďte o 10:00! Kto chce, môže prísť aj skôr.':'');
  bar.textContent=[oz&&'📣 '+oz,X.delay>0&&'⏱ Program mešká '+X.delay+' min'].filter(Boolean).join(' · ');bar.hidden=!bar.textContent;
  const team=$('rk-team');fill(team,[['','Vyber svoj tím'],...teams.map(t=>[t,t])]);if(!team.value)team.value=store.get();
  const mine=ms.filter(m=>m.a===team.value||m.b===team.value);
  $('rk-next').textContent=team.value?mine.map(m=>m.no+': '+m.a+' vs '+m.b).join(' | '):'';
  const mv=Object.entries(X.mvp||{}).map(([k,p])=>{const m=ms.find(z=>z.key===k);return m&&el('p','⭐ '+m.no+': '+p)}).filter(Boolean);
  $('rk-mvps').replaceChildren(...(mv.length?mv:[el('p','Zatiaľ nikto.','note')]));
  $('rk-list').replaceChildren(...qs.map(q=>{
    const d=el('div');d.append(el('p',(profileNames[q.user_id]||'Hráč')+': '+q.pick));
    const a=(X.ans||{})[q.user_id];
    if(a&&a.q===q.pick)d.append(el('p','Roman: '+a.a,'note'));
    if(isAdmin()){const b=el('button','Odpovedať','b2btn'),i=el('input');i.maxLength=200;b.type='button';b.onclick=()=>publish(x=>{if(i.value.trim())x.ans={...x.ans,[q.user_id]:{q:q.pick,a:i.value.trim()}}});d.append(i,b)}
    return d}));
  $('rk-adm').hidden=!isAdmin();
  fill($('rk-m'),ms.map(m=>[m.key,m.no+': '+m.a+' vs '+m.b]));
  fill($('rk-p'),players.filter(p=>p.n!=='?').map(p=>[p.n,p.n]));
}
async function refresh(){
  if(document.activeElement&&document.activeElement.closest('#romankutik'))return;
  const [d,q]=await Promise.all([sb.from('cft_data').select('value').eq('id','main').maybeSingle(),sb.from('pickem_picks').select('user_id,pick').eq('match_key','q_roman')]);
  if(!d.error)X=d.data?.value?.rk||{};
  if(!q.error)qs=q.data||[];
  draw();
}
async function publish(change){
  if(!isAdmin())return;
  try{await pull();const x={...D.rk};change(x);D.rk=x;await save();X=x;draw();alert('Uložené')}catch(e){alert('Neuložené: '+e.message)}
}
$('rk-team').onchange=e=>{store.set(e.target.value);draw()};
$('rk-send').onclick=async()=>{
  const t=$('rk-q').value.trim(),msg=$('rk-msg');
  if(!userId){msg.textContent='Najprv sa prihlás.';return}
  if(!t)return;
  const {error}=await sb.from('pickem_picks').upsert({user_id:userId,match_key:'q_roman',pick:t,updated_at:new Date().toISOString()},{onConflict:'user_id,match_key'});
  msg.textContent=error?'Neodoslané: '+error.message:'Odoslané.';
  if(!error){$('rk-q').value='';$('rk-send').blur();refresh()}
};
$('rk-adm').onclick=e=>{
  const k=e.target.dataset.rk;
  if(k==='info')publish(x=>{x.oznam=$('rk-oz').value.trim();x.delay=+$('rk-delay').value||0});
  if(k==='mvp')publish(x=>{x.mvp={...x.mvp,[$('rk-m').value]:$('rk-p').value}});
};
refresh();setInterval(refresh,20000);

/* prepojenie: play-off zápasy sa vytvoria samy a pick'em sa obnovuje všetkým */
let syncing=false;
async function autoPlayoff(){
  if(!isAdmin())return;
  let made={};try{made=JSON.parse(localStorage.getItem('cft_auto_po'))||{}}catch{}
  let changed=false;
  for(let i=0;i<3;i++){
    const [k,n,t]=PO[i],g=groupRank();
    const A=i<2?g[0]&&g[1]&&g[i][0]:duel(0).win, B=i<2?g[0]&&g[1]&&g[1-i][1]:duel(1).win;
    if(!A||!B||matchResults[k])continue;
    const old=customMatches.find(m=>m.key===k);
    /* ručne nastavené dvojice neprepisujeme */
    if(old&&(made[k]!==old.a+'|'+old.b||made[k]===A+'|'+B))continue;
    const {error}=await sb.from('cft_pickem_matches').upsert({match_key:k,no:n,team_a:A,team_b:B,group_name:'Play-off',match_time:'31. 12. o '+t,tip_open:old?old.tipOpen!==false:true,is_custom:true});
    if(error){console.warn('play-off:',error.message);continue}
    made[k]=A+'|'+B;changed=true;
    try{localStorage.setItem('cft_auto_po',JSON.stringify(made))}catch{}
    saveLocalCustomMatches(loadLocalCustomMatches().filter(m=>m.key!==k));await loadCustomMatches();
  }
  if(changed)drawTables();
}
async function syncAll(){
  if(syncing||document.hidden||$('adm')?.open||document.activeElement?.closest('#picks,#results-admin'))return;
  syncing=true;
  try{await loadCustomMatches();await loadTournamentData();await autoPlayoff();await loadProfiles();await loadTipsFromServer();await drawPicks()}
  catch(e){console.warn(e)}
  syncing=false;
}
setInterval(syncAll,10000);
});
