const mount = document.getElementById('app');
const ledgerFilters = { query: '', category: '', account: '', month: '' };

function currentPage() {
  const path = (location.hash.slice(1) || '/').split('/').filter(Boolean);
  const name = path[0] || 'dashboard';
  if ((name === 'transactions' || name === 'budget') && path.length <= 2) {
    return { name, argument: path[1] };
  }
  if (['accounts', 'add'].includes(name) && path.length === 1) {
    return { name };
  }
  if (name === 'category' && path.length === 2) {
    try {
      return { name, argument: decodeURIComponent(path[1]).toLowerCase() };
    } catch {
      return { name: 'missing' };
    }
  }
  if (path.length === 0) return { name: 'dashboard' };
  return { name: 'missing' };
}

function markNavigation(page) {
  document.querySelectorAll('[data-route]').forEach((link) => {
    const selected = link.dataset.route === page.name ||
      (page.name === 'category' && link.dataset.route === 'transactions');
    link.classList.toggle('active', selected);
    if (selected) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function attachLedgerFilters(page) {
  const search = document.getElementById('search');
  if (!search) return;
  search.addEventListener('input', () => {
    const caret = search.selectionStart;
    ledgerFilters.query = search.value;
    displayPage();
    const replacement = document.getElementById('search');
    replacement.focus();
    replacement.setSelectionRange(caret, caret);
  });
  const controls = [
    ['filter-category', 'category'],
    ['filter-account', 'account'],
    ['filter-month', 'month']
  ];
  controls.forEach(([id, property]) => {
    const control = document.getElementById(id);
    control.addEventListener('change', () => {
      ledgerFilters[property] = control.value;
      if (property === 'month' && page.argument !== undefined) {
        location.hash = '#/transactions';
      } else {
        displayPage();
      }
    });
  });
}

function attachEntryForm() {
  const form = document.getElementById('add-form');
  if (!form) return;
  const typeControl = form.elements.type;
  const categoryControl = form.elements.category;
  function refreshCategories() {
    const previous = categoryControl.value;
    categoryControl.innerHTML = CATEGORIES
      .filter((category) => category.type === typeControl.value)
      .map((category) => selectOption(category.id, category.name, previous))
      .join('');
  }
  typeControl.addEventListener('change', refreshCategories);
  refreshCategories();
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const description = String(fields.get('description')).trim();
    const amount = Number(fields.get('amount'));
    if (!description || !Number.isFinite(amount) || amount <= 0) return;
    TRANSACTIONS.push({
      id: 'tx-added-' + Date.now(),
      date: String(fields.get('date')),
      description,
      category: String(fields.get('category')),
      account: String(fields.get('account')),
      type: String(fields.get('type')),
      amount
    });
    Object.assign(ledgerFilters, { query: '', category: '', account: '', month: '' });
    location.hash = '#/transactions';
  });
}

function displayPage() {
  window.__shotReady = false;
  const page = currentPage();
  if (page.name === 'transactions' && page.argument !== undefined) {
    ledgerFilters.month = page.argument;
  }
  const pages = {
    dashboard: () => dashboardView(),
    transactions: () => ledgerView(ledgerFilters),
    budget: () => budgetView(page.argument || '2026-11'),
    accounts: () => accountsView(),
    add: () => entryView(),
    category: () => categoryView(page.argument),
    missing: () => missingView()
  };
  mount.innerHTML = pages[page.name]();
  markNavigation(page);
  attachLedgerFilters(page);
  attachEntryForm();
  const monthControl = document.getElementById('budget-month');
  if (monthControl) {
    monthControl.addEventListener('change', () => {
      location.hash = '#/budget/' + monthControl.value;
    });
  }
  window.__shotReady = true;
}

window.addEventListener('hashchange', displayPage);
displayPage();
