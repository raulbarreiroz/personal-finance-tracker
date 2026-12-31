# Personal Finance Tracker

An open-source, privacy-first personal finance tracker for recording income and expenses, planning future commitments, managing debt and exploring financial scenarios without a database.

## Project status

- **Released:** [v1.0.0](https://github.com/raulbarreiroz/personal-finance-tracker/releases/tag/v1.0.0), 2026-12-31.
- **Live application:** https://raulbarreiroz.github.io/personal-finance-tracker/
- **Contributors and agents:** begin with [START.md](START.md).
- **Current state and limitations:** [project state](docs/engineering/PROJECT-STATE.md) and [technical debt](docs/engineering/TECHNICAL-DEBT.md).

## Implemented scope

All five workflows coexist in one application, sharing a single financial data model and a consistent calculation engine.

| Module | Purpose |
| --- | --- |
| M01 — Expense Tracker | Record actual income and expenses by month, categorize transactions and review history. |
| M02 — Budget Planner | Plan expected income, recurring expenses and future commitments; compare planned and actual amounts. |
| M03 — Debt Manager | Track outstanding balances, scheduled payments and estimated debt-free dates, subject to the terms of each debt. |
| M04 — Financial Simulator | Compare hypothetical changes in income, spending or repayments without altering actual records. |
| M05 — Financial Cockpit | Consolidate the other modules into a dashboard with balances, upcoming obligations and financial forecasts. |

## Cross-cutting capabilities

- Light and dark appearance modes across all modules.
- English and Spanish user interfaces, with a design that can accommodate additional languages later.
- Local file-based persistence using Excel (.xlsx) and CSV; Excel workbooks preserve the complete dataset; CSV exchanges records.
- No database required.
- Local-first, privacy-first data handling: financial records are intended to remain on the user's device, without mandatory accounts or transmission to remote services.
- Open-source distribution under the MIT license.

## Financial behavior

Actual transactions, planned commitments and hypothetical scenarios should remain distinguishable. Forecasts should be recalculated when underlying assumptions change, and financed purchases and their repayments must not be double-counted as cash outflows. Forecasts are estimates, not guarantees.

## Running locally

Install the Node version in `.nvmrc`, then run `npm ci` and `npm run dev`. Run `npm run build`, `npm test`, and `npm run e2e` (after `npx playwright install chromium`) to validate the candidate.

Financial records live in memory until saved to a local Excel workbook. CSV is an exchange format. Files are not encrypted; keep backups and never commit real financial records. Offline reload requires a successful initial load and service worker installation.

## License

[MIT](LICENSE)

## Engineering documentation

See [requirements and decisions](docs/requirements/), [contribution guide](CONTRIBUTING.md), [changelog](CHANGELOG.md) and [release handoff](docs/engineering/handoffs/V1.0.0-HANDOFF.md). Use synthetic data only.
