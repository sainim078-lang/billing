(()=>{
'use strict';
/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=n=>Math.round((+n||0)*100)/100;
const f2=n=>(+n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const inr=n=>(r2(n)<0?'-':'')+'₹'+f2(Math.abs(n));
const fq=n=>{n=+n||0;return Number.isInteger(n)?String(n):String(r2(n))};
const cmp=n=>{const a=Math.abs(n),s=n<0?'-':'';const t=(x,u)=>s+x.toFixed(1).replace(/\.0$/,'')+u;return a>=1e7?t(a/1e7,'Cr'):a>=1e5?t(a/1e5,'L'):a>=1e3?t(a/1e3,'K'):s+Math.round(a)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dfmt=s=>{const p=String(s||'').split('-');return p.length===3?`${p[2]} ${MN[+p[1]-1]||''} ${p[0]}`:String(s||'')};
const okImg=u=>typeof u==='string'&&/^data:image\/(png|jpeg|jpg|webp|gif);base64,/.test(u);
const imgFmt=u=>/^data:image\/jpe?g/.test(u)?'JPEG':'PNG';
const ascii=t=>String(t??'').replace(/₹/g,'Rs.').replace(/[–—−]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\x7E\n]/g,'');
const formVals=f=>{const o={};for(const el of f.elements)if(el.name)o[el.name]=el.type==='checkbox'?el.checked:String(el.value).trim();return o};
const byNew=(a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(b.created||0)-(a.created||0);
const byOld=(a,b)=>-byNew(a,b);

const I={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',receipt:'M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4',cart:'M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M9.5 20.5h.01M17.5 20.5h.01',wallet:'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h.01',rupee:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 7.5h6M9 10.5h6M11 7.5c2 0 3 1.2 3 3s-1.4 3-3.5 3H9l5 4',box:'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10',users:'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.7 3 2.4 3.5 5.2',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',gear:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 6a2 2 0 1 0 0 .01M10 12a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01',plus:'M12 5v14M5 12h14',more:'M5 12h.01M12 12h.01M19 12h.01',search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',back:'M15 18l-6-6 6-6',dl:'M12 3v12M7 10l5 5 5-5M5 21h14',wa:'M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',copy:'M8 8h12v12H8zM4 16V4h12',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',x:'M6 6l12 12M18 6L6 18',print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',cash:'M2 6h20v12H2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',swap:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',note:'M5 3h10l4 4v14H5zM14 3v5h5M9 13h6M9 17h6',file:'M6 3h9l4 4v14H6zM9 12h6M9 16h4'};
const ic=(n,s=18)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='more'?3:1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;

const ST={"01":"Jammu & Kashmir","02":"Himachal Pradesh","03":"Punjab","04":"Chandigarh","05":"Uttarakhand","06":"Haryana","07":"Delhi","08":"Rajasthan","09":"Uttar Pradesh","10":"Bihar","11":"Sikkim","12":"Arunachal Pradesh","13":"Nagaland","14":"Manipur","15":"Mizoram","16":"Tripura","17":"Meghalaya","18":"Assam","19":"West Bengal","20":"Jharkhand","21":"Odisha","22":"Chhattisgarh","23":"Madhya Pradesh","24":"Gujarat","26":"Dadra & Nagar Haveli and Daman & Diu","27":"Maharashtra","29":"Karnataka","30":"Goa","31":"Lakshadweep","32":"Kerala","33":"Tamil Nadu","34":"Puducherry","35":"Andaman & Nicobar","36":"Telangana","37":"Andhra Pradesh","38":"Ladakh","97":"Other Territory"};
const stName=c=>ST[c]||'';
const stOpts=(sel,ph='Select state')=>`<option value="">${ph}</option>`+Object.entries(ST).map(([c,n])=>`<option value="${c}"${c===sel?' selected':''}>${esc(n)} (${c})</option>`).join('');
const RATES=[0,0.25,3,5,12,18,28,40];
const gstOpts=sel=>RATES.map(r=>`<option value="${r}"${+sel===r?' selected':''}>${r}%</option>`).join('');
const UNITS=['PCS','NOS','KG','GMS','LTR','ML','MTR','BOX','PKT','DOZ','SET','BAG','BTL','ROL','SQF','HRS'];
const MODES=['Cash','UPI','Bank Transfer','Cheque','Card'];
const modeOpts=sel=>MODES.map(m=>`<option${m===sel?' selected':''}>${m}</option>`).join('');
const ECATS=['Rent','Salary','Electricity','Transport','Office Supplies','Internet & Phone','Repairs','Marketing','Professional Fees','Bank Charges','Other'];
const DOC={
  sale:{label:'Invoice',plural:'Invoices',title:'TAX INVOICE',side:'sale',stock:-1,pl:'Bill To',ic:'receipt'},
  quote:{label:'Quotation',plural:'Quotations',title:'QUOTATION',side:'sale',stock:0,pl:'Quotation For',ic:'file'},
  cnote:{label:'Credit Note',plural:'Credit Notes',title:'CREDIT NOTE',side:'sale',stock:1,pl:'Issued To',ic:'note'},
  purchase:{label:'Purchase Bill',plural:'Purchase Bills',title:'PURCHASE BILL',side:'purchase',stock:1,pl:'Supplier',ic:'cart'},
  dnote:{label:'Debit Note',plural:'Debit Notes',title:'DEBIT NOTE',side:'purchase',stock:-1,pl:'Issued To',ic:'note'}};

/* ================= data ================= */
const DEF={name:'',gstin:'',state:'',addr:'',phone:'',email:'',web:'',pan:'',bankName:'',bankAcc:'',bankIfsc:'',bankBranch:'',upi:'',logo:'',logoW:0,logoH:0,sign:'',signW:0,signH:0,pre:{sale:'INV-',quote:'QT-',cnote:'CN-',purchase:'PB-',dnote:'DN-'},terms:'1. Goods once sold will not be taken back.\n2. Interest @18% p.a. will be charged on overdue bills.\n3. Subject to local jurisdiction.',comp:false,hsnSum:true,therm:'80'};
const KINDS=['item','party','doc','pay','exp','adj'];
const LEG={items:'item',parties:'party',invs:'doc'};
function normS(v){v=v||{};const s={...DEF,...v};s.pre={...DEF.pre,...(v.pre||{})};if(v.prefix&&!v.pre)s.pre.sale=v.prefix;if(typeof v.bank==='string'&&v.bank&&!v.bankName)s.bankName=v.bank;delete s.bank;delete s.prefix;return s}
const legacyDoc=v=>({...v,type:'sale',paid:+v.received||0,mode:'Cash'});
const empty=()=>({settings:normS({}),item:[],party:[],doc:[],pay:[],exp:[],adj:[]});
let D=empty(),ver=0;
const CFG=window.APP_CONFIG||{},CLOUD=!!(CFG.googleClientId&&CFG.licenseApi);
let LK='gstpro_v2',lic=null;
function loadLocal(key){let n=empty();try{const c=JSON.parse(localStorage.getItem(key)||'null');
  if(c)n={...empty(),...c,settings:normS(c.settings)};
  else if(key==='gstpro_v2'){const o=JSON.parse(localStorage.getItem('gstbill_v1')||'null');if(o){n.settings=normS(o.settings);n.item=o.items||[];n.party=o.parties||[];n.doc=(o.invs||[]).map(legacyDoc)}}}catch(e){}return n}
if(!CLOUD)D=loadLocal(LK);
const ro=()=>CLOUD&&!!lic&&lic.status!=='active';
const roMsg='Your plan has expired. Renew to create or change records.';
function norm(n){for(const p of n.party)if(!p.type)p.type='customer';for(const it of n.item){if(it.sale===undefined&&it.rate!==undefined)it.sale=+it.rate||0;if(it.track===undefined)it.track=false}return n}
norm(D);
const S=()=>D.settings;
const cache=()=>{try{localStorage.setItem(LK,JSON.stringify(D))}catch(e){}};
let col=null;
function changed(){ver++;cache()}
function put(kind,obj){
  if(ro()){toast(roMsg,1);return}
  if(kind==='settings')D.settings=obj;else{const a=D[kind],i=a.findIndex(x=>x.id===obj.id);if(i<0)a.push(obj);else a[i]=obj}
  changed();
  if(CLOUD)gsSave(kind,obj);
  else if(col)col.doc(kind==='settings'?'settings':kind+'_'+obj.id).set({kind,v:JSON.stringify(obj)}).catch(()=>toast('Could not save to cloud. Check your connection.',1));
}
function del(kind,id){
  if(ro()){toast(roMsg,1);return}
  D[kind]=D[kind].filter(x=>x.id!==id);changed();
  if(CLOUD)gsRemove(kind,id);
  else if(col){col.doc(kind+'_'+id).delete().catch(()=>{});const lg=Object.keys(LEG).find(k=>LEG[k]===kind);if(lg)col.doc(lg+'_'+id).delete().catch(()=>{})}
}
async function pushAll(){if(CLOUD){gsSave('settings',D.settings);for(const k of KINDS)for(const o of D[k])gsSave(k,o);return GS.q}if(!col)return;await col.doc('settings').set({kind:'settings',v:JSON.stringify(D.settings)});for(const k of KINDS)for(const o of D[k])await col.doc(k+'_'+o.id).set({kind:k,v:JSON.stringify(o)})}
function fromDocs(docs){
  const n=empty(),at={};
  for(const d of docs){
    const x=typeof d.data==='function'?d.data():d.data;if(!x||!x.kind)continue;
    let v;try{v=JSON.parse(x.v)}catch(e){continue}
    if(x.kind==='settings'){n.settings=normS(v);continue}
    let k=x.kind,leg=false;if(LEG[k]){leg=true;if(k==='invs')v=legacyDoc(v);k=LEG[k]}
    if(!n[k]||!v||!v.id)continue;
    const key=k+':'+v.id;
    if(at[key]!==undefined){if(!leg)n[k][at[key]]=v;continue}
    at[key]=n[k].length;n[k].push(v);
  }
  return n;
}
const findParty=n=>{n=String(n||'').trim().toLowerCase();return n?D.party.find(p=>p.name.toLowerCase()===n):null};

/* ================= calculations ================= */
function calc(d){
  const s=S(),comp=!!(s.comp&&DOC[d.type]&&DOC[d.type].side==='sale'),inter=!!(d.pstate&&s.state&&d.pstate!==s.state);
  let taxable=0,tax=0;const rate={},hsn={};
  const rows=(d.lines||[]).map(l=>{
    const q=+l.qty||0,rt=+l.rate||0,g=comp?0:(+l.gst||0),ds=+l.disc||0,gross=q*rt*(1-ds/100);
    const tx=r2(d.incl?gross/(1+g/100):gross),t=r2(tx*g/100);
    taxable+=tx;tax+=t;
    const ro=rate[g]||(rate[g]={tx:0,tax:0});ro.tx+=tx;ro.tax+=t;
    const hk=(l.hsn||'')+'|'+g,h=hsn[hk]||(hsn[hk]={hsn:l.hsn||'',g,tx:0,tax:0,qty:0,unit:l.unit||'',name:l.name||''});h.tx+=tx;h.tax+=t;h.qty+=q;
    return {...l,q,rt,ds,g,taxable:tx,tax:t,amt:r2(tx+t)};
  });
  taxable=r2(taxable);tax=r2(tax);
  const ch=r2(d.charges),raw=r2(taxable+tax+ch),total=d.round===false?raw:Math.round(raw),ro=r2(total-raw);
  const split=t=>inter?{cg:0,sg:0,ig:r2(t)}:{cg:r2(t/2),sg:r2(t-r2(t/2)),ig:0};
  const sp=split(tax);
  return {rows,taxable,tax,cg:sp.cg,sg:sp.sg,ig:sp.ig,inter,comp,ch,ro,total,rate,hsn:Object.values(hsn),split};
}
const CC=new WeakMap();
function C(d){const c=CC.get(d);if(c&&c.v===ver)return c.r;const r=calc(d);CC.set(d,{v:ver,r});return r}
function entries(pid){
  const out=[],add=o=>{if(!pid||o.pid===pid)out.push(o)};
  for(const p of D.party){const o=+p.open||0;if(o)add({pid:p.id,date:'',c:0,type:'Opening balance',no:'',dr:o>0?o:0,cr:o<0?-o:0})}
  for(const d of D.doc){
    if(!d.pid||d.type==='quote')continue;const t=C(d).total,pd=+d.paid||0,b={pid:d.pid,date:d.date,c:d.created||0,no:d.no,id:d.id};
    if(d.type==='sale'){add({...b,type:'Invoice',dr:t,cr:0});if(pd)add({...b,c:b.c+1,type:'Payment received ('+(d.mode||'Cash')+')',dr:0,cr:pd})}
    else if(d.type==='cnote')add({...b,type:'Credit note',dr:0,cr:t});
    else if(d.type==='purchase'){add({...b,type:'Purchase bill',dr:0,cr:t});if(pd)add({...b,c:b.c+1,type:'Payment made ('+(d.mode||'Cash')+')',dr:pd,cr:0})}
    else if(d.type==='dnote')add({...b,type:'Debit note',dr:t,cr:0});
  }
  for(const p of D.pay){if(!p.pid)continue;const a=+p.amount||0;add({pid:p.pid,date:p.date,c:p.created||0,no:p.ref||'',pay:p.id,type:(p.dir==='in'?'Payment received':'Payment made')+' ('+p.mode+')',dr:p.dir==='out'?a:0,cr:p.dir==='in'?a:0})}
  return out.sort((a,b)=>String(a.date).localeCompare(String(b.date))||a.c-b.c);
}
let IX=null,IXv=-1;
function ix(){
  if(IX&&IXv===ver)return IX;
  const byId={},byName={},stock={};
  for(const it of D.item){byId[it.id]=it;byName[String(it.name).toLowerCase()]=it;stock[it.id]=+it.open||0}
  const li=l=>byId[l.iid]||byName[String(l.name||'').toLowerCase()];
  for(const d of D.doc){const sg=(DOC[d.type]||{}).stock;if(!sg)continue;for(const l of d.lines||[]){const it=li(l);if(it)stock[it.id]+=sg*(+l.qty||0)}}
  for(const a of D.adj)if(stock[a.iid]!==undefined)stock[a.iid]+=+a.qty||0;
  const paid={};for(const p of D.pay)if(p.docId)paid[p.docId]=(paid[p.docId]||0)+(+p.amount||0);
  const bal={};for(const e of entries())bal[e.pid]=(bal[e.pid]||0)+e.dr-e.cr;
  IX={byId,byName,li,stock,paid,bal};IXv=ver;return IX;
}
const paidOf=d=>r2((+d.paid||0)+(ix().paid[d.id]||0));
const balOf=d=>r2(C(d).total-paidOf(d));
const pBal=p=>r2(ix().bal[p.id]||0);
function status(d){
  if(d.type==='quote')return d.conv?['Converted','ok']:(d.due&&d.due<today()?['Expired','']:['Open','pri']);
  if(d.type==='cnote'||d.type==='dnote')return ['Issued',''];
  const b=balOf(d);if(b<=0.004)return ['Paid','ok'];if(d.due&&d.due<today())return ['Overdue','bad'];
  return paidOf(d)>0?['Partial','warn']:['Unpaid','bad'];
}
const chip=([l,c])=>`<span class="chip ${c}">${l}</span>`;
function nextNo(type){const p=S().pre[type]||'';let m=0;for(const d of D.doc){if(d.type!==type)continue;const no=String(d.no||'');if(no.startsWith(p)){const n=parseInt(no.slice(p.length),10);if(n>m)m=n}}return p+String(m+1).padStart(3,'0')}
function docCogs(d){let c=0;for(const l of d.lines||[]){const it=ix().li(l);if(it)c+=(+l.qty||0)*(+it.purchase||0)}return r2(c)}
const expTax=e=>{const g=+e.gst||0,a=+e.amount||0,tx=r2(a/(1+g/100));return {tx,tax:r2(a-tx)}};
function outstanding(){
  let rec=0,pay=0;for(const p of D.party){const b=pBal(p);if(b>0)rec+=b;else pay-=b}
  for(const d of D.doc){if(d.pid)continue;if(d.type==='sale')rec+=Math.max(0,balOf(d));if(d.type==='purchase')pay+=Math.max(0,balOf(d))}
  return {rec:r2(rec),pay:r2(pay)};
}
function words(n){
  n=Math.floor(Math.abs(n));if(!n)return 'Zero';
  const a=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'],b=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  const two=x=>x<20?a[x]:b[Math.floor(x/10)]+(x%10?' '+a[x%10]:''),three=x=>(x>=100?a[Math.floor(x/100)]+' Hundred'+(x%100?' ':''):'')+(x%100?two(x%100):'');
  const o=[],cr=Math.floor(n/1e7);n%=1e7;const l=Math.floor(n/1e5);n%=1e5;const th=Math.floor(n/1e3);n%=1e3;
  if(cr)o.push((cr>999?words(cr):three(cr))+' Crore');if(l)o.push(two(l)+' Lakh');if(th)o.push(two(th)+' Thousand');if(n)o.push(three(n));return o.join(' ');
}
const amtWords=n=>{const r=Math.floor(Math.abs(n)),p=Math.round((Math.abs(n)-r)*100);return 'Rupees '+words(r)+(p?' and '+words(p)+' Paise':'')+' Only'};

/* ================= period ================= */
let per={k:'month',f:'',t:''};
const PERS=[['today','Today'],['month','This month'],['last','Last month'],['quarter','This quarter'],['fy','This financial year'],['lastfy','Last financial year'],['all','All time'],['custom','Custom range']];
function range(){
  const n=new Date(),y=n.getFullYear(),m=n.getMonth(),mk=(a,b,c)=>ymd(new Date(a,b,c));
  switch(per.k){
    case 'today':return [today(),today()];
    case 'month':return [mk(y,m,1),mk(y,m+1,0)];
    case 'last':return [mk(y,m-1,1),mk(y,m,0)];
    case 'quarter':{const q=Math.floor(m/3)*3;return [mk(y,q,1),mk(y,q+3,0)]}
    case 'fy':{const f=m>=3?y:y-1;return [mk(f,3,1),mk(f+1,2,31)]}
    case 'lastfy':{const f=(m>=3?y:y-1)-1;return [mk(f,3,1),mk(f+1,2,31)]}
    case 'custom':return [per.f,per.t];
    default:return ['',''];
  }
}
const inR=(d,[f,t])=>(!f||String(d)>=f)&&(!t||String(d)<=t);
const perLabel=()=>{const [f,t]=range();if(!f&&!t)return 'All time';return (PERS.find(p=>p[0]===per.k)||['',''])[1]+(per.k==='custom'||per.k==='all'?'':'')+` · ${dfmt(f)} – ${dfmt(t)}`};
const perBar=()=>`<div class="perbar"><select data-per aria-label="Period">${PERS.map(([k,l])=>`<option value="${k}"${per.k===k?' selected':''}>${l}</option>`).join('')}</select>${per.k==='custom'?`<input type="date" data-perf value="${esc(per.f)}" aria-label="From date"><input type="date" data-pert value="${esc(per.t)}" aria-label="To date">`:''}</div>`;

/* ================= UI primitives ================= */
let busy=0;
function setHTML(el,h){if(!el)return;const ae=document.activeElement;if(ae&&ae!==document.body&&el.contains(ae)){busy++;try{ae.blur()}finally{busy--}}el.innerHTML=h}
let toastT;
function toast(m,err){const t=$('#toast');t.textContent=m;t.classList.toggle('err',!!err);t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800)}
function table(cols,rows,emptyMsg){
  if(!rows.length)return `<div class="empty">${emptyMsg}</div>`;
  const tpl=cols.filter(c=>!/\bmo\b/.test(c.cls||'')).map(c=>c.w||'minmax(0,1fr)').join(' ');
  const cl=c=>[c.r?'r':'',c.cls||''].join(' ').trim();
  return `<div class="lst" style="--cols:${tpl}"><div class="lh">${cols.map(c=>`<div class="${cl(c)}">${c.t}</div>`).join('')}</div>${rows.map(r=>`<div class="lr" ${r.a} tabindex="0">${r.c.map((v,i)=>`<div class="${cl(cols[i])}">${v}</div>`).join('')}</div>`).join('')}</div>`;
}
let shSave=null,shDel=null,shItem=null;
function sheet(title,body,foot,mount){
  $('#shT').textContent=title;$('#shB').innerHTML=body;$('#shF').innerHTML=foot||'';$('#sheet').hidden=false;document.body.classList.add('noscroll');
  $('#shB').scrollTop=0;if(mount)mount();
}
function closeSheet(){$('#sheet').hidden=true;document.body.classList.remove('noscroll');shSave=shDel=null}
const sfoot=canDel=>`${canDel?`<button class="btn danger" data-act="shdel">${ic('trash',16)}Delete</button>`:''}<span class="sp"></span><button class="btn" data-act="shclose">Cancel</button><button class="btn pri" data-act="shsave">Save</button>`;
let dlgRes=null;
function confirmBox(msg,ok='Delete'){$('#dlgM').textContent=msg;$('#dlgOk').textContent=ok;$('#dlgOk').className='btn '+(ok==='Delete'?'danger':'pri');$('#dlg').hidden=false;return new Promise(r=>{dlgRes=r})}
function dlgDone(v){$('#dlg').hidden=true;const r=dlgRes;dlgRes=null;r&&r(v)}
async function saveFile(name,data){
  let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){}
  if(!dl)return toast('Downloads are not available in this view. Open the app in a browser.',1);
  try{await dl.save({filename:name,data});toast('File saved')}
  catch(e){if(e&&e.code==='declined')return;toast(e&&e.code==='host_unavailable'?'This app cannot save files. Open in a browser.':'Download failed. Please try again.',1)}
}
function csv(name,head,rows){const q=v=>{v=v&&typeof v==='object'?v.v:v;return '"'+String(v??'').replace(/"/g,'""')+'"'};saveFile(name,'﻿'+[head,...rows].map(r=>r.map(q).join(',')).join('\r\n'))}
const loadJs=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
let libP=null,qrP=null;
const qrLib=()=>qrP||(qrP=loadJs('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js').then(()=>{if(window.qrcode&&qrcode.stringToBytesFuncs)qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']}).catch(e=>{qrP=null;throw e}));
const libs=()=>libP||(libP=(async()=>{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');await loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js');await qrLib()})().catch(e=>{libP=null;throw e}));
function qrMatrix(text){const q=qrcode(0,'M');q.addData(text);q.make();return q}
function qrSvg(text,px=96){const q=qrMatrix(text),n=q.getModuleCount();let p='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))p+=`M${c} ${r}h1v1h-1z`;return `<svg viewBox="-2 -2 ${n+4} ${n+4}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="UPI QR code"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${p}" fill="#000"/></svg>`}
const upiAmt=d=>d.type==='sale'?balOf(d):d.type==='quote'?C(d).total:0;
const upiStr=(d,amt)=>{const s=S();return `upi://pay?pa=${encodeURIComponent(s.upi)}&pn=${encodeURIComponent(s.name||'')}&am=${(+amt).toFixed(2)}&cu=INR&tn=${encodeURIComponent(d.no||'')}`};
const waUrl=(ph,t)=>{let n=String(ph||'').replace(/\D/g,'');if(n.length===10)n='91'+n;return 'https://wa.me/'+n+'?text='+encodeURIComponent(t)};

/* ================= routing & shell ================= */
const NAV=[['dash','Dashboard','grid'],['sales','Sales','receipt'],['purchases','Purchases','cart'],['payments','Payments','wallet'],['expenses','Expenses','rupee'],['items','Items','box'],['parties','Parties','users'],['reports','Reports','chart'],['settings','Settings','gear']];
let RT={p:'dash',s:'',id:''},ed=null,q='',flt='all',sDirty=false,simg=null,repParty='',curRep=null;
function nav(p,s='',id=''){if(RT.p==='edit')ed=null;RT={p,s,id};q='';flt='all';sDirty=false;window.scrollTo(0,0);render()}
function group(){
  if(RT.p==='view'||RT.p==='edit'){const d=RT.p==='edit'?ed:D.doc.find(x=>x.id===RT.id);return d&&DOC[d.type].side==='purchase'?'purchases':'sales'}
  return {party:'parties',report:'reports'}[RT.p]||RT.p;
}
function brand(){
  const s=S(),ini=(s.name||'G').trim().charAt(0).toUpperCase()||'G';
  $('#brand').innerHTML=`<div class="lg">${okImg(s.logo)?`<img src="${esc(s.logo)}" alt="">`:esc(ini)}</div><div><b>${esc(s.name||'Your Business')}</b><small>${s.gstin?'GSTIN '+esc(s.gstin):esc(CFG.appName||'GST Billing')}</small></div>`;
  const ac=$('#acct');if(ac)ac.innerHTML=acctHTML();
}
function lists(){
  $('#plist').innerHTML=D.party.map(p=>`<option value="${esc(p.name)}"></option>`).join('');
  $('#ilist').innerHTML=D.item.map(i=>`<option value="${esc(i.name)}">${i.code?esc(i.code):''}</option>`).join('');
  $('#ulist').innerHTML=UNITS.map(u=>`<option value="${u}"></option>`).join('');
  const cats=[...new Set([...ECATS,...D.exp.map(e=>e.cat).filter(Boolean)])];$('#clist').innerHTML=cats.map(c=>`<option value="${esc(c)}"></option>`).join('');
}
const PAGES={dash:pDash,sales:pSales,purchases:pPurch,payments:pPays,expenses:pExp,items:pItems,parties:pParties,party:pParty,reports:pReports,report:pReport,settings:pSettings,view:pView};
function render(){
  const g=group(),moreG=['purchases','payments','expenses','parties','reports','settings'].includes(g);
  $$('#snav [data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===g));
  $$('#bnav button').forEach(b=>b.classList.toggle('on',b.dataset.nav===g||(b.dataset.act==='more'&&moreG)));
  brand();lists();
  document.body.classList.toggle('editing',RT.p==='edit');
  if(RT.p==='edit')return;
  if(RT.p==='settings'&&sDirty)return;
  $('#ebar').hidden=true;
  const fe=document.activeElement,fq2=fe&&fe.matches&&fe.matches('[data-q]');
  const out=(PAGES[RT.p]||pDash)();
  $('#ptitle').textContent=out.title;setHTML($('#pact'),out.act||'');setHTML($('#main'),banner()+out.html);
  if(out.after)out.after();
  if(fq2){const i=$('[data-q]');if(i){i.focus();const n=i.value.length;try{i.setSelectionRange(n,n)}catch(e){}}}
}
const search=ph=>`<div class="srch">${ic('search',16)}<input type="search" data-q placeholder="${ph}" value="${esc(q)}" aria-label="Search"></div>`;
const newBtn=(k,label)=>`<button class="btn pri" data-new="${k}">${ic('plus',16)}<span class="lbl">${label}</span></button>`;

/* ================= pages ================= */
function pDash(){
  const rg=range();let sales=0,sc=0,stx=0,cogs=0,purch=0,pc=0,expn=0,etx=0;
  for(const d of D.doc){if(!inR(d.date,rg))continue;const c=C(d);
    if(d.type==='sale'){sales+=c.total;sc++;stx+=c.taxable;cogs+=docCogs(d)}
    else if(d.type==='cnote'){sales-=c.total;stx-=c.taxable;cogs-=docCogs(d)}
    else if(d.type==='purchase'){purch+=c.total;pc++}else if(d.type==='dnote')purch-=c.total}
  let ec=0;for(const e of D.exp)if(inR(e.date,rg)){expn+=+e.amount||0;etx+=expTax(e).tx;ec++}
  const profit=r2(stx-cogs-etx),o=outstanding();
  // 6 month chart
  const n=new Date(),ms=[];for(let k=5;k>=0;k--){const dt=new Date(n.getFullYear(),n.getMonth()-k,1);ms.push({key:ymd(dt).slice(0,7),m:dt.getMonth(),s:0,p:0})}
  for(const d of D.doc){const m=ms.find(x=>String(d.date).startsWith(x.key));if(!m)continue;const t=C(d).total;if(d.type==='sale')m.s+=t;else if(d.type==='cnote')m.s-=t;else if(d.type==='purchase')m.p+=t;else if(d.type==='dnote')m.p-=t}
  const mx=Math.max(1,...ms.map(m=>Math.max(m.s,m.p)));
  const low=D.item.filter(it=>it.track&&(+it.min>0?ix().stock[it.id]<=+it.min:ix().stock[it.id]<=0)).slice(0,8);
  const tx=[...D.doc.filter(d=>d.type!=='quote').map(d=>({k:'doc',id:d.id,date:d.date,c:d.created,t:DOC[d.type].label,no:d.no,who:d.pname,amt:C(d).total,sign:DOC[d.type].side==='sale'?1:-1})),
    ...D.pay.map(p=>({k:'pay',id:p.id,date:p.date,c:p.created,t:p.dir==='in'?'Payment In':'Payment Out',no:p.mode,who:p.pname,amt:+p.amount,sign:p.dir==='in'?1:-1})),
    ...D.exp.map(e=>({k:'exp',id:e.id,date:e.date,c:e.created,t:'Expense',no:e.cat,who:e.vendor||e.cat,amt:+e.amount,sign:-1}))].sort(byNew).slice(0,8);
  const s=S();
  return {title:'Dashboard',act:'',html:`
  ${!s.name||!s.state?`<div class="card" style="border-color:var(--pri);display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 260px"><h3 style="font-size:15.5px">Complete your business profile</h3><div class="muted" style="font-size:13.5px;margin-top:3px">Name, GSTIN and state are printed on every invoice and decide CGST/SGST or IGST.</div></div><button class="btn pri" data-nav="settings">Open settings</button></div>`:''}
  <div class="tool"><div class="qa">${['sale','quote','purchase'].map(t=>`<button class="btn sm" data-new="${t}">${ic(DOC[t].ic,15)}${DOC[t].label}</button>`).join('')}<button class="btn sm" data-new="payin">${ic('wallet',15)}Payment In</button><button class="btn sm" data-new="exp">${ic('rupee',15)}Expense</button></div>${perBar()}</div>
  <div class="kpis">
    <div class="kpi pri"><span>Sales</span><b>${inr(sales)}</b><small>${sc} invoice${sc===1?'':'s'}</small></div>
    <div class="kpi"><span>Purchases</span><b>${inr(purch)}</b><small>${pc} bill${pc===1?'':'s'}</small></div>
    <div class="kpi"><span>Expenses</span><b>${inr(expn)}</b><small>${ec} entr${ec===1?'y':'ies'}</small></div>
    <div class="kpi ${profit<0?'bad':''}"><span>Profit (est.)</span><b>${inr(profit)}</b><small>excl. GST</small></div>
    <div class="kpi ok"><span>To receive</span><b>${inr(o.rec)}</b><small>all customers</small></div>
    <div class="kpi bad"><span>To pay</span><b>${inr(o.pay)}</b><small>all suppliers</small></div>
  </div>
  <div class="cols2">
    <div class="card"><div class="ch"><h3>Sales vs purchases</h3><div class="lgd"><span><i class="bs"></i>Sales</span><span><i class="bp"></i>Purchases</span></div></div>
      <div class="chart"><div class="bars">${ms.map(m=>`<div class="bcol"><div class="bpair"><i class="bs" style="height:${Math.max(0,m.s)/mx*100}%" title="Sales ${inr(m.s)}"></i><i class="bp" style="height:${Math.max(0,m.p)/mx*100}%" title="Purchases ${inr(m.p)}"></i></div></div>`).join('')}</div>
      <div class="blab">${ms.map(m=>`<div><b>${MN[m.m]}</b><span>${cmp(m.s)}</span></div>`).join('')}</div></div></div>
    <div class="card"><div class="ch"><h3>Low stock</h3><button class="btn sm ghost" data-nav="items:low">View all</button></div>
      ${low.length?`<div class="mini">${low.map(it=>`<div class="mr" data-open="item:${esc(it.id)}" style="cursor:pointer"><span>${esc(it.name)}</span><b class="amt-bad">${fq(ix().stock[it.id])} ${esc(it.unit||'')}</b></div>`).join('')}</div>`:'<div class="empty" style="padding:24px 0">All tracked items are in stock.</div>'}</div>
  </div>
  <div class="card np"><div class="ch" style="padding:16px 18px 0"><h3>Recent transactions</h3></div>
  ${table([{t:'Date',w:'110px'},{t:'Type',w:'130px'},{t:'Ref',w:'minmax(0,.8fr)'},{t:'Party / Category',w:'minmax(0,1.6fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Amount',w:'140px',r:1,cls:'a'}],
    tx.map(x=>({a:`data-open="${x.k}:${esc(x.id)}"`,c:[esc(dfmt(x.date)),esc(x.t),esc(x.no),esc(x.who||'-'),`${esc(x.t)} · ${esc(dfmt(x.date))}`,`<span class="${x.sign>0?'':'muted'}">${inr(x.amt)}</span>`]})),'No transactions yet. Create your first invoice to get started.')}</div>`};
}

function docList(types,type,page){
  const rg=range(),T=DOC[type];let L=D.doc.filter(d=>d.type===type&&inR(d.date,rg));
  const qq=q.trim().toLowerCase();if(qq)L=L.filter(d=>[d.no,d.pname,d.pphone,d.pgstin,d.ref].some(x=>String(x||'').toLowerCase().includes(qq)));
  const payable=type==='sale'||type==='purchase';
  const all=L;if(payable&&flt!=='all')L=L.filter(d=>status(d)[0].toLowerCase()===flt||(flt==='unpaid'&&status(d)[0]==='Partial'));
  L.sort(byNew);
  let tot=0,pd=0,bal=0;for(const d of all){tot+=C(d).total;if(payable){pd+=paidOf(d);bal+=balOf(d)}}
  const cols=[{t:'Date',w:'112px'},{t:'Number',w:'minmax(0,.9fr)'},{t:T.side==='sale'?'Customer':'Supplier',w:'minmax(0,1.7fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Status',w:'110px',cls:'a2'},{t:'Amount',w:'130px',r:1,cls:'a'}];
  if(payable)cols.push({t:'Balance',w:'130px',r:1});
  const rows=L.map(d=>{const c=[esc(dfmt(d.date)),esc(d.no),esc(d.pname||'-'),`${esc(d.no)} · ${esc(dfmt(d.date))}`,chip(status(d)),inr(C(d).total)];if(payable){const b=balOf(d);c.push(b>0.004?`<span class="amt-bad">${inr(b)}</span>`:'<span class="muted">—</span>')}return {a:`data-open="doc:${esc(d.id)}"`,c}});
  return {title:page==='sales'?'Sales':'Purchases',act:newBtn(type,'New '+T.label),html:`
  <div class="tabs">${types.map(t=>`<button class="tab${t===type?' on':''}" data-nav="${page}:${t}">${DOC[t].plural}</button>`).join('')}</div>
  <div class="tool">${search('Search number, party or GSTIN')}${payable?`<div class="seg">${['all','unpaid','overdue','paid'].map(f=>`<button data-flt="${f}" class="${flt===f?'on':''}">${f[0].toUpperCase()+f.slice(1)}</button>`).join('')}</div>`:''}${perBar()}</div>
  <div class="strip"><div><span>${T.plural}</span><b>${all.length}</b></div><div><span>Total value</span><b>${inr(tot)}</b></div>${payable?`<div><span>${type==='sale'?'Received':'Paid'}</span><b class="amt-ok">${inr(pd)}</b></div><div><span>Balance due</span><b class="amt-bad">${inr(bal)}</b></div>`:`<div><span>Period</span><b style="font-size:14px">${esc(PERS.find(p=>p[0]===per.k)[1])}</b></div><div><span>Average</span><b>${inr(all.length?tot/all.length:0)}</b></div>`}</div>
  <div class="card np">${table(cols,rows,qq||flt!=='all'?'No matching records.':`No ${T.plural.toLowerCase()} in this period.`)}</div>`};
}
function pSales(){return docList(['sale','quote','cnote'],DOC[RT.s]&&DOC[RT.s].side==='sale'?RT.s:'sale','sales')}
function pPurch(){return docList(['purchase','dnote'],DOC[RT.s]&&DOC[RT.s].side==='purchase'?RT.s:'purchase','purchases')}

function pPays(){
  const dir=RT.s==='out'?'out':'in',rg=range();let L=D.pay.filter(p=>p.dir===dir&&inR(p.date,rg));
  const qq=q.trim().toLowerCase();if(qq)L=L.filter(p=>[p.pname,p.ref,p.mode,p.notes].some(x=>String(x||'').toLowerCase().includes(qq)));
  L.sort(byNew);const tot=L.reduce((a,p)=>a+(+p.amount||0),0);const bym={};for(const p of L)bym[p.mode]=(bym[p.mode]||0)+(+p.amount||0);
  const top=Object.entries(bym).sort((a,b)=>b[1]-a[1]).slice(0,2);
  return {title:'Payments',act:newBtn(dir==='in'?'payin':'payout',dir==='in'?'Receive Payment':'Make Payment'),html:`
  <div class="tabs"><button class="tab${dir==='in'?' on':''}" data-nav="payments:in">Received</button><button class="tab${dir==='out'?' on':''}" data-nav="payments:out">Paid</button></div>
  <div class="tool">${search('Search party, mode or reference')}${perBar()}</div>
  <div class="strip"><div><span>Payments</span><b>${L.length}</b></div><div><span>Total ${dir==='in'?'received':'paid'}</span><b class="${dir==='in'?'amt-ok':''}">${inr(tot)}</b></div>${[0,1].map(i=>`<div><span>${top[i]?esc(top[i][0]):'—'}</span><b>${top[i]?inr(top[i][1]):'—'}</b></div>`).join('')}</div>
  <div class="card np">${table([{t:'Date',w:'112px'},{t:'Party',w:'minmax(0,1.6fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Mode',w:'130px'},{t:'Against',w:'minmax(0,.9fr)'},{t:'Reference',w:'minmax(0,.9fr)'},{t:'Amount',w:'130px',r:1,cls:'a'}],
    L.map(p=>{const d=D.doc.find(x=>x.id===p.docId);return {a:`data-open="pay:${esc(p.id)}"`,c:[esc(dfmt(p.date)),esc(p.pname||'-'),`${esc(p.mode)} · ${esc(dfmt(p.date))}`,esc(p.mode),d?esc(d.no):'<span class="muted">On account</span>',esc(p.ref||'—'),inr(p.amount)]}}),'No payments in this period.')}</div>`};
}
function pExp(){
  const rg=range();let L=D.exp.filter(e=>inR(e.date,rg));const qq=q.trim().toLowerCase();
  if(qq)L=L.filter(e=>[e.cat,e.vendor,e.notes,e.mode].some(x=>String(x||'').toLowerCase().includes(qq)));
  L.sort(byNew);let tot=0,gst=0;const byc={};for(const e of L){tot+=+e.amount||0;gst+=expTax(e).tax;byc[e.cat]=(byc[e.cat]||0)+(+e.amount||0)}
  const top=Object.entries(byc).sort((a,b)=>b[1]-a[1])[0];
  return {title:'Expenses',act:newBtn('exp','Add Expense'),html:`
  <div class="tool">${search('Search category, vendor or note')}${perBar()}</div>
  <div class="strip"><div><span>Entries</span><b>${L.length}</b></div><div><span>Total spent</span><b>${inr(tot)}</b></div><div><span>GST input</span><b>${inr(gst)}</b></div><div><span>${top?esc(top[0]):'Top category'}</span><b>${top?inr(top[1]):'—'}</b></div></div>
  <div class="card np">${table([{t:'Date',w:'112px'},{t:'Category',w:'minmax(0,1.1fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Vendor',w:'minmax(0,1.2fr)'},{t:'Mode',w:'120px'},{t:'GST',w:'80px',r:1},{t:'Amount',w:'130px',r:1,cls:'a'}],
    L.map(e=>({a:`data-open="exp:${esc(e.id)}"`,c:[esc(dfmt(e.date)),esc(e.cat),`${esc(e.vendor||e.mode)} · ${esc(dfmt(e.date))}`,esc(e.vendor||'—'),esc(e.mode),(+e.gst||0)+'%',inr(e.amount)]})),'No expenses in this period.')}</div>`};
}
function pItems(){
  const lowOnly=RT.s==='low',X=ix();let L=[...D.item];const qq=q.trim().toLowerCase();
  if(qq)L=L.filter(i=>[i.name,i.code,i.hsn,i.cat].some(x=>String(x||'').toLowerCase().includes(qq)));
  const isLow=i=>i.track&&(+i.min>0?X.stock[i.id]<=+i.min:X.stock[i.id]<=0);
  if(lowOnly)L=L.filter(isLow);
  L.sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  let val=0,lowc=0;for(const i of D.item){if(i.track){val+=Math.max(0,X.stock[i.id])*(+i.purchase||0);if(isLow(i))lowc++}}
  return {title:'Items',act:newBtn('item','New Item'),html:`
  <div class="tool">${search('Search name, code, HSN or category')}<div class="seg"><button data-nav="items" class="${lowOnly?'':'on'}">All</button><button data-nav="items:low" class="${lowOnly?'on':''}">Low stock</button></div></div>
  <div class="strip"><div><span>Items</span><b>${D.item.length}</b></div><div><span>Stock value</span><b>${inr(val)}</b></div><div><span>Low stock</span><b class="${lowc?'amt-bad':''}">${lowc}</b></div><div><span>Tracked</span><b>${D.item.filter(i=>i.track).length}</b></div></div>
  <div class="card np">${table([{t:'Item',w:'minmax(0,2fr)',cls:'p'},{t:'',cls:'mo s'},{t:'HSN/SAC',w:'110px'},{t:'GST',w:'70px',r:1},{t:'Sale price',w:'120px',r:1},{t:'Purchase price',w:'130px',r:1},{t:'Stock',w:'120px',r:1,cls:'a'}],
    L.map(i=>{const st=X.stock[i.id];return {a:`data-open="item:${esc(i.id)}"`,c:[`${esc(i.name)}${i.code?` <span class="muted" style="font-weight:400">· ${esc(i.code)}</span>`:''}`,`${inr(i.sale)}${i.hsn?' · HSN '+esc(i.hsn):''}`,esc(i.hsn||'—'),(+i.gst||0)+'%',inr(i.sale),inr(i.purchase),i.track?`<span class="${isLow(i)?'amt-bad':''}">${fq(st)} ${esc(i.unit||'')}</span>`:'<span class="muted">Not tracked</span>']}}),lowOnly?'No low stock items.':qq?'No matching items.':'No items yet. Items you bill are added here automatically.')}</div>`};
}
function pParties(){
  const t=['customer','supplier'].includes(RT.s)?RT.s:'all';let L=D.party.filter(p=>t==='all'||p.type===t||p.type==='both');
  const qq=q.trim().toLowerCase();if(qq)L=L.filter(p=>[p.name,p.phone,p.gstin,p.email].some(x=>String(x||'').toLowerCase().includes(qq)));
  L.sort((a,b)=>String(a.name).localeCompare(String(b.name)));const o=outstanding();
  const bh=p=>{const b=pBal(p);return Math.abs(b)<0.005?'<span class="muted">Settled</span>':b>0?`<span class="amt-ok">${inr(b)}</span>`:`<span class="amt-bad">${inr(-b)}</span>`};
  const bl=p=>{const b=pBal(p);return Math.abs(b)<0.005?'':b>0?'<span class="chip ok">To receive</span>':'<span class="chip bad">To pay</span>'};
  return {title:'Parties',act:newBtn('party','New Party'),html:`
  <div class="tabs">${[['all','All'],['customer','Customers'],['supplier','Suppliers']].map(([k,l])=>`<button class="tab${t===k?' on':''}" data-nav="parties:${k}">${l}</button>`).join('')}</div>
  <div class="tool">${search('Search name, phone or GSTIN')}</div>
  <div class="strip"><div><span>Parties</span><b>${D.party.length}</b></div><div><span>To receive</span><b class="amt-ok">${inr(o.rec)}</b></div><div><span>To pay</span><b class="amt-bad">${inr(o.pay)}</b></div><div><span>With GSTIN</span><b>${D.party.filter(p=>p.gstin).length}</b></div></div>
  <div class="card np">${table([{t:'Name',w:'minmax(0,1.8fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Type',w:'110px'},{t:'Phone',w:'140px'},{t:'GSTIN',w:'minmax(0,1.1fr)'},{t:'',w:'110px',cls:'a2'},{t:'Balance',w:'130px',r:1,cls:'a'}],
    L.map(p=>({a:`data-open="party:${esc(p.id)}"`,c:[esc(p.name),esc(p.phone||p.gstin||(p.type[0].toUpperCase()+p.type.slice(1))),esc(p.type==='both'?'Both':p.type[0].toUpperCase()+p.type.slice(1)),esc(p.phone||'—'),esc(p.gstin||'—'),bl(p),bh(p)]})),qq?'No matching parties.':'No parties yet. Customers and suppliers are added automatically when you bill them.')}</div>`};
}
function pParty(){
  const p=D.party.find(x=>x.id===RT.id);if(!p){RT={p:'parties',s:'',id:''};return pParties()}
  const b=pBal(p),E=entries(p.id);let run=0;
  const rows=E.map(e=>{run=r2(run+e.dr-e.cr);return {e,run}}).reverse();
  const s=S(),docs=D.doc.filter(d=>d.pid===p.id);
  const rem=b>0.004&&p.phone?waUrl(p.phone,`Dear ${p.name},\n\nThis is a gentle reminder that ${inr(b)} is pending against your account with ${s.name||'us'}.${s.upi?`\nUPI: ${s.upi}`:''}\n\nThank you.`):'';
  return {title:p.name,act:`<button class="btn" data-act="pedit">${ic('edit',16)}<span class="lbl">Edit</span></button>`,html:`
  <div class="vhead"><button class="btn ghost" data-nav="parties">${ic('back',16)}Parties</button></div>
  <div class="card"><div class="phead"><div><h2>${esc(p.name)}</h2><div class="muted" style="font-size:13.5px;line-height:1.7">${[p.type==='both'?'Customer & supplier':p.type==='customer'?'Customer':'Supplier',p.phone,p.email,p.gstin&&'GSTIN '+p.gstin,p.state&&stName(p.state)].filter(Boolean).map(esc).join(' · ')}${p.addr?'<br>'+esc(p.addr):''}</div></div>
  <div class="pbal"><span>${Math.abs(b)<0.005?'Balance':b>0?'To receive':'To pay'}</span><b class="${b>0.004?'amt-ok':b<-0.004?'amt-bad':''}">${inr(Math.abs(b))}</b></div></div>
  <div class="row" style="margin-top:14px">${p.type!=='supplier'?`<button class="btn pri sm" data-act="pnew" data-t="sale">${ic('plus',15)}Invoice</button>`:''}${p.type!=='customer'?`<button class="btn sm" data-act="pnew" data-t="purchase">${ic('plus',15)}Purchase</button>`:''}<button class="btn sm" data-act="ppay">${ic('wallet',15)}Record payment</button><button class="btn sm" data-act="pstmt">${ic('file',15)}Statement</button>${rem?`<a class="btn sm wa" href="${esc(rem)}" target="_blank" rel="noopener">${ic('wa',15)}Send reminder</a>`:''}</div></div>
  <div class="strip"><div><span>Invoices</span><b>${docs.filter(d=>d.type==='sale').length}</b></div><div><span>Total sales</span><b>${inr(docs.filter(d=>d.type==='sale').reduce((a,d)=>a+C(d).total,0))}</b></div><div><span>Purchases</span><b>${inr(docs.filter(d=>d.type==='purchase').reduce((a,d)=>a+C(d).total,0))}</b></div><div><span>Payments</span><b>${D.pay.filter(x=>x.pid===p.id).length}</b></div></div>
  <div class="card np"><div class="ch" style="padding:16px 18px 0"><h3>Ledger</h3></div>
  ${table([{t:'Date',w:'112px'},{t:'Particulars',w:'minmax(0,1.6fr)',cls:'p'},{t:'',cls:'mo s'},{t:'Ref',w:'minmax(0,.8fr)'},{t:'Debit',w:'120px',r:1},{t:'Credit',w:'120px',r:1},{t:'Balance',w:'140px',r:1,cls:'a'}],
    rows.map(({e,run})=>({a:e.id?`data-open="doc:${esc(e.id)}"`:e.pay?`data-open="pay:${esc(e.pay)}"`:'',c:[e.date?esc(dfmt(e.date)):'—',esc(e.type),`${esc(e.no||'')}${e.no?' · ':''}${e.dr?'Dr '+inr(e.dr):'Cr '+inr(e.cr)}`,esc(e.no||'—'),e.dr?inr(e.dr):'',e.cr?inr(e.cr):'',`${inr(Math.abs(run))} ${run>=0?'Dr':'Cr'}`]})),'No transactions with this party yet.')}</div>`};
}

const REPS=[['sales','Sales Register','Every invoice and credit note with tax breakup','receipt'],['purchases','Purchase Register','Every purchase bill and debit note','cart'],['gstr1','GSTR-1 Summary','B2B, B2C, credit notes and HSN summary','file'],['gstr3b','GSTR-3B Summary','Output tax, input tax credit and net payable','file'],['pnl','Profit & Loss','Sales, cost of goods, expenses and profit','chart'],['ledger','Party Statement','Running balance for any customer or supplier','users'],['outstanding','Outstanding','Amounts to receive and to pay, by party','wallet'],['daybook','Day Book','All transactions in date order','note'],['itemsales','Item-wise Sales','Quantity and value sold per item','box'],['stock','Stock Summary','Current stock, valuation and low stock','box'],['expcat','Expenses by Category','Spending grouped by category','rupee']];
function pReports(){return {title:'Reports',act:'',html:`<div class="repgrid">${REPS.map(([k,t,d,i])=>`<button class="repc" data-nav="report:${k}"><span class="ri">${ic(i,18)}</span><span><b>${t}</b><span>${d}</span></span></button>`).join('')}</div>`}}
const N=(v)=>({n:1,v:r2(v)});
function repData(k){
  const rg=range(),s=S(),inPer=d=>inR(d.date,rg),sum=(rows,i)=>r2(rows.reduce((a,r)=>a+(+((r[i]&&r[i].v!==undefined)?r[i].v:r[i])||0),0));
  const num=t=>({t,n:1});
  if(k==='sales'||k==='purchases'){
    const types=k==='sales'?['sale','cnote']:['purchase','dnote'];
    const L=D.doc.filter(d=>types.includes(d.type)&&inPer(d)).sort(byOld);
    const rows=L.map(d=>{const c=C(d),m=d.type===types[1]?-1:1;return [dfmt(d.date),DOC[d.type].label,d.no,d.pname,d.pgstin||'',r2(m*c.taxable),r2(m*c.cg),r2(m*c.sg),r2(m*c.ig),r2(m*c.total)]});
    const cols=[{t:'Date'},{t:'Type'},{t:'Number'},{t:'Party'},{t:'GSTIN'},num('Taxable'),num('CGST'),num('SGST'),num('IGST'),num('Total')];
    return {sec:[{h:k==='sales'?'Sales register':'Purchase register',cols,rows,foot:['Total','','','','',...[5,6,7,8,9].map(i=>sum(rows,i))]}]};
  }
  if(k==='gstr1'){
    const L=D.doc.filter(d=>(d.type==='sale'||d.type==='cnote')&&inPer(d)).sort(byOld);
    const b2b=[],b2c={},cdn=[],hsn={};
    for(const d of L){const c=C(d),m=d.type==='cnote'?-1:1;
      for(const h of c.hsn){const key=h.hsn+'|'+h.g;const o=hsn[key]||(hsn[key]={hsn:h.hsn||'—',name:h.name,unit:h.unit,g:h.g,qty:0,tx:0,ig:0,cg:0,sg:0});const sp=c.split(h.tax);o.qty+=m*h.qty;o.tx+=m*h.tx;o.ig+=m*sp.ig;o.cg+=m*sp.cg;o.sg+=m*sp.sg}
      if(d.type==='cnote'){cdn.push([d.pgstin||'—',d.pname,d.no,dfmt(d.date),d.ref||'',c.total,c.taxable,c.ig,c.cg,c.sg]);continue}
      if(d.pgstin)b2b.push([d.pgstin,d.pname,d.no,dfmt(d.date),stName(d.pstate||s.state),c.total,c.taxable,c.ig,c.cg,c.sg]);
      else for(const [g,v] of Object.entries(c.rate)){const pos=d.pstate||s.state||'';const key=pos+'|'+g;const o=b2c[key]||(b2c[key]={pos,g,tx:0,ig:0,cg:0,sg:0});const sp=c.split(v.tax);o.tx+=v.tx;o.ig+=sp.ig;o.cg+=sp.cg;o.sg+=sp.sg}}
    const t5=[num('Taxable'),num('IGST'),num('CGST'),num('SGST')];
    const b2cR=Object.values(b2c).sort((a,b)=>a.pos.localeCompare(b.pos)||a.g-b.g).map(o=>[stName(o.pos)||'—',o.g+'%',r2(o.tx),r2(o.ig),r2(o.cg),r2(o.sg)]);
    const hsnR=Object.values(hsn).sort((a,b)=>String(a.hsn).localeCompare(String(b.hsn))).map(o=>[o.hsn,o.name,o.unit,r2(o.qty),o.g+'%',r2(o.tx),r2(o.ig),r2(o.cg),r2(o.sg)]);
    return {sec:[
      {h:'B2B invoices (4A)',cols:[{t:'GSTIN'},{t:'Party'},{t:'Invoice'},{t:'Date'},{t:'Place of supply'},num('Value'),...t5],rows:b2b,foot:['Total','','','','',...[5,6,7,8,9].map(i=>sum(b2b,i))]},
      {h:'B2C supplies (7)',cols:[{t:'Place of supply'},{t:'Rate'},...t5],rows:b2cR,foot:['Total','',...[2,3,4,5].map(i=>sum(b2cR,i))]},
      {h:'Credit notes (9B)',cols:[{t:'GSTIN'},{t:'Party'},{t:'Note no.'},{t:'Date'},{t:'Against'},num('Value'),...t5],rows:cdn,foot:['Total','','','','',...[5,6,7,8,9].map(i=>sum(cdn,i))]},
      {h:'HSN summary (12)',cols:[{t:'HSN/SAC'},{t:'Description'},{t:'UQC'},num('Qty'),{t:'Rate'},...t5],rows:hsnR,foot:['Total','','','','',...[5,6,7,8].map(i=>sum(hsnR,i))]}],
      note:s.comp?'You are under the composition scheme; file CMP-08 / GSTR-4 instead of GSTR-1.':''};
  }
  if(k==='gstr3b'){
    const out={tx:0,ig:0,cg:0,sg:0},nil={tx:0},pin={tx:0,ig:0,cg:0,sg:0},ein={tx:0,ig:0,cg:0,sg:0};
    for(const d of D.doc){if(!inPer(d))continue;const c=C(d),m=(d.type==='cnote'||d.type==='dnote')?-1:1;
      if(d.type==='sale'||d.type==='cnote'){for(const [g,v] of Object.entries(c.rate)){if(+g===0){nil.tx+=m*v.tx;continue}const sp=c.split(v.tax);out.tx+=m*v.tx;out.ig+=m*sp.ig;out.cg+=m*sp.cg;out.sg+=m*sp.sg}}
      if(d.type==='purchase'||d.type==='dnote'){pin.tx+=m*c.taxable;pin.ig+=m*c.ig;pin.cg+=m*c.cg;pin.sg+=m*c.sg}}
    for(const e of D.exp){if(!inR(e.date,rg)||!(+e.gst>0))continue;const t=expTax(e);ein.tx+=t.tx;ein.cg+=r2(t.tax/2);ein.sg+=r2(t.tax-r2(t.tax/2))}
    const itc={ig:pin.ig+ein.ig,cg:pin.cg+ein.cg,sg:pin.sg+ein.sg};
    const net=h=>r2(out[h]-itc[h]);
    return {sec:[
      {h:'3.1 Outward supplies',cols:[{t:'Nature of supply'},num('Taxable value'),num('IGST'),num('CGST'),num('SGST')],rows:[['(a) Taxable outward supplies',r2(out.tx),r2(out.ig),r2(out.cg),r2(out.sg)],['(c) Nil rated / exempted',r2(nil.tx),0,0,0]]},
      {h:'4. Eligible input tax credit',cols:[{t:'Source'},num('Taxable value'),num('IGST'),num('CGST'),num('SGST')],rows:[['Purchases (net of debit notes)',r2(pin.tx),r2(pin.ig),r2(pin.cg),r2(pin.sg)],['Expenses with GST',r2(ein.tx),r2(ein.ig),r2(ein.cg),r2(ein.sg)]],foot:['Total ITC',r2(pin.tx+ein.tx),r2(itc.ig),r2(itc.cg),r2(itc.sg)]},
      {h:'Tax payable',cols:[{t:'Head'},num('Output tax'),num('ITC'),num('Net payable')],rows:[['IGST',r2(out.ig),r2(itc.ig),net('ig')],['CGST',r2(out.cg),r2(itc.cg),net('cg')],['SGST',r2(out.sg),r2(itc.sg),net('sg')]],foot:['Total',r2(out.ig+out.cg+out.sg),r2(itc.ig+itc.cg+itc.sg),r2(net('ig')+net('cg')+net('sg'))]}],
      note:s.comp?'You are under the composition scheme; GSTR-3B does not apply.':'Net payable is before cross-utilisation of credit. Negative values are credit carried forward.'};
  }
  if(k==='pnl'){
    let st=0,cogs=0;for(const d of D.doc){if(!inPer(d))continue;if(d.type==='sale'){st+=C(d).taxable;cogs+=docCogs(d)}if(d.type==='cnote'){st-=C(d).taxable;cogs-=docCogs(d)}}
    const ex={};for(const e of D.exp)if(inR(e.date,rg)){const t=expTax(e);ex[e.cat||'Other']=(ex[e.cat||'Other']||0)+t.tx}
    const gp=r2(st-cogs),et=r2(Object.values(ex).reduce((a,b)=>a+b,0));
    const rows=[['Sales (net of returns)',r2(st)],['Less: cost of goods sold',r2(-cogs)],{hl:1,r:['Gross profit',gp]},...Object.entries(ex).sort((a,b)=>b[1]-a[1]).map(([c,v])=>['Less: '+c,r2(-v)]),{hl:1,r:['Net profit',r2(gp-et)]}];
    return {sec:[{h:'Profit & loss',cols:[{t:'Particulars'},num('Amount')],rows}],note:'Amounts exclude GST. Cost of goods sold uses each item\'s purchase price.'};
  }
  if(k==='ledger'){
    const p=D.party.find(x=>x.id===repParty)||D.party.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name)))[0];
    if(!p)return {party:1,noPer:1,sec:[{h:'Party statement',cols:[{t:'Date'}],rows:[]}]};
    repParty=p.id;let run=0;const rows=entries(p.id).map(e=>{run=r2(run+e.dr-e.cr);return [e.date?dfmt(e.date):'—',e.type,e.no||'',e.dr||'',e.cr||'',{v:run,d:inr(Math.abs(run))+(run>=0?' Dr':' Cr')}]});
    return {party:1,noPer:1,sec:[{h:'Statement · '+p.name,cols:[{t:'Date'},{t:'Particulars'},{t:'Ref'},num('Debit'),num('Credit'),num('Balance')],rows,foot:['Closing balance','','',sum(rows,3),sum(rows,4),{v:run,d:inr(Math.abs(run))+(run>=0?' Dr':' Cr')}]}]};
  }
  if(k==='outstanding'){
    const rows=D.party.map(p=>({p,b:pBal(p)})).filter(x=>Math.abs(x.b)>0.004).sort((a,b)=>b.b-a.b).map(({p,b})=>[p.name,p.type==='both'?'Both':p.type[0].toUpperCase()+p.type.slice(1),p.phone||'',b>0?b:0,b<0?-b:0]);
    return {noPer:1,sec:[{h:'Outstanding balances',cols:[{t:'Party'},{t:'Type'},{t:'Phone'},num('To receive'),num('To pay')],rows,foot:['Total','','',sum(rows,3),sum(rows,4)]}]};
  }
  if(k==='daybook'){
    const L=[...D.doc.filter(d=>d.type!=='quote'&&inPer(d)).map(d=>({date:d.date,c:d.created,r:[dfmt(d.date),DOC[d.type].label,d.no,d.pname,C(d).total,status(d)[0]]})),
      ...D.pay.filter(inPer).map(p=>({date:p.date,c:p.created,r:[dfmt(p.date),p.dir==='in'?'Payment In':'Payment Out',p.ref||'',p.pname,+p.amount,p.mode]})),
      ...D.exp.filter(inPer).map(e=>({date:e.date,c:e.created,r:[dfmt(e.date),'Expense',e.cat,e.vendor||'',+e.amount,e.mode]}))].sort(byOld);
    return {sec:[{h:'Day book',cols:[{t:'Date'},{t:'Type'},{t:'Ref'},{t:'Party'},num('Amount'),{t:'Mode / Status'}],rows:L.map(x=>x.r)}]};
  }
  if(k==='itemsales'){
    const m={};for(const d of D.doc){if(!inPer(d)||(d.type!=='sale'&&d.type!=='cnote'))continue;const sg=d.type==='cnote'?-1:1;for(const r of C(d).rows){const key=String(r.name).toLowerCase();const o=m[key]||(m[key]={n:r.name,h:r.hsn||'',u:r.unit||'',q:0,tx:0,t:0});o.q+=sg*r.q;o.tx+=sg*r.taxable;o.t+=sg*r.tax}}
    const rows=Object.values(m).sort((a,b)=>(b.tx+b.t)-(a.tx+a.t)).map(o=>[o.n,o.h,r2(o.q),o.u,r2(o.tx),r2(o.t),r2(o.tx+o.t)]);
    return {sec:[{h:'Item-wise sales',cols:[{t:'Item'},{t:'HSN/SAC'},num('Qty'),{t:'Unit'},num('Taxable'),num('GST'),num('Total')],rows,foot:['Total','','','',sum(rows,4),sum(rows,5),sum(rows,6)]}]};
  }
  if(k==='stock'){
    const X=ix();const rows=D.item.filter(i=>i.track).sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(i=>{const st=X.stock[i.id];return [i.name,i.code||'',i.unit||'',r2(st),+i.purchase||0,r2(Math.max(0,st)*(+i.purchase||0)),st<=0?'Out of stock':(+i.min>0&&st<=+i.min?'Low':'OK')]});
    return {noPer:1,sec:[{h:'Stock summary',cols:[{t:'Item'},{t:'Code'},{t:'Unit'},num('Stock'),num('Purchase price'),num('Value'),{t:'Status'}],rows,foot:['Total','','','','',sum(rows,5),'']}],note:'Only items with stock tracking turned on are listed.'};
  }
  if(k==='expcat'){
    const m={};for(const e of D.exp){if(!inR(e.date,rg))continue;const c=e.cat||'Other',t=expTax(e),o=m[c]||(m[c]={n:0,tx:0,t:0});o.n++;o.tx+=t.tx;o.t+=t.tax}
    const rows=Object.entries(m).sort((a,b)=>(b[1].tx+b[1].t)-(a[1].tx+a[1].t)).map(([c,o])=>[c,o.n,r2(o.tx),r2(o.t),r2(o.tx+o.t)]);
    return {sec:[{h:'Expenses by category',cols:[{t:'Category'},num('Entries'),num('Excl. GST'),num('GST'),num('Total')],rows,foot:['Total',sum(rows,1),sum(rows,2),sum(rows,3),sum(rows,4)]}]};
  }
  return {sec:[]};
}
function cell(v,c){if(v&&typeof v==='object')return esc(v.d!==undefined?v.d:f2(v.v));if(c&&c.n&&typeof v==='number')return f2(v);if(c&&c.n&&v==='')return '';return esc(v)}
function pReport(){
  const R=REPS.find(r=>r[0]===RT.s);if(!R){RT={p:'reports',s:'',id:''};return pReports()}
  const data=repData(R[0]);curRep={k:R[0],data};
  const psel=data.party?`<select data-repparty style="width:auto;margin:0;min-width:220px" aria-label="Party">${D.party.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name))).map(p=>`<option value="${esc(p.id)}"${p.id===repParty?' selected':''}>${esc(p.name)}</option>`).join('')||'<option>No parties</option>'}</select>`:'';
  return {title:R[1],act:'',html:`
  <div class="tool"><button class="btn ghost" data-nav="reports">${ic('back',16)}Reports</button>${psel}${data.noPer?'':perBar()}</div>
  ${data.sec.map((sec,i)=>`<div class="card np"><div class="ch" style="padding:14px 18px 0"><h3>${esc(sec.h)}</h3>${sec.rows.length?`<button class="btn sm" data-act="csv" data-sec="${i}">${ic('dl',15)}Export CSV</button>`:''}</div>
   ${sec.rows.length?`<div class="scroll" style="margin-top:12px"><table class="rt"><thead><tr>${sec.cols.map(c=>`<th class="${c.n?'r':''}">${esc(c.t)}</th>`).join('')}</tr></thead><tbody>${sec.rows.map(r=>{const hl=r&&r.hl,cells=hl?r.r:r;return `<tr class="${hl?'hl':''}">${cells.map((v,j)=>`<td class="${sec.cols[j]&&sec.cols[j].n?'r':''}">${cell(v,sec.cols[j])}</td>`).join('')}</tr>`}).join('')}</tbody>${sec.foot?`<tfoot><tr>${sec.foot.map((v,j)=>`<td class="${sec.cols[j]&&sec.cols[j].n?'r':''}">${cell(v,sec.cols[j])}</td>`).join('')}</tr></tfoot>`:''}</table></div>`:'<div class="empty">No data for this period.</div>'}</div>`).join('')}
  ${data.note?`<p class="note">${esc(data.note)}</p>`:''}`};
}

function pSettings(){
  const s=S();simg={logo:s.logo,logoW:s.logoW,logoH:s.logoH,sign:s.sign,signW:s.signW,signH:s.signH};
  const ib=k=>okImg(simg[k])?`<img src="${esc(simg[k])}" alt="">`:(k==='logo'?'No logo':'No signature');
  return {title:'Settings',act:`<button class="btn pri" data-act="ssave">Save changes</button>`,html:`<form id="sf" onsubmit="return false"><div class="sgrid">
  <div>
  <div class="card"><h3>Business profile</h3>
    <div class="imgup"><div class="imgbox" id="box-logo">${ib('logo')}</div><div class="row"><label class="btn sm">Upload logo<input type="file" accept="image/png,image/jpeg,image/webp" data-img="logo" hidden></label><button type="button" class="btn sm ghost" data-act="rmimg" data-k="logo">Remove</button></div></div>
    <label class="f">Business name<input name="name" value="${esc(s.name)}"></label>
    <div class="g2"><label class="f">GSTIN<input name="gstin" class="up" value="${esc(s.gstin)}" data-gstin maxlength="15"></label><label class="f">PAN<input name="pan" class="up" value="${esc(s.pan)}" maxlength="10"></label></div>
    <label class="f">State<select name="state" data-st>${stOpts(s.state)}</select></label>
    <label class="f">Address<textarea name="addr">${esc(s.addr)}</textarea></label>
    <div class="g2"><label class="f">Phone<input name="phone" inputmode="tel" value="${esc(s.phone)}"></label><label class="f">Email<input name="email" type="email" value="${esc(s.email)}"></label></div>
    <label class="f">Website<input name="web" value="${esc(s.web)}"></label>
  </div>
  <div class="card"><h3>Bank & UPI</h3>
    <div class="g2"><label class="f">Bank name<input name="bankName" value="${esc(s.bankName)}"></label><label class="f">Account number<input name="bankAcc" value="${esc(s.bankAcc)}"></label>
    <label class="f">IFSC<input name="bankIfsc" class="up" value="${esc(s.bankIfsc)}"></label><label class="f">Branch<input name="bankBranch" value="${esc(s.bankBranch)}"></label></div>
    <label class="f">UPI ID (prints a pay-by-QR on invoices)<input name="upi" value="${esc(s.upi)}" placeholder="business@upi"></label>
  </div>
  </div><div>
  <div class="card"><h3>Numbering</h3>
    <div class="g2">${Object.keys(DOC).map(t=>`<label class="f">${DOC[t].label} prefix<input name="pre_${t}" value="${esc(s.pre[t])}"></label>`).join('')}</div>
  </div>
  <div class="card"><h3>Invoice & printing</h3>
    <label class="f">Terms & conditions<textarea name="terms" rows="4">${esc(s.terms)}</textarea></label>
    <label class="f">Thermal receipt width<select name="therm"><option value="80"${s.therm!=='58'?' selected':''}>80 mm</option><option value="58"${s.therm==='58'?' selected':''}>58 mm</option></select></label>
    <label class="chk"><input type="checkbox" name="hsnSum"${s.hsnSum?' checked':''}> Print HSN/SAC tax summary</label>
    <label class="chk"><input type="checkbox" name="comp"${s.comp?' checked':''}> Composition scheme (issue bill of supply without GST)</label>
    <div class="imgup" style="margin-top:10px"><div class="imgbox" id="box-sign">${ib('sign')}</div><div class="row"><label class="btn sm">Upload signature<input type="file" accept="image/png,image/jpeg,image/webp" data-img="sign" hidden></label><button type="button" class="btn sm ghost" data-act="rmimg" data-k="sign">Remove</button></div></div>
  </div>
  ${CLOUD?subCard():`<div class="card"><h3>Data</h3>
    <p class="muted" style="margin:0 0 12px;font-size:13.5px">${col?'Your data is stored in your Claude account and syncs across your devices.':'Demo mode: data is kept in this browser only. Download a backup regularly.'}</p>
    <div class="row"><button type="button" class="btn sm" data-act="backup">${ic('dl',15)}Download backup</button><label class="btn sm">Restore backup<input type="file" accept=".json,application/json" data-restore hidden></label></div>
  </div>`}
  </div></div>
  <div class="row end"><button type="button" class="btn pri" data-act="ssave">Save changes</button></div></form>`};
}

/* ================= document view ================= */
function paperHTML(d){
  const s=S(),c=C(d),T=DOC[d.type],title=d.type==='sale'&&c.comp?'BILL OF SUPPLY':T.title;
  const meta=[[T.label+' No.',d.no],['Date',dfmt(d.date)],d.due&&[d.type==='quote'?'Valid until':'Due date',dfmt(d.due)],d.pstate&&['Place of supply',stName(d.pstate)+' ('+d.pstate+')'],d.ref&&['Reference',d.ref]].filter(Boolean);
  const bl=[s.addr,[s.gstin&&'GSTIN: '+s.gstin,s.pan&&'PAN: '+s.pan].filter(Boolean).join('  ·  '),[s.phone&&'Ph: '+s.phone,s.email].filter(Boolean).join('  ·  '),s.web].filter(Boolean);
  const pl=[d.paddr,d.pphone&&'Ph: '+d.pphone,d.pgstin&&'GSTIN: '+d.pgstin,d.pstate&&'State: '+stName(d.pstate)+' ('+d.pstate+')'].filter(Boolean);
  const tl=[['Taxable amount',c.taxable]];if(!c.comp){if(c.inter)tl.push(['IGST',c.ig]);else tl.push(['CGST',c.cg],['SGST',c.sg])}if(c.ch)tl.push([d.chLabel||'Additional charges',c.ch]);if(c.ro)tl.push(['Round off',c.ro]);
  const pay=d.type==='sale'||d.type==='purchase';
  const bank=[s.bankName&&'Bank: '+s.bankName,s.bankAcc&&'A/c No: '+s.bankAcc,s.bankIfsc&&'IFSC: '+s.bankIfsc,s.bankBranch&&'Branch: '+s.bankBranch].filter(Boolean);
  const showQr=s.upi&&upiAmt(d)>0.004&&T.side==='sale';
  return `<div class="inv"><div class="ih"><div class="ib1">${okImg(s.logo)?`<img class="ilogo" src="${esc(s.logo)}" alt="">`:''}<div><h2>${esc(s.name||'Your Business Name')}</h2><div class="im">${bl.map(esc).join('<br>')}</div></div></div><div><div class="ititle">${title}</div>${d.type==='sale'?'<div class="isub">Original for recipient</div>':''}</div></div>
  <div class="iinfo"><div><div class="lbl">${T.pl}</div><div class="pn">${esc(d.pname)}</div><div class="im">${pl.map(esc).join('<br>')}</div></div><dl>${meta.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>
  <div class="scroll"><table><thead><tr><th>#</th><th>Item</th><th>HSN/SAC</th><th class="r">Qty</th><th class="r">Rate</th>${c.comp?'':'<th class="r">Taxable</th><th class="r">GST</th>'}<th class="r">Amount</th></tr></thead><tbody>${c.rows.map((r,k)=>`<tr><td>${k+1}</td><td>${esc(r.name)}${r.ds?`<br><small>Discount ${fq(r.ds)}%</small>`:''}</td><td>${esc(r.hsn||'')}</td><td class="r">${fq(r.q)} ${esc(r.unit||'')}</td><td class="r">${f2(r.rt)}</td>${c.comp?'':`<td class="r">${f2(r.taxable)}</td><td class="r">${fq(r.g)}%<br><small>${f2(r.tax)}</small></td>`}<td class="r">${f2(r.amt)}</td></tr>`).join('')}</tbody></table></div>
  <div class="ibot"><div><div class="lbl">Amount in words</div><div>${esc(amtWords(c.total))}</div>
   ${!c.comp&&s.hsnSum&&c.hsn.length?`<div class="scroll hsn"><table><thead><tr><th>HSN/SAC</th><th class="r">Taxable</th>${c.inter?'<th class="r">IGST</th>':'<th class="r">CGST</th><th class="r">SGST</th>'}<th class="r">Total tax</th></tr></thead><tbody>${c.hsn.map(h=>{const sp=c.split(h.tax);return `<tr><td>${esc(h.hsn||'—')} <small>(${fq(h.g)}%)</small></td><td class="r">${f2(h.tx)}</td>${c.inter?`<td class="r">${f2(sp.ig)}</td>`:`<td class="r">${f2(sp.cg)}</td><td class="r">${f2(sp.sg)}</td>`}<td class="r">${f2(h.tax)}</td></tr>`}).join('')}</tbody></table></div>`:''}
   ${bank.length&&T.side==='sale'?`<div class="blk"><div class="lbl">Bank details</div>${bank.map(esc).join('<br>')}</div>`:''}
   ${showQr?`<div class="qr"><span id="qrbox" data-upi="${esc(upiStr(d,upiAmt(d)))}"></span><div><div class="lbl">Scan to pay</div>${esc(s.upi)}<br><b>${inr(upiAmt(d))}</b></div></div>`:''}
  </div><table class="tot">${tl.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="r">${f2(v)}</td></tr>`).join('')}<tr class="t"><td>Total (INR)</td><td class="r">${f2(c.total)}</td></tr>${pay?`<tr><td>${d.type==='sale'?'Received':'Paid'}</td><td class="r">${f2(paidOf(d))}</td></tr><tr class="b"><td>Balance due</td><td class="r">${f2(balOf(d))}</td></tr>`:''}</table></div>
  <div class="ifoot"><div class="terms">${T.side==='sale'&&s.terms?`<div class="lbl">Terms & conditions</div>${esc(s.terms)}`:''}${d.notes?`<div class="lbl" style="margin-top:8px">Notes</div>${esc(d.notes)}`:''}</div><div class="sign">For ${esc(s.name||'Your Business')}${okImg(s.sign)?`<img src="${esc(s.sign)}" alt="">`:''}<div class="sl">Authorised signatory</div></div></div></div>`;
}
function pView(){
  const d=D.doc.find(x=>x.id===RT.id);if(!d){RT={p:'sales',s:'',id:''};return pSales()}
  const T=DOC[d.type],c=C(d),page=T.side==='sale'?'sales':'purchases',pay=d.type==='sale'||d.type==='purchase',bal=pay?balOf(d):0;
  const hist=[];if(+d.paid)hist.push({date:d.date,mode:d.mode||'Cash',amt:+d.paid,id:''});for(const p of D.pay)if(p.docId===d.id)hist.push({date:p.date,mode:p.mode,amt:+p.amount,id:p.id});
  const linked=[];
  if(d.conv){const x=D.doc.find(y=>y.id===d.conv);if(x)linked.push(x)}
  if(d.refId){const x=D.doc.find(y=>y.id===d.refId);if(x)linked.push(x)}
  for(const x of D.doc)if(x.refId===d.id)linked.push(x);
  const party=D.party.find(p=>p.id===d.pid);
  return {title:`${T.label} ${d.no}`,act:'',html:`
  <div class="vhead"><button class="btn ghost" data-nav="${page}:${d.type}">${ic('back',16)}${T.plural}</button>${chip(status(d))}
   <div class="vacts"><button class="btn pri" data-act="pdf">${ic('dl',16)}PDF</button><button class="btn" data-act="thermal">${ic('print',16)}Receipt</button>${d.pphone||T.side==='sale'?`<a class="btn wa" href="${esc(waDoc(d))}" target="_blank" rel="noopener">${ic('wa',16)}WhatsApp</a>`:''}${pay&&bal>0.004?`<button class="btn" data-act="vpay">${ic('wallet',16)}Record payment</button>`:''}${d.type==='quote'&&!d.conv?`<button class="btn" data-act="vconv">${ic('swap',16)}Convert to invoice</button>`:''}${d.type==='sale'||d.type==='purchase'?`<button class="btn" data-act="vnote">${ic('note',16)}${d.type==='sale'?'Credit note':'Debit note'}</button>`:''}<button class="btn" data-act="vedit">${ic('edit',16)}Edit</button><button class="btn" data-act="vdup">${ic('copy',16)}Duplicate</button><button class="btn danger" data-act="vdel">${ic('trash',16)}Delete</button></div></div>
  <div class="vgrid"><div>${paperHTML(d)}</div><aside>
   <div class="card"><h3>Summary</h3><dl class="kvl"><dt>Total</dt><dd>${inr(c.total)}</dd>${pay?`<dt>${d.type==='sale'?'Received':'Paid'}</dt><dd class="amt-ok">${inr(paidOf(d))}</dd><dt>Balance</dt><dd class="${bal>0.004?'amt-bad':''}">${inr(bal)}</dd>`:''}<dt>GST</dt><dd>${inr(c.tax)}</dd>${d.due?`<dt>${d.type==='quote'?'Valid until':'Due date'}</dt><dd>${esc(dfmt(d.due))}</dd>`:''}</dl>
   ${party?`<button class="lnk" style="margin-top:14px" data-nav="party::${esc(party.id)}">View ${esc(party.name)} →</button>`:''}</div>
   ${pay?`<div class="card"><h3>Payments</h3>${hist.length?`<div class="mini">${hist.map(h=>`<div class="mr"${h.id?` data-open="pay:${esc(h.id)}" style="cursor:pointer"`:''}><span>${esc(dfmt(h.date))} · ${esc(h.mode)}</span><b>${inr(h.amt)}</b></div>`).join('')}</div>`:'<div class="muted" style="font-size:13.5px">No payments recorded.</div>'}</div>`:''}
   ${linked.length?`<div class="card"><h3>Linked documents</h3><div class="mini">${linked.map(x=>`<div class="mr" data-open="doc:${esc(x.id)}" style="cursor:pointer"><span>${DOC[x.type].label} ${esc(x.no)}</span><b>${inr(C(x).total)}</b></div>`).join('')}</div></div>`:''}
  </aside></div>`,after:()=>{const b=$('#qrbox');if(b)qrLib().then(()=>{if(document.body.contains(b))b.innerHTML=qrSvg(b.dataset.upi,92)}).catch(()=>{})}};
}
function waDoc(d){
  const s=S(),c=C(d),T=DOC[d.type];let t=`Dear ${d.pname},\n\nPlease find ${T.label} ${d.no} dated ${dfmt(d.date)} for ${inr(c.total)}.`;
  if(d.type==='sale'){const b=balOf(d);if(b>0.004)t+=`\nBalance due: ${inr(b)}${d.due?` (due ${dfmt(d.due)})`:''}`}
  if(s.upi&&T.side==='sale'&&d.type!=='cnote')t+=`\nUPI: ${s.upi}`;
  return waUrl(d.pphone,t+`\n\nRegards,\n${s.name||''}`);
}

/* ================= editor ================= */
const blankLine=()=>({iid:'',name:'',hsn:'',unit:'PCS',qty:1,rate:'',gst:18,disc:''});
function openEditor(type,src,o={}){
  if(ro())return toast(roMsg,1);
  const s=S();
  ed=src?JSON.parse(JSON.stringify(src)):{id:uid(),type,no:nextNo(type),date:today(),due:'',pid:'',pname:'',pphone:'',pgstin:'',pstate:s.state||'',paddr:'',lines:[blankLine()],charges:'',chLabel:'',round:true,incl:false,paid:'',mode:'Cash',notes:'',ref:'',refId:'',created:Date.now()};
  if(o.asNew){Object.assign(ed,{id:uid(),type,no:nextNo(type),date:today(),paid:'',mode:'Cash',created:Date.now(),refId:o.refId||'',ref:o.ref||''});delete ed.conv;if(type!==src.type)ed.due=''}
  if(o.party){const p=o.party;Object.assign(ed,{pid:p.id,pname:p.name,pphone:p.phone||'',pgstin:p.gstin||'',pstate:p.state||s.state||'',paddr:p.addr||''})}
  if(!ed.lines||!ed.lines.length)ed.lines=[blankLine()];
  ed._new=!src||!!o.asNew;
  closeSheet();RT={p:'edit',s:type,id:ed.id};window.scrollTo(0,0);render();
  $('#ptitle').textContent=(ed._new?'New ':'Edit ')+DOC[ed.type].label;$('#pact').innerHTML='';
  setHTML($('#main'),edHTML());drawLines();updT();pmeta();$('#ebar').hidden=false;
}
function edHTML(){
  const T=DOC[ed.type],side=T.side,noGst=S().comp&&side==='sale',pay=ed.type==='sale'||ed.type==='purchase';
  return `<section class="card edhead"><div>
   <label class="f">${side==='sale'?'Customer':'Supplier'}<input data-e="pname" list="plist" value="${esc(ed.pname)}" placeholder="${side==='sale'?'Cash Sale':'Supplier name'}" autocomplete="off"></label>
   <div class="pmeta" id="pmeta"></div>
   <details class="pdet" id="pdet"><summary>Billing details</summary>
    <div class="g2"><label class="f">Phone<input data-e="pphone" inputmode="tel" value="${esc(ed.pphone)}"></label><label class="f">GSTIN<input data-e="pgstin" class="up" maxlength="15" value="${esc(ed.pgstin)}"></label></div>
    <label class="f">Address<input data-e="paddr" value="${esc(ed.paddr)}"></label></details>
  </div><div class="g2">
   <label class="f">${T.label} no.<input data-e="no" value="${esc(ed.no)}"></label>
   <label class="f">Date<input type="date" data-e="date" value="${esc(ed.date)}"></label>
   ${ed.type==='cnote'||ed.type==='dnote'?`<label class="f">Against bill no.<input data-e="ref" value="${esc(ed.ref)}"></label>`:`<label class="f">${ed.type==='quote'?'Valid until':'Due date'}<input type="date" data-e="due" value="${esc(ed.due)}"></label>`}
   <label class="f">Place of supply<select data-e="pstate">${stOpts(ed.pstate||'','Select state')}</select></label>
  </div></section>
  <section class="card lines${noGst?' nogst':''}">
   <div class="lhd"><span>Item</span><span>HSN/SAC</span><span class="r">Qty</span><span>Unit</span><span class="r">Rate</span><span class="r">Disc %</span><span class="cg">GST</span><span class="r">Amount</span><span></span></div>
   <div id="lines"></div>
   <div class="lfoot"><button class="btn ghost" data-act="addl">${ic('plus',16)}Add line</button><label class="chk"><input type="checkbox" data-e="incl"${ed.incl?' checked':''}> Rates include GST</label></div>
  </section>
  <div class="edbot">
   <section class="card"><label class="f" style="margin:0">Notes<textarea data-e="notes" placeholder="Shown on the ${T.label.toLowerCase()}">${esc(ed.notes)}</textarea></label></section>
   <section class="card"><table class="tt" id="ettab"></table>
    <div class="g2"><label class="f">Additional charges<input data-e="charges" class="r" inputmode="decimal" value="${esc(ed.charges)}" placeholder="0.00"></label><label class="f">Charge label<input data-e="chLabel" value="${esc(ed.chLabel)}" placeholder="Freight"></label></div>
    <label class="chk"><input type="checkbox" data-e="round"${ed.round!==false?' checked':''}> Round off total</label>
    ${pay?`<div class="g2" style="margin-top:8px"><label class="f">${ed.type==='sale'?'Amount received':'Amount paid'}<input data-e="paid" class="r" inputmode="decimal" value="${esc(ed.paid)}" placeholder="0.00"></label><label class="f">Payment mode<select data-e="mode">${modeOpts(ed.mode||'Cash')}</select></label></div><div class="balrow" id="ebal"></div>`:''}
   </section>
  </div>`;
}
function drawLines(){
  setHTML($('#lines'),ed.lines.map((l,i)=>`<div class="ln" data-i="${i}">
   <div class="c-n"><span class="fl">Item</span><input data-l="name" list="ilist" value="${esc(l.name)}" placeholder="Search or type an item" autocomplete="off" aria-label="Item"><small class="stk" id="stk${i}"></small></div>
   <div class="c-h"><span class="fl">HSN/SAC</span><input data-l="hsn" value="${esc(l.hsn)}" aria-label="HSN"></div>
   <div class="c-q"><span class="fl">Qty</span><input data-l="qty" class="r" inputmode="decimal" value="${esc(l.qty)}" aria-label="Quantity"></div>
   <div class="c-u"><span class="fl">Unit</span><input data-l="unit" list="ulist" value="${esc(l.unit)}" aria-label="Unit"></div>
   <div class="c-r"><span class="fl">Rate</span><input data-l="rate" class="r" inputmode="decimal" value="${esc(l.rate)}" placeholder="0.00" aria-label="Rate"></div>
   <div class="c-d"><span class="fl">Disc %</span><input data-l="disc" class="r" inputmode="decimal" value="${esc(l.disc)}" placeholder="0" aria-label="Discount"></div>
   <div class="c-g"><span class="fl">GST</span><select data-l="gst" aria-label="GST rate">${gstOpts(l.gst)}</select></div>
   <div class="c-a"><span class="fl">Amount</span><b id="la${i}">₹0.00</b></div>
   <button class="c-x ib" data-act="rml" aria-label="Remove line">${ic('x',16)}</button></div>`).join(''));
  ed.lines.forEach((l,i)=>stkHint(i));
}
function stkHint(i){
  const el=$('#stk'+i);if(!el)return;const l=ed.lines[i],X=ix(),it=X.li(l);
  if(!it||!it.track){el.textContent='';el.classList.remove('low');return}
  let st=X.stock[it.id];
  if(!ed._new){const old=D.doc.find(x=>x.id===ed.id);if(old&&DOC[old.type].stock)for(const ol of old.lines||[])if(X.li(ol)===it)st-=DOC[old.type].stock*(+ol.qty||0)}
  el.textContent=`In stock: ${fq(st)} ${it.unit||''}`;el.classList.toggle('low',DOC[ed.type].stock<0&&(+l.qty||0)>st);
}
function updT(){
  const c=calc(ed);c.rows.forEach((r,i)=>{const el=$('#la'+i);if(el)el.textContent=inr(r.amt)});
  const rows=[['Taxable amount',c.taxable]];if(!c.comp){if(c.inter)rows.push(['IGST',c.ig]);else rows.push(['CGST',c.cg],['SGST',c.sg])}if(c.ch)rows.push([ed.chLabel||'Additional charges',c.ch]);if(c.ro)rows.push(['Round off',c.ro]);
  $('#ettab').innerHTML=rows.map(([k,v])=>`<tr><td>${esc(k)}</td><td class="r">${inr(v)}</td></tr>`).join('')+`<tr class="t"><td>Total</td><td class="r">${inr(c.total)}</td></tr>`;
  $('#etot').textContent=inr(c.total);
  const b=$('#ebal');if(b)b.innerHTML=`<span>Balance due</span><span>${inr(r2(c.total-(+ed.paid||0)))}</span>`;
}
function pmeta(){
  const el=$('#pmeta');if(!el)return;const p=D.party.find(x=>x.id===ed.pid);
  if(p){const b=pBal(p);el.innerHTML=[p.phone,p.gstin&&'GSTIN '+p.gstin,p.state&&stName(p.state)].filter(Boolean).map(esc).join(' · ')+(Math.abs(b)>0.004?` · <b>${b>0?'Receivable':'Payable'} ${inr(Math.abs(b))}</b>`:'');}
  else el.textContent=String(ed.pname||'').trim()?'New party. It will be saved with this '+DOC[ed.type].label.toLowerCase()+'.':'';
  if(!p&&String(ed.pname||'').trim()&&ed.pname!=='Cash Sale')$('#pdet').open=true;
}
function edInput(t){
  if(t.dataset.e){const k=t.dataset.e;ed[k]=t.type==='checkbox'?t.checked:t.value;
    if(k==='pgstin'){const c=t.value.trim().slice(0,2);if(ST[c]){ed.pstate=c;$('[data-e=pstate]').value=c}}
    if(k==='pname')ed.pid='';
    updT();return}
  const ln=t.closest('.ln');if(ln&&t.dataset.l){const i=+ln.dataset.i;ed.lines[i][t.dataset.l]=t.value;if(t.dataset.l==='name')ed.lines[i].iid='';updT();if(t.dataset.l==='qty')stkHint(i)}
}
function fillLine(l,it){
  const pur=DOC[ed.type].side==='purchase',g=+it.gst||0;let rate=+(pur?it.purchase:it.sale)||0;const incl=pur?false:!!it.incl;
  if(rate&&incl!==!!ed.incl)rate=incl?r2(rate/(1+g/100)):r2(rate*(1+g/100));
  Object.assign(l,{iid:it.id,name:it.name,hsn:it.hsn||'',unit:it.unit||'PCS',rate:rate||'',gst:g});
}
function edChange(t){
  if(t.dataset.e==='pname'){const p=findParty(t.value);if(p){Object.assign(ed,{pid:p.id,pname:p.name,pphone:p.phone||'',pgstin:p.gstin||'',pstate:p.state||S().state||'',paddr:p.addr||''});for(const k of ['pphone','pgstin','pstate','paddr']){const el=$(`[data-e=${k}]`);if(el)el.value=ed[k]}}pmeta();updT()}
  if(t.dataset.l==='name'){const i=+t.closest('.ln').dataset.i,it=D.item.find(x=>String(x.name).toLowerCase()===t.value.trim().toLowerCase());if(it){fillLine(ed.lines[i],it);drawLines();updT();const nx=$(`.ln[data-i="${i}"] [data-l=qty]`);if(nx)nx.focus()}else stkHint(i)}
}
function saveEd(andNew){
  const T=DOC[ed.type],side=T.side;
  const lines=ed.lines.filter(l=>String(l.name).trim()&&(+l.qty)>0).map(l=>({...l,name:String(l.name).trim()}));
  if(!lines.length)return toast('Add at least one item with a quantity',1);
  ed.no=String(ed.no||'').trim();if(!ed.no)return toast('Enter a document number',1);
  if(D.doc.some(x=>x.type===ed.type&&x.no===ed.no&&x.id!==ed.id))return toast(`${T.label} ${ed.no} already exists`,1);
  if(!ed.date)return toast('Select a date',1);
  ed.pname=String(ed.pname||'').trim();ed.pgstin=String(ed.pgstin||'').toUpperCase().trim();
  if(ed.pgstin&&ed.pgstin.length!==15)return toast('GSTIN must be 15 characters',1);
  if(!ed.pname){if(side==='purchase')return toast('Enter the supplier name',1);ed.pname='Cash Sale';ed.pid=''}
  if(ed.pname!=='Cash Sale'){
    const ex=D.party.find(p=>p.id===ed.pid)||findParty(ed.pname),want=side==='sale'?'customer':'supplier';
    const p={...(ex||{id:uid(),open:0,email:'',created:Date.now()}),name:ed.pname,phone:ed.pphone||(ex&&ex.phone)||'',gstin:ed.pgstin||(ex&&ex.gstin)||'',state:ed.pstate||(ex&&ex.state)||'',addr:ed.paddr||(ex&&ex.addr)||'',type:ex?(ex.type===want||ex.type==='both'?ex.type:'both'):want};
    if(!ex||JSON.stringify(ex)!==JSON.stringify(p))put('party',p);ed.pid=p.id;
  }else ed.pid='';
  for(const l of lines){
    let it=D.item.find(x=>x.id===l.iid)||D.item.find(x=>String(x.name).toLowerCase()===l.name.toLowerCase());
    const exr=r2(ed.incl?(+l.rate||0)/(1+(+l.gst||0)/100):(+l.rate||0));
    if(!it){it={id:uid(),name:l.name,code:'',cat:'',hsn:l.hsn||'',unit:l.unit||'PCS',gst:+l.gst||0,sale:side==='sale'?exr:0,incl:false,purchase:side==='purchase'?exr:0,track:ed.type==='purchase',open:0,min:0,created:Date.now()};put('item',it)}
    else if(ed.type==='purchase'&&exr&&r2(it.purchase)!==exr)put('item',{...it,purchase:exr});
    l.iid=it.id;
  }
  const doc={...ed,lines};delete doc._new;
  put('doc',doc);
  if(doc.refId&&doc.type==='sale'){const qd=D.doc.find(x=>x.id===doc.refId&&x.type==='quote');if(qd&&!qd.conv)put('doc',{...qd,conv:doc.id})}
  toast(`${T.label} ${doc.no} saved`);
  if(andNew)openEditor(doc.type);else{ed=null;nav('view','',doc.id)}
}

/* ================= sheets ================= */
function newMenu(){
  const b=(k,l,i)=>`<button class="mi" data-new="${k}">${ic(i,18)}${l}</button>`;
  sheet('Create new',`<div class="menu"><h4>Sales</h4><div class="mg">${b('sale','Invoice','receipt')}${b('quote','Quotation','file')}${b('cnote','Credit Note','note')}${b('payin','Payment In','wallet')}</div>
  <h4>Purchases</h4><div class="mg">${b('purchase','Purchase Bill','cart')}${b('dnote','Debit Note','note')}${b('payout','Payment Out','wallet')}${b('exp','Expense','rupee')}</div>
  <h4>Masters</h4><div class="mg">${b('item','Item','box')}${b('party','Party','users')}</div></div>`,'');
}
function moreMenu(){sheet('More',`<div class="menu"><div class="mg">${NAV.filter(n=>!['dash','sales','items'].includes(n[0])).map(([k,l,i])=>`<button class="mi" data-nav="${k}">${ic(i,18)}${l}</button>`).join('')}</div></div>`,'')}
function newThing(k){
  if(ro())return toast(roMsg,1);
  if(DOC[k])return openEditor(k);
  if(k==='payin')return paySheet('in');if(k==='payout')return paySheet('out');
  if(k==='exp')return expSheet();if(k==='item')return itemSheet();if(k==='party')return partySheet();
}
function openThing(v){
  const i=v.indexOf(':'),k=v.slice(0,i),id=v.slice(i+1);
  if(k==='doc')return nav('view','',id);if(k==='party')return nav('party','',id);
  if(k==='pay'){const p=D.pay.find(x=>x.id===id);if(p)paySheet(p.dir,{},id);return}
  if(k==='exp')return expSheet(id);if(k==='item')return itemSheet(id);
}
function payDocs(pname,sel,dir,payId){
  const p=findParty(pname),type=dir==='in'?'sale':'purchase',own=payId?(+(D.pay.find(x=>x.id===payId)||{}).amount||0):0;
  const L=D.doc.filter(d=>d.type===type&&((p&&d.pid===p.id)||d.id===sel)&&(d.id===sel||balOf(d)>0.004)).sort(byNew);
  const el=$('#pdoc');if(!el)return;
  el.innerHTML='<option value="">On account (not linked)</option>'+L.map(d=>`<option value="${esc(d.id)}"${d.id===sel?' selected':''}>${esc(d.no)} · ${esc(dfmt(d.date))} · balance ${inr(balOf(d)+(d.id===sel?own:0))}</option>`).join('');
}
function paySheet(dir,pre={},id){
  const p=id?D.pay.find(x=>x.id===id):null;const v=p||{dir,date:today(),pname:pre.pname||'',amount:pre.amount?r2(pre.amount):'',mode:'Cash',docId:pre.docId||'',ref:'',notes:''};dir=v.dir;
  sheet(id?'Edit payment':dir==='in'?'Receive payment':'Make payment',`<form id="pf" data-dir="${dir}" onsubmit="return false">
   <label class="f">${dir==='in'?'Received from':'Paid to'}<input name="pname" list="plist" value="${esc(v.pname)}" autocomplete="off" data-payparty></label>
   <div class="g2"><label class="f">Amount<input name="amount" class="r" inputmode="decimal" value="${esc(v.amount)}" placeholder="0.00"></label><label class="f">Date<input type="date" name="date" value="${esc(v.date)}"></label></div>
   <div class="g2"><label class="f">Mode<select name="mode">${modeOpts(v.mode)}</select></label><label class="f">Reference no.<input name="ref" value="${esc(v.ref)}" placeholder="UTR / cheque no."></label></div>
   <label class="f">Against ${dir==='in'?'invoice':'bill'}<select name="docId" id="pdoc"></select></label>
   <label class="f">Notes<input name="notes" value="${esc(v.notes)}"></label></form>`,sfoot(!!id),()=>payDocs(v.pname,v.docId,dir,id));
  shSave=()=>{
    const f=formVals($('#pf')),amt=r2(f.amount),doc=D.doc.find(x=>x.id===f.docId);
    if(!(amt>0))return toast('Enter the amount',1);
    let pid='';
    if(f.pname){let pt=findParty(f.pname);if(!pt){pt={id:uid(),name:f.pname,type:dir==='in'?'customer':'supplier',phone:'',email:'',gstin:'',state:'',addr:'',open:0,created:Date.now()};put('party',pt)}pid=pt.id}
    else if(doc)pid=doc.pid||'';else return toast('Select a party',1);
    if(doc&&doc.pid&&pid&&doc.pid!==pid)return toast('The selected bill belongs to another party',1);
    put('pay',{...(p||{id:uid(),created:Date.now()}),dir,pid,pname:f.pname||(doc&&doc.pname)||'',amount:amt,date:f.date||today(),mode:f.mode,ref:f.ref,docId:f.docId,notes:f.notes});
    closeSheet();render();toast('Payment saved');
  };
  shDel=id?async()=>{if(await confirmBox('Delete this payment?')){del('pay',id);closeSheet();render();toast('Payment deleted')}}:null;
}
function expSheet(id){
  const e=id?D.exp.find(x=>x.id===id):null,v=e||{date:today(),cat:'',amount:'',gst:0,vendor:'',vgstin:'',mode:'Cash',notes:''};
  sheet(id?'Edit expense':'Add expense',`<form id="xf" onsubmit="return false">
   <div class="g2"><label class="f">Category<input name="cat" list="clist" value="${esc(v.cat)}" autocomplete="off"></label><label class="f">Date<input type="date" name="date" value="${esc(v.date)}"></label></div>
   <div class="g2"><label class="f">Amount (incl. GST)<input name="amount" class="r" inputmode="decimal" value="${esc(v.amount)}" placeholder="0.00"></label><label class="f">GST rate<select name="gst">${gstOpts(v.gst)}</select></label></div>
   <div class="g2"><label class="f">Vendor<input name="vendor" value="${esc(v.vendor)}"></label><label class="f">Vendor GSTIN<input name="vgstin" class="up" maxlength="15" value="${esc(v.vgstin)}"></label></div>
   <label class="f">Payment mode<select name="mode">${modeOpts(v.mode)}</select></label>
   <label class="f">Notes<input name="notes" value="${esc(v.notes)}"></label></form>`,sfoot(!!id));
  shSave=()=>{const f=formVals($('#xf')),amt=r2(f.amount);if(!f.cat)return toast('Enter a category',1);if(!(amt>0))return toast('Enter the amount',1);
    put('exp',{...(e||{id:uid(),created:Date.now()}),date:f.date||today(),cat:f.cat,amount:amt,gst:+f.gst||0,vendor:f.vendor,vgstin:f.vgstin.toUpperCase(),mode:f.mode,notes:f.notes});closeSheet();render();toast('Expense saved')};
  shDel=id?async()=>{if(await confirmBox('Delete this expense?')){del('exp',id);closeSheet();render();toast('Expense deleted')}}:null;
}
function itemSheet(id){
  shItem=id||null;const it=id?D.item.find(x=>x.id===id):null,v=it||{name:'',code:'',cat:'',unit:'PCS',hsn:'',gst:18,sale:'',incl:false,purchase:'',track:true,open:0,min:0};
  let extra='';
  if(it){const X=ix(),st=X.stock[it.id],mv=[];
    for(const d of D.doc){const sg=DOC[d.type].stock;if(!sg)continue;for(const l of d.lines||[])if(X.li(l)===it)mv.push({date:d.date,c:d.created,t:DOC[d.type].label+' '+d.no,q:sg*(+l.qty||0)})}
    for(const a of D.adj)if(a.iid===it.id)mv.push({date:a.date,c:a.created,t:'Adjustment'+(a.note?' · '+a.note:''),q:+a.qty});
    mv.sort(byNew);
    extra=it.track?`<div class="stockbox"><div><span>In stock</span><b class="${st<=(+it.min||0)?'amt-bad':''}">${fq(st)} ${esc(it.unit||'')}</b></div><div><span>Stock value</span><b>${inr(Math.max(0,st)*(+it.purchase||0))}</b></div></div>
    <div class="row" style="margin-bottom:14px"><button type="button" class="btn sm" data-act="iadj">${ic('swap',15)}Adjust stock</button></div>
    ${mv.length?`<div class="mini" style="margin-bottom:16px">${mv.slice(0,6).map(m=>`<div class="mr"><span>${esc(dfmt(m.date))} · ${esc(m.t)}</span><b class="${m.q<0?'amt-bad':'amt-ok'}">${m.q>0?'+':''}${fq(m.q)}</b></div>`).join('')}</div>`:''}`:'';}
  sheet(id?'Edit item':'New item',`${extra}<form id="itf" onsubmit="return false">
   <label class="f">Item name<input name="name" value="${esc(v.name)}"></label>
   <div class="g2"><label class="f">Item code / SKU<input name="code" value="${esc(v.code)}"></label><label class="f">Category<input name="cat" value="${esc(v.cat)}"></label>
   <label class="f">HSN / SAC<input name="hsn" value="${esc(v.hsn)}"></label><label class="f">Unit<input name="unit" list="ulist" value="${esc(v.unit)}"></label>
   <label class="f">Sale price<input name="sale" class="r" inputmode="decimal" value="${esc(v.sale)}" placeholder="0.00"></label><label class="f">GST rate<select name="gst">${gstOpts(v.gst)}</select></label>
   <label class="f">Purchase price<input name="purchase" class="r" inputmode="decimal" value="${esc(v.purchase)}" placeholder="0.00"></label><label class="f">Low stock alert at<input name="min" class="r" inputmode="decimal" value="${esc(v.min||'')}" placeholder="0"></label></div>
   <label class="chk"><input type="checkbox" name="incl"${v.incl?' checked':''}> Sale price includes GST</label>
   <label class="chk"><input type="checkbox" name="track"${v.track?' checked':''}> Track stock for this item</label>
   <label class="f" style="margin-top:8px">Opening stock<input name="open" class="r" inputmode="decimal" value="${esc(v.open||'')}" placeholder="0"></label></form>`,sfoot(!!id));
  shSave=()=>{const f=formVals($('#itf'));if(!f.name)return toast('Enter the item name',1);
    if(D.item.some(x=>x.id!==id&&String(x.name).toLowerCase()===f.name.toLowerCase()))return toast('An item with this name already exists',1);
    put('item',{...(it||{id:uid(),created:Date.now()}),name:f.name,code:f.code,cat:f.cat,hsn:f.hsn,unit:f.unit||'PCS',gst:+f.gst||0,sale:r2(f.sale),incl:!!f.incl,purchase:r2(f.purchase),track:!!f.track,open:+f.open||0,min:+f.min||0});closeSheet();render();toast('Item saved')};
  shDel=id?async()=>{if(await confirmBox(`Delete ${it.name}? Past documents keep their lines.`)){del('item',id);for(const a of D.adj.filter(a=>a.iid===id))del('adj',a.id);closeSheet();render();toast('Item deleted')}}:null;
}
function adjSheet(iid){
  const it=D.item.find(x=>x.id===iid);if(!it)return;
  sheet('Adjust stock · '+it.name,`<form id="af" onsubmit="return false"><div class="g2"><label class="f">Adjustment<select name="dir"><option value="1">Add stock</option><option value="-1">Reduce stock</option></select></label><label class="f">Quantity<input name="qty" class="r" inputmode="decimal" placeholder="0"></label></div>
   <label class="f">Date<input type="date" name="date" value="${today()}"></label><label class="f">Reason<input name="note" placeholder="Damaged, count correction, opening…"></label></form>`,sfoot(false));
  shSave=()=>{const f=formVals($('#af')),qn=+f.qty;if(!(qn>0))return toast('Enter a quantity',1);put('adj',{id:uid(),iid,qty:(+f.dir)*qn,date:f.date||today(),note:f.note,created:Date.now()});toast('Stock updated');itemSheet(iid);render()};
}
function partySheet(id){
  const p=id?D.party.find(x=>x.id===id):null,v=p||{name:'',type:'customer',phone:'',email:'',gstin:'',state:'',addr:'',open:0};const ob=+v.open||0;
  sheet(id?'Edit party':'New party',`<form id="ptf" onsubmit="return false">
   <label class="f">Name<input name="name" value="${esc(v.name)}"></label>
   <div class="g2"><label class="f">Type<select name="type">${[['customer','Customer'],['supplier','Supplier'],['both','Both']].map(([k,l])=>`<option value="${k}"${v.type===k?' selected':''}>${l}</option>`).join('')}</select></label><label class="f">Phone<input name="phone" inputmode="tel" value="${esc(v.phone)}"></label></div>
   <div class="g2"><label class="f">GSTIN<input name="gstin" class="up" maxlength="15" value="${esc(v.gstin)}" data-gstin></label><label class="f">Email<input name="email" type="email" value="${esc(v.email)}"></label></div>
   <label class="f">State<select name="state" data-st>${stOpts(v.state)}</select></label>
   <label class="f">Address<textarea name="addr">${esc(v.addr)}</textarea></label>
   <div class="g2"><label class="f">Opening balance<input name="open" class="r" inputmode="decimal" value="${ob?Math.abs(ob):''}" placeholder="0.00"></label><label class="f">Balance type<select name="odir"><option value="1"${ob>=0?' selected':''}>To receive</option><option value="-1"${ob<0?' selected':''}>To pay</option></select></label></div></form>`,sfoot(!!id));
  shSave=()=>{const f=formVals($('#ptf'));if(!f.name)return toast('Enter the party name',1);
    if(D.party.some(x=>x.id!==id&&x.name.toLowerCase()===f.name.toLowerCase()))return toast('A party with this name already exists',1);
    if(f.gstin&&f.gstin.length!==15)return toast('GSTIN must be 15 characters',1);
    const np={...(p||{id:uid(),created:Date.now()}),name:f.name,type:f.type,phone:f.phone,email:f.email,gstin:f.gstin.toUpperCase(),state:f.state,addr:f.addr,open:r2((+f.odir)*(+f.open||0))};
    put('party',np);closeSheet();render();toast('Party saved')};
  shDel=id?async()=>{const used=D.doc.some(d=>d.pid===id)||D.pay.some(x=>x.pid===id);if(used)return toast('This party has transactions and cannot be deleted',1);if(await confirmBox(`Delete ${p.name}?`)){del('party',id);closeSheet();if(RT.p==='party')nav('parties');else render();toast('Party deleted')}}:null;
}

/* ================= PDF ================= */
async function pdfA4(d){
  toast('Preparing PDF…');try{await libs()}catch(e){return toast('Could not load the PDF engine. Check your connection.',1)}
  const {jsPDF}=window.jspdf,pdf=new jsPDF({unit:'mm',format:'a4'});
  const s=S(),c=C(d),T=DOC[d.type],W=210,M=12,R=W-M,BL=[29,78,216],INK=[15,23,42],MU=[100,116,139],LN=[226,232,240];
  const title=d.type==='sale'&&c.comp?'BILL OF SUPPLY':T.title,A=ascii;
  const font=(st,sz,col)=>{pdf.setFont('helvetica',st);pdf.setFontSize(sz);pdf.setTextColor(...(col||INK))};
  const txt=(t,x,y,o)=>pdf.text(A(t),x,y,o);
  let y=14,x=M;
  if(okImg(s.logo)&&s.logoW&&s.logoH){const h=18,w=Math.min(42,h*s.logoW/s.logoH);try{pdf.addImage(s.logo,imgFmt(s.logo),M,9,w,h);x=M+w+5}catch(e){}}
  font('bold',15);txt(s.name||'Business',x,y+1);
  font('normal',8.5,MU);let hy=y+6;
  if(s.addr){const L=pdf.splitTextToSize(A(s.addr),110);pdf.text(L,x,hy);hy+=L.length*3.8}
  for(const l of [[s.gstin&&'GSTIN: '+s.gstin,s.pan&&'PAN: '+s.pan].filter(Boolean).join('    '),[s.phone&&'Phone: '+s.phone,s.email&&'Email: '+s.email].filter(Boolean).join('    '),s.web].filter(Boolean)){txt(l,x,hy);hy+=3.8}
  font('bold',14,BL);txt(title,R,y+1,{align:'right'});
  if(d.type==='sale'){font('normal',7.5,MU);txt('Original for Recipient',R,y+5.5,{align:'right'})}
  y=Math.max(hy,29)+1;pdf.setDrawColor(...BL);pdf.setLineWidth(.6);pdf.line(M,y,R,y);y+=6;
  const half=(R-M)/2,iy=y;
  font('bold',8,MU);txt(T.pl,M,y);y+=4.8;font('bold',10.5);txt(d.pname,M,y);y+=4.6;font('normal',8.5,INK);
  for(const t of [d.paddr,d.pphone&&'Phone: '+d.pphone,d.pgstin&&'GSTIN: '+d.pgstin,d.pstate&&'State: '+stName(d.pstate)+' ('+d.pstate+')'].filter(Boolean)){const L=pdf.splitTextToSize(A(t),half-8);pdf.text(L,M,y);y+=L.length*3.9}
  let ry=iy;const mx=M+half+10;
  for(const [k,v] of [[T.label+' No.',d.no],['Date',dfmt(d.date)],d.due&&[d.type==='quote'?'Valid Until':'Due Date',dfmt(d.due)],d.pstate&&['Place of Supply',stName(d.pstate)+' ('+d.pstate+')'],d.ref&&['Reference',d.ref]].filter(Boolean)){font('normal',8.5,MU);txt(k,mx,ry);font('bold',8.5);txt(v,R,ry,{align:'right'});ry+=5}
  y=Math.max(y,ry)+3;
  const head=c.comp?[['#','Item','HSN/SAC','Qty','Rate','Disc %','Amount']]:[['#','Item','HSN/SAC','Qty','Rate','Disc %','Taxable','GST','Tax','Amount']];
  const body=c.rows.map((r,k)=>{const b=[k+1,A(r.name),A(r.hsn||''),fq(r.q)+' '+A(r.unit||''),f2(r.rt),r.ds?fq(r.ds):'-'];return c.comp?[...b,f2(r.amt)]:[...b,f2(r.taxable),fq(r.g)+'%',f2(r.tax),f2(r.amt)]});
  const cs={0:{cellWidth:8,halign:'center'},1:{cellWidth:'auto'},2:{halign:'center'}};for(let k=3;k<head[0].length;k++)cs[k]={halign:'right'};
  pdf.autoTable({startY:y,head,body,margin:{left:M,right:M},theme:'grid',styles:{font:'helvetica',fontSize:8.3,cellPadding:{top:1.9,bottom:1.9,left:1.6,right:1.6},lineColor:LN,lineWidth:.2,textColor:INK,valign:'middle'},headStyles:{fillColor:BL,textColor:255,fontStyle:'bold',halign:'center'},alternateRowStyles:{fillColor:[248,250,252]},columnStyles:cs});
  y=pdf.lastAutoTable.finalY+5;
  const hsnOn=!c.comp&&s.hsnSum&&c.hsn.length;
  const need=h=>{if(y+h>282){pdf.addPage();y=16}};
  need(48+(hsnOn?c.hsn.length*5+10:0));
  const top=y,tx=R-76,leftW=tx-M-8;
  let ty=top;const tl=[['Taxable Amount',c.taxable]];if(!c.comp){if(c.inter)tl.push(['IGST',c.ig]);else tl.push(['CGST',c.cg],['SGST',c.sg])}if(c.ch)tl.push([d.chLabel||'Additional Charges',c.ch]);if(c.ro)tl.push(['Round Off',c.ro]);
  for(const [k,v] of tl){font('normal',8.8,INK);txt(k,tx,ty+3.5);txt(f2(v),R-2,ty+3.5,{align:'right'});ty+=5.2}
  pdf.setFillColor(...BL);pdf.rect(tx-2,ty+.5,R-tx+2,8,'F');font('bold',10.5,[255,255,255]);txt('Total (INR)',tx,ty+5.8);txt(f2(c.total),R-2,ty+5.8,{align:'right'});ty+=12;
  if(d.type==='sale'||d.type==='purchase'){font('normal',8.8,INK);txt(d.type==='sale'?'Received':'Paid',tx,ty+1);txt(f2(paidOf(d)),R-2,ty+1,{align:'right'});ty+=5.2;font('bold',9);txt('Balance Due',tx,ty+1);txt(f2(balOf(d)),R-2,ty+1,{align:'right'});ty+=5}
  let ly=top;font('bold',8,MU);txt('Amount in words',M,ly+3);font('normal',8.6,INK);const wl=pdf.splitTextToSize(A(amtWords(c.total)),leftW);pdf.text(wl,M,ly+7.5);ly+=7.5+wl.length*3.9;
  if(hsnOn){
    const hh=c.inter?[['HSN/SAC','Taxable','IGST','Total Tax']]:[['HSN/SAC','Taxable','CGST','SGST','Total Tax']];
    const hb=c.hsn.map(h=>{const sp=c.split(h.tax);return c.inter?[A(h.hsn||'-')+' ('+fq(h.g)+'%)',f2(h.tx),f2(sp.ig),f2(h.tax)]:[A(h.hsn||'-')+' ('+fq(h.g)+'%)',f2(h.tx),f2(sp.cg),f2(sp.sg),f2(h.tax)]});
    const hc={};for(let k=1;k<hh[0].length;k++)hc[k]={halign:'right'};
    pdf.autoTable({startY:ly+1,head:hh,body:hb,margin:{left:M},tableWidth:leftW,theme:'grid',styles:{fontSize:7.4,cellPadding:1.3,lineColor:LN,lineWidth:.2,textColor:INK},headStyles:{fillColor:[238,243,255],textColor:[30,58,138],fontStyle:'bold'},columnStyles:hc});
    ly=pdf.lastAutoTable.finalY+4;
  }
  const amt=upiAmt(d),qrOn=s.upi&&amt>0.004&&T.side==='sale',bank=[s.bankName&&'Bank: '+s.bankName,s.bankAcc&&'A/c No: '+s.bankAcc,s.bankIfsc&&'IFSC: '+s.bankIfsc,s.bankBranch&&'Branch: '+s.bankBranch].filter(Boolean);
  if(T.side==='sale'&&(bank.length||qrOn)){
    const by=ly;let bx=M;
    if(qrOn){try{const qm=qrMatrix(upiStr(d,amt)),n=qm.getModuleCount(),sz=24,cs2=sz/n;pdf.setFillColor(0,0,0);for(let r=0;r<n;r++)for(let cc=0;cc<n;cc++)if(qm.isDark(r,cc))pdf.rect(M+cc*cs2,by+1+r*cs2,cs2+.02,cs2+.02,'F');font('normal',7,MU);txt('Scan to pay',M+sz/2,by+sz+4,{align:'center'});bx=M+sz+5}catch(e){}}
    let bty=by+3;if(bank.length){font('bold',8,MU);txt('Bank Details',bx,bty);bty+=4.3;font('normal',8.4,INK);for(const b of bank){txt(b,bx,bty);bty+=4}}
    if(qrOn){font('normal',8.4,INK);txt('UPI: '+s.upi,bx,bty+(bank.length?1:0));bty+=5}
    ly=Math.max(bty,qrOn?by+30:by);
  }
  y=Math.max(ly,ty)+5;
  const tlines=T.side==='sale'&&s.terms?pdf.splitTextToSize(A(s.terms),R-M-72):[],nl=d.notes?pdf.splitTextToSize(A(d.notes),R-M-72):[];
  need(Math.max(30,8+tlines.length*3.6+(nl.length?6+nl.length*3.6:0)));
  pdf.setDrawColor(...LN);pdf.setLineWidth(.3);pdf.line(M,y-2,R,y-2);
  let fy=y+2;
  if(tlines.length){font('bold',8,MU);txt('Terms & Conditions',M,fy);fy+=4;font('normal',7.8,INK);pdf.text(tlines,M,fy);fy+=tlines.length*3.6+2}
  if(nl.length){font('bold',8,MU);txt('Notes',M,fy);fy+=4;font('normal',7.8,INK);pdf.text(nl,M,fy);fy+=nl.length*3.6}
  font('normal',8.5,INK);txt('For '+(s.name||'Business'),R,y+2,{align:'right'});
  if(okImg(s.sign)&&s.signW&&s.signH){const h=13,w=Math.min(45,h*s.signW/s.signH);try{pdf.addImage(s.sign,imgFmt(s.sign),R-w,y+4,w,h)}catch(e){}}
  font('normal',8,MU);txt('Authorised Signatory',R,y+22,{align:'right'});
  const np=pdf.getNumberOfPages();for(let i=1;i<=np;i++){pdf.setPage(i);font('normal',7.5,MU);txt(`${title}  ${d.no}`,M,290);txt(`Page ${i} of ${np}`,R,290,{align:'right'})}
  await saveFile(String(d.no||'document').replace(/[^\w-]+/g,'_')+'.pdf',pdf.output('arraybuffer'));
}
async function pdfThermal(d){
  toast('Preparing receipt…');try{await libs()}catch(e){return toast('Could not load the PDF engine. Check your connection.',1)}
  const {jsPDF}=window.jspdf,s=S(),c=C(d),T=DOC[d.type],w=s.therm==='58'?58:80,m=3,cw=w-2*m,fs=w===58?7:8,A=ascii;
  const draw=pdf=>{
    let y=m;
    const tx=(t,a='c',b=false,sz=fs)=>{pdf.setFont('helvetica',b?'bold':'normal');pdf.setFontSize(sz);for(const l of pdf.splitTextToSize(A(t),cw)){y+=sz*.42;pdf.text(l,a==='c'?w/2:a==='r'?w-m:m,y,{align:a==='c'?'center':a==='r'?'right':'left'});y+=.9}};
    const lr=(l,r,b=false,sz=fs)=>{pdf.setFont('helvetica',b?'bold':'normal');pdf.setFontSize(sz);y+=sz*.42;pdf.text(A(l),m,y);pdf.text(A(r),w-m,y,{align:'right'});y+=.9};
    const dash=()=>{y+=1.3;pdf.setLineDashPattern([.8,.8],0);pdf.setLineWidth(.2);pdf.setDrawColor(0);pdf.line(m,y,w-m,y);pdf.setLineDashPattern([],0);y+=1.3};
    tx(s.name||'Business','c',true,fs+3);if(s.addr)tx(s.addr,'c',false,fs-.5);if(s.gstin)tx('GSTIN: '+s.gstin,'c',false,fs-.5);if(s.phone)tx('Ph: '+s.phone,'c',false,fs-.5);
    dash();tx(d.type==='sale'&&c.comp?'BILL OF SUPPLY':T.title,'c',true,fs+1);lr('No: '+d.no,dfmt(d.date));
    if(d.pname&&d.pname!=='Cash Sale')tx('To: '+d.pname,'l');if(d.pgstin)tx('GSTIN: '+d.pgstin,'l',false,fs-.5);
    dash();lr('Item','Amount',true);dash();
    c.rows.forEach((r,k)=>{tx(`${k+1}. ${r.name}`,'l');lr(`   ${fq(r.q)} ${r.unit||''} x ${f2(r.rt)}${r.ds?` (-${fq(r.ds)}%)`:''}${c.comp?'':` @${fq(r.g)}%`}`,f2(r.amt),false,fs-.5)});
    dash();lr('Taxable',f2(c.taxable));if(!c.comp){if(c.inter)lr('IGST',f2(c.ig));else{lr('CGST',f2(c.cg));lr('SGST',f2(c.sg))}}if(c.ch)lr(d.chLabel||'Charges',f2(c.ch));if(c.ro)lr('Round off',f2(c.ro));
    y+=.6;lr('TOTAL','Rs. '+f2(c.total),true,fs+2.5);
    if(d.type==='sale'||d.type==='purchase'){lr(d.type==='sale'?'Received':'Paid',f2(paidOf(d)));const b=balOf(d);if(b>0.004)lr('Balance due',f2(b),true)}
    tx(amtWords(c.total),'l',false,fs-1);
    if(!c.comp&&Object.keys(c.rate).length){dash();tx('GST summary','l',true,fs-.5);for(const [g,v] of Object.entries(c.rate))if(+g>0)lr(`${fq(g)}% on ${f2(v.tx)}`,f2(v.tax),false,fs-.5)}
    const amt=upiAmt(d);
    if(s.upi&&amt>0.004&&T.side==='sale'){dash();try{const qm=qrMatrix(upiStr(d,amt)),n=qm.getModuleCount(),sz=w===58?26:32,cs2=sz/n,x0=(w-sz)/2;y+=1;pdf.setFillColor(0,0,0);for(let r=0;r<n;r++)for(let cc=0;cc<n;cc++)if(qm.isDark(r,cc))pdf.rect(x0+cc*cs2,y+r*cs2,cs2+.02,cs2+.02,'F');y+=sz+1;tx('Scan to pay '+'Rs. '+f2(amt),'c',false,fs-.5);tx(s.upi,'c',false,fs-.5)}catch(e){}}
    if(s.terms&&T.side==='sale'){dash();tx(s.terms,'l',false,fs-1.5)}
    dash();tx('Thank you','c',true);
    return y+m+2;
  };
  const h=draw(new jsPDF({unit:'mm',format:[w,1500]}));
  const pdf=new jsPDF({unit:'mm',format:[w,Math.max(60,h)]});draw(pdf);
  await saveFile(String(d.no||'receipt').replace(/[^\w-]+/g,'_')+'-receipt.pdf',pdf.output('arraybuffer'));
}

/* ================= settings helpers ================= */
function readImg(file,max){return new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const sc=Math.min(1,max/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*sc));cv.height=Math.max(1,Math.round(im.height*sc));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);ok({url:cv.toDataURL('image/png'),w:cv.width,h:cv.height})};im.onerror=no;im.src=fr.result};fr.onerror=no;fr.readAsDataURL(file)})}
function saveSettings(){
  const f=$('#sf');if(!f)return;const v=formVals(f);
  if(v.gstin&&v.gstin.length!==15)return toast('GSTIN must be 15 characters',1);
  const pre={};for(const t of Object.keys(DOC))pre[t]=f.elements['pre_'+t].value;
  put('settings',{...S(),name:v.name,gstin:v.gstin.toUpperCase(),pan:v.pan.toUpperCase(),state:v.state,addr:v.addr,phone:v.phone,email:v.email,web:v.web,bankName:v.bankName,bankAcc:v.bankAcc,bankIfsc:v.bankIfsc.toUpperCase(),bankBranch:v.bankBranch,upi:v.upi,pre,terms:f.elements.terms.value.trim(),therm:v.therm,hsnSum:!!v.hsnSum,comp:!!v.comp,...simg});
  sDirty=false;toast('Settings saved');render();
}
async function restore(file){
  if(ro())return toast(roMsg,1);
  let j;try{j=JSON.parse(await file.text());if(!j||!j.settings)throw 0}catch(e){return toast('This is not a valid backup file',1)}
  if(!await confirmBox('Replace all current data with this backup?','Restore'))return;
  const old=D,n=empty();n.settings=normS(j.settings);for(const k of KINDS)n[k]=Array.isArray(j[k])?j[k]:[];
  if(Array.isArray(j.invs)){n.doc=j.invs.map(legacyDoc);n.item=j.items||[];n.party=j.parties||[]}
  D=norm(n);changed();sDirty=false;render();
  if(CLOUD){for(const k of KINDS){const keep=new Set(n[k].map(x=>x.id));for(const o of old[k])if(!keep.has(o.id))gsRemove(k,o.id)}await pushAll()}
  else if(col){try{for(const k of KINDS){const keep=new Set(n[k].map(x=>x.id));for(const o of old[k])if(!keep.has(o.id))col.doc(k+'_'+o.id).delete().catch(()=>{})}await pushAll()}catch(e){toast('Restored locally; cloud sync failed',1);return}}
  toast('Backup restored');
}

/* ================= events ================= */
async function act(n,a){
  const d=D.doc.find(x=>x.id===RT.id);
  switch(n){
    case 'new':return newMenu();
    case 'more':return moreMenu();
    case 'shclose':return closeSheet();
    case 'shsave':if(ro())return toast(roMsg,1);return shSave&&shSave();
    case 'shdel':if(ro())return toast(roMsg,1);return shDel&&shDel();
    case 'login':return doLogin();
    case 'grant':return doLogin('consent');
    case 'reconnect':return reqToken('').then(t=>{gate(null);if(reconRes)reconRes[0](t)}).catch(()=>toast('Sign-in did not complete',1));
    case 'retry':return cloudBoot();
    case 'signout':return signOut();
    case 'retrysync':{const f=GS.failed.splice(0);f.forEach(enqueue);syncState();return}
    case 'addl':ed.lines.push(blankLine());drawLines();updT();{const l=$$('.ln [data-l=name]').pop();if(l)l.focus()}return;
    case 'rml':{const i=+a.closest('.ln').dataset.i;ed.lines.splice(i,1);if(!ed.lines.length)ed.lines.push(blankLine());drawLines();updT();return}
    case 'esave':return saveEd(false);
    case 'esavenew':return saveEd(true);
    case 'ecancel':{const id=ed&&ed.id,wasNew=ed&&ed._new;ed=null;const T=RT.s;if(!wasNew&&D.doc.some(x=>x.id===id))nav('view','',id);else nav(DOC[T]&&DOC[T].side==='purchase'?'purchases':'sales',T);return}
    case 'pdf':if(d)pdfA4(d);return;
    case 'thermal':if(d)pdfThermal(d);return;
    case 'vpay':if(d)paySheet(DOC[d.type].side==='sale'?'in':'out',{pname:d.pname==='Cash Sale'?'':d.pname,docId:d.id,amount:balOf(d)});return;
    case 'vedit':if(d)openEditor(d.type,d);return;
    case 'vdup':if(d)openEditor(d.type,d,{asNew:true});return;
    case 'vconv':if(d)openEditor('sale',d,{asNew:true,refId:d.id,ref:d.no});return;
    case 'vnote':if(d)openEditor(d.type==='sale'?'cnote':'dnote',d,{asNew:true,refId:d.id,ref:d.no});return;
    case 'vdel':{if(!d)return;if(ro())return toast(roMsg,1);if(!await confirmBox(`Delete ${DOC[d.type].label} ${d.no}? Linked payments will remain as on-account payments.`))return;
      for(const p of D.pay.filter(p=>p.docId===d.id))put('pay',{...p,docId:''});
      for(const x of D.doc.filter(x=>x.conv===d.id)){const y={...x};delete y.conv;put('doc',y)}
      del('doc',d.id);toast('Deleted');nav(DOC[d.type].side==='sale'?'sales':'purchases',d.type);return}
    case 'pedit':return partySheet(RT.id);
    case 'ppay':{const p=D.party.find(x=>x.id===RT.id);if(p)paySheet(pBal(p)<0||p.type==='supplier'?'out':'in',{pname:p.name,amount:Math.abs(pBal(p))||''});return}
    case 'pnew':{const p=D.party.find(x=>x.id===RT.id);if(p)openEditor(a.dataset.t,null,{party:p});return}
    case 'pstmt':repParty=RT.id;return nav('report','ledger');
    case 'iadj':if(shItem)adjSheet(shItem);return;
    case 'csv':{if(!curRep)return;const sec=curRep.data.sec[+a.dataset.sec];if(!sec)return;const rows=sec.rows.map(r=>r&&r.hl?r.r:r);if(sec.foot)rows.push(sec.foot);const [f,t]=range();csv(`${sec.h.replace(/[^\w]+/g,'-').replace(/^-|-$/g,'')}${curRep.data.noPer?'':'_'+(f||'all')+'_'+(t||'')}.csv`,sec.cols.map(c=>c.t),rows);return}
    case 'ssave':if(ro())return toast(roMsg,1);return saveSettings();
    case 'backup':return saveFile('gst-billing-backup-'+today()+'.json',JSON.stringify(D));
    case 'rmimg':{const k=a.dataset.k;simg[k]='';simg[k+'W']=0;simg[k+'H']=0;$('#box-'+k).textContent=k==='logo'?'No logo':'No signature';sDirty=true;return}
  }
}
document.addEventListener('click',e=>{
  const t=e.target;
  const dg=t.closest('[data-dlg]');if(dg){dlgDone(dg.dataset.dlg==='1');return}
  if(t.id==='sheet'){closeSheet();return}
  if(t.id==='dlg'){dlgDone(false);return}
  const nv=t.closest('[data-nav]');if(nv){const [p,s,id]=nv.dataset.nav.split(':');closeSheet();nav(p,s||'',id||'');return}
  const nw=t.closest('[data-new]');if(nw){closeSheet();newThing(nw.dataset.new);return}
  const op=t.closest('[data-open]');if(op){openThing(op.dataset.open);return}
  const fl=t.closest('[data-flt]');if(fl){flt=fl.dataset.flt;render();return}
  const a=t.closest('[data-act]');if(a)act(a.dataset.act,a);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!$('#dlg').hidden)dlgDone(false);else if(!$('#sheet').hidden)closeSheet();return}
  if(e.key==='Enter'&&e.target.matches&&e.target.matches('.lr,.mr[data-open]')){e.target.click()}
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.matches('[data-q]')){q=t.value;render();return}
  if(t.closest('#sf'))sDirty=true;
  if(t.matches('[data-gstin]')){const c=t.value.trim().slice(0,2),f=t.closest('form'),sel=f&&f.querySelector('[data-st]');if(ST[c]&&sel&&!sel.value)sel.value=c}
  if(RT.p==='edit'&&ed&&t.closest('#main'))edInput(t);
});
document.addEventListener('change',async e=>{
  const t=e.target;if(busy&&!t.matches('[data-l=name],[data-e=pname]'))return;
  if(t.matches('[data-per]')){per.k=t.value;if(per.k==='custom'&&!per.f){const [f,tt]=[ymd(new Date(new Date().getFullYear(),new Date().getMonth(),1)),today()];per.f=f;per.t=tt}render();return}
  if(t.matches('[data-perf]')){per.f=t.value;render();return}
  if(t.matches('[data-pert]')){per.t=t.value;render();return}
  if(t.matches('[data-repparty]')){repParty=t.value;render();return}
  if(t.matches('[data-payparty]')){const f=t.closest('form');payDocs(t.value,'',f.dataset.dir);return}
  if(t.matches('[data-img]')&&t.files&&t.files[0]){const k=t.dataset.img;try{const r=await readImg(t.files[0],k==='logo'?360:320);simg[k]=r.url;simg[k+'W']=r.w;simg[k+'H']=r.h;$('#box-'+k).innerHTML=`<img src="${esc(r.url)}" alt="">`;sDirty=true;toast('Image ready. Save changes to apply.')}catch(err){toast('Could not read this image',1)}t.value='';return}
  if(t.matches('[data-restore]')&&t.files&&t.files[0]){await restore(t.files[0]);t.value='';return}
  if(RT.p==='edit'&&ed&&t.closest('#main'))edChange(t);
});

/* ================= cloud: Google login, licence, Google Sheets storage ================= */
const SCOPES='openid email profile https://www.googleapis.com/auth/drive.file';
let me=null,tok='',tokExp=0,tc=null,reconP=null,reconRes=null;
function licEval(l){const t=today(),st=l.blocked?'blocked':t<=l.expiry?'active':t<=l.graceEnd?'grace':'expired';return {...l,status:st,daysLeft:Math.round((new Date(l.expiry+'T00:00:00')-new Date(t+'T00:00:00'))/864e5)}}
const DRIVE='https://www.googleapis.com/auth/drive.file';
const scopeOk=r=>{try{const o=google.accounts.oauth2;if(typeof o.hasGrantedAllScopes==='function')return o.hasGrantedAllScopes(r,DRIVE);}catch(e){}return !r.scope||String(r.scope).includes(DRIVE)};
const isScopeErr=e=>!!(e&&(e.scope||/insufficient authentication scopes|insufficientPermissions|PERMISSION_DENIED/i.test(e.message||'')));
function reqToken(prompt){return new Promise((ok,no)=>{tc.callback=r=>{if(!r||r.error)return no(r||{});if(!scopeOk(r))return no({scope:true,message:'Drive permission not given'});tok=r.access_token;tokExp=Date.now()+((+r.expires_in||3600)-120)*1000;try{sessionStorage.setItem('gtok',JSON.stringify({tok,tokExp}))}catch(e){}ok(tok)};tc.error_callback=e=>no(e||{});const o={prompt};if(me&&me.email)o.login_hint=me.email;tc.requestAccessToken(o)})}
function ensureToken(){if(tok&&Date.now()<tokExp)return Promise.resolve(tok);if(!reconP)reconP=new Promise((ok,no)=>{reconRes=[ok,no];gate('reconnect')}).finally(()=>{reconP=null});return reconP}
async function api(method,url,body,retry=true){
  const t=await ensureToken();
  const r=await fetch(url,{method,headers:body?{Authorization:'Bearer '+t,'Content-Type':'application/json'}:{Authorization:'Bearer '+t},body:body?JSON.stringify(body):undefined});
  if(r.status===401&&retry){tok='';tokExp=0;return api(method,url,body,false)}
  if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error(m||('HTTP '+r.status))}
  return r.status===204?{}:r.json();
}
async function licCheck(){
  const key='glic_'+me.email;
  try{const r=await fetch(CFG.licenseApi,{method:'POST',body:JSON.stringify({action:'check',token:await ensureToken(),business:S().name||'',name:me.name||''})});const j=await r.json();if(j.error)throw new Error(j.error);lic=licEval(j);try{localStorage.setItem(key,JSON.stringify({j,at:Date.now()}))}catch(e){}}
  catch(e){let c=null;try{c=JSON.parse(localStorage.getItem(key)||'null')}catch(x){}if(c&&Date.now()-c.at<3*864e5)lic=licEval(c.j);else throw e}
  GS.licAt=Date.now();
}
const SB='https://sheets.googleapis.com/v4/spreadsheets';
const GS={sid:'',link:'',rows:{},lens:{},q:Promise.resolve(),pending:0,failed:[],at:0,licAt:0,
  TABS:{settings:'Settings',item:'Items',party:'Parties',doc:'Documents',pay:'Payments',exp:'Expenses',adj:'Stock Adjustments'},
  HEAD:{settings:['ID'],item:['ID','Name','Code','HSN/SAC','Unit','GST %','Sale Price','Purchase Price','Track Stock','Opening Stock','Low Stock At'],party:['ID','Name','Type','Phone','GSTIN','State','Address','Opening Balance'],doc:['ID','Type','Number','Date','Party','GSTIN','Taxable','GST','Total','Paid'],pay:['ID','Direction','Date','Party','Amount','Mode','Reference'],exp:['ID','Date','Category','Vendor','Amount','GST %','Mode'],adj:['ID','Item','Qty','Date','Reason']}};
const qr1=s=>encodeURIComponent(s);
function gsCols(k,o){switch(k){
  case 'settings':return ['settings'];
  case 'item':return [o.id,o.name,o.code||'',o.hsn||'',o.unit||'',+o.gst||0,+o.sale||0,+o.purchase||0,o.track?'Yes':'No',+o.open||0,+o.min||0];
  case 'party':return [o.id,o.name,o.type||'',o.phone||'',o.gstin||'',stName(o.state),o.addr||'',+o.open||0];
  case 'doc':{const c=calc(o);return [o.id,(DOC[o.type]||{}).label||o.type,o.no,o.date,o.pname||'',o.pgstin||'',c.taxable,c.tax,c.total,+o.paid||0]}
  case 'pay':return [o.id,o.dir==='in'?'Received':'Paid',o.date,o.pname||'',+o.amount||0,o.mode||'',o.ref||''];
  case 'exp':return [o.id,o.date,o.cat||'',o.vendor||'',+o.amount||0,+o.gst||0,o.mode||''];
  case 'adj':{const it=D.item.find(x=>x.id===o.iid);return [o.id,it?it.name:o.iid,+o.qty||0,o.date,o.note||'']}
}}
function gsRow(k,o){const s=JSON.stringify(o),ch=[];for(let i=0;i<s.length;i+=40000)ch.push(s.slice(i,i+40000));return [...gsCols(k,o),...ch]}
const gsKey=(k,o)=>k+':'+(k==='settings'?'settings':o.id);
function syncState(){if(!CLOUD)return;if(GS.failed.length)setSync(GS.failed.length+' change(s) not saved · tap to retry','off');else if(GS.pending)setSync('Saving…');else setSync('Saved to Google Sheets','ok')}
function enqueue(fn){GS.q=GS.q.then(async()=>{GS.pending++;syncState();try{await fn()}catch(e){GS.failed.push(fn);toast('Not saved to Google Sheets: '+(e.message||'network error'),1)}finally{GS.pending--;syncState()}});return GS.q}
function gsSave(k,o){
  const key=gsKey(k,o),row=gsRow(k,o),tab=GS.TABS[k];
  enqueue(async()=>{
    const prev=GS.lens[key]||0;while(row.length<prev)row.push('');
    const rn=GS.rows[key];
    if(rn)await api('PUT',`${SB}/${GS.sid}/values/${qr1(`'${tab}'!A${rn}`)}?valueInputOption=RAW`,{values:[row]});
    else{const r=await api('POST',`${SB}/${GS.sid}/values/${qr1(`'${tab}'!A1`)}:append?valueInputOption=RAW&insertDataOption=OVERWRITE`,{values:[row]});const m=/!\$?[A-Z]+\$?(\d+)/.exec((r.updates||{}).updatedRange||'');if(m)GS.rows[key]=+m[1]}
    GS.lens[key]=row.length;
  });
}
function gsRemove(k,id){
  const key=k+':'+id,tab=GS.TABS[k];
  enqueue(async()=>{const rn=GS.rows[key];if(!rn)return;const row=['#deleted'];while(row.length<(GS.lens[key]||1))row.push('');await api('PUT',`${SB}/${GS.sid}/values/${qr1(`'${tab}'!A${rn}`)}?valueInputOption=RAW`,{values:[row]});delete GS.rows[key];delete GS.lens[key]});
}
async function gsOpen(){
  const q=qr1("appProperties has { key='gstbilling' and value='1' } and trashed=false and mimeType='application/vnd.google-apps.spreadsheet'");
  const r=await api('GET',`https://www.googleapis.com/drive/v3/files?q=${q}&spaces=drive&orderBy=createdTime&fields=files(id,name,webViewLink)`);
  if(r.files&&r.files.length){GS.sid=r.files[0].id;GS.link=r.files[0].webViewLink;return}
  const f=await api('POST','https://www.googleapis.com/drive/v3/files?fields=id,webViewLink',{name:`${CFG.appName||'GST Billing'} Data`,mimeType:'application/vnd.google-apps.spreadsheet',appProperties:{gstbilling:'1'}});
  GS.sid=f.id;GS.link=f.webViewLink;
  const meta=await api('GET',`${SB}/${GS.sid}?fields=sheets.properties`),first=meta.sheets[0].properties.sheetId;
  await api('POST',`${SB}/${GS.sid}:batchUpdate`,{requests:[{updateSheetProperties:{properties:{sheetId:first,title:'Read Me'},fields:'title'}},...Object.values(GS.TABS).map(t=>({addSheet:{properties:{title:t,gridProperties:{frozenRowCount:1}}}}))]});
  const data=[{range:"'Read Me'!A1",values:[[`${CFG.appName||'GST Billing'} keeps your business data in this spreadsheet. It belongs to you.`],['Please do not edit, sort or delete rows in the other tabs, and do not change the "Data (do not edit)" columns. The app reads them.'],['To keep a copy: File > Download > Microsoft Excel (.xlsx).']]}];
  for(const k of Object.keys(GS.TABS))data.push({range:`'${GS.TABS[k]}'!A1`,values:[[...GS.HEAD[k],'Data (do not edit)']]});
  await api('POST',`${SB}/${GS.sid}/values:batchUpdate`,{valueInputOption:'RAW',data});
}
async function gsLoad(){
  const kinds=Object.keys(GS.TABS),ranges=kinds.map(k=>'ranges='+qr1(`'${GS.TABS[k]}'!A2:ZZ`)).join('&');
  const r=await api('GET',`${SB}/${GS.sid}/values:batchGet?${ranges}&valueRenderOption=FORMATTED_VALUE`);
  const n=empty(),rows={},lens={};
  (r.valueRanges||[]).forEach((vr,i)=>{const k=kinds[i],dc=GS.HEAD[k].length;(vr.values||[]).forEach((row,j)=>{
    if(!row||!row[0]||String(row[0]).startsWith('#'))return;let v;try{v=JSON.parse(row.slice(dc).join(''))}catch(e){return}
    const key=gsKey(k,v);rows[key]=j+2;lens[key]=row.length;if(k==='settings')n.settings=normS(v);else if(v&&v.id)n[k].push(v)})});
  GS.rows=rows;GS.lens=lens;GS.at=Date.now();return norm(n);
}
async function cloudBoot(){
  try{
    gate('loading','Signing in…');
    if(!me||!me.email){const u=await api('GET','https://www.googleapis.com/oauth2/v3/userinfo');me={email:String(u.email||'').toLowerCase(),name:u.name||'',pic:u.picture||''};try{localStorage.setItem('gme',JSON.stringify(me))}catch(e){}}
    LK='gstpro_c_'+me.email;D=norm(loadLocal(LK));changed();
    gate('loading','Checking your plan…');await licCheck();
    if(lic.status==='expired'||lic.status==='blocked')return gate('blocked');
    gate('loading','Opening your data…');await gsOpen();D=await gsLoad();changed();
    gate(null);syncState();render();
  }catch(e){if(isScopeErr(e)){tok='';tokExp=0;try{sessionStorage.removeItem('gtok')}catch(x){}return gate('scope')}gate('error',e&&e.message?e.message:'Something went wrong')}
}
function doLogin(prompt){if(!tc)return toast('Loading Google sign-in… try again in a moment',1);reqToken(prompt||'select_account').then(()=>{me=null;cloudBoot()}).catch(e=>{if(isScopeErr(e))return gate('scope');if(e&&e.type!=='popup_closed')toast('Sign-in did not complete',1)})}
async function signOut(){if((GS.pending||GS.failed.length)&&!await confirmBox('Some changes are not yet saved to Google Sheets. Sign out anyway?','Sign out'))return;tok='';tokExp=0;try{sessionStorage.removeItem('gtok');localStorage.removeItem('gme');localStorage.removeItem(LK)}catch(e){}me=null;lic=null;D=empty();LK='gstpro_out';ver++;GS.sid='';GS.rows={};GS.lens={};GS.failed=[];closeSheet();nav('dash');gate('login')}
async function cloudInit(){
  gate('loading','Loading…');
  try{try{const t=JSON.parse(sessionStorage.getItem('gtok')||'null');if(t&&Date.now()<t.tokExp){tok=t.tok;tokExp=t.tokExp}const m=JSON.parse(localStorage.getItem('gme')||'null');if(m&&m.email)me=m}catch(e){}
    await loadJs('https://accounts.google.com/gsi/client');
    tc=google.accounts.oauth2.initTokenClient({client_id:CFG.googleClientId,scope:SCOPES,callback:()=>{}});
  }catch(e){return gate('error','Could not load Google sign-in. Check your internet connection.')}
  if(tok&&me)cloudBoot();else gate('login');
}
const appName=()=>CFG.appName||'GST Billing';
const renewUrl=()=>CFG.seller&&CFG.seller.whatsapp?waUrl(CFG.seller.whatsapp,`Hello, I want to renew my ${appName()} plan.\nAccount: ${me?me.email:''}`):'';
const gLogo='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function gate(kind,msg){
  const g=$('#gate');if(!kind){g.hidden=true;document.body.classList.remove('noscroll');return}
  g.hidden=false;document.body.classList.add('noscroll');
  const head=`<div class="gmark">${esc(appName().charAt(0))}</div><h1>${esc(appName())}</h1>`;
  const legal=`<div class="glinks"><a href="terms.html" target="_blank" rel="noopener">Terms of Service</a><span>·</span><a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a></div>`;
  const contact=[CFG.seller&&CFG.seller.whatsapp&&`WhatsApp ${CFG.seller.whatsapp}`,CFG.seller&&CFG.seller.email].filter(Boolean).map(esc).join(' · ');
  let body='';
  if(kind==='login')body=`${head}<p class="gsub">${esc(CFG.tagline||'')}</p><button class="gbtn" data-act="login">${gLogo}Continue with Google</button><p class="gnote">Your data is saved in your own Google Drive.${CFG.demoDays?` New accounts get a ${CFG.demoDays}-day free trial.`:''}</p>${legal}`;
  else if(kind==='loading')body=`${head}<div class="spin" aria-hidden="true"></div><p class="gsub">${esc(msg||'Loading…')}</p>`;
  else if(kind==='reconnect')body=`${head}<p class="gsub">Your session has expired. Continue to keep working.</p><button class="gbtn" data-act="reconnect">${gLogo}Continue as ${esc(me?me.email:'')}</button><button class="btn ghost" data-act="signout" style="margin-top:10px">Sign out</button>`;
  else if(kind==='scope')body=`${head}<p class="gsub"><b>Google Drive permission is needed.</b><br>${esc(appName())} saves your bills in your own Google Drive. On the next screen, tick the box for <b>Google Drive</b> and press <b>Continue</b>.</p><button class="gbtn" data-act="grant">${gLogo}Give permission</button><button class="btn ghost" data-act="signout" style="margin-top:10px">Sign out</button>`;
  else if(kind==='error')body=`${head}<p class="gsub">${esc(msg)}</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="retry">Try again</button><button class="btn" data-act="signout">Sign out</button></div>`;
  else if(kind==='blocked'){const l=lic||{};body=`${head}<p class="gsub"><b>${l.status==='blocked'?'This account has been suspended.':`Your ${esc(l.plan||'')} plan ended on ${esc(dfmt(l.expiry))}.`}</b><br>Renew your plan to continue. Your data is safe in your Google Drive in the spreadsheet “${esc(appName())} Data”.</p>${planList()}<div class="row" style="justify-content:center">${renewUrl()?`<a class="btn wa" href="${esc(renewUrl())}" target="_blank" rel="noopener">${ic('wa',16)}Renew on WhatsApp</a>`:''}<button class="btn" data-act="retry">I have renewed</button><button class="btn ghost" data-act="signout">Sign out</button></div>${contact?`<p class="gnote">${contact}</p>`:''}<p class="gnote">${esc(me?me.email:'')}</p>`}
  g.innerHTML=`<div class="gbox">${body}</div>`;
}
const planList=()=>{const P=CFG.plans||[];if(!P.length)return '';return `<div class="plans">${P.map(p=>`<div><b>${esc(p.id)}</b><span>${p.price?'₹'+esc(p.price):'Contact for price'}</span></div>`).join('')}</div>`};
function banner(){
  if(CLOUD&&lic){
    if(lic.status==='grace')return `<div class="bnr bad">${ic('rupee',18)}<div><b>Your plan expired on ${esc(dfmt(lic.expiry))}.</b> The app is read-only until ${esc(dfmt(lic.graceEnd))}. Renew to create and edit bills.</div>${renewUrl()?`<a class="btn sm wa" href="${esc(renewUrl())}" target="_blank" rel="noopener">Renew</a>`:''}</div>`;
    if(lic.status==='active'&&lic.daysLeft<=5)return `<div class="bnr">${ic('rupee',18)}<div><b>${esc(lic.plan)} plan ends ${lic.daysLeft<=0?'today':`in ${lic.daysLeft} day${lic.daysLeft===1?'':'s'}`}.</b> Renew to avoid interruption.</div>${renewUrl()?`<a class="btn sm wa" href="${esc(renewUrl())}" target="_blank" rel="noopener">Renew</a>`:''}</div>`;
  }
  if(!CLOUD&&!col)return `<div class="bnr">${ic('box',18)}<div><b>Demo mode.</b> Data is saved only in this browser.</div></div>`;
  return '';
}
function acctHTML(){
  if(!CLOUD||!me)return '';
  const l=lic||{},lab=l.status==='active'?`${l.plan} · ${l.daysLeft<=0?'ends today':l.daysLeft+' days left'}`:l.status==='grace'?'Expired · read-only':'';
  return `<div class="acct"><b title="${esc(me.email)}">${esc(me.email)}</b>${lab?`<span class="chip ${l.status==='active'?(l.daysLeft<=5?'warn':'pri'):'bad'}">${esc(lab)}</span>`:''}</div>`;
}
function subCard(){
  const l=lic||{},st=l.status==='active'?['Active','ok']:l.status==='grace'?['Expired · read-only','bad']:['—',''];
  return `<div class="card"><h3>Subscription</h3><dl class="kvl"><dt>Account</dt><dd>${esc(me?me.email:'')}</dd><dt>Plan</dt><dd>${esc(l.plan||'—')}</dd><dt>Valid till</dt><dd>${esc(dfmt(l.expiry))}</dd><dt>Status</dt><dd>${chip(st)}</dd></dl>
   ${planList()}<div class="row" style="margin-top:12px">${renewUrl()?`<a class="btn sm wa" href="${esc(renewUrl())}" target="_blank" rel="noopener">${ic('wa',15)}Renew plan</a>`:''}<button type="button" class="btn sm" data-act="signout">Sign out</button></div></div>
  <div class="card"><h3>Data</h3><p class="muted" style="margin:0 0 12px;font-size:13.5px">Your data is saved in the Google Sheet “${esc(appName())} Data” in your Google Drive. You can open or download it any time.</p>
   <div class="row">${GS.link?`<a class="btn sm" href="${esc(GS.link)}" target="_blank" rel="noopener">${ic('file',15)}Open in Google Sheets</a>`:''}<button type="button" class="btn sm" data-act="backup">${ic('dl',15)}Download backup</button><label class="btn sm">Restore backup<input type="file" accept=".json,application/json" data-restore hidden></label></div></div>`;
}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible'||!CLOUD||!GS.sid||!me)return;
  if(Date.now()-GS.licAt>6*36e5)licCheck().then(()=>{if(lic.status==='expired'||lic.status==='blocked')gate('blocked');else render()}).catch(()=>{});
  if(Date.now()-GS.at>60000&&!GS.pending&&!GS.failed.length&&RT.p!=='edit'&&$('#sheet').hidden)gsLoad().then(n=>{D=n;changed();render()}).catch(()=>{});
});
window.addEventListener('beforeunload',e=>{if(CLOUD&&(GS.pending||GS.failed.length)){e.preventDefault();e.returnValue=''}});

/* ================= init & sync ================= */
$('#snav').innerHTML=NAV.map(([k,l,i])=>`<button class="nv" data-nav="${k}">${ic(i,18)}${l}</button>`).join('');
$('#bnav').innerHTML=`<button data-nav="dash">${ic('grid',21)}Home</button><button data-nav="sales">${ic('receipt',21)}Sales</button><button data-act="new" aria-label="Create new"><span class="pc">${ic('plus',24)}</span></button><button data-nav="items">${ic('box',21)}Items</button><button data-act="more">${ic('more',21)}More</button>`;
const setSync=(m,st)=>{$('#sync').textContent=m;$('#sdot').className='dot '+(st||'')};
document.title=CFG.appName||document.title;
render();
if(CLOUD){setSync('Connecting…');cloudInit()}
else (async()=>{setSync('Connecting…');
  const off=()=>setSync('Offline · this device only','off');
  const tm=setTimeout(()=>{if(!col)off()},10000);
  try{
    if(!window.claude||!window.claude.use){clearTimeout(tm);off();return}
    const db=await window.claude.use('db'),user=await window.claude.use('user');
    if(!db||!user){clearTimeout(tm);off();return}
    const id=await user.id(),c=db.collection('data/users/'+id);let first=true;
    c.onSnapshot(snap=>{
      clearTimeout(tm);col=c;const docs=(snap&&snap.docs)||[];
      if(first){first=false;const hasLocal=KINDS.some(k=>D[k].length)||D.settings.name;
        if(!docs.length&&hasLocal){setSync('Uploading…');pushAll().then(()=>setSync('Synced','ok')).catch(()=>setSync('Sync error','off'));return}}
      D=norm(fromDocs(docs));changed();setSync('Synced','ok');render();
      if(RT.p==='edit'&&ed){ed.lines.forEach((l,i)=>stkHint(i));pmeta()}
    },()=>{clearTimeout(tm);setSync('Sync error','off')});
  }catch(err){clearTimeout(tm);off()}
})();
})();
