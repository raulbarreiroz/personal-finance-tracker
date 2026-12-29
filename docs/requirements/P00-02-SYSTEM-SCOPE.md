# P00.02 — System Scope

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Confirmed scope (C)

- C01: M01 Expense Tracker — actual monthly income and expenses, categories and history.
- C02: M02 Budget Planner — expected income, recurring expenses, commitments and planned/actual comparisons.
- C03: M03 Debt Manager — balances, payments and conditional payoff estimates.
- C04: M04 Financial Simulator — isolated hypothetical changes.
- C05: M05 Financial Cockpit — integrated indicators, forecasts and upcoming obligations.
- C06: Light and dark themes, and C07: English and Spanish throughout.
- C08: Local XLSX and CSV persistence; C09: no database; C10: local-first privacy and no mandatory accounts or remote processing.
- C11: Public MIT project; synthetic examples only. Shared model and calculation behavior across modules.
- C12: Actual, planned and hypothetical data separate; forecasts recomputed; no duplicate cash outflows.

## Candidate V1 boundary

A single user controls a local dataset and manually records events. Candidate scope includes dated opening cash, category editing, recurring schedules, planned/actual matching, explicit debt terms, import validation, scenario comparison, safe save and locale/theme persistence. Single base currency, monthly granularity and explicit supported debt models are proposed, not confirmed product restrictions. Multiple accounts/transfers are conditional (D01).

## Out of scope unless separately approved

Bank integrations, automated payments, logins, sync, collaborative editing, crypto/investment valuation, live FX, tax statements, formal net-worth asset registry, automatic account aggregation, AI recommendations and cloud databases. No technical stack, persistence schema, deployment target or library selection is approved here.

## Boundary interfaces

User inputs local values and files; outputs are local records, exports, forecasts and reports. File chooser and supported spreadsheet application are external interfaces; no financial service is a runtime actor. See P00.07 for logical information only.
