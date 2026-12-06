(()=>{const C=window.APP_CONFIG||{},s=C.seller||{};
const v={app:C.appName||'GST Billing',owner:s.name||'the owner',state:s.state||'Haryana',email:s.email||'(support email to be added)',wa:s.whatsapp||'(WhatsApp number to be added)',demo:String(C.demoDays||14),grace:String(C.graceDays||30)};
document.querySelectorAll('[data-v]').forEach(el=>{el.textContent=v[el.dataset.v]||''});
document.title=document.title.replace('{app}',v.app);})();
