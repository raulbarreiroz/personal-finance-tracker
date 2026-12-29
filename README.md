# Personal Finance Tracker

An open-source, privacy-first personal finance tracker for recording income and expenses, planning future commitments, managing debt and exploring financial scenarios without a database.

## Project status

- **Stage:** Pre-P00 — conceptual scope only.
- **Conceptual prototype:** v0.2 (not a software release).
- **Implementation:** Not started. P00 — Requirements Engineering has not begun.

## Confirmed conceptual scope

All five workflows are intended to coexist in one application, sharing a single financial data model and a consistent calculation engine.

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
- Local file-based persistence using Excel (.xlsx) and CSV; the exact file schema and workflows will be defined later.
- No database required.
- Local-first, privacy-first data handling: financial records are intended to remain on the user's device, without mandatory accounts or transmission to remote services.
- Open-source distribution under the MIT license.

## Conceptual financial behavior

Actual transactions, planned commitments and hypothetical scenarios should remain distinguishable. Forecasts should be recalculated when underlying assumptions change, and financed purchases and their repayments must not be double-counted as cash outflows. Forecasts are estimates, not guarantees.

## Repository boundaries

This repository currently contains documentation and initial repository configuration only. It does not contain an implementation, personal financial records, credentials or private workbooks. Do not commit actual financial data or secrets. Use synthetic examples if examples are added later.

The architecture, detailed requirements, file formats, calculation rules, acceptance criteria and implementation roadmap are intentionally deferred to subsequent engineering phases. No technical stack has been finalized.

## Next phase

P00 — Requirements Engineering (pending; not started).

## License

[MIT](LICENSE)

## Development candidate

P00 decisions are recorded under [docs/requirements](docs/requirements/P00-12-DECISION-RECORD.md). The next engineering candidate is documented in [docs/engineering/P01-P08-CANDIDATE.md](docs/engineering/P01-P08-CANDIDATE.md). This is not a v1.0.0 release. With Node 26.15.1 installed, run `npm ci`, `npm run dev`, `npm run build`, and `npm test`. Use synthetic data only.
