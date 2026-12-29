(()=>{
const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const css=mk('style');
css.textContent='.cx-list{max-height:380px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:12px}.cx-msg{border:1px solid var(--line);border-radius:10px;padding:8px 12px;overflow-wrap:anywhere}.cx-msg small{display:block;color:var(--muted)}.cx-form{display:flex;gap:8px;flex-wrap:wrap}.cx-form input{flex:1;min-width:180px;font:inherit;padding:10px 12px;border-radius:8px;border:2px solid var(--line);background:var(--surf);color:var(--ink)}';
document.head.append(css);
const foot=document.querySelector('footer'),nav=document.querySelector('nav .wrap'),auth=document.getElementById('auth');
function section(id,title,navText){
  const s=mk('section');s.id=id;const w=mk('div','wrap');w.append(mk('h2',null,title));s.append(w);foot.before(s);
  const a=mk('a',null,navText);a.href='#'+id;nav.insertBefore(a,auth);return w;
}
function box(parent,placeholder,max,send){
  const list=mk('div','cx-list'),f=mk('form','cx-form'),i=mk('input'),b=mk('button','b1btn','Odoslať'),note=mk('p');
  i.placeholder=placeholder;i.maxLength=max;i.setAttribute('aria-label',placeholder);b.type='submit';f.append(i,b);parent.append(list,f,note);
  f.addEventListener('submit',async e=>{
    e.preventDefault();const t=i.value.trim();if(!t)return;
    if(!userId){note.textContent='Najprv sa prihlás (tlačidlo hore).';return}
    b.disabled=true;const {error}=await send(t);b.disabled=false;
    if(error){note.textContent='Správu sa nepodarilo odoslať.';return}
    note.textContent='';i.value='';refresh();
  });
  return {list,note};
}
const when=d=>new Date(d).toLocaleString('sk-SK',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
function row(m,table){
  const d=mk('div','cx-msg');
  d.append(mk('small',null,m.username+(m.user_id===adminUserId?' (správca)':'')+' · '+when(m.created_at)),mk('div',null,m.body));
  if(m.reply)d.append(mk('div',null,'↳ Roman: '+m.reply));
  if(table==='cft_support'&&isAdmin()){
    const r=mk('button','b2btn','Odpovedať');r.type='button';
    r.onclick=async()=>{const t=prompt('Odpoveď pre '+m.username,m.reply||'');if(t===null)return;await sb.from(table).update({reply:t.trim()||null}).eq('id',m.id);refresh()};
    d.append(r);
  }
  if(isAdmin()||(table==='cft_chat'&&m.user_id===userId)){
    const x=mk('button','b2btn','Zmazať');x.type='button';
    x.onclick=async()=>{await sb.from(table).delete().eq('id',m.id);refresh()};
    d.append(x);
  }
  return d;
}
const chatW=section('chat','Chat','Chat');
const chat=box(chatW,'Napíš správu do chatu',500,t=>sb.from('cft_chat').insert({user_id:userId,username:user,body:t}));
const supW=section('kontakt','Kontakt a support','Kontakt');
const supInfo=mk('p');supW.append(supInfo);
const sup=box(supW,'Napíš správu Romanovi',1000,t=>sb.from('cft_support').insert({user_id:userId,username:user,body:t}));
const seen={};
function fill(target,data,table,toEnd){
  const key=JSON.stringify([data,userId,isAdmin()]);if(seen[table]===key)return;seen[table]=key;
  target.list.replaceChildren(...data.map(m=>row(m,table)));
  if(!data.length)target.list.append(mk('p',null,'Zatiaľ žiadne správy.'));
  if(toEnd)target.list.scrollTop=target.list.scrollHeight;
}
async function refresh(){
  supInfo.textContent=isAdmin()?'Správy od ľudí. Vidíš ich len ty.':'Tvoju správu uvidí iba Roman a ty. Odpoveď sa zobrazí tu.';
  const c=await sb.from('cft_chat').select('*').order('created_at',{ascending:false}).limit(100);
  if(c.error)chat.note.textContent='Chat ešte nie je zapnutý.';else fill(chat,c.data.reverse(),'cft_chat',true);
  if(!userId){fill(sup,[],'cft_support');return}
  const s=await sb.from('cft_support').select('*').order('created_at',{ascending:false}).limit(100);
  if(s.error)sup.note.textContent='Support ešte nie je zapnutý.';else fill(sup,s.data,'cft_support');
}
refresh();setInterval(()=>{if(!document.hidden)refresh()},5000);
})();
