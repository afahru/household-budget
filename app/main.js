// Hash router and the page controls. Routes are #/, #/budget, #/expenses,
// #/savings and #/planner. The controls are the budget table sort, the
// transaction filter and search, and the 50/30/20 planner.

import { CATEGORIES, SAVINGS_TRANSFER, TRANSACTIONS, TOTAL_INCOME } from './data.js';
import { renderOverview, renderBudget, renderExpenses, renderSavings, renderPlanner, drawRouteCharts, budgetRows, txRows } from './views.js';

const ROUTES = {
  '': renderOverview,
  'budget': renderBudget,
  'expenses': renderExpenses,
  'savings': renderSavings,
  'planner': renderPlanner,
};

const rp = (n) => 'Rp ' + n.toLocaleString('en-US');

function render() {
  const route = location.hash.replace(/^#\/?/, '');
  const view = ROUTES[route] || renderOverview;
  document.getElementById('app').innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.setAttribute('aria-current', a.getAttribute('href') === '#/' + route ? 'page' : 'false');
  });
  drawRouteCharts(route);
  if (route === 'budget') wireBudgetTable();
  if (route === 'expenses') wireTransactions();
  if (route === 'planner') wirePlanner();
  window.scrollTo(0, 0);
}

// The budget table's sort select. The total row stays put in the footer.
function wireBudgetTable() {
  const sort = document.getElementById('budget-sort');
  const body = document.getElementById('budget-rows');
  const all = [...CATEGORIES, SAVINGS_TRANSFER];
  sort.addEventListener('change', () => {
    let list = [...all];
    if (sort.value === 'planned') list.sort((a, b) => b.planned - a.planned);
    if (sort.value === 'actual') list.sort((a, b) => b.actual - a.actual);
    if (sort.value === 'diff') list.sort((a, b) => (b.actual - b.planned) - (a.actual - a.planned));
    body.innerHTML = budgetRows(list);
  });
}

// The transaction list's category filter and search box.
function wireTransactions() {
  const category = document.getElementById('tx-category');
  const search = document.getElementById('tx-search');
  const body = document.getElementById('tx-rows');
  function apply() {
    const q = search.value.trim().toLowerCase();
    const list = TRANSACTIONS.filter((t) =>
      (category.value === 'All categories' || t.category === category.value)
      && (!q || t.what.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)));
    body.innerHTML = txRows(list) || '<tr><td colspan="4">No transaction matches that filter.</td></tr>';
  }
  category.addEventListener('change', apply);
  search.addEventListener('input', apply);
}

// The 50/30/20 planner: type an income, see the split at once.
function wirePlanner() {
  const input = document.getElementById('planner-income');
  const needs = document.getElementById('plan-needs');
  const wants = document.getElementById('plan-wants');
  const savings = document.getElementById('plan-savings');
  const button = document.getElementById('planner-hartono');
  function apply() {
    const income = Math.max(0, Number(input.value) || 0);
    needs.textContent = rp(Math.round(income * 0.5));
    wants.textContent = rp(Math.round(income * 0.3));
    savings.textContent = rp(Math.round(income * 0.2));
  }
  input.addEventListener('input', apply);
  button.addEventListener('click', () => { input.value = TOTAL_INCOME; apply(); });
  apply();
}

window.addEventListener('hashchange', render);
render();
