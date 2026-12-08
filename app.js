{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parseD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const today=()=>ymd(new Date());
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const ls={get(k,f){try{return JSON.parse(localStorage.getItem('hub.'+k))??f}catch{return f}},set(k,v){try{localStorage.setItem('hub.'+k,JSON.stringify(v))}catch{}}};


/* ---------- messages ---------- */
let toastT;function flash(msg,undo){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';const s=document.createElement('span');s.textContent=msg;d.append(s);
 if(undo){const u=document.createElement('button');u.textContent='Undo';u.onclick=()=>{undo();d.remove()};d.append(u)}document.body.append(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),6000)}


/* ---------- routing ---------- */
const views=['translate','email','tools'];
function route(){const h=location.hash.slice(1);const v=views.includes(h)?h:'translate';views.forEach(x=>$('#v-'+x).hidden=x!==v);
 document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v))}
addEventListener('hashchange',route);route();

/* ---------- ChatGPT ---------- */
const STYLE='Korean style: formal but direct, first person, active voice. Open with 안녕하십니까 (not 안녕하세요). Use ~하여 주시면 rather than ~해 주시면. Avoid redundant phrases like 궁금하신 사항이나 문의사항. Close with 언제든지 말씀하여 주시기 바랍니다 when a closing fits. English: clear, plain and professional, never stiff or passive. Keep product names, model and part numbers, PO numbers, prices, quantities and units exactly as written.';
const MAXURL=6000;
async function openGPT(prompt,msgEl){
 const url='https://chatgpt.com/?q='+encodeURIComponent(prompt);
 if(url.length<=MAXURL){window.open(url,'_blank','noopener');return}
 try{await navigator.clipboard.writeText(prompt);flash('Text is long, so the prompt was copied. Paste it into ChatGPT.')}catch{flash('Text is too long for a link. Use Copy prompt, then paste into ChatGPT.')}
 window.open('https://chatgpt.com/','_blank','noopener')}
function trPrompt(text,dir,tone){
 const tgt=dir==='en'?'English':dir==='ko'?'Korean':dir==='polish'?'the same language it is written in, rewritten as polished business writing':'English if the text is mostly Korean, otherwise Korean';
 const tn=tone==='formal'?'formal business':tone==='friendly'?'warm and friendly but still professional':'neutral';
 return'Translate the text below for me (B2B procurement and MRO supply). Target: '+tgt+'. Tone: '+tn+'. '+(tone==='formal'?STYLE:'Keep product names, model numbers, prices, quantities and units exactly as written.')+' Return only the result.\n\nText:\n'+text}
let dir='auto';
$('#dir').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dir=b.dataset.v;$('#dir').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
$('#src').value=ls.get('draft','');$('#src').addEventListener('input',()=>ls.set('draft',$('#src').value));
$('#gptBtn').addEventListener('click',()=>{const s=$('#src').value.trim();if(!s){$('#trMsg').textContent='Paste some text first.';return}$('#trMsg').textContent='';openGPT(trPrompt(s,dir,$('#tone').value))});
$('#cpPrompt').addEventListener('click',async()=>{const s=$('#src').value.trim();if(!s)return;try{await navigator.clipboard.writeText(trPrompt(s,dir,$('#tone').value));flash('Prompt copied')}catch{flash('Copy blocked by the browser.')}});

$('#mail').value=ls.get('mail','');$('#mail').addEventListener('input',()=>ls.set('mail',$('#mail').value));
const mail=()=>{const m=$('#mail').value.trim();if(!m)flash('Paste an email first.');return m};
$('#mTasks').addEventListener('click',()=>{const m=mail();if(!m)return;const now=new Date();
 openGPT('Today is '+WD[now.getDay()]+' '+today()+'. I work in B2B procurement and MRO supply. From the email below, list what I need to do and by when, and anything I am waiting on from someone else. Short bullet points, most urgent first.\n\nEmail:\n'+m)});
$('#mReply').addEventListener('click',()=>{const m=mail();if(!m)return;openGPT('Write a reply to the email below, in the same language it is written in. I work in B2B procurement and MRO supply. Acknowledge each request and say what happens next; leave [brackets] only where you need facts you do not have. '+STYLE+' Return only the reply.\n\nEmail:\n'+m)});
$('#mTr').addEventListener('click',()=>{const m=mail();if(!m)return;openGPT(trPrompt(m,'auto','formal'))});
/* ---------- Outlook macro generator ---------- */
const DEF_KW='PO, P.O., purchase order, quote, quotation, RFQ, invoice, urgent, ASAP, deadline, lead time, delivery, backorder, 견적, 발주, 주문, 납기, 납품, 입고, 출고, 긴급, 요청, 확인 부탁, 회신 부탁';
$('#oKw').value=ls.get('kw',DEF_KW);$('#oDom').value=ls.get('dom','');
['oKw','oDom'].forEach(id=>$('#'+id).addEventListener('input',()=>ls.set(id==='oKw'?'kw':'dom',$('#'+id).value)));
const vbStr=x=>String(x).replace(/"/g,'""').replace(/[\r\n]+/g,' ');
const vbU=x=>vbStr(x).replace(/[^\x20-\x7e]/g,c=>'\\u'+c.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0'));
$('#oCopy').addEventListener('click',async()=>{const msg=$('#oMsg');msg.textContent='Preparing…';
 try{const tpl=await fetch('macro-template.txt').then(r=>{if(!r.ok)throw new Error('macro file missing');return r.text()});
  const norm=v=>v.split(/[,\n]/).map(x=>x.trim()).filter(Boolean).join(',');
  const code=tpl.replace('{{KEYWORDS}}',()=>vbU(norm($('#oKw').value))).replace('{{DOMAINS}}',()=>vbU(norm($('#oDom').value.toLowerCase().replace(/@/g,''))))
   .replace('{{SENT}}',$('#oSent').checked?'True':'False');
  await navigator.clipboard.writeText(code);msg.textContent='Copied. Paste it into Outlook (see the setup guide).'}
 catch(e){msg.textContent='Could not prepare the macro: '+(e.message||e)}});

}
