addEventListener('load',()=>{
const ID='cft2026_6292c2089a';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const css=el('style');
css.textContent='#tv{position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vh;padding:3vh 3vw;text-align:center;overflow:hidden}#tv[hidden],#tv-goal[hidden]{display:none}#tv .nm{font:800 5vw/1.1 "Barlow Condensed",sans-serif}#tv .sc{font:800 20vw/1 "Barlow Condensed",sans-serif;color:var(--orange)}#tv .tm{font:800 8vw/1 "Barlow Condensed",sans-serif;font-variant-numeric:tabular-nums}#tv .pane{max-height:80vh;overflow:hidden;width:min(100%,1100px);font-size:max(18px,1.8vw)}#tv .qr{position:absolute;right:2vw;bottom:2vh;width:min(16vh,140px);border-radius:8px}#tv .x{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px))}#tv-goal{position:absolute;inset:0;background:#c4122f;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 17vw/1 "Barlow Condensed",sans-serif}#tv-goal small{font-size:6vw}#tv-goal i{position:absolute;top:-8vh;font-style:normal;font-size:5vw;animation:fall 2.5s linear forwards}@keyframes fall{to{transform:translateY(120vh) rotate(540deg)}}#stream iframe{width:100%;aspect-ratio:16/9;border:2px solid var(--line);border-radius:12px;background:#000;margin-top:12px}#stream a.b1btn{display:inline-block;text-decoration:none}';
document.head.append(css);

const sec=el('section');sec.id='stream';const w=el('div','wrap');sec.append(w);
w.append(el('h2',null,'Stream'),el('p',null,'Sleduj zápas naživo z haly.'));
const play=el('button','b1btn','▶ Pozrieť stream'),tvb=el('button','b2btn','📺 TV režim'),send=el('a','b1btn','📹 Vysielať z tohto mobilu');
play.type=tvb.type='button';send.href='https://vdo.ninja/?push='+ID+'&webcam&quality=1';send.target='_blank';send.rel='noopener';send.hidden=true;
w.append(play,' ',tvb,' ',send);
(document.getElementById('zivo')||document.querySelector('footer')).before(sec);
let frame=null;
play.onclick=()=>{
  if(frame){frame.remove();frame=null;play.textContent='▶ Pozrieť stream';return}
  frame=el('iframe');frame.allow='autoplay; fullscreen; picture-in-picture';frame.allowFullscreen=true;frame.title='Stream zo zápasu';
  frame.src='https://vdo.ninja/?view='+ID+'&cleanoutput&autostart';w.append(frame);play.textContent='✕ Zavrieť stream';
};
setInterval(()=>send.hidden=!isAdmin(),1000);

const tv=el('div');tv.id='tv';tv.hidden=true;
const main=el('div','pane'),close=el('button','b2btn x','✕'),img=el('img','qr'),goal=el('div');
close.type='button';img.src='qr.png';img.alt='QR kód na web turnaja';goal.id='tv-goal';goal.hidden=true;
tv.append(main,img,goal,close);document.body.append(tv);
let L=null,prev=null,n=0,timers=[],lock=null;
function draw(){
  if(L){
    const m=match(L.key);if(!m)return;
    main.replaceChildren(el('div','nm',m.a+'  vs  '+m.b),el('div','sc',score(L,0)+' : '+score(L,1)),el('div','tm',mmss(liveLeft(L))),el('div',null,PH[L.ph][0]));
    return;
  }
  const page=Math.floor(n/8)%3;
  if(main.dataset.page===String(page)&&!main.querySelector('.sc'))return;
  main.dataset.page=page;main.replaceChildren();
  if(page===0){
    const m=getAllMatches().find(x=>!(matchResults[x.key]&&matchResults[x.key].completed));
    main.append(el('div','nm','Najbližší zápas'),el('div','tm',m?m.a+' vs '+m.b:'Turnaj sa skončil'));
    if(m&&m.time)main.append(el('div','nm',m.time));
  }else{
    const src=document.querySelector(page===1?'#tabulka .wrap':'#statistiky .wrap');
    if(src){const c=src.cloneNode(true);c.querySelectorAll('button,input,select,form,[hidden]').forEach(e=>e.remove());c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));main.append(c)}
  }
}
function celebrate(g,m){
  goal.replaceChildren(el('div',null,'GÓÓÓL!'),el('small',null,(g.g||(g.s?m.b:m.a))+(g.a?' (asistencia '+g.a+')':'')));
  for(let k=0;k<40;k++){const i=el('i',null,['🎉','🎊','🏑','⭐'][k%4]);i.style.left=Math.random()*100+'%';i.style.animationDelay=Math.random()*1.5+'s';goal.append(i)}
  goal.hidden=false;horn();setTimeout(()=>goal.hidden=true,6000);
}
async function poll(){
  const {data,error}=await sb.from('cft_data').select('value').eq('id','main').maybeSingle();
  if(error||!data)return;
  L=data.value.live||null;
  if(L&&prev&&prev.key===L.key&&L.goals.length>prev.n){const m=match(L.key);if(m)celebrate(L.goals[L.goals.length-1],m)}
  prev=L?{key:L.key,n:L.goals.length}:null;
}
tvb.onclick=async()=>{
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();loadHorn();
  tv.hidden=false;prev=null;await poll();draw();
  timers=[setInterval(poll,2000),setInterval(()=>{n++;draw()},1000),setInterval(()=>refreshSharedData(),30000)];
  try{await tv.requestFullscreen()}catch(e){}
  try{lock=await navigator.wakeLock.request('screen')}catch(e){}
};
close.onclick=()=>{tv.hidden=true;goal.hidden=true;hornStop();timers.forEach(clearInterval);if(lock)lock.release();if(document.fullscreenElement)document.exitFullscreen()};
});
