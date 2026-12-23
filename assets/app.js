'use strict';

const icons = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  income: '<path d="M5 19 19 5M8 5h11v11"/>',
  expense: '<path d="M5 5l14 14M8 19h11V8"/>',
  grocery: '<path d="M4 9h16l-2 11H6L4 9Zm4 0 4-6 4 6M9 13v3m6-3v3"/>',
  bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h3"/>',
  loan: '<path d="m3 9 9-6 9 6H3Zm2 11h14M8 10v6m4-6v6m4-6v6"/>',
  investment: '<path d="M3 3v17h18M7 15l5-5 4 2 5-6m-4 0h4v4"/>',
  saving: '<path d="M12 21v-9m0 4C7 16 4 13 4 8c5 0 8 2 8 7m0-2c0-5 3-8 8-8 0 5-3 8-8 8M8 21h8"/>',
  edit: '<path d="m14 6 4 4M4 20l1-5L16 4a2.8 2.8 0 0 1 4 4L9 19l-5 1Z"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h.01m4 0h.01m4 0h.01m-8 4h.01m4 0h.01m4 0h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  previous: '<path d="m15 18-6-6 6-6"/>',
  next: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  wallet: '<path d="M20 8V5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h15V8H5a2 2 0 0 1-2-2"/><path d="M20 12h-4a2 2 0 0 0 0 4h4m-4-2h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
  local: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4m-4 4v2"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  backup: '<path d="M12 3v11m-4-4 4 4 4-4M5 14v6h14v-6"/>',
  settings: '<path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  check: '<path d="m5 12 4 4L19 6"/>'
};

const pages = {
  overview: ['Overview', 'overview', 'Your monthly budget at a glance.'],
  income: ['Income', 'income', 'Salary, bonuses, and everything else you earn.'],
  expenses: ['Expenses', 'expense', 'Everyday spending, grocery trips, bills, and loans.'],
  groceries: ['Groceries', 'grocery', 'Your shopping trips, grouped by date.'],
  bills: ['Bills', 'bill', 'One-time bills and monthly payments.'],
  loans: ['Loans', 'loan', 'Track your monthly loan payments.'],
  savings: ['Savings', 'saving', 'Set money aside for the things you’re saving for.'],
  investments: ['Investments', 'investment', 'Money you’ve set aside for investments.'],
  calculator: ['Calculator', 'calculator', 'Do the maths and convert between currencies.'],
  settings: ['Settings', 'settings', 'Manage your budget accounts.']
};
const types = {
  income: ['Income', 'Add income'],
  expense: ['Expense', 'Add expense'],
  grocery: ['Grocery trip', 'Log grocery trip'],
  bill: ['Bill', 'Add bill'],
  loan: ['Loan', 'Add loan'],
  investment: ['Investment', 'Add investment']
};
const incomeTypes = ['Salary', 'Carry-over', 'Bonus', 'Side hustle', 'Extra income', 'Miscellaneous'];
const accounts = { scb: { name: 'Standard Chartered', short: 'SCB' }, bibd: { name: 'BIBD', short: 'BIBD' } };
const transferTypes = { 'Transfer to BIBD': 'bibd', 'Transfer to SCB': 'scb' };
const expenseTypes = ['Everyday', 'Dining', 'Transport', 'Shopping', 'Health', 'Other'];
const expenseGroups = [
  ['Everyday', 'expense', '#8b9bbb'],
  ['Groceries', 'grocery', '#9fbbaa'],
  ['Bills', 'bill', '#ecc099'],
  ['Loans', 'loan', '#b88888'],
  ['Transfers', 'transfer', '#c1a4d1']
];
const moneyFormat = new Intl.NumberFormat('en-BN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const monthFormat = new Intl.DateTimeFormat('en-BN', { month: 'long', year: 'numeric' });
const monthShort = new Intl.DateTimeFormat('en-BN', { month: 'short' });
const dateShort = new Intl.DateTimeFormat('en-BN', { month: 'short', day: 'numeric' });
const dateLong = new Intl.DateTimeFormat('en-BN', { month: 'short', day: 'numeric', year: 'numeric' });
const fieldDateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const storageKey = 'baki-budget-v1';
const main = document.getElementById('main');
const dialog = document.getElementById('dialog');
// An installed app can load an older HTML shell before its cache refreshes.
document.querySelector('.quick-add')?.remove();
const today = () => isoDate(new Date());
const uid = () => globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
let data = readData();
let page = getPage();
let month = today().slice(0, 7);
let activeAccount = readActiveAccount();
let filter = 'all';
let menuOpen = false;
let toastTimer;
let dialogTrigger;
let pendingBackup;
let calc = { expression: '', result: 0, history: '', solved: false, error: '' };
let exchange = { from: 'BND', amount: '1' };

function icon(name, size = 19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ''}</svg>`;
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function isoDate(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part, i) => String(part).padStart(i ? 2 : 4, '0')).join('-');
}
function fromIso(date) {
  const [y, m, d = 1] = date.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function shiftMonth(key, step) {
  const date = fromIso(key);
  date.setMonth(date.getMonth() + step);
  return isoDate(date).slice(0, 7);
}
function inMonth(date, key) { return date.slice(0, 7) === key; }
function dateForDay(key, day) {
  const date = fromIso(key);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return `${key}-${String(Math.min(last, day)).padStart(2, '0')}`;
}
function money(cents) { return moneyFormat.format(cents / 100); }
function bnd(cents) { return `BND ${money(cents)}`; }
function sum(rows) { return rows.reduce((total, row) => total + row.amount, 0); }
function getPage() {
  const hash = location.hash.slice(1);
  return Object.hasOwn(pages, hash) ? hash : 'overview';
}
function readActiveAccount() {
  try { return twoAccounts() && localStorage.getItem(storageKey + '-account') === 'bibd' ? 'bibd' : 'scb'; }
  catch { return 'scb'; }
}
function accountSettings(value) {
  const names = Object.fromEntries(Object.entries(accounts).map(([id, bank]) => {
    const name = value?.names?.[id];
    return [id, typeof name === 'string' && name.trim() ? name.trim().slice(0, 40) : bank.name];
  }));
  return { multiple: value?.multiple !== false, names };
}
function twoAccounts() { return data.accountSettings.multiple; }
function accountName(id) { return data.accountSettings.names[id]; }
function accountLabel(id) {
  const label = accountName(id);
  return label === accounts[id].name ? accounts[id].short : label;
}
function accountOf(row) { return row?.account === 'bibd' ? 'bibd' : 'scb'; }
function otherAccount(account) { return account === 'bibd' ? 'scb' : 'bibd'; }
function transferCategory(destination) { return `Transfer to ${accounts[destination].short}`; }
function expenseGroup(row) { return row.transferTo ? 'transfer' : row.kind; }
function selectAccount(account) {
  if (!Object.hasOwn(accounts, account) || (account === 'bibd' && !twoAccounts()) || activeAccount === account) return false;
  activeAccount = account;
  filter = 'all';
  try { localStorage.setItem(storageKey + '-account', account); } catch {}
  return true;
}
function switchAccount(account, focus = false) {
  if (dialog.open || !selectAccount(account)) return;
  render();
  if (focus) main.querySelector('[data-action="select-account"][aria-pressed="true"]')?.focus({ preventScroll: true });
}
function emptyData(settings) {
  return { entries: [], schedules: [], skipped: [], goals: [], shoppingItems: [], accountSettings: accountSettings(settings) };
}
function withoutDemo({ entries, schedules, skipped, goals = [], shoppingItems = [], demo, accountSettings: settings }) {
  const preferences = accountSettings(settings);
  if (!demo) return { entries, schedules, skipped, goals, shoppingItems, accountSettings: preferences };
  const isSample = id => typeof id === 'string' && id.startsWith('sample-');
  return {
    entries: entries.filter(row => !isSample(row.id) && !isSample(row.goalId)),
    schedules: schedules.filter(row => !isSample(row.id)),
    skipped: skipped.filter(id => !isSample(id)),
    goals: goals.filter(row => !isSample(row.id)),
    shoppingItems, accountSettings: preferences
  };
}
function readData() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Array.isArray(saved.entries) && Array.isArray(saved.schedules) && Array.isArray(saved.skipped)) {
      const budget = withoutDemo({
        ...saved,
        goals: Array.isArray(saved.goals) ? saved.goals : [],
        shoppingItems: Array.isArray(saved.shoppingItems) ? saved.shoppingItems : []
      });
      if (saved.demo) {
        try { localStorage.setItem(storageKey, JSON.stringify(budget)); } catch {}
      }
      return budget;
    }
  } catch {}
  return emptyData();
}
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    return true;
  } catch {
    announce('Browser storage is unavailable. Changes last until this page is closed.');
    return false;
  }
}

function occurrence(schedule, key) {
  if (key < schedule.start.slice(0, 7) || (schedule.end && key > schedule.end.slice(0, 7))) return null;
  return {
    id: `${schedule.id}:${key}`, scheduleId: schedule.id, scheduleMonth: key, account: accountOf(schedule),
    kind: schedule.kind, name: schedule.name, date: dateForDay(key, Number(schedule.start.slice(-2))),
    amount: schedule.amount
  };
}
function paymentsForMonth(key, account = activeAccount) {
  const recorded = new Map(data.entries.filter(entry => entry.scheduleMonth === key).map(entry => [entry.id, entry]));
  const skipped = new Set(data.skipped);
  return data.schedules.filter(schedule => accountOf(schedule) === account).map(schedule => occurrence(schedule, key)).filter(Boolean)
    .map(row => ({ ...row, payment: recorded.get(row.id) }))
    .filter(row => row.payment || !skipped.has(row.id))
    .sort((a, b) => a.date.localeCompare(b.date));
}
function monthlyData(key, account = activeAccount) {
  const dated = data.entries.filter(entry => inMonth(entry.date, key));
  const ownRows = dated.filter(entry => accountOf(entry) === account);
  // The destination credit is a view of the outgoing expense, so editing or deleting it updates both accounts.
  const incoming = dated.filter(entry => entry.kind === 'expense' && entry.transferTo === account && accountOf(entry) !== account)
    .map(entry => ({
      id: entry.id, kind: 'income', account, date: entry.date, amount: entry.amount,
      name: entry.name || `Transfer from ${accountLabel(accountOf(entry))}`, category: 'Miscellaneous', transferFrom: accountOf(entry)
    }));
  const rows = [...ownRows, ...incoming].sort((a, b) => b.date.localeCompare(a.date));
  const income = rows.filter(row => row.kind === 'income');
  const investments = rows.filter(row => row.kind === 'investment');
  const savings = rows.filter(row => row.kind === 'saving');
  const expenses = rows.filter(row => !['income', 'investment', 'saving'].includes(row.kind));
  const payments = paymentsForMonth(key, account);
  const unpaid = payments.filter(row => !row.payment);
  const left = sum(income) - sum(expenses) - sum(investments) - sum(unpaid) - sum(savings);
  return { rows, income, investments, expenses, payments, unpaid, savings, left };
}
function goalEntries(goalId) {
  return data.entries.filter(row => row.kind === 'saving' && row.goalId === goalId);
}
function goalHistoryIsValid(entries) {
  const daily = new Map();
  for (const row of entries) daily.set(row.date, (daily.get(row.date) || 0) + row.amount);
  let balance = 0;
  for (const date of [...daily.keys()].sort()) {
    balance += daily.get(date);
    if (balance < 0) return false;
  }
  return true;
}
function entryName(row) {
  if (row.transferTo && !row.name) return `Transfer to ${accountLabel(row.transferTo)}`;
  if (row.kind === 'saving') return data.goals.find(goal => goal.id === row.goalId)?.name || 'Savings';
  return row.name || (row.kind === 'grocery'
    ? `Grocery trip · ${dateShort.format(fromIso(row.date))}`
    : row.category || types[row.kind][0]);
}
function entryCategory(row) {
  if (row.transferFrom) return `Miscellaneous · From ${accountLabel(row.transferFrom)}`;
  if (row.transferTo) return `Transfer to ${accountLabel(row.transferTo)}`;
  if (row.kind === 'saving') return row.amount < 0 ? 'Savings withdrawal' : 'Savings contribution';
  if (row.kind === 'grocery') return row.items?.length ? `Groceries · ${row.items.length} ${row.items.length === 1 ? 'item' : 'items'}` : 'Groceries';
  if (row.scheduleId) return row.kind === 'loan' ? 'Monthly loan' : 'Monthly bill';
  if (row.kind === 'bill') return 'One-time bill';
  return row.category || types[row.kind][0];
}
function setMenu(open) {
  menuOpen = open;
  document.getElementById('sidebar').classList.toggle('open', menuOpen);
  document.body.classList.toggle('menu-open', menuOpen);
  document.querySelector('.scrim').hidden = !menuOpen;
  document.querySelectorAll('[aria-controls="sidebar"]').forEach(button => button.setAttribute('aria-expanded', String(menuOpen)));
  if (menuOpen) document.querySelector('.nav-link[aria-current="page"]')?.focus();
}
function focusMenuButton() {
  const control = Array.from(document.querySelectorAll('[aria-controls="sidebar"]')).find(button => button.getClientRects().length);
  control?.focus();
}
function renderSidebar() {
  const link = (key) => `<a class="nav-link" href="#${key}" ${page === key ? 'aria-current="page"' : ''}>${icon(pages[key][1])}${pages[key][0]}</a>`;
  document.getElementById('navigation').innerHTML =
    `<div class="nav-group">${Object.keys(pages).filter(key => !['calculator', 'settings'].includes(key)).map(link).join('')}</div>
    <div class="nav-group">${link('calculator')}${link('settings')}</div>`;
  document.getElementById('sidebar-footer').innerHTML =
    `<div class="local-note"><span class="mini-icon">${icon('local', 16)}</span><div><strong>On this device</strong><small>Saved in this browser</small></div></div>
    <button class="backup-button" data-action="backup">${icon('backup', 17)}Backup &amp; restore</button>`;
  document.querySelector('.sidebar-dismiss').innerHTML = icon('close', 19);
}
function renderMobileControls() {
  const links = [['overview', 'Home'], ['income', 'Income'], ['expenses', 'Expenses'], ['bills', 'Bills']];
  const currentInMenu = !links.some(([key]) => key === page);
  document.getElementById('mobile-navigation').innerHTML = links.map(([key, label]) =>
    `<a href="#${key}" ${key === page ? 'aria-current="page"' : ''}>${icon(pages[key][1], 19)}<span>${label}</span></a>`).join('') +
    `<button data-action="menu" aria-label="More budget sections" aria-controls="sidebar" aria-expanded="${menuOpen}" ${currentInMenu ? 'aria-current="true"' : ''}>${icon('menu', 19)}<span>More</span></button>`;
}
function actionButton(action, label, kind = '', primary = true) {
  return `<button class="button${primary ? ' primary' : ''}" data-action="${action}" ${kind ? `data-kind="${kind}"` : ''}>${icon('plus', 17)}${label}</button>`;
}
function monthControl() {
  return `<div class="month-control">
    <button class="icon-button" data-action="previous-month" aria-label="Previous month">${icon('previous', 16)}</button>
    <button class="month-label" type="button" data-action="choose-month" aria-expanded="false">${icon('calendar', 15)}${monthFormat.format(fromIso(month))}</button>
    <button class="icon-button" data-action="next-month" aria-label="Next month">${icon('next', 16)}</button>
    <div class="month-popover" hidden><label>Go to month${dateControl('month', `id="month-select" value="${month}" min="1900-01" max="2199-12"`)}</label></div>
  </div>`;
}
function accountControl() {
  return `<div class="account-switch" role="group" aria-label="Budget account">
    ${Object.keys(accounts).map(id =>
      `<button type="button" data-action="select-account" data-account="${id}" aria-pressed="${id === activeAccount}">${escapeHtml(accountName(id))}</button>`).join('')}
  </div>`;
}
function header(action = '') {
  const [title, , description] = pages[page];
  const showBudget = !['calculator', 'settings'].includes(page);
  return `<header class="page-header">
    <div class="header-title">
      <button class="icon-button mobile-menu" data-action="menu" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="${menuOpen}">${icon('menu')}</button>
      <div><h1>${title}</h1><p class="page-subtitle">${description}</p></div>
    </div>
    ${showBudget ? `<div class="header-actions">${monthControl()}${action}</div>` : ''}
  </header>${showBudget && twoAccounts() ? accountControl() : ''}`;
}
function empty(title, description, kind) {
  return `<div class="empty"><strong>${title}</strong><p>${description}</p>
    ${kind ? `<button class="text-button" data-action="entry" data-kind="${kind}">${icon('plus', 15)}${types[kind][1]}</button>` : ''}</div>`;
}
function section(title, content, end = '') {
  return `<section class="card panel"><div class="panel-header"><h2>${title}</h2>${end}</div>${content}</section>`;
}
function rowMarkup(row, opts = {}) {
  const increase = row.kind === 'saving' ? (opts.goal ? row.amount > 0 : row.amount < 0) : row.kind === 'income';
  const sign = increase ? '+' : '−';
  const amount = Math.abs(row.amount);
  const name = escapeHtml(entryName(row));
  const label = `<span class="mini-icon ${row.kind}">${icon(row.kind, 16)}</span><span class="row-title"><strong>${name}</strong><small>${escapeHtml(opts.subtitle || entryCategory(row))}</small></span>`;
  const target = opts.schedule ? row.scheduleId || row.id : row.id;
  return `<div class="data-row">
    <button class="row-edit" type="button" aria-label="Edit ${name}" data-action="${opts.schedule ? 'edit-schedule' : 'edit'}" data-id="${escapeHtml(target)}">${label}</button>
    <time class="row-date" datetime="${row.date}">${dateShort.format(fromIso(row.date))}</time>
    <span class="row-amount ${increase ? 'positive' : ''}" aria-label="${opts.unsigned ? '' : sign}${bnd(amount)}">${opts.unsigned ? '' : sign}$${money(amount)}</span>
  </div>`;
}
function rowList(rows, opts) {
  return `<div class="row-list">${rows.map(row => rowMarkup(row, opts)).join('')}</div>`;
}
function chart(expenses) {
  const total = sum(expenses);
  let cursor = 0;
  const segments = expenseGroups.map(([label, group, color]) => {
    const amount = sum(expenses.filter(entry => expenseGroup(entry) === group));
    const fraction = total ? 100 * amount / total : 0;
    const start = cursor;
    cursor += fraction;
    return { label, color, amount, start, end: cursor };
  }).filter(segment => segment.label !== 'Transfers' || segment.amount > 0);
  const stops = total ? segments.filter(s => s.amount > 0).map(s => `${s.color} ${s.start.toFixed(4)}% ${s.end.toFixed(4)}%`).join(',') : '';
  return section('Spending breakdown', `<div class="chart-body">
    <div class="donut" style="background:${stops ? 'conic-gradient(' + stops + ')' : '#25334b'}">
      <div class="donut-inner"><small>Total</small><strong>$${money(total)}</strong></div>
    </div>
    <ul class="legend" aria-label="Spending by category">${segments.map(({ label, color, amount }) =>
      `<li><span class="legend-dot" style="background:${color}"></span><span class="legend-label">${label}</span><span class="legend-value">$${money(amount)}</span></li>`).join('')}</ul>
  </div>`);
}
function metric(key, rows, label) {
  const [title, symbol] = pages[key];
  return `<a class="card metric" href="#${key}"><span class="mini-icon ${symbol}">${icon(symbol)}</span>
    <span><span class="metric-label">${label || title}</span><strong class="metric-value">$${money(sum(rows))}</strong></span><span class="metric-arrow">${icon('next', 15)}</span></a>`;
}
function paymentRow(row) {
  const date = fromIso(row.date);
  const id = escapeHtml(row.id);
  const name = escapeHtml(row.name);
  const status = row.payment ? `Paid ${dateShort.format(fromIso(row.payment.date))}`
    : row.date < today() ? 'Overdue' : row.date === today() ? 'Due today' : 'Unpaid';
  return `<div class="payment-row">
    <button class="payment-details row-edit" data-action="edit-schedule" data-id="${escapeHtml(row.scheduleId)}" aria-label="Edit ${name} schedule">
      <span class="date-tile"><small>${monthShort.format(date)}</small><strong>${date.getDate()}</strong></span>
      <span class="row-title"><strong>${name}</strong><small>${entryCategory(row)} · ${status}</small></span>
    </button>
    <div class="payment-actions">
      <span class="row-amount">$${money(row.payment?.amount ?? row.amount)}</span>
      ${row.payment
        ? `<button class="text-button" data-action="undo-paid" data-id="${id}" aria-label="Undo paid for ${name}">Undo paid</button>`
        : `<button class="button primary" data-action="mark-paid" data-id="${id}" aria-label="Mark ${name} paid">${icon('check', 15)}Paid</button>`}
    </div>
  </div>`;
}
function unpaidList(unpaid) {
  if (!unpaid.length) return empty('You’re all caught up', 'Any unpaid monthly bills and loans will appear here.');
  return `<div class="payment-list">${unpaid.map(paymentRow).join('')}</div>
    <p class="upcoming-total"><span>Unpaid this month</span><strong>${bnd(sum(unpaid))}</strong></p>`;
}
function balanceCard(account, { left, unpaid }) {
  return `<section class="card hero account-card" data-balance-account="${account}" aria-hidden="${account !== activeAccount}">
      <p class="hero-account">${escapeHtml(accountName(account))}</p>
      <h2 class="hero-title">${icon('wallet', 18)}Money left this month</h2>
      <div class="hero-value ${left < 0 ? 'negative' : ''}"><small>BND</small><strong>${money(left)}</strong></div>
      <p class="hero-description">After spending, reserved payments, savings, and investments</p>
      <p class="hero-note">${icon(unpaid.length ? 'clock' : 'check', 15)}${unpaid.length ? `Includes ${bnd(sum(unpaid))} reserved for unpaid bills and loans` : 'No unpaid bills or loans reserved this month'}</p>
    </section>`;
}
function renderOverview(summary) {
  const { rows, income, investments, expenses, unpaid, savings } = summary;
  return header(actionButton('add', 'Add entry')) + `<div class="overview-top">
    ${twoAccounts() ? `<div class="account-cards" aria-label="Account balances">${Object.keys(accounts).map(account =>
      balanceCard(account, account === activeAccount ? summary : monthlyData(month, account))).join('')}</div>` : balanceCard('scb', summary)}
    ${chart(expenses)}
  </div>
  <div class="metrics">${metric('income', income)}${metric('expenses', expenses, 'Posted expenses')}${metric('savings', savings, 'Net savings')}${metric('investments', investments)}</div>
  <div class="overview-bottom">
    ${section('Recent activity', rows.length ? rowList(rows.slice(0, 5)) : empty('No activity this month', 'Add an entry to see it here.'), `<a class="text-button" href="#expenses">View expenses ${icon('arrow', 14)}</a>`)}
    ${section('Unpaid bills and loans', unpaidList(unpaid))}
  </div>`;
}
function detailStat(title, value) {
  return `<div class="detail-stat"><span>${title}</span><strong>${value}</strong></div>`;
}
function detailPage(key, statistics, content) {
  return header(actionButton('entry', types[key][1], key))
    + `<div class="card detail-strip">${statistics}</div><div class="detail-stack">${content}</div>`;
}
function renderIncome({ income }) {
  const salary = sum(income.filter(row => row.category === 'Salary'));
  const carryOver = sum(income.filter(row => row.category === 'Carry-over'));
  const total = sum(income);
  return detailPage('income', detailStat('Total income', bnd(total)) + detailStat('Salary', bnd(salary)) +
    detailStat('Carry-over', bnd(carryOver)) + detailStat('Other income', bnd(total - salary - carryOver)),
    section('Income entries', income.length ? rowList(income) : empty('No income this month', 'Start with your salary. Add other income as it comes in.', 'income')));
}
function renderExpenses({ expenses }) {
  const match = (row) => filter === 'all' || expenseGroup(row) === filter;
  const rows = expenses.filter(match);
  const options = [['all', 'All categories'], ['expense', 'Everyday'], ['grocery', 'Groceries'], ['bill', 'Bills'], ['loan', 'Loans'], ['transfer', 'Transfers']];
  const select = `<select class="activity-filter" id="expense-filter" aria-label="Filter expenses">${options.map(([key, label]) =>
    `<option value="${key}" ${filter === key ? 'selected' : ''}>${label}</option>`).join('')}</select>`;
  const posted = section('Expense history', rows.length ? rowList(rows) : empty('No expenses here yet', 'Logged spending will appear here for the selected month.'), select);
  return detailPage('expense', detailStat('Posted expenses', bnd(sum(expenses))), posted);
}
function renderGroceries({ expenses }) {
  const trips = expenses.filter(row => row.kind === 'grocery');
  const byDate = Map.groupBy ? Map.groupBy(trips, trip => trip.date) : trips.reduce((groups, trip) => {
    if (!groups.has(trip.date)) groups.set(trip.date, []);
    groups.get(trip.date).push(trip);
    return groups;
  }, new Map());
  const groups = Array.from(byDate, ([date, items]) => `<div class="activity-group"><h3 class="group-label">${dateLong.format(fromIso(date))}</h3>${rowList(items)}</div>`).join('');
  return detailPage('grocery', detailStat('Grocery spending', bnd(sum(trips))) + detailStat('Shopping trips', trips.length),
    renderShoppingList() + section('Shopping history', groups || empty('No grocery trips this month', 'Log a total or add individual items. Each trip also appears in Expenses.', 'grocery')));
}
function shoppingCount() {
  const bought = data.shoppingItems.filter(item => item.bought).length;
  return data.shoppingItems.length ? `${bought} of ${data.shoppingItems.length} bought` : '';
}
function renderShoppingList() {
  const rows = data.shoppingItems.map(item => {
    const id = escapeHtml(item.id);
    const name = escapeHtml(item.name);
    return `<li class="shopping-row">
      <label class="shopping-item"><input type="checkbox" data-shopping-check="${id}" ${item.bought ? 'checked' : ''}><span>${name}</span></label>
      <button class="icon-button" type="button" data-action="remove-shopping-item" data-id="${id}" aria-label="Remove ${name}">${icon('close', 17)}</button>
    </li>`;
  }).join('');
  return section('Shopping list', `<form class="shopping-add" id="shopping-form">
    <input name="item" id="shopping-item" type="text" aria-label="Shopping list item" placeholder="e.g. Rice, 2 kg" maxlength="100" required>
    <button class="button primary" type="submit">${icon('plus', 16)}Add item</button>
    <p class="form-error" role="alert" hidden></p>
  </form>
  ${rows ? `<ul class="shopping-list" role="list">${rows}</ul>` : '<p class="shopping-empty muted">Your shopping list is empty.</p>'}`,
  `<p class="shopping-count muted" aria-live="polite">${shoppingCount()}</p>`);
}
function finishShoppingChange(message) {
  const saved = persist();
  render();
  if (saved) announce(message);
}
function addShoppingItem(form) {
  const name = form.elements.namedItem('item').value.trim();
  if (!name) return formError(form, 'Enter an item to buy.');
  data.shoppingItems.push({ id: uid(), name, bought: false });
  finishShoppingChange('Item added');
  document.getElementById('shopping-item')?.focus({ preventScroll: true });
}
function renderPayments(kind, { expenses, payments, unpaid }) {
  const posted = expenses.filter(row => row.kind === kind);
  const due = unpaid.filter(row => row.kind === kind);
  const monthly = new Map(payments.map(row => [row.scheduleId, row]));
  const plans = data.schedules.filter(schedule => schedule.kind === kind && accountOf(schedule) === activeAccount).map(schedule => {
    const payment = monthly.get(schedule.id);
    if (payment) return paymentRow(payment);
    const key = month < schedule.start.slice(0, 7) ? schedule.start.slice(0, 7) : month;
    const displayMonth = schedule.end && key > schedule.end.slice(0, 7) ? schedule.end.slice(0, 7) : key;
    const subtitle = schedule.end ? 'Monthly · Ends ' + monthFormat.format(fromIso(schedule.end)) : 'Monthly payment';
    return rowMarkup({ ...schedule, date: occurrence(schedule, displayMonth).date }, { schedule: true, unsigned: true, subtitle });
  });
  const planList = plans.length
    ? `<div class="payment-list">${plans.join('')}</div>`
    : empty(kind === 'bill' ? 'No monthly bills yet' : 'No loan plans yet', 'Tap Paid on a monthly payment to record it in Expenses.', kind);
  return detailPage(kind, detailStat('Posted this month', bnd(sum(posted))) + detailStat('Unpaid this month', bnd(sum(due))),
    section(kind === 'bill' ? 'Monthly bills' : 'Loan plans', planList)
    + section(kind === 'bill' ? 'Bill history' : 'Loan payment history', posted.length ? rowList(posted) : empty('No payments this month', 'Posted payments for the selected month appear here.')));
}
function renderInvestments({ investments }) {
  return detailPage('investment', detailStat('Contributed this month', bnd(sum(investments))),
    section('Contributions', investments.length ? rowList(investments) : empty('No contributions this month', 'Log money you’ve put into an investment.', 'investment')));
}
function goalCard(goal) {
  const saved = sum(goalEntries(goal.id));
  const percent = Math.min(100, Math.floor(100 * saved / goal.target));
  const name = escapeHtml(goal.name);
  const id = escapeHtml(goal.id);
  return `<article class="card goal-card">
    <div class="goal-header">
      <span class="mini-icon saving">${icon('saving', 22)}</span>
      <div class="goal-title"><h3>${name}</h3>${goal.targetDate ? `<p>Target date · ${dateLong.format(fromIso(goal.targetDate))}</p>` : ''}</div>
      <button class="icon-button" data-action="edit-goal" data-id="${id}" aria-label="Edit goal: ${name}">${icon('edit', 17)}</button>
    </div>
    <p class="goal-amount"><strong>${bnd(saved)}</strong><span>of ${bnd(goal.target)}</span></p>
    <progress value="${percent}" max="100" aria-label="${name} savings progress"></progress>
    <p class="goal-status"><span>${saved >= goal.target ? 'Goal reached' : bnd(goal.target - saved) + ' to go'}</span><strong>${percent}%</strong></p>
    <div class="goal-actions">
      <button class="button primary" data-action="save-money" data-id="${id}" aria-label="Add money to ${name}">${icon('plus', 15)}Add money</button>
      <button class="button" data-action="withdraw-money" data-id="${id}" aria-label="Withdraw from ${name}" ${saved === 0 ? 'disabled' : ''}>Withdraw</button>
    </div>
  </article>`;
}
function renderSavings({ savings }) {
  const total = sum(data.entries.filter(row => row.kind === 'saving' && accountOf(row) === activeAccount));
  const accountGoals = data.goals.filter(goal => accountOf(goal) === activeAccount);
  const emptyGoals = `<section class="card savings-empty"><span class="mini-icon saving">${icon('saving', 25)}</span>
    ${empty('Create your first savings goal', 'Give it a name and target amount, then add money as you save.')}</section>`;
  const goals = accountGoals.length
    ? `<section class="goals-section"><h2>Your goals</h2><div class="goal-grid">${accountGoals.map(goalCard).join('')}</div></section>`
    : emptyGoals;
  return header(actionButton('new-goal', 'New goal')) +
    `<div class="card detail-strip savings-strip">${detailStat('Total set aside', bnd(total))}${detailStat('Net saved this month', bnd(sum(savings)))}</div>
    <div class="detail-stack">${goals}${section('Savings activity', savings.length ? rowList(savings, { goal: true }) : empty('No savings activity this month', 'Money added to or withdrawn from your goals appears here.'))}</div>`;
}

const rates = { BND: 1, MYR: 3.1, IDR: 12950 };
function currencies(selected) {
  return Object.keys(rates).map(code => `<option ${code === selected ? 'selected' : ''}>${code}</option>`).join('');
}
function prettyExpression(value) {
  return value.replace(/[*/-]/g, token => ({ '*': '×', '/': '÷', '-': '−' })[token]);
}
function formattedResult(value) {
  if (value !== 0 && (Math.abs(value) < 1e-10 || Math.abs(value) >= 1e14)) return value.toExponential();
  return new Intl.NumberFormat('en-BN', { maximumFractionDigits: 10 }).format(Object.is(value, -0) ? 0 : value);
}
function calculate(expression) {
  const terms = expression.match(/\d*\.?\d+(?:[eE][+-]?\d+)?|[+*/%\-]/g) || [];
  if (!terms.length || terms.join('') !== expression) throw new Error('Complete the calculation first.');
  let index = 0;
  function operand() {
    const negative = terms[index] === '-';
    if (negative) index++;
    const token = terms[index++];
    if (!token || !/^\.?\d/.test(token)) throw new Error('Complete the calculation first.');
    const value = Number(token) * (negative ? -1 : 1);
    if (terms[index] === '%') {
      index++;
      return value / 100;
    }
    return value;
  }
  function product() {
    let result = operand();
    while (['*', '/'].includes(terms[index])) {
      const operator = terms[index++];
      const right = operand();
      if (operator === '/' && right === 0) throw new Error('Cannot divide by zero.');
      result = operator === '*' ? result * right : result / right;
    }
    return result;
  }
  let result = product();
  while (['+', '-'].includes(terms[index])) {
    const operator = terms[index++];
    const right = product();
    result = operator === '+' ? result + right : result - right;
  }
  if (index !== terms.length || !Number.isFinite(result)) throw new Error('This calculation is out of range.');
  return Number(result.toPrecision(12));
}
function updateCalc() {
  const expression = document.querySelector('.calc-expression');
  if (!expression) return;
  expression.textContent = calc.error || (calc.solved ? prettyExpression(calc.history) + ' =' : ' ');
  document.getElementById('calc-result').textContent = calc.solved ? formattedResult(calc.result) : prettyExpression(calc.expression || '0');
}
function pressKey(key) {
  calc.error = '';
  const operators = ['+', '-', '*', '/'];
  if (key === 'clear') {
    calc = { expression: '', result: 0, history: '', solved: false, error: '' };
  } else if (key === '=') {
    if (calc.expression && !calc.solved) {
      try {
        const clean = calc.expression.replace(/\.(?=[+*/%\-]|$)/g, '.0');
        calc.result = calculate(clean);
        calc.history = calc.expression;
        calc.expression = String(calc.result);
        calc.solved = true;
        setExchangeAmount(calc.result);
      } catch (error) {
        calc.error = error.message;
      }
    }
  } else if (key === 'backspace') {
    calc.expression = calc.expression.slice(0, -1);
    calc.solved = false;
  } else if (calc.expression.length < 58) {
    if (calc.solved && !operators.includes(key) && key !== '%') calc.expression = '';
    calc.solved = false;
    const expression = calc.expression;
    const current = expression.match(/\d*\.?\d*(?:e[+-]\d+)?$/i)?.[0] || '';
    const last = expression.at(-1);
    if (operators.includes(key)) {
      if (!last && key === '-') calc.expression = '-';
      else if (operators.includes(last) && expression.length > 1) calc.expression = expression.slice(0, -1) + key;
      else if (last && !operators.includes(last)) calc.expression += key;
    } else if (key === '%' && current && /\d/.test(current)) {
      calc.expression += '%';
    } else if (/^\d$/.test(key) && last !== '%') {
      calc.expression = current === '0' ? expression.slice(0, -1) + key : expression + key;
    } else if (key === '.' && last !== '%' && !current.includes('.') && !current.includes('e')) {
      calc.expression += current ? '.' : '0.';
    }
  }
  updateCalc();
}
function keypad() {
  const keys = [
    ['clear', 'AC', 'Clear'], ['backspace', '⌫', 'Delete last digit'], ['%', '%', 'Percent'], ['/', '÷', 'Divide'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['*', '×', 'Multiply'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['-', '−', 'Subtract'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+', 'Add'],
    ['0', '0', 'Zero'], ['.', '.', 'Decimal point'], ['=', '=', 'Equals']
  ];
  return keys.map(([key, label, title]) => `<button class="button ${key === '=' ? 'primary' : title && key !== '0' && key !== '.' ? 'operator' : ''} ${key === '0' ? 'wide' : ''}" data-action="calc" data-key="${key}" ${title ? `aria-label="${title}"` : ''}>${label}</button>`).join('');
}
function renderCalculator() {
  return header() + `<div class="calculator">
    <section class="card panel" aria-label="Calculator keypad">
      <div class="calc-display" tabindex="0" aria-label="Calculator display"><div class="calc-expression"></div><output id="calc-result" aria-live="polite">0</output></div>
      <div class="keypad">${keypad()}</div>
    </section>
    ${section('Currency converter', `<div class="converter-inputs">
      <label>From<select id="currency-from">${currencies(exchange.from)}</select></label>
      <label>Amount<input id="currency-amount" type="number" step="any" inputmode="decimal" value="${escapeHtml(exchange.amount)}"></label>
    </div>
    <dl class="currency-results">
      ${Object.keys(rates).map(code => `<div class="currency-row"><dt>${code}</dt>
        <dd><output data-currency="${code}" aria-label="${code} amount" for="currency-amount currency-from"></output></dd></div>`).join('')}
    </dl>
    <div class="converter-foot"><button class="text-button" data-action="use-result">Use calculator result ${icon('arrow', 14)}</button><p class="tiny-note">Approximate fixed rates</p></div>`)}
  </div>`;
}
function renderSettings() {
  const multiple = twoAccounts();
  return header() + `<div class="settings-content">${section('Accounts', `
    <label class="settings-switch">
      <span><strong>Use two accounts</strong><small>Switch between two budgets and record transfers between them.</small></span>
      <input id="two-accounts-setting" type="checkbox" role="switch" ${multiple ? 'checked' : ''}>
    </label>
    <form id="account-names-form" class="form settings-names">
      ${field('Account 1 name', 'scb', `type="text" maxlength="40" required value="${escapeHtml(accountName('scb'))}"`)}
      <div class="second-account-name" ${multiple ? '' : 'hidden'}>${field('Account 2 name', 'bibd',
        `type="text" maxlength="40" required value="${escapeHtml(accountName('bibd'))}" ${multiple ? '' : 'disabled'}`)}</div>
      <p class="form-error" role="alert" hidden></p>
      <div class="form-actions"><button type="submit" class="button primary">Save account names</button></div>
    </form>`)}</div>`;
}
function setAccountMode(input) {
  data.accountSettings.multiple = input.checked;
  if (!input.checked) selectAccount('scb');
  const second = main.querySelector('.second-account-name');
  second.hidden = !input.checked;
  second.querySelector('input').disabled = !input.checked;
  if (persist()) announce(input.checked ? 'Two accounts enabled' : 'Single account enabled');
}
function saveAccountNames(form) {
  const fields = new FormData(form);
  const names = { ...data.accountSettings.names };
  for (const id of Object.keys(accounts)) {
    if (!fields.has(id)) continue;
    const name = fields.get(id).trim();
    if (!name) return formError(form, 'Enter a name for each account.');
    names[id] = name;
  }
  data.accountSettings = accountSettings({ ...data.accountSettings, names });
  if (persist()) announce('Account names saved');
  form.querySelector('.form-error').hidden = true;
}
function exchangeFormat(value, code) {
  const digits = code === 'IDR' ? 0 : 2;
  return new Intl.NumberFormat('en-BN', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}
function updateExchange() {
  const base = Number(exchange.amount) / rates[exchange.from];
  for (const output of document.querySelectorAll('[data-currency]')) {
    const code = output.dataset.currency;
    const value = base * rates[code];
    output.textContent = exchange.amount && Number.isFinite(value) ? exchangeFormat(value, code) : '—';
    output.closest('.currency-row').classList.toggle('is-source', code === exchange.from);
  }
}
function setExchangeAmount(value) {
  exchange.amount = String(value);
  const input = document.getElementById('currency-amount');
  if (input) input.value = exchange.amount;
  updateExchange();
}

const renderPage = {
  overview: renderOverview,
  income: renderIncome,
  expenses: renderExpenses,
  groceries: renderGroceries,
  bills: (summary) => renderPayments('bill', summary),
  loans: (summary) => renderPayments('loan', summary),
  savings: renderSavings,
  investments: renderInvestments,
  calculator: renderCalculator,
  settings: renderSettings
};
function render() {
  renderSidebar();
  renderMobileControls();
  main.innerHTML = renderPage[page](monthlyData(month));
  syncDateControls(main);
  bindBalanceSwipe();
  if (page === 'calculator') {
    updateCalc();
    updateExchange();
  }
}
function bindBalanceSwipe() {
  const slider = main.querySelector('.account-cards');
  if (!slider) return;
  const cards = [...slider.querySelectorAll('[data-balance-account]')];
  const position = card => card.getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  slider.scrollLeft = position(cards.find(card => card.dataset.balanceAccount === activeAccount));
  const settle = () => {
    if (!slider.isConnected) return;
    const nearest = cards.reduce((best, card) => Math.abs(position(card) - slider.scrollLeft) <
      Math.abs(position(best) - slider.scrollLeft) ? card : best);
    switchAccount(nearest.dataset.balanceAccount);
  };
  if ('onscrollend' in slider) slider.addEventListener('scrollend', settle);
  else {
    let timer;
    slider.addEventListener('scroll', () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 180);
    }, { passive: true });
  }
}
function selectMonth(key, action) {
  if (!/^\d{4}-\d{2}$/.test(key) || key < '1900-01' || key > '2199-12') return;
  month = key;
  render();
  document.querySelector(`[data-action="${action}"]`)?.focus();
}
function announce(message) {
  const element = document.getElementById('toast');
  clearTimeout(toastTimer);
  element.textContent = message;
  toastTimer = setTimeout(() => { element.textContent = ''; }, 4200);
}
function showDialog(title, content) {
  const open = dialog.open;
  if (!open) dialogTrigger = document.activeElement;
  dialog.innerHTML = `<div class="dialog-top"><h2 id="dialog-title">${title}</h2><button class="icon-button" type="button" data-action="close" aria-label="Close dialog">${icon('close')}</button></div>${content}`;
  syncDateControls(dialog);
  if (!open) dialog.showModal();
  (dialog.querySelector('[autofocus]') || dialog.querySelector('input, select, .entry-choice') || dialog.querySelector('button'))?.focus();
}
function openAdd() {
  showDialog('Add entry', `<div class="entry-options">${Object.entries(types).map(([kind, [label]]) =>
    `<button class="button entry-choice" data-action="entry" data-kind="${kind}"><span class="mini-icon ${kind}">${icon(kind, 16)}</span>${label}</button>`).join('')}
    <button class="button entry-choice" data-action="savings-entry"><span class="mini-icon saving">${icon('saving', 16)}</span>Savings</button></div>`);
}
function getOptions(options, selected) {
  return options.map(value => `<option ${selected === value ? 'selected' : ''}>${value}</option>`).join('');
}
function expenseCategoryOptions(row) {
  const selected = row?.transferTo ? transferCategory(row.transferTo) : row?.category;
  const options = twoAccounts() || !row?.transferTo ? getOptions(expenseTypes, selected) : '';
  const transfers = Object.entries(transferTypes).filter(([, id]) => twoAccounts() || id === row?.transferTo);
  return options + transfers.map(([value, id]) =>
    `<option value="${value}" ${selected === value ? 'selected' : ''}>Transfer to ${escapeHtml(accountLabel(id))}</option>`).join('');
}
function field(label, name, attrs) {
  return `<label>${label}<input name="${name}" ${attrs}></label>`;
}
function accountField(account, locked = false) {
  if (!twoAccounts()) return '';
  if (locked) return `<p class="entry-account tiny-note">${escapeHtml(accountName(account))}</p>`;
  return `<fieldset class="account-field"><legend>Account</legend><div class="account-switch">
    ${Object.keys(accounts).map(id => `<label class="account-choice">
      <input type="radio" name="account" value="${id}" ${id === account ? 'checked' : ''}><span>${escapeHtml(accountName(id))}</span>
    </label>`).join('')}
  </div></fieldset>`;
}
function formAccount(form) {
  return accountOf({ account: form.elements.namedItem('account')?.value || form.dataset.account || activeAccount });
}
function dateControl(type, attrs) {
  return `<span class="date-control" data-date-type="${type}">
    <input type="${type}" ${attrs}><span class="date-face" aria-hidden="true"><span class="date-face-text"></span>${icon('calendar', 18)}</span>
  </span>`;
}
function dateField(label, name, attrs, type = 'date') {
  return `<label>${label}${dateControl(type, `name="${name}" ${attrs}`)}</label>`;
}
function syncDateValue(input) {
  const control = input.closest('.date-control');
  if (!control) return;
  const type = control.dataset.dateType;
  if (input.type !== type) return;
  control.classList.add('has-native-picker');
  const text = control.querySelector('.date-face-text');
  const format = type === 'month' ? monthFormat : fieldDateFormat;
  text.textContent = input.value ? format.format(fromIso(input.value)) : type === 'month' ? 'Choose month' : 'Choose date';
  text.classList.toggle('date-placeholder', !input.value);
}
function syncDateControls(container) {
  container.querySelectorAll('.date-control input').forEach(syncDateValue);
}
function defaultEntryDate() {
  return inMonth(today(), month) ? today() : month + '-01';
}
function scheduleEditDefaults(schedule) {
  const todayKey = today().slice(0, 7);
  let firstKey = todayKey;
  let firstAllowed = today();
  if (data.entries.some(row => row.id === `${schedule.id}:${todayKey}`)) {
    firstKey = shiftMonth(todayKey, 1);
    firstAllowed = firstKey + '-01';
  }
  let key = firstKey < schedule.start.slice(0, 7) ? schedule.start.slice(0, 7) : firstKey;
  let date = dateForDay(key, Number(schedule.start.slice(-2)));
  if (date < firstAllowed) date = dateForDay(shiftMonth(key, 1), Number(schedule.start.slice(-2)));
  return { date, firstAllowed };
}
function tripItem(item = {}) {
  return `<div class="trip-item">
    ${field('Item', 'item-name', `type="text" maxlength="80" placeholder="e.g. Eggs" value="${escapeHtml(item.name)}"`)}
    ${field('Price (BND)', 'item-price', `type="number" inputmode="decimal" min="0.01" max="999999.99" step="0.01" placeholder="0.00" value="${item.amount ? (item.amount / 100).toFixed(2) : ''}"`)}
    <button class="icon-button" type="button" data-action="remove-item" aria-label="Remove item">${icon('close', 15)}</button></div>`;
}
function entryFields(form, accountChanged = false) {
  const kind = form.dataset.kind;
  if (kind === 'expense') {
    const category = form.elements.category;
    let destination = transferTypes[category.value];
    if (destination && accountChanged) {
      destination = otherAccount(formAccount(form));
      category.value = transferCategory(destination);
    } else if (destination) {
      const source = form.querySelector(`[name="account"][value="${otherAccount(destination)}"]`);
      if (source) source.checked = true;
    }
    const name = form.elements.namedItem('name');
    name.required = !destination;
    form.querySelector('.entry-name-label').textContent = destination ? 'Transfer note (optional)' : 'Expense name';
    name.placeholder = destination ? 'e.g. Monthly top-up' : 'e.g. Fuel';
    const direction = form.querySelector('.transfer-direction');
    direction.hidden = !destination;
    direction.textContent = destination ? `${accountName(otherAccount(destination))} → ${accountName(destination)}` : '';
  }
  const monthly = form.dataset.schedule === 'true' || form.elements.frequency?.value === 'monthly';
  const date = form.elements.date;
  form.querySelector('.date-label').textContent = monthly ? (form.dataset.id ? 'Next due date' : 'First due date') : kind === 'grocery' ? 'Trip date' : 'Date';
  date.min = form.dataset.minDate || '1900-01-01';
  const endField = form.querySelector('.end-field');
  if (endField) {
    endField.hidden = !monthly;
    if (form.elements.end && date.value) form.elements.end.min = date.value.slice(0, 7);
  }
  const note = form.querySelector('.posting-note');
  if (note) note.textContent = monthly ? 'Tap Paid each month to add that payment to Expenses.' : 'This bill will appear once in Expenses.';
}
function openEntry(kind, row, schedule = false) {
  if (!types[kind]) return;
  const edit = Boolean(row);
  const standaloneBill = kind === 'bill' && !edit;
  const nameLabel = {
    income: 'Name (optional)', grocery: 'Store name (optional)', bill: 'Bill name',
    loan: 'Loan name', expense: 'Expense name', investment: 'Investment name'
  }[kind];
  const placeholder = { income: 'e.g. Monthly salary', grocery: 'e.g. Hua Ho', bill: 'e.g. Home internet', loan: 'e.g. Car instalment', expense: 'e.g. Fuel', investment: 'e.g. Index fund' }[kind];
  const optional = kind === 'grocery' || kind === 'income';
  const dateHint = schedule ? scheduleEditDefaults(row) : { date: row?.date || defaultEntryDate() };
  const category = kind === 'income' || kind === 'expense'
    ? `<label>${kind === 'income' ? 'Income type' : 'Category'}<select name="category">${kind === 'income'
      ? getOptions(incomeTypes, row?.category) : expenseCategoryOptions(row)}</select></label>` : '';
  const lineItems = kind === 'grocery' ? `<details class="trip-details" ${row?.items?.length ? 'open' : ''}><summary>Add individual items (optional)</summary><div class="trip-items">${(row?.items?.length ? row.items : [{}]).map(tripItem).join('')}</div><button class="text-button" type="button" data-action="add-item">${icon('plus', 15)}Add item</button><p class="tiny-note">If you leave the trip total blank, the app adds up the item prices.</p></details>` : '';
  const name = field(`<span class="entry-name-label">${nameLabel}</span>`, 'name', `type="text" maxlength="90" placeholder="${placeholder}" value="${escapeHtml(row?.name)}" ${optional ? '' : 'required'} autofocus`);
  const amount = field(kind === 'grocery' ? 'Trip total (BND)' : 'Amount (BND)', 'amount',
    `type="number" inputmode="decimal" min="0.01" max="99999999.99" step="0.01" placeholder="0.00" value="${row?.amount ? (row.amount / 100).toFixed(2) : ''}" ${kind === 'grocery' ? '' : 'required'}`);
  const dates = dateField('<span class="date-label">Date</span>', 'date', `min="1900-01-01" max="2199-12-31" required value="${dateHint.date}"`);
  const end = (kind === 'loan' && (schedule || !edit))
    ? `<div class="end-field">${dateField('Last payment month (optional)', 'end', `max="2199-12" value="${row?.end?.slice(0, 7) || ''}"`, 'month')}</div>` : '';
  const freq = standaloneBill ? '<label>Bill frequency<select name="frequency"><option value="once">One-time</option><option value="monthly">Monthly</option></select></label>' : '';
  const note = schedule ? '<p class="tiny-note">The new schedule starts on the next due date you choose.</p>' : (standaloneBill || (kind === 'loan' && !edit)) ? '<p class="tiny-note posting-note"></p>' : '';
  const account = row ? accountOf(row) : activeAccount;
  showDialog(edit ? `Edit ${types[kind][0].toLowerCase()}` : types[kind][1], `<form class="form" id="entry-form" data-kind="${kind}" data-id="${escapeHtml(row?.id)}" data-account="${account}" data-schedule="${schedule}" data-min-date="${dateHint.firstAllowed || ''}">
      ${accountField(account, schedule || Boolean(row?.scheduleId))}
      ${name}${category}${kind === 'expense' ? '<p class="transfer-direction entry-account tiny-note" hidden></p>' : ''}
      ${freq}<div class="form-row">${amount}${dates}</div>${end}${lineItems}${note}
      <p class="form-error" role="alert" hidden></p>
      <div class="form-footer">
        ${edit ? `<button type="button" class="button danger" data-action="${schedule ? 'remove-schedule' : 'remove-entry'}" data-id="${escapeHtml(row.id)}">${schedule ? 'Stop payments' : 'Delete entry'}</button>` : ''}
        <div class="form-actions"><button type="button" class="button" data-action="close">Cancel</button><button class="button primary" type="submit">${edit ? 'Save changes' : 'Save entry'}</button></div>
      </div>
    </form>`);
  const form = dialog.querySelector('form');
  if (kind === 'loan' && !edit) form.dataset.schedule = 'true';
  entryFields(form);
}
function cents(value) { return Math.round(Number(value) * 100); }
function formError(form, message) {
  const error = form.querySelector('.form-error');
  error.hidden = false;
  error.textContent = message;
}
function goalFormActions(remove = '', edit = false, label = 'Save') {
  return `<p class="form-error" role="alert" hidden></p><div class="form-footer">${remove}
    <div class="form-actions"><button type="button" class="button" data-action="close">Cancel</button>
    <button class="button primary" type="submit">${edit ? 'Save changes' : label}</button></div></div>`;
}
function openGoal(goal) {
  const id = escapeHtml(goal?.id);
  const remove = goal ? `<button class="button danger" type="button" data-action="remove-goal" data-id="${id}">Delete goal</button>` : '';
  const account = goal ? accountOf(goal) : activeAccount;
  showDialog(goal ? 'Edit savings goal' : 'New savings goal', `<form class="form" id="goal-form" data-id="${id}" data-account="${account}">
    ${accountField(account, Boolean(goal))}
    ${field('Goal name', 'name', `type="text" maxlength="90" placeholder="e.g. Tokyo trip" value="${escapeHtml(goal?.name)}" required autofocus`)}
    ${field('Target amount (BND)', 'target', `type="number" inputmode="decimal" min="0.01" max="99999999.99" step="0.01" placeholder="0.00" value="${goal ? (goal.target / 100).toFixed(2) : ''}" required`)}
    ${dateField('Target date (optional)', 'targetDate', `min="1900-01-01" max="2199-12-31" value="${goal?.targetDate || ''}"`)}
    ${goalFormActions(remove, Boolean(goal), 'Create goal')}
  </form>`);
}
function saveGoal(form) {
  const fields = new FormData(form);
  const name = fields.get('name').trim();
  const target = cents(fields.get('target'));
  if (!name) return formError(form, 'Enter a name for your goal.');
  if (!Number.isSafeInteger(target) || target <= 0) return formError(form, 'Enter a target amount greater than zero.');
  const id = form.dataset.id || uid();
  const index = data.goals.findIndex(old => old.id === id);
  const goal = { id, name, target, targetDate: fields.get('targetDate'), account: formAccount(form) };
  if (index < 0) data.goals.push(goal);
  else data.goals[index] = goal;
  finishChange(index < 0 ? 'Savings goal created' : 'Goal updated', month, goal.account);
  if (page !== 'savings') location.hash = 'savings';
}
function savingsGoalOptions(account, selected) {
  const accountGoals = data.goals.filter(goal => accountOf(goal) === account);
  if (!accountGoals.length) return '<option value="">Create a goal for this account first</option>';
  return accountGoals.map(goal => `<option value="${escapeHtml(goal.id)}" ${goal.id === selected ? 'selected' : ''}>${escapeHtml(goal.name)}</option>`).join('');
}
function openSavingsTransfer(goalId, row, withdrawing = false) {
  const account = row ? accountOf(row) : activeAccount;
  if (!data.goals.some(goal => twoAccounts() || accountOf(goal) === account)) return openGoal();
  const date = row?.date || (month < today().slice(0, 7) ? month + '-01' : today());
  const remove = row ? `<button class="button danger" type="button" data-action="remove-entry" data-id="${escapeHtml(row.id)}">Delete entry</button>` : '';
  const selected = (row ? row.amount < 0 : withdrawing) ? 'withdraw' : 'deposit';
  showDialog(row ? 'Edit savings transfer' : withdrawing ? 'Withdraw from savings' : 'Add to savings', `<form class="form" id="saving-form" data-id="${escapeHtml(row?.id)}">
    ${accountField(account)}
    <label>Savings goal<select name="goal" required>${savingsGoalOptions(account, goalId)}</select></label>
    <label>Transfer type<select name="direction"><option value="deposit" ${selected === 'deposit' ? 'selected' : ''}>Add money</option><option value="withdraw" ${selected === 'withdraw' ? 'selected' : ''}>Withdraw</option></select></label>
    <div class="form-row">${field('Amount (BND)', 'amount', `type="number" inputmode="decimal" min="0.01" max="99999999.99" step="0.01" placeholder="0.00" value="${row ? (Math.abs(row.amount) / 100).toFixed(2) : ''}" required autofocus`)}
    ${dateField('Date', 'date', `min="1900-01-01" max="${today()}" value="${date}" required`)}</div>
    ${goalFormActions(remove, Boolean(row), 'Save transfer')}
  </form>`);
}
function saveSavingsTransfer(form) {
  const fields = new FormData(form);
  const id = form.dataset.id || uid();
  const goalId = fields.get('goal');
  const date = fields.get('date');
  const amount = cents(fields.get('amount')) * (fields.get('direction') === 'withdraw' ? -1 : 1);
  const goal = data.goals.find(item => item.id === goalId);
  if (!goal || accountOf(goal) !== formAccount(form)) return formError(form, 'Choose an existing savings goal for this account.');
  if (!Number.isSafeInteger(amount) || !amount) return formError(form, 'Enter an amount greater than zero.');
  if (!date || date < '1900-01-01' || date > today()) return formError(form, 'Choose today or an earlier date.');
  const row = { id, kind: 'saving', goalId, account: accountOf(goal), date, amount };
  const older = data.entries.find(entry => entry.id === id);
  const remaining = (idOfGoal) => goalEntries(idOfGoal).filter(entry => entry.id !== id);
  if (!goalHistoryIsValid([...remaining(goalId), row]) ||
      (older && older.goalId !== goalId && !goalHistoryIsValid(remaining(older.goalId)))) {
    return formError(form, 'This transfer would leave a goal with less than BND 0.00. Check the amount and date.');
  }
  data.entries = [...data.entries.filter(entry => entry.id !== id), row];
  finishChange('Savings transfer saved', date.slice(0, 7), row.account);
}
function saveEntry(form) {
  const fields = new FormData(form);
  const kind = form.dataset.kind;
  const id = form.dataset.id || uid();
  const name = String(fields.get('name')).trim();
  const date = fields.get('date');
  const amountText = fields.get('amount');
  const isSchedule = form.dataset.schedule === 'true' || fields.get('frequency') === 'monthly';
  const category = fields.get('category') || '';
  const transferTo = kind === 'expense' && Object.hasOwn(transferTypes, category) ? transferTypes[category] : undefined;
  if (transferTo && !twoAccounts() && !data.entries.some(row => row.id === id && row.transferTo === transferTo)) {
    return formError(form, 'Enable two accounts in Settings to record a transfer.');
  }
  const account = transferTo ? otherAccount(transferTo) : formAccount(form);
  if (!name && !transferTo && kind !== 'income' && kind !== 'grocery') return formError(form, 'Enter a name.');
  if (date < '1900-01-01' || date > '2199-12-31') return formError(form, 'Choose a valid date.');
  const items = [];
  for (const item of form.querySelectorAll('.trip-item')) {
    const description = item.querySelector('[name="item-name"]').value.trim();
    const price = item.querySelector('[name="item-price"]').value;
    if (!description && !price) continue;
    if (!description || cents(price) <= 0) return formError(form, 'Enter a name and price for each item.');
    items.push({ name: description, amount: cents(price) });
  }
  const amount = amountText ? cents(amountText) : sum(items);
  if (!Number.isSafeInteger(amount) || amount <= 0) return formError(form, 'Enter an amount greater than zero.');

  if (isSchedule) {
    const end = fields.get('end');
    if (end && end < date.slice(0, 7)) return formError(form, 'Choose a last payment month on or after the first payment.');
    const schedule = { id, kind, account, name, amount, start: date, ...(end ? { end: end + '-01' } : {}) };
    const i = data.schedules.findIndex(rule => rule.id === id);
    if (i >= 0) data.schedules[i] = schedule;
    else data.schedules.push(schedule);
  } else {
    const i = data.entries.findIndex(row => row.id === id);
    const entry = { ...(i >= 0 ? data.entries[i] : {}), id, kind, account, name, amount, date, category, ...(kind === 'grocery' ? { items } : {}) };
    if (transferTo) entry.transferTo = transferTo;
    else delete entry.transferTo;
    if (i >= 0) data.entries[i] = entry;
    else data.entries.push(entry);
  }
  const viewAccount = transferTo && form.dataset.id ? activeAccount : account;
  finishChange(transferTo ? 'Transfer saved in both accounts' : form.dataset.id ? 'Changes saved' : isSchedule ? 'Payment schedule saved' : 'Entry saved', date.slice(0, 7), viewAccount);
}
function finishChange(message, key = month, account = activeAccount) {
  const saved = persist();
  dialog.close();
  month = key;
  selectAccount(twoAccounts() ? account : 'scb');
  render();
  if (saved) announce(message);
}
function askConfirmation(title, body, action, label, id = '') {
  showDialog(title, `<p class="muted">${body}</p><div class="form-footer" style="margin-top:18px"><div class="form-actions">
    <button type="button" class="button" data-action="close" autofocus>Cancel</button>
    <button type="button" class="button danger" data-action="${action}" data-id="${escapeHtml(id)}">${label}</button>
  </div></div>`);
}
function openBackup() {
  pendingBackup = undefined;
  showDialog('Backup &amp; restore', `<div class="backup-content">
    <p class="muted">Move your budget from this browser to another browser or phone.</p>
    <button class="button" data-action="download-backup">${icon('backup', 17)}Download backup</button>
    <form id="backup-form" class="form">
      <label>Restore a Baki backup<input name="backup" type="file" accept=".json,application/json" required></label>
      <p class="form-error" role="alert" hidden></p>
      <div class="form-actions"><button class="button primary" type="submit">Review restore</button></div>
    </form>
    <div><button class="button danger" data-action="reset-budget">Reset budget</button></div>
  </div>`);
}
function downloadBackup() {
  const payload = JSON.stringify({ format: 'baki', version: 1, budget: data });
  const url = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `baki-backup-${today()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function backupDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    value >= '1900-01-01' && value <= '2199-12-31' && isoDate(fromIso(value)) === value;
}
function backupAmount(value) { return Number.isSafeInteger(value) && value > 0; }
function backupAccount(row) { return row.account === undefined || Object.hasOwn(accounts, row.account); }
function uniqueIds(rows) {
  return rows.every(row => row && typeof row.id === 'string' && row.id) &&
    new Set(rows.map(row => row.id)).size === rows.length;
}
function validateBackup({ format, version, budget } = {}) {
  if (format !== 'baki' || version !== 1 || !budget) return null;
  const { entries, schedules, skipped, goals, shoppingItems = [], demo, accountSettings: settings } = budget;
  if (![entries, schedules, skipped, goals, shoppingItems].every(Array.isArray) ||
      ![entries, schedules, goals, shoppingItems].every(uniqueIds)) return null;
  if (!shoppingItems.every(item => typeof item.name === 'string' && item.name.trim() && typeof item.bought === 'boolean')) return null;
  if (!skipped.every(id => typeof id === 'string')) return null;
  const goalAccounts = new Map(goals.map(goal => [goal.id, accountOf(goal)]));
  if (!goals.every(goal => backupAccount(goal) && typeof goal.name === 'string' && backupAmount(goal.target) &&
    (!goal.targetDate || backupDate(goal.targetDate)))) return null;
  if (!schedules.every(rule => backupAccount(rule) && ['bill', 'loan'].includes(rule.kind) && backupDate(rule.start) &&
    backupAmount(rule.amount) && (!rule.end || (backupDate(rule.end) && rule.start.slice(0, 7) <= rule.end.slice(0, 7))))) return null;
  if (!entries.every(row => backupAccount(row) && backupDate(row.date) && backupAmount(Math.abs(row.amount)) && typeof row.amount === 'number' &&
    (row.kind === 'saving' ? goalAccounts.get(row.goalId) === accountOf(row) : (Object.hasOwn(types, row.kind) && row.amount > 0)) &&
    (row.transferTo === undefined || (row.kind === 'expense' && Object.hasOwn(accounts, row.transferTo) && row.transferTo !== accountOf(row))) &&
    (row.items == null || (Array.isArray(row.items) &&
      row.items.every(item => item && typeof item.name === 'string' && backupAmount(item.amount)))))) return null;
  if (!goals.every(goal => goalHistoryIsValid(entries.filter(row => row.kind === 'saving' && row.goalId === goal.id)))) return null;
  return withoutDemo({ entries, schedules, skipped, goals, shoppingItems, demo, accountSettings: settings });
}
async function reviewBackup(form) {
  const file = new FormData(form).get('backup');
  try {
    const restored = validateBackup(JSON.parse(await file.text()));
    if (!form.isConnected || !dialog.open) return;
    if (!restored) return formError(form, 'Choose a valid Baki backup file.');
    pendingBackup = restored;
    askConfirmation('Replace the budget on this device?', `This backup contains ${restored.entries.length} entries, ${restored.schedules.length} payment schedules, ${restored.goals.length} savings goals, and ${restored.shoppingItems.length} shopping list items. Restoring it replaces the budget in this browser.`, 'restore-backup', 'Restore backup');
  } catch {
    if (form.isConnected && dialog.open) formError(form, 'Could not open this file. Choose a Baki backup file.');
  }
}

document.addEventListener('click', event => {
  const nav = event.target.closest('a[href^="#"]');
  if (nav && menuOpen) setMenu(false);

  const button = event.target.closest('[data-action]');
  const action = button?.dataset.action;
  if (action !== 'choose-month' && !event.target.closest('.month-popover')) {
    const popover = document.querySelector('.month-popover');
    if (popover && !popover.hidden) {
      popover.hidden = true;
      document.querySelector('[data-action="choose-month"]').setAttribute('aria-expanded', 'false');
    }
  }
  if (!button) return;
  const { id, kind, key } = button.dataset;
  switch (action) {
    case 'select-account': switchAccount(button.dataset.account, true); break;
    case 'menu':
      setMenu(!menuOpen);
      if (!menuOpen) focusMenuButton();
      break;
    case 'next-month':
    case 'previous-month':
      selectMonth(shiftMonth(month, action === 'next-month' ? 1 : -1), action);
      break;
    case 'choose-month': {
      const popover = document.querySelector('.month-popover');
      popover.hidden = !popover.hidden;
      button.setAttribute('aria-expanded', String(!popover.hidden));
      if (!popover.hidden) document.getElementById('month-select').focus();
      break;
    }
    case 'add': openAdd(); break;
    case 'backup':
      setMenu(false);
      openBackup();
      break;
    case 'download-backup': downloadBackup(); break;
    case 'restore-backup':
      if (!pendingBackup) break;
      data = pendingBackup;
      pendingBackup = undefined;
      finishChange('Budget restored', today().slice(0, 7));
      break;
    case 'remove-shopping-item': {
      const index = data.shoppingItems.findIndex(item => item.id === id);
      if (index < 0) break;
      data.shoppingItems.splice(index, 1);
      finishShoppingChange('Item removed');
      const items = document.querySelectorAll('.shopping-item input');
      const next = items[Math.min(index, items.length - 1)] || document.querySelector('.shopping-add button');
      next?.focus({ preventScroll: true });
      break;
    }
    case 'close': dialog.close(); break;
    case 'entry': openEntry(kind); break;
    case 'new-goal': openGoal(); break;
    case 'edit-goal': {
      const goal = data.goals.find(item => item.id === id);
      if (goal) openGoal(goal);
      break;
    }
    case 'save-money':
    case 'withdraw-money':
    case 'savings-entry':
      openSavingsTransfer(id, null, action === 'withdraw-money');
      break;
    case 'remove-goal':
      askConfirmation('Delete this savings goal?', 'Deleting this goal also removes its transfers and updates the balance in affected months.', 'confirm-goal', 'Delete goal', id);
      break;
    case 'confirm-goal':
      data.goals = data.goals.filter(goal => goal.id !== id);
      data.entries = data.entries.filter(entry => entry.goalId !== id);
      finishChange('Goal deleted');
      break;
    case 'edit': {
      const row = data.entries.find(entry => entry.id === id);
      if (row?.kind === 'saving') openSavingsTransfer(row.goalId, row);
      else if (row) openEntry(row.kind, row);
      break;
    }
    case 'edit-schedule': {
      const row = data.schedules.find(entry => entry.id === id);
      if (row) openEntry(row.kind, row, true);
      break;
    }
    case 'mark-paid': {
      const row = paymentsForMonth(month).find(item => item.id === id && !item.payment);
      if (!row) break;
      const { payment, ...entry } = row;
      if (inMonth(today(), entry.scheduleMonth)) entry.date = today();
      data.entries.push(entry);
      finishChange('Payment added to Expenses');
      const undo = document.querySelector(`[data-action="undo-paid"][data-id="${CSS.escape(id)}"]`);
      (undo || main).focus({ preventScroll: true });
      break;
    }
    case 'undo-paid': {
      const row = paymentsForMonth(month).find(item => item.id === id && item.payment);
      if (!row) break;
      data.entries = data.entries.filter(entry => entry.id !== id);
      finishChange('Payment marked unpaid');
      document.querySelector(`[data-action="mark-paid"][data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
      break;
    }
    case 'remove-entry': {
      const transfer = data.entries.find(row => row.id === id)?.transferTo;
      askConfirmation(transfer ? 'Delete this transfer?' : 'Delete this entry?', transfer
        ? 'This removes the expense and its matching income from both accounts.'
        : 'This will remove the entry from your budget and update your balance.', 'confirm-entry', transfer ? 'Delete transfer' : 'Delete entry', id);
      break;
    }
    case 'confirm-entry': {
      const row = data.entries.find(entry => entry.id === id);
      if (row?.kind === 'saving' && !goalHistoryIsValid(goalEntries(row.goalId).filter(entry => entry.id !== id))) {
        showDialog('This entry funds a later withdrawal', `<p class="muted">Edit or remove the withdrawal before deleting this contribution.</p>
          <div class="form-footer"><div class="form-actions"><button class="button primary" data-action="close">OK</button></div></div>`);
        break;
      }
      data.entries = data.entries.filter(entry => entry.id !== id);
      finishChange('Entry deleted');
      break;
    }
    case 'remove-schedule':
      askConfirmation('Stop recurring payments?', 'This removes unpaid payments from this schedule.', 'confirm-schedule', 'Stop payments', id);
      break;
    case 'confirm-schedule':
      data.schedules = data.schedules.filter(schedule => schedule.id !== id);
      finishChange('Recurring payments stopped');
      break;
    case 'reset-budget':
      askConfirmation('Reset your budget?', 'This deletes all entries, recurring payments, savings goals, and shopping list items saved in this browser.', 'confirm-reset', 'Delete all data');
      break;
    case 'confirm-reset':
      data = emptyData(data.accountSettings);
      if (page !== 'overview') location.hash = 'overview';
      finishChange('Budget reset', today().slice(0, 7));
      break;
    case 'add-item':
      dialog.querySelector('.trip-items').insertAdjacentHTML('beforeend', tripItem());
      dialog.querySelector('.trip-item:last-child input')?.focus();
      break;
    case 'remove-item':
      button.closest('.trip-item').remove();
      dialog.querySelector('[data-action="add-item"]').focus();
      break;
    case 'calc':
      pressKey(key);
      break;
    case 'use-result':
      if (!calc.solved && calc.expression) {
        pressKey('=');
        if (calc.error) document.querySelector('.calc-display').focus();
      } else setExchangeAmount(calc.result);
      break;
  }
});
document.addEventListener('change', event => {
  const input = event.target;
  if (input.id === 'two-accounts-setting') setAccountMode(input);
  if (input.dataset.shoppingCheck) {
    const item = data.shoppingItems.find(row => row.id === input.dataset.shoppingCheck);
    if (item) {
      item.bought = input.checked;
      document.querySelector('.shopping-count').textContent = shoppingCount();
      persist();
    }
  }
  if (input.matches('.date-control input')) syncDateValue(input);
  if (input.id === 'month-select') selectMonth(input.value, 'choose-month');
  if (input.id === 'expense-filter') {
    filter = input.value;
    render();
    document.getElementById(input.id)?.focus();
  }
  if (input.id === 'currency-from') {
    exchange.from = input.value;
    updateExchange();
  }
  if (input.form?.id === 'entry-form' && ['frequency', 'date', 'category', 'account'].includes(input.name)) {
    entryFields(input.form, input.name === 'account');
  }
  if (input.form?.id === 'saving-form' && input.name === 'account') {
    input.form.elements.goal.innerHTML = savingsGoalOptions(formAccount(input.form));
  }
});
document.addEventListener('input', event => {
  if (event.target.matches('.date-control input')) syncDateValue(event.target);
  if (event.target.id === 'currency-amount') {
    exchange.amount = event.target.value;
    updateExchange();
  }
});
document.addEventListener('submit', event => {
  const handlers = { 'entry-form': saveEntry, 'goal-form': saveGoal, 'saving-form': saveSavingsTransfer, 'backup-form': reviewBackup, 'shopping-form': addShoppingItem, 'account-names-form': saveAccountNames };
  const handle = handlers[event.target.id];
  if (!handle) return;
  event.preventDefault();
  handle(event.target);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !dialog.open) {
    if (menuOpen) {
      setMenu(false);
      focusMenuButton();
    }
    const popover = document.querySelector('.month-popover');
    if (popover && !popover.hidden) {
      popover.hidden = true;
      const button = document.querySelector('[data-action="choose-month"]');
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }
  }
  if (page !== 'calculator' || dialog.open || menuOpen || event.ctrlKey || event.metaKey || event.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) return;
  const key = { Enter: '=', Escape: 'clear', Backspace: 'backspace' }[event.key] || event.key;
  if ((key === '=' && event.key === 'Enter' && event.target.closest('button, a')) || (!/^[\d.+*/%=-]$/.test(key) && key !== 'clear' && key !== 'backspace')) return;
  event.preventDefault();
  pressKey(key);
});
window.addEventListener('hashchange', () => {
  page = getPage();
  filter = 'all';
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  data = readData();
  if (!twoAccounts()) selectAccount('scb');
  if (!dialog.open) render();
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  pendingBackup = undefined;
  if (dialogTrigger?.isConnected) dialogTrigger.focus();
  else main.focus({ preventScroll: true });
});
let lastDate = today();
function refreshDate() {
  if (today() === lastDate) return;
  if (month === lastDate.slice(0, 7)) month = today().slice(0, 7);
  lastDate = today();
  render();
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDate();
});
setInterval(refreshDate, 60000);
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:' && window.isSecureContext) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Could not enable offline use.', error));
}
