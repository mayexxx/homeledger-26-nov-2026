const app = document.getElementById('app');
let transactions = TRANSACTIONS.slice();
try { const saved = JSON.parse(localStorage.getItem('homeledger-added') || '[]'); if (Array.isArray(saved)) transactions.push(...saved); } catch (_) {}
let filters = {query:'', category:'', account:'', month:''};
let previousRoute = '';
function render() {
 window.__shotReady = false;
 const parts=(location.hash.slice(1)||'/').split('/').filter(Boolean);
 let route=parts[0]||'dashboard', html;
 if(route==='dashboard' && !parts.length) html=dashboard(transactions);
 else if(route==='transactions' && parts.length<=2) { if(previousRoute!==location.hash) filters.month=parts[1]||''; html=transactionsView(transactions,filters); }
 else if(route==='budget' && parts.length<=2 && (!parts[1] || months.includes(parts[1]))) html=budgetView(transactions,parts[1]||'2026-11');
 else if(route==='accounts' && parts.length===1) html=accountsView(transactions);
 else if(route==='add' && parts.length===1) html=addView();
 else if(route==='category' && parts.length===2) html=categoryView(transactions,parts[1]);
 else {route='not-found'; html=notFound();}
 previousRoute=location.hash;
 app.innerHTML=html;
 document.querySelectorAll('[data-route]').forEach(a=>{const active=a.dataset.route===route; a.classList.toggle('active',active); if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 ['search','category-filter','account-filter','month-filter'].forEach((id,i)=>{const el=document.getElementById(id); if(el)el.addEventListener(id==='search'?'input':'change',()=>{const pos=el.selectionStart; filters[['query','category','account','month'][i]]=el.value; render(); if(id==='search'){const input=document.getElementById(id);input.focus();input.setSelectionRange(pos,pos);}});});
 const bm=document.getElementById('budget-month'); if(bm)bm.addEventListener('change',()=>location.hash='#/budget/'+bm.value);
 const form=document.getElementById('add-form'); if(form)form.addEventListener('submit',e=>{e.preventDefault(); const d=new FormData(form), t={id:'added-'+Date.now(),date:d.get('date'),description:d.get('description').trim(),category:d.get('category'),account:d.get('account'),type:d.get('type'),amount:Number(d.get('amount'))}; if(!t.description||!Number.isFinite(t.amount)||t.amount<=0)return; transactions.push(t); try{localStorage.setItem('homeledger-added',JSON.stringify(transactions.filter(x=>x.id.startsWith('added-'))));}catch(_){} filters={query:'',category:'',account:'',month:''}; location.hash='#/transactions';});
 window.__shotReady=true;
}
window.addEventListener('hashchange',render); render();
