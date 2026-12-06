(()=>{
'use strict';
const CFG=window.APP_CONFIG||{},$=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dfmt=s=>{const p=String(s||'').split('-');return p.length===3?`${p[2]} ${MN[+p[1]-1]||''} ${p[0]}`:String(s||'—')};
const pad=n=>String(n).padStart(2,'0'),today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const daysTo=s=>Math.round((new Date(s+'T00:00:00')-new Date(today()+'T00:00:00'))/864e5);
let tok='',tc=null,clients=[],q='',fl='all',sel=null;
let tt;const toast=(m,e)=>{const t=$('#toast');t.textContent=m;t.classList.toggle('err',!!e);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const gate=h=>{const g=$('#gate');if(!h){g.hidden=true;return}g.hidden=false;g.innerHTML=`<div class="gbox"><div class="gmark">A</div><h1>${esc(CFG.appName||'GST Billing')} admin</h1>${h}</div>`};
const loadJs=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
async function call(body){
  const r=await fetch(CFG.licenseApi,{method:'POST',body:JSON.stringify({...body,token:tok})});
  const j=await r.json();if(j.error)throw new Error(j.error);return j;
}
function login(){
  tc.callback=async r=>{if(!r||r.error)return toast('Sign-in did not complete',1);tok=r.access_token;try{sessionStorage.setItem('atok',JSON.stringify({tok,exp:Date.now()+((+r.expires_in||3600)-120)*1000}))}catch(e){}await load()};
  tc.requestAccessToken({prompt:'select_account'});
}
async function load(){
  gate('<div class="spin"></div><p class="gsub">Loading clients…</p>');
  try{const j=await call({action:'list'});clients=j.clients||[];gate(null);$('#out').hidden=false;render()}
  catch(e){gate(`<p class="gsub">${esc(e.message)}</p><button class="gbtn" id="li">Sign in with another account</button>`);$('#li').onclick=login}
}
const chip=c=>c.status==='active'?`<span class="chip ${daysTo(c.expiry)<=5?'warn':'ok'}">${c.plan==='Demo'?'Demo':'Active'} · ${daysTo(c.expiry)}d</span>`:c.status==='grace'?'<span class="chip bad">Expired · read-only</span>':c.status==='blocked'?'<span class="chip bad">Blocked</span>':'<span class="chip">Closed</span>';
function render(){
  const qq=q.toLowerCase();
  let L=clients.filter(c=>!qq||[c.email,c.business,c.phone,c.name].some(x=>String(x||'').toLowerCase().includes(qq)));
  if(fl==='demo')L=L.filter(c=>c.plan==='Demo'&&c.status==='active');
  if(fl==='paid')L=L.filter(c=>c.plan!=='Demo'&&c.status==='active');
  if(fl==='soon')L=L.filter(c=>c.status==='active'&&daysTo(c.expiry)<=7);
  if(fl==='expired')L=L.filter(c=>c.status!=='active');
  L.sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
  const n=k=>clients.filter(k).length;
  $('#amain').innerHTML=`
  <div class="strip"><div><span>Total clients</span><b>${clients.length}</b></div><div><span>Paid active</span><b class="amt-ok">${n(c=>c.plan!=='Demo'&&c.status==='active')}</b></div><div><span>On demo</span><b>${n(c=>c.plan==='Demo'&&c.status==='active')}</b></div><div><span>Expired</span><b class="amt-bad">${n(c=>c.status!=='active')}</b></div></div>
  <div class="agrid"><div>
   <div class="tool"><div class="srch"><input type="search" id="q" placeholder="Search email, business or phone" value="${esc(q)}" style="padding-left:12px"></div>
    <div class="seg">${[['all','All'],['paid','Paid'],['demo','Demo'],['soon','Ending soon'],['expired','Expired']].map(([k,l])=>`<button data-f="${k}" class="${fl===k?'on':''}">${l}</button>`).join('')}</div></div>
   <div class="card np">${L.length?`<div class="lst" style="--cols:minmax(0,1.6fr) minmax(0,1.1fr) 110px 120px 150px"><div class="lh"><div>Client</div><div>Business</div><div>Plan</div><div>Expiry</div><div>Status</div></div>
   ${L.map(c=>`<div class="lr" data-e="${esc(c.email)}" tabindex="0"><div class="p">${esc(c.email)}</div><div class="s">${esc(c.business||c.name||'—')}</div><div>${esc(c.plan)}</div><div class="a2">${esc(dfmt(c.expiry))}</div><div class="a">${chip(c)}</div></div>`).join('')}</div>`:'<div class="empty">No clients found.</div>'}</div>
  </div>${form()}</div>`;
}
function form(){
  const c=clients.find(x=>x.email===sel)||{email:'',business:'',phone:'',plan:'Monthly',expiry:'',status:'active',notes:''};
  const plans=['Demo',...(CFG.plans||[]).map(p=>p.id)];
  return `<div class="card"><div class="ch"><h3>${sel?'Update client':'Add client'}</h3>${sel?'<button class="btn sm ghost" id="new">+ New</button>':''}</div>
  <form id="cf" onsubmit="return false">
   <label class="f">Client Gmail<input name="email" type="email" value="${esc(c.email)}" ${sel?'readonly':''} placeholder="client@gmail.com"></label>
   <label class="f">Business name<input name="business" value="${esc(c.business)}"></label>
   <label class="f">Phone<input name="phone" inputmode="tel" value="${esc(c.phone)}"></label>
   <label class="f">Plan<select name="plan">${plans.map(p=>`<option${p===(sel?c.plan:'Monthly')?' selected':''}>${esc(p)}</option>`).join('')}</select></label>
   <label class="chk"><input type="checkbox" name="extend"${sel?'':' checked'}> Add plan days to current expiry (renewal)</label>
   <label class="f">Or set expiry date<input type="date" name="expiry" value="${esc(c.expiry)}"></label>
   <label class="f">Access<select name="status"><option value="Active"${!c.blocked?' selected':''}>Active</option><option value="Blocked"${c.blocked?' selected':''}>Blocked</option></select></label>
   <label class="f">Notes<input name="notes" value="${esc(c.notes)}" placeholder="Payment ref, UPI txn id…"></label>
   ${sel?`<p class="note" style="margin:0 0 12px">Current: ${esc(c.plan)} till ${esc(dfmt(c.expiry))}${c.lastSeen?` · last used ${esc(dfmt(c.lastSeen))}`:''}</p>`:''}
   <button class="btn pri" id="save" style="width:100%">Save</button></form></div>`;
}
document.addEventListener('click',async e=>{
  const r=e.target.closest('.lr');if(r){sel=r.dataset.e;render();return}
  const f=e.target.closest('[data-f]');if(f){fl=f.dataset.f;render();return}
  if(e.target.id==='new'){sel=null;render();return}
  if(e.target.id==='out'){tok='';sessionStorage.removeItem('atok');location.reload();return}
  if(e.target.id==='save'){
    const F=$('#cf'),v={};for(const el of F.elements)if(el.name)v[el.name]=el.type==='checkbox'?el.checked:el.value.trim();
    const cur=clients.find(x=>x.email===v.email);
    if(!v.extend&&!v.expiry&&!cur)return toast('Tick renewal or choose an expiry date',1);
        e.target.disabled=true;
    try{const j=await call({action:'save',client:v});const i=clients.findIndex(x=>x.email===j.client.email);if(i<0)clients.push(j.client);else clients[i]=j.client;sel=j.client.email;toast('Saved · valid till '+dfmt(j.client.expiry));render()}
    catch(err){toast(err.message,1);e.target.disabled=false}
  }
});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;render();const i=$('#q');i.focus();i.setSelectionRange(i.value.length,i.value.length)}});
(async()=>{
  if(!CFG.googleClientId||!CFG.licenseApi){$('#amain').innerHTML='<div class="card"><h3>Setup pending</h3><p class="muted">Fill googleClientId and licenseApi in config.js first.</p></div>';return}
  try{await loadJs('https://accounts.google.com/gsi/client');tc=google.accounts.oauth2.initTokenClient({client_id:CFG.googleClientId,scope:'openid email profile',callback:()=>{}})}
  catch(e){return gate('<p class="gsub">Could not load Google sign-in.</p>')}
  try{const t=JSON.parse(sessionStorage.getItem('atok')||'null');if(t&&Date.now()<t.exp){tok=t.tok;return load()}}catch(e){}
  gate('<p class="gsub">Sign in with your admin Gmail to manage client plans.</p><button class="gbtn" id="li">Continue with Google</button>');$('#li').onclick=login;
})();
})();
