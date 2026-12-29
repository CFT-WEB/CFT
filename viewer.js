(()=>{
const ID='cft2026_6292c2089a';
const el=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
window.cftViewer=host=>{
  const root=el('div'),screen=el('div'),bar=el('div'),info=el('p','Čakám na kamery…');const grid=el('div');root.append(screen,bar,grid,info);host.append(root);
  screen.style.cssText='aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden;margin-top:12px';
  const cams={},peer=new Peer();let active=null,manual=null,since=0,sound=false,timer,forced=null,drawn='',err='',allowed=false,busy=false;
  const secret=crypto.randomUUID()+crypto.randomUUID();
  const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  async function auth(){
    if(!userId){if(allowed){allowed=false;Object.keys(cams).forEach(drop)}info.textContent='Stream vidia len prihlásení. Prihlás sa tlačidlom hore.';return}
    if(allowed||busy||!peer.open)return;busy=true;
    const {error}=await sb.from('cft_viewers').insert({peer_id:await hash(secret),user_id:userId});busy=false;
    if(error&&error.code!=='23505'){info.textContent='Prístup k streamu sa nepodarilo overiť: '+error.message;return}
    allowed=true;connect();buttons();
  }
  function show(k){
    active=k;since=Date.now();
    for(const [i,c] of Object.entries(cams))if(c.video){c.video.style.display=i===k?'block':'none';c.video.muted=!(sound&&i===k)}
    mark();
  }
  // Roman: náhľady všetkých 6 kamier pod streamom, klik = výber pre všetkých
  grid.style.cssText='display:none;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px';
  const tiles=['1','2','3','4','5','6'].map(k=>{
    const b=el('button'),name=el('div'),box=el('div'),off=el('span','nepripojená'),m=el('video');
    b.type='button';b.onclick=()=>pick(k);b.style.padding='6px';
    box.style.cssText='aspect-ratio:16/9;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden';
    m.autoplay=m.muted=m.playsInline=true;m.style.cssText='width:100%;height:100%;object-fit:contain';
    box.append(off,m);b.append(name,box);grid.append(b);
    return {k,b,name,off,m};
  });
  function mark(){
    const adm=isAdmin();grid.style.display=adm?'grid':'none';
    for(const t of tiles){
      const src=adm&&cams[t.k]&&cams[t.k].video?cams[t.k].video.srcObject:null;
      if(t.m.srcObject!==src){t.m.srcObject=src;if(src)t.m.play().catch(()=>{})}
      t.m.style.display=src?'block':'none';t.off.style.display=src?'none':'inline';
      t.b.disabled=!src;t.b.style.opacity=src?'1':'.6';
      t.b.className=forced===t.k?'b1btn':'b2btn';
      t.name.textContent='Kamera '+t.k+(src&&active===t.k?' · 🔴 na obraze':'');
    }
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
    await auth();if(!allowed)return;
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
      if(!adm)keys.forEach(k=>add('Kamera '+k,sel===k,()=>pick(k)));
    }
    add(sound?'🔊 Zvuk':'🔇 Zvuk',false,()=>{sound=!sound;show(active);buttons()});
    mark();
    info.textContent=err||(keys.length?'Pripojené kamery: '+keys.length+(locked?' · kameru vyberá Roman':adm?' · tvoj výber vidia všetci':''):'Čakám na kamery…');
  }
  function drop(k){const c=cams[k];if(!c)return;delete cams[k];if(c.video)c.video.remove();c.conn.close();if(manual===k)manual=null;if(active===k)active=null;buttons()}
  function connect(){
    if(!allowed)return;
    for(const k of ['1','2','3','4','5','6']){
      if(cams[k]){if(Date.now()-cams[k].seen>12000)drop(k);else continue}
      const conn=peer.connect(ID+'_c'+k);cams[k]={conn,score:0,seen:Date.now()};
      conn.on('open',()=>conn.send(secret));
      conn.on('data',d=>{const c=cams[k];if(c&&c.conn===conn){c.score=c.score*.5+Number(d)*.5;c.seen=Date.now()}});
      conn.on('close',()=>{if(cams[k]&&cams[k].conn===conn)drop(k)});
    }
  }
  peer.on('open',()=>{auth();timer=setInterval(connect,4000)});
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
    if(best!==active&&Date.now()-since>2500&&c.score>cur.score*1.2+.02)show(best);
  },500);
  buttons();sync();const poller=setInterval(sync,2000);
  return ()=>{clearInterval(poller);clearInterval(timer);clearInterval(director);peer.destroy();root.remove()};
};
})();
