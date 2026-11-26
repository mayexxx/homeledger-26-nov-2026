const app = document.getElementById('app');
let filters = {query:'',category:'',account:'',month:''};
function render(){
 window.__shotReady=false;
 const parts=(location.hash.slice(1)||'/').split('/').filter(Boolean); let type=parts[0]||'dashboard';
 if ((type==='transactions'||type==='budget') && parts.length>2 || ['accounts','add'].includes(type)&&parts.length>1 || type==='category'&&parts.length!==2 || type==='dashboard'&&parts.length) type='not-found';
 if(type==='dashboard') app.innerHTML=renderDashboard();
 else if(type==='transactions'){if(parts[1]!==undefined) filters.month=parts[1]; app.innerHTML=renderTransactions(filters);}
 else if(type==='budget') app.innerHTML=renderBudget(parts[1]||'2026-11');
 else if(type==='accounts') app.innerHTML=renderAccounts();
 else if(type==='add') app.innerHTML=renderAdd();
 else if(type==='category') {try {app.innerHTML=renderCategory(decodeURIComponent(parts[1]).toLowerCase());} catch {app.innerHTML=renderNotFound();}}
 else app.innerHTML=renderNotFound();
 document.querySelectorAll('[data-route]').forEach(a=>{const active=a.dataset.route===type||(type==='category'&&a.dataset.route==='transactions');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const search=document.getElementById('search');
 if(search) search.addEventListener('input',()=>{const pos=search.selectionStart;filters.query=search.value;render();const next=document.getElementById('search');next.focus();next.setSelectionRange(pos,pos);});
 for(const [id,key] of [['filter-category','category'],['filter-account','account'],['filter-month','month']]){const el=document.getElementById(id);if(el)el.addEventListener('change',()=>{filters[key]=el.value;if(key==='month'&&parts[1]!==undefined){location.hash='#/transactions';}else render();});}
 const budgetMonth=document.getElementById('budget-month');if(budgetMonth)budgetMonth.addEventListener('change',()=>location.hash='#/budget/'+budgetMonth.value);
 const form=document.getElementById('add-form');if(form){const typeSelect=form.elements.type, categorySelect=form.elements.category;const syncCategories=()=>{const previous=categorySelect.value;categorySelect.innerHTML=CATEGORIES.filter(c=>c.type===typeSelect.value).map(c=>option(c.id,c.name,previous)).join('');};typeSelect.addEventListener('change',syncCategories);syncCategories();form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form), description=String(data.get('description')).trim(), amount=Number(data.get('amount'));if(!description||!Number.isFinite(amount)||amount<=0)return;TRANSACTIONS.push({id:'tx-added-'+Date.now(),date:String(data.get('date')),description,category:String(data.get('category')),account:String(data.get('account')),type:String(data.get('type')),amount});filters={query:'',category:'',account:'',month:''};location.hash='#/transactions';});}
 window.__shotReady=true;
}
window.addEventListener('hashchange',render);render();
