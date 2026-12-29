addEventListener('load',()=>{
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const sec=el('section');sec.id='ai';const w=el('div','wrap');sec.append(w);
const list=el('div','cx-list'),f=el('form','cx-form'),i=el('input'),b=el('button','b1btn','Spýtať sa');
i.placeholder='Spýtaj sa čokoľvek';i.maxLength=1000;i.setAttribute('aria-label',i.placeholder);b.type='submit';f.append(i,b);
w.append(el('h2',null,'AI pomocník'),el('p',null,'Odpovede tvorí AI a môžu byť chybné. Nepíš sem osobné údaje.'),list,f);
(document.getElementById('chat')||document.querySelector('footer')).before(sec);
const history=[];
const add=(who,t)=>{const d=el('div','cx-msg');const x=el('div',null,t);x.style.whiteSpace='pre-wrap';d.append(el('small',null,who),x);list.append(d);list.scrollTop=list.scrollHeight;return x};
f.addEventListener('submit',async e=>{
  e.preventDefault();const q=i.value.trim();if(!q||b.disabled)return;
  i.value='';b.disabled=true;add('Ty',q);const out=add('AI','Premýšľam…');
  const site=['timy','pravidla','zapasy','tabulka','statistiky'].map(id=>document.getElementById(id)?.innerText||'').join('\n').slice(0,6000);
  history.push({role:'user',text:q});
  const {data,error}=await sb.functions.invoke('ai',{body:{messages:history.slice(-10),site}});
  if(error||!data?.text){history.pop();out.textContent='AI teraz neodpovedá. Skús to o chvíľu.'}
  else{out.textContent=data.text;history.push({role:'model',text:data.text})}
  b.disabled=false;
});
});
