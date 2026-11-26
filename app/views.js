const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

function dollars(value) {
  return currencyFormatter.format(value);
}

function safeText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function categoryFor(id) {
  return CATEGORIES.find((category) => category.id === id);
}

function accountFor(id) {
  return ACCOUNTS.find((account) => account.id === id);
}

function readableMonth(key) {
  const [year, month] = key.split('-');
  const names = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return (names[Number(month) - 1] || month) + ' ' + year;
}

function availableMonths() {
  return [...new Set(TRANSACTIONS.map((entry) => entry.date.slice(0, 7)))]
    .sort()
    .reverse();
}

function newestFirst(entries) {
  return [...entries].sort((first, second) => {
    return second.date.localeCompare(first.date) || second.id.localeCompare(first.id);
  });
}

function summarize(entries) {
  const result = { income: 0, expense: 0, net: 0 };
  entries.forEach((entry) => {
    result[entry.type] += entry.amount;
  });
  result.net = result.income - result.expense;
  return result;
}

function selectOption(value, label, selected) {
  const selection = selected === value ? ' selected' : '';
  return `<option value="${safeText(value)}"${selection}>${safeText(label)}</option>`;
}

function pageIntro(label, title, description, action = '') {
  return `
    <section class="hero">
      <div>
        <div class="eyebrow">${label}</div>
        <h1>${title}</h1>
        <p>${description}</p>
      </div>
      ${action}
    </section>`;
}

function sectionTitle(label, title, right = '') {
  return `
    <div class="section-heading">
      <div>
        <div class="eyebrow">${label}</div>
        <h2>${title}</h2>
      </div>
      ${right}
    </div>`;
}

function summaryCards(cards) {
  const content = cards.map((card) => `
    <div class="card">
      <div class="card-top">
        <span class="stat-label">${card.label}</span>
        <span class="stat-icon ${card.kind}">${card.icon}</span>
      </div>
      <div class="stat-value">${dollars(card.value)}</div>
      <p>${card.note}</p>
    </div>`).join('');
  return `<div class="card-grid">${content}</div>`;
}

function cashFlowCards(values, prefix) {
  return summaryCards([
    { label: prefix + ' Income', value: values.income, note: 'Money coming in', kind: 'income', icon: '↙' },
    { label: prefix + ' Expenses', value: values.expense, note: prefix === 'Monthly' ? 'Spending & savings' : 'Money going out', kind: 'expense', icon: '↗' },
    { label: prefix === 'Monthly' ? 'Net Balance' : 'Filtered Net', value: values.net, note: 'Income minus expenses', kind: 'net', icon: '◈' }
  ]);
}

function transactionTable(entries) {
  const rows = newestFirst(entries).map((entry) => {
    const categoryName = categoryFor(entry.category)?.name || entry.category;
    const accountName = accountFor(entry.account)?.name || entry.account;
    const positive = entry.type === 'income';
    return `
      <tr>
        <td class="date">${safeText(entry.date)}</td>
        <td class="description">${safeText(entry.description)}</td>
        <td><a class="category-pill" href="#/category/${encodeURIComponent(entry.category)}">${safeText(categoryName)}</a></td>
        <td>${safeText(accountName)}</td>
        <td class="amount ${positive ? 'under' : ''}">${positive ? '+' : '−'}${dollars(entry.amount)}</td>
      </tr>`;
  }).join('');
  const empty = '<tr><td colspan="5">No transactions match the current filters.</td></tr>';
  return `
    <div class="table-wrap">
      <table class="table">
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Account</th><th class="amount">Amount</th></tr></thead>
        <tbody>${rows || empty}</tbody>
      </table>
    </div>`;
}

function spendingChart(entries, month) {
  const totals = CATEGORIES.filter((category) => category.type === 'expense')
    .map((category) => ({
      category,
      amount: entries.filter((entry) => entry.type === 'expense' && entry.category === category.id)
        .reduce((sum, entry) => sum + entry.amount, 0)
    }))
    .filter((item) => item.amount > 0)
    .sort((first, second) => second.amount - first.amount);
  const maximum = Math.max(1, ...totals.map((item) => item.amount));
  const bars = totals.map((item) => `
    <div class="bar-row">
      <div class="bar-label"><a href="#/category/${item.category.id}">${item.category.name}</a></div>
      <div class="bar-track"><div class="bar-fill" style="width:${item.amount / maximum * 100}%"></div></div>
      <div class="bar-value">${dollars(item.amount)}</div>
    </div>`).join('');
  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <div class="eyebrow">WHERE IT GOES</div>
          <h2>Spending by Category</h2>
          <p>Your expenses for ${readableMonth(month)}</p>
        </div>
        <a href="#/budget" class="text-link">View budget ↗</a>
      </div>
      <div class="chart">${bars || '<p>No expenses this month.</p>'}</div>
    </section>`;
}

function dashboardView() {
  const month = '2026-11';
  const label = readableMonth(month);
  const monthEntries = TRANSACTIONS.filter ( (entry) => entry.date.startsWith(month));
  const chip = `<div class="month-chip"><span>◷</span> ${label}</div>`;
  const recentLink = '<a href="#/transactions" class="text-link">View All Transactions →</a>';
  return `
    <div class="page">
      ${pageIntro('YOUR HOUSEHOLD OVERVIEW', 'HomeLedger Dashboard', 'Here’s where your household finances stand this month.', chip)}
      ${sectionTitle('THE BIG PICTURE', 'Monthly overview', `<span class="subtle">${label}</span>`)}
      ${cashFlowCards(summarize(monthEntries), 'Monthly')}
      <div class="dashboard-grid">
        ${spendingChart(monthEntries, month)}
        <aside class="insight">
          <div class="eyebrow">A LITTLE PERSPECTIVE</div>
          <div class="insight-icon">✳</div>
          <h2>Make room for what matters.</h2>
          <p>Small, consistent choices add up. Keep an eye on your budget and give every dollar a purpose.</p>
          <a href="#/budget" class="btn light-btn">Explore your budget <span>→</span></a>
          <div class="insight-bottom">HOME IS IN THE DETAILS <span>✦</span></div>
        </aside>
      </div>
      <section class="section">
        ${sectionTitle('LATEST ACTIVITY', 'Recent Transactions', recentLink)}
        ${transactionTable(newestFirst(TRANSACTIONS).slice(0, 8))}
        <div class="section-actions">
          <a class="btn" href="#/transactions">View All Transactions</a>
          <a class="btn btn-primary" href="#/add">+ Add Transaction</a>
        </div>
      </section>
    </div>`;
}

function matchingEntries(filters) {
  const query = filters.query.trim().toLowerCase();
  return TRANSACTIONS.filter((entry) => {
    if (filters.category && entry.category !== filters.category) return false;
    if (filters.account && entry.account !== filters.account) return false;
    if (filters.month && !entry.date.startsWith(filters.month)) return false;
    const searchText = [entry.description, entry.date, categoryFor(entry.category)?.name, accountFor(entry.account)?.name];
    return !query || searchText.join(' ').toLowerCase().includes(query);
  });
}

function ledgerView(filters) {
  const entries = matchingEntries(filters);
  const categories = CATEGORIES.map((item) => selectOption(item.id, item.name, filters.category)).join('');
  const accounts = ACCOUNTS.map((item) => selectOption(item.id, item.name, filters.account)).join('');
  const months = availableMonths().map((key) => selectOption(key, readableMonth(key), filters.month)).join('');
  const addButton = '<a class="btn btn-primary" href="#/add">+ Add Transaction</a>';
  return `
    <div class="page">
      ${pageIntro('YOUR COMPLETE HISTORY', 'Transactions Ledger', 'Every income and expense, all in one place.', addButton)}
      <section class="section">
        <div class="filter-controls">
          <input id="search" class="search-input" type="search" aria-label="Search transactions" placeholder="Search transactions..." value="${safeText(filters.query)}">
          <select id="filter-category" aria-label="Filter by category">${selectOption('', 'All categories', filters.category)}${categories}</select>
          <select id="filter-account" aria-label="Filter by account">${selectOption('', 'All accounts', filters.account)}${accounts}</select>
          <select id="filter-month" aria-label="Filter by month">${selectOption('', 'All months', filters.month)}${months}</select>
        </div>
        <p class="match-count">${entries.length} transaction(s) match the current filters.</p>
        ${cashFlowCards(summarize(entries), 'Filtered')}
      </section>
      <section class="section">
        ${sectionTitle('YOUR LEDGER', 'Transactions')}
        ${transactionTable(entries)}
      </section>
    </div>`;
}

function budgetLine(label, limit, spent, categoryId = '') {
  const percent = limit ? Math.round(spent / limit * 100) : 0;
  const state = spent > limit ? 'over' : 'under';
  const rowClass = categoryId ? state : 'total-row';
  const title = categoryId ? `<a href="#/category/${categoryId}">${label}</a>` : label;
  return `
    <tr class="${rowClass}">
      <td>${title}</td>
      <td>${dollars(limit)}</td>
      <td>${dollars(spent)}</td>
      <td class="${state}">${dollars(limit - spent)}</td>
      <td>
        <div class="progress" role="progressbar" aria-label="${label} budget usage ${percent}%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(percent, 100)}">
          <div class="${state}" style="width:${Math.min(percent, 100)}%"></div>
        </div>
        <small>${percent}% used</small>
      </td>
    </tr>`;
}

function budgetView(month) {
  const rows = CATEGORIES.filter((category) => category.type === 'expense').map((category) => {
    const limit = Number(BUDGETS[category.id] || 0);
    const spent = TRANSACTIONS.filter((entry) => entry.date.startsWith(month) && entry.category === category.id && entry.type === 'expense')
      .reduce((sum, entry) => sum + entry.amount, 0);
    return { category, limit, spent };
  });
  const limit = rows.reduce((sum, row) => sum + row.limit, 0);
  const spent = rows.reduce((sum, row) => sum + row.spent, 0);
  const choices = availableMonths().map((key) => selectOption(key, readableMonth(key), month)).join('');
  const selector = `<select id="budget-month" aria-label="Budget month">${choices}</select>`;
  const cards = [
    { label: 'Total Budget', value: limit, note: 'Planned for the month', kind: 'net', icon: '◈' },
    { label: 'Spent So Far', value: spent, note: 'Across all categories', kind: 'expense', icon: '↗' },
    { label: 'Remaining', value: limit - spent, note: 'Available in your plan', kind: 'income', icon: '↙' }
  ];
  const details = rows.map((row) => budgetLine(row.category.name, row.limit, row.spent, row.category.id)).join('');
  return `
    <div class="page">
      ${pageIntro('PLAN WITH PURPOSE', 'Your monthly budget', 'A little planning goes a long way. See how your spending measures up.', selector)}
      <section class="section">${summaryCards(cards)}</section>
      <section class="section">
        ${sectionTitle('YOUR SPENDING PLAN', 'Budget by category', `<span class="subtle">${safeText(readableMonth(month))}</span>`)}
        <div class="table-wrap">
          <table class="table budget-table">
            <thead><tr><th>Category</th><th>Monthly budget</th><th>Actual spending</th><th>Remaining</th><th>Progress</th></tr></thead>
            <tbody>${details}${budgetLine('Total', limit, spent)}</tbody>
          </table>
        </div>
      </section>
    </div>`;
}

function accountsView() {
  const balances = ACCOUNTS.map((account) => {
    const movement = TRANSACTIONS.filter((entry) => entry.account === account.id)
      .reduce((sum, entry) => sum + (entry.type === 'income' ? entry.amount : -entry.amount), 0);
    return { account, balance: account.openingBalance + movement };
  });
  const total = balances.reduce((sum, item) => sum + item.balance, 0);
  const cards = balances.map(({ account, balance }) => `
    <div class="card account-card">
      <span class="stat-icon net">◈</span>
      <div class="eyebrow">${safeText(account.type.replace('-', ' '))}</div>
      <h3>${safeText(account.name)}</h3>
      <div class="stat-value">${dollars(balance)}</div>
      <p>Opening balance ${dollars(account.openingBalance)}</p>
    </div>`).join('');
  return `
    <div class="page">
      ${pageIntro('ALL IN ONE PLACE', 'Your accounts', 'A clear view of where your money lives.')}
      <section class="section">${summaryCards([{ label: 'Total net worth', value: total, note: 'Combined across all accounts', kind: 'income', icon: '◈' }])}</section>
      <section class="section">
        ${sectionTitle('YOUR MONEY', 'Account balances')}
        <div class="account-grid">${cards}</div>
      </section>
    </div>`;
}

function entryView() {
  const categories = CATEGORIES.map((item) => selectOption(item.id, item.name, '')).join('');
  const accounts = ACCOUNTS.map((item) => selectOption(item.id, item.name, '')).join('');
  return `
    <div class="page">
      ${pageIntro('KEEP YOUR LEDGER CURRENT', 'Add a transaction', 'Capture the little details to see the bigger picture.')}
      <section class="section">
        <form id="add-form" class="form">
          <div class="form-field"><label for="date">Date</label><input id="date" name="date" type="date" value="2026-11-26" required></div>
          <div class="form-field"><label for="description">Description</label><input id="description" name="description" placeholder="e.g. Weekly grocery run" required></div>
          <div class="form-field"><label for="type">Type</label><select id="type" name="type"><option value="expense">Expense</option><option value="income">Income</option></select></div>
          <div class="form-field"><label for="category">Category</label><select id="category" name="category">${categories}</select></div>
          <div class="form-field"><label for="account">Account</label><select id="account" name="account">${accounts}</select></div>
          <div class="form-field"><label for="amount">Amount ($)</label><input id="amount" name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
          <button class="btn btn-primary" type="submit">Save Transaction</button>
        </form>
      </section>
    </div>`;
}

function categoryView(id) {
  const category = categoryFor(id);
  if (!category) return missingView();
  let budget = '';
  if (category.type === 'expense' && id in BUDGETS) {
    budget = `<section class="section">${summaryCards([{ label: 'Monthly Budget Limit', value: BUDGETS[id], note: 'Your monthly spending plan', kind: 'net', icon: '◈' }])}</section>`;
  }
  const entries = TRANSACTIONS.filter((entry) => entry.category === id);
  return `
    <div class="page">
      ${pageIntro('CATEGORY DETAILS', safeText(category.name), safeText(category.description))}
      ${budget}
      <section class="section">
        ${sectionTitle('YOUR LEDGER', safeText(category.name) + ' transactions')}
        ${transactionTable(entries)}
      </section>
    </div>`;
}

function missingView() {
  return `
    <div class="not-found">
      <div class="eyebrow">404 · LOST YOUR WAY?</div>
      <h1>Page not found</h1>
      <p>The requested HomeLedger view could not be found.</p>
      <a class="btn btn-primary" href="#/">Back to Dashboard</a>
    </div>`;
}
