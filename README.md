# Household Ledger

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/afahru/household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/afahru/household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site that plays offline in a desktop browser. Follow the Hartono family's November 2026 budget across five views: Overview, Budget, Expenses, Savings and Planner. Track monthly income against eight spending categories, see what is saved each month, and plan three savings goals. Built for the [make.fun best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## How to use it

- Overview shows monthly income, spending, what is saved each month and the savings balance.
- Budget breaks the month into eight categories, with a table of planned against actual spending.
- Expenses lists the month's transactions.
- Savings tracks the balance and the three goals.
- Planner lets you set aside money toward a goal and see how the month changes.

Sample figures. The Hartono family budget is an illustrative example, not a real household. All amounts are in Indonesian rupiah (IDR) for November 2026 unless a month is named. This site is an independent budgeting example, not financial advice.

## Run it

Serve the folder with any static server and open `app/index.html`, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/app/index.html

No build step, no network request, no library. All source is under `app/`, with hand-drawn vanilla canvas charts.

## Entry

- Competition: best-household-budget-site-20261126-1457 (Make the best household budget site)
- Program: `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.

Built with Muse. Referral: https://make.fun/r/ff542mb1
