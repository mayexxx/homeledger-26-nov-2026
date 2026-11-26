[![make.fun competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mayexxx/homeledger-26-nov-2026/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mayexxx/homeledger-26-nov-2026/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger

HomeLedger is a private, offline household budget dashboard with a searchable ledger, monthly category budgets, and account balances. Open `app/index.html` in a browser to explore the sample June–November 2026 finances and add transactions.

## Run it locally

From the repository root, run `python3 -m http.server 8080 --directory app` and open http://localhost:8080. The hash routes are `#/`, `#/transactions`, `#/budget`, `#/accounts`, `#/add`, and `#/category/<id>`.

The numbers come from a sample household ledger covering June–November 2026 with 55 transactions. Each account balance is its opening balance plus income and minus expenses, and each budget comparison is calculated from the monthly budgets. The screenshots are headless Chrome renders of the running site.
