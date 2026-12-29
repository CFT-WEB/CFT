(()=>{
const ID='cft2026_6292c2089a';
const el=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
window.cftViewer=host=>{
  const root=el('div'),screen=el('div'),bar=el('div'),info=el('p','Čakám na kamery…');root.append(screen,bar,info);host.append(root);
  screen.style.cssText='aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden;margin-top:12px';
  const cams={},peer=new Peer();let active=null,manual=null,since=0,sound=false,timer,forced=null,drawn='',err='';
  function show(k){
    active=k;since=Date.now();
    for(const [i,c] of Object.entries(cams))if(c.video){c.video.style.display=i===k?'block':'none';c.video.muted=!(sound&&i===k)}
  }
  const live=k=>k!==null&&cams[k]&&cams[k].video;
  const wanted=()=>live(forced)?forced:live(manual)?manual:null;
  function apply(){const w=wanted();if(w!==null&&w!==active)show(w)}
  // Roman: výber platí pre všetkých divákov
  async function pick(k){
    if(isAdmin()){
      const {error}=await sb.from('cft_data').upsert({id:'cam',value:{k}});
      err=error?'Výber sa nepodarilo uložiť: '+error.message:'';
      if(!error){forced=k;manual=null}
    }else manual=k;
    apply();buttons();
  }
  async function sync(){
    const {data,error}=await sb.from('cft_data').select('value').eq('id','cam').maybeSingle();
    if(!error)forced=data&&data.value?data.value.k:null;
    apply();
    if(drawn!==isAdmin()+'|'+forced)buttons();
  }
  function buttons(){
    const keys=Object.keys(cams).filter(k=>cams[k].video),adm=isAdmin(),locked=!adm&&live(forced);
    drawn=adm+'|'+forced;bar.replaceChildren();
    const add=(t,on,fn)=>{const b=el('button',t);b.type='button';b.className=on?'b1btn':'b2btn';b.style.margin='8px 6px 0 0';b.onclick=fn;bar.append(b)};
    const sel=adm?forced:manual;
    if(!locked){
      add('🤖 Automaticky (AI)',sel===null,()=>pick(null));
      keys.forEach(k=>add('Kamera '+k,sel===k,()=>pick(k)));
    }
    add(sound?'🔊 Zvuk':'🔇 Zvuk',false,()=>{sound=!sound;show(active);buttons()});
    info.textContent=err||(keys.length?'Pripojené kamery: '+keys.length+(locked?' · kameru vyberá Roman':adm?' · tvoj výber vidia všetci':''):'Čakám na kamery…');
  }
  function drop(k){const c=cams[k];if(!c)return;delete cams[k];if(c.video)c.video.remove();c.conn.close();if(manual===k)manual=null;if(active===k)active=null;buttons()}
  function connect(){
    for(const k of ['1','2','3','4']){
      if(cams[k]){if(Date.now()-cams[k].seen>12000)drop(k);else continue}
      const conn=peer.connect(ID+'_c'+k);cams[k]={conn,score:0,seen:Date.now()};
      conn.on('data',d=>{const c=cams[k];if(c&&c.conn===conn){c.score=c.score*.5+Number(d)*.5;c.seen=Date.now()}});
      conn.on('close',()=>{if(cams[k]&&cams[k].conn===conn)drop(k)});
    }
  }
  peer.on('open',()=>{connect();timer=setInterval(connect,4000)});
  peer.on('call',call=>{
    const k=call.peer.slice(-1);call.answer();
    call.on('stream',st=>{
      const c=cams[k];if(!c)return;
      if(!c.video){c.video=el('video');c.video.autoplay=c.video.playsInline=c.video.muted=true;c.video.style.cssText='width:100%;height:100%;object-fit:contain;display:none';screen.append(c.video)}
      c.video.srcObject=st;c.video.play().catch(()=>{});if(!active)show(k);else show(active);buttons();
    });
  });
  const director=setInterval(()=>{
    if(wanted()!==null){apply();return}
    const list=Object.entries(cams).filter(([,c])=>c.video).sort((a,b)=>b[1].score-a[1].score);if(!list.length)return;
    const [best,c]=list[0],cur=cams[active];
    if(!cur||!cur.video){show(best);return}
    if(best!==active&&Date.now()-since>4000&&c.score>cur.score*1.3+.01)show(best);
  },500);
  buttons();sync();const poller=setInterval(sync,2000);
  return ()=>{clearInterval(poller);clearInterval(timer);clearInterval(director);peer.destroy();root.remove()};
};
})();
