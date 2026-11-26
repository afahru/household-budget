// One render function per route. Each returns the section's HTML; main.js
// inserts it and draws the canvases it contains.

import {
  INCOME, TOTAL_INCOME, CATEGORIES, SAVINGS_TRANSFER,
  PLANNED_SPENDING, ACTUAL_SPENDING, PLANNED_LEFTOVER, ACTUAL_LEFTOVER,
  SET_ASIDE_NOV, MONTHS, BALANCE_SERIES, SAVED_JAN_NOV, BALANCE_START_2026,
  BALANCE_NOW, GOALS, TRANSACTIONS, RULE_50_30_20, ACTUAL_50_30_20,
} from './data.js';
import { drawBarChart, drawGroupedBarChart, drawLineChart } from './charts.js';

const rp = (n) => 'Rp ' + n.toLocaleString('en-US');

function statCards(items) {
  return '<div class="cards">' + items.map((i) =>
    '<div class="card"><div class="card-label">' + i.label + '</div><div class="card-value">' + i.value + '</div><div class="card-note">' + i.note + '</div></div>').join('') + '</div>';
}

function section(title, body) {
  return '<section><h2>' + title + '</h2>' + body + '</section>';
}

export function renderOverview() {
  const byCategory = [...CATEGORIES].sort((a, b) => b.actual - a.actual);
  return '<h1>The Hartono household budget</h1>'
    + '<p class="lede">One Jakarta family of four, one month of money in and out. Income, spending, savings and the plan, all on one page. Sample figures for November 2026.</p>'
    + statCards([
      { label: 'Monthly income', value: rp(TOTAL_INCOME), note: 'November 2026, 3 sources' },
      { label: 'Spending', value: rp(ACTUAL_SPENDING), note: 'November, 8 categories' },
      { label: 'Set aside', value: rp(SET_ASIDE_NOV), note: 'Rp 3,000,000 transfer + Rp 1,700,000 leftover' },
      { label: 'Savings balance', value: rp(BALANCE_NOW), note: 'Rp 17,500,000 at Jan + Rp 51,600,000 saved Jan-Nov' },
    ])
    + '<div class="charts">'
    + section('Spending by category, November', '<canvas id="chart-spending" class="chart" height="190"></canvas><p class="caption">Actual spending, millions of rupiah. Housing and groceries are more than half of it.</p>')
    + section('Saved each month, Jan-Nov 2026', '<canvas id="chart-saved" class="chart" height="190"></canvas><p class="caption">Millions of rupiah set aside each month. June is the bonus month.</p>')
    + '</div>'
    + '<div class="links">'
    + '<a class="link-card" href="#/budget"><strong>Budget</strong><span>Planned vs actual, every category</span></a>'
    + '<a class="link-card" href="#/expenses"><strong>Expenses</strong><span>Where the money went</span></a>'
    + '<a class="link-card" href="#/savings"><strong>Savings</strong><span>Three goals and the balance</span></a>'
    + '<a class="link-card" href="#/planner"><strong>Planner</strong><span>The 50/30/20 rule for your income</span></a>'
    + '</div>';
}

export function budgetRows(list) {
  return list.map((c) => {
    const diff = c.actual - c.planned;
    const status = diff > 0
      ? '<span class="over">Over by ' + rp(diff) + '</span>'
      : diff < 0
        ? '<span class="under">Under by ' + rp(-diff) + '</span>'
        : 'On plan';
    return '<tr><td>' + c.name + '<br><span class="caption">' + c.note + '</span></td><td class="num">' + rp(c.planned) + '</td><td class="num">' + rp(c.actual) + '</td><td class="num">' + (diff > 0 ? '+' : '') + rp(diff) + '</td><td>' + status + '</td></tr>';
  }).join('');
}

export function renderBudget() {
  const all = [...CATEGORIES, SAVINGS_TRANSFER];
  const incomeRows = INCOME.map((i) => '<tr><td>' + i.source + '</td><td class="num">' + rp(i.amount) + '</td></tr>').join('');
  return '<h1>November budget</h1>'
    + '<p class="lede">Planned ' + rp(PLANNED_SPENDING + SAVINGS_TRANSFER.planned) + ' against actual ' + rp(ACTUAL_SPENDING + SAVINGS_TRANSFER.actual) + '. Spending ran ' + rp(200000) + ' over plan, so the leftover is ' + rp(ACTUAL_LEFTOVER) + ' instead of ' + rp(PLANNED_LEFTOVER) + '.</p>'
    + section('Planned vs actual by category', '<canvas id="chart-planned" class="chart tall" height="320"></canvas><p class="caption">Millions of rupiah. Groceries and eating out are the two overruns; housing, transport, health and clothing came in under.</p>')
    + section('Planned vs actual, every category',
      '<div class="controls"><label>Sort <select id="budget-sort"><option value="list">As listed</option><option value="planned">Largest planned first</option><option value="actual">Largest actual first</option><option value="diff">Largest overrun first</option></select></label></div>'
      + '<table><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Actual</th><th class="num">Difference</th><th>Status</th></tr></thead>'
      + '<tbody id="budget-rows">' + budgetRows(all) + '</tbody>'
      + '<tfoot><tr><td>Total</td><td class="num">' + rp(PLANNED_SPENDING + SAVINGS_TRANSFER.planned) + '</td><td class="num">' + rp(ACTUAL_SPENDING + SAVINGS_TRANSFER.actual) + '</td><td class="num">+' + rp(200000) + '</td><td><span class="over">Over by Rp 200,000</span></td></tr></tfoot></table>'
      + '<p class="caption">Income ' + rp(TOTAL_INCOME) + ' minus the actual total leaves ' + rp(ACTUAL_LEFTOVER) + ' unspent.</p>')
    + section('Where the income comes from',
      '<table><thead><tr><th>Source</th><th class="num">Per month</th></tr></thead><tbody>' + incomeRows + '</tbody>'
      + '<tfoot><tr><td>Total income</td><td class="num">' + rp(TOTAL_INCOME) + '</td></tr></tfoot></table>'
      + '<p class="caption">Andi works full time, Sari part time, and the weekend catering brings in the rest.</p>');
}

export function txRows(list) {
  return list.map((t) =>
    '<tr><td>' + t.date + '</td><td>' + t.category + '</td><td>' + t.what + '</td><td class="num">' + rp(t.amount) + '</td></tr>').join('');
}

export function renderExpenses() {
  const byCategory = [...CATEGORIES].sort((a, b) => b.actual - a.actual);
  const options = ['All categories', ...CATEGORIES.map((c) => c.name)]
    .map((c) => '<option value="' + c + '">' + c + '</option>').join('');
  return '<h1>Expenses</h1>'
    + '<p class="lede">' + rp(ACTUAL_SPENDING) + ' went out in November across 8 categories. Housing and groceries alone are ' + rp(7670000) + ', more than half of it.</p>'
    + section('Spending by category, November', '<canvas id="chart-spending" class="chart" height="240"></canvas><p class="caption">Actual spending, millions of rupiah, largest first.</p>')
    + section('Latest transactions in November',
      '<div class="controls"><label>Category <select id="tx-category">' + options + '</select></label>'
      + '<label>Search <input id="tx-search" type="search" placeholder="Type part of an item"></label></div>'
      + '<table><thead><tr><th>Date</th><th>Category</th><th>What</th><th class="num">Amount</th></tr></thead>'
      + '<tbody id="tx-rows">' + txRows(TRANSACTIONS) + '</tbody></table>'
      + '<p class="caption">The latest transactions, newest first. This is a subset, not the whole month.</p>');
}

export function renderSavings() {
  const goals = GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return '<div class="goal"><h3>' + g.name + '</h3><p>' + g.detail + '</p>'
      + '<div class="bar-track"><div class="bar-fill' + (pct >= 100 ? ' done' : '') + '" style="width:' + pct + '%"></div></div>'
      + '<div class="amounts">' + rp(g.saved) + ' of ' + rp(g.target) + ' (' + pct + '%). ' + g.note + '.</div></div>';
  }).join('');
  const rows = MONTHS.map((m) =>
    '<tr><td>' + m.month + '</td><td class="num">' + rp(m.income) + '</td><td class="num">' + rp(m.spending) + '</td><td class="num">' + rp(m.saved) + '</td></tr>').join('');
  return '<h1>Savings goals</h1>'
    + '<p class="lede">' + rp(BALANCE_NOW) + ' set aside: ' + rp(BALANCE_START_2026) + ' at the start of 2026 plus ' + rp(SAVED_JAN_NOV) + ' saved January to November.</p>'
    + section('Three goals', goals)
    + section('Savings balance through 2026', '<canvas id="chart-balance" class="chart" height="240"></canvas><p class="caption">Balance at the end of each month, millions of rupiah. The emergency fund was reached in October.</p>')
    + section('Saved each month',
      '<table><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th></tr></thead><tbody>' + rows + '</tbody>'
      + '<tfoot><tr><td>Jan-Nov total</td><td class="num">' + rp(MONTHS.reduce((a, m) => a + m.income, 0)) + '</td><td class="num">' + rp(MONTHS.reduce((a, m) => a + m.spending, 0)) + '</td><td class="num">' + rp(SAVED_JAN_NOV) + '</td></tr></tfoot></table>'
      + '<p class="caption">Saved is income minus spending. June income is higher because of the mid-year bonus.</p>');
}

export function renderPlanner() {
  return '<h1>Budget planner</h1>'
    + '<p class="lede">The 50/30/20 rule: 50% of take-home pay for needs, 30% for wants, 20% for savings. Type your monthly income and see the split.</p>'
    + section('Your 50/30/20 split',
      '<div class="controls"><label>Monthly income (IDR) <input id="planner-income" type="number" min="0" step="100000" value="' + TOTAL_INCOME + '"></label>'
      + '<button id="planner-hartono" type="button">Use the Hartono income</button></div>'
      + '<div class="planner-result">'
      + '<div class="planner-box"><div class="card-label">Needs, 50%</div><div class="card-value" id="plan-needs"></div><div class="card-note">Rent, food, transport, school, health</div></div>'
      + '<div class="planner-box"><div class="card-label">Wants, 30%</div><div class="card-value" id="plan-wants"></div><div class="card-note">Eating out, fun, clothes, holidays</div></div>'
      + '<div class="planner-box"><div class="card-label">Savings, 20%</div><div class="card-value" id="plan-savings"></div><div class="card-note">Emergency fund, goals, investing</div></div>'
      + '</div>'
      + '<p class="caption">A guide, not advice. Adjust the split to your own rent and family size.</p>')
    + section('How the Hartonos compare',
      '<table><thead><tr><th></th><th class="num">50/30/20 target</th><th class="num">Hartono actual</th><th>Note</th></tr></thead><tbody>'
      + '<tr><td>Needs</td><td class="num">' + rp(RULE_50_30_20.needs) + '</td><td class="num">' + rp(ACTUAL_50_30_20.needs) + '</td><td>62% of income, rent in Jakarta runs high</td></tr>'
      + '<tr><td>Wants</td><td class="num">' + rp(RULE_50_30_20.wants) + '</td><td class="num">' + rp(ACTUAL_50_30_20.wants) + '</td><td>12% of income, they keep fun spending low</td></tr>'
      + '<tr><td>Savings</td><td class="num">' + rp(RULE_50_30_20.savings) + '</td><td class="num">' + rp(ACTUAL_50_30_20.savings) + '</td><td>25% of income, above the 20% rule</td></tr>'
      + '</tbody></table>'
      + '<p class="caption">Needs are housing, groceries, transport, school and health (' + rp(ACTUAL_50_30_20.needs) + '). Wants are eating out, clothing and other (' + rp(ACTUAL_50_30_20.wants) + '). Savings are the transfer plus the leftover (' + rp(ACTUAL_50_30_20.savings) + ').</p>');
}

// Draw every canvas the current route rendered.
export function drawRouteCharts(route) {
  const byId = (id) => document.getElementById(id);
  const byCategory = [...CATEGORIES].sort((a, b) => b.actual - a.actual);
  const spend = byId('chart-spending');
  const saved = byId('chart-saved');
  const planned = byId('chart-planned');
  const balance = byId('chart-balance');
  if (spend) drawBarChart(spend, byCategory.map((c) => ({ label: c.name, value: c.actual / 1000000 })), 'M');
  if (saved) drawLineChart(saved, MONTHS.map((m) => ({ month: m.month, value: m.saved / 1000000 })), 'M');
  if (planned) {
    drawGroupedBarChart(planned, [...CATEGORIES, SAVINGS_TRANSFER].map((c) => ({
      label: c.name, planned: c.planned / 1000000, actual: c.actual / 1000000,
    })));
  }
  if (balance) drawLineChart(balance, BALANCE_SERIES, 'M');
}
