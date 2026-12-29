# P00.07 — Data Requirements

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Logical data requirements (candidate, not physical schema)

| Entity | Minimum information | Integrity / relation |
| --- | --- | --- |
| Dataset | Stable ID, schema version, base currency, reference date | Owns all financial entities; version understood before loading. |
| Opening cash | ID, as-of date, amount, optional account ID | One applicable balance per scope/reference date; not a transaction. |
| Category | ID, name, direction/status | Referenced by transactions and budget allocations; deletion must resolve references. |
| Actual transaction | ID, local date, direction/type, amount, category ID, optional note, links | Unique; nonnegative magnitude; explicit cash impact; debt payment link where applicable. |
| Budget allocation | ID, month, category ID, amount | Unique month/category for baseline plan; no cash movement by itself. |
| Planned commitment | ID, direction, amount, due date, category, status, recurrence/debt link | Stable occurrence ID; actual match and residual tracked. |
| Recurrence | ID, cadence, start, optional end, template commitment | Bound expansion; occurrence identity stable through matching. |
| Debt | ID, label, principal as of date, rate/rate status, method, payment terms | No credit card numbers or real account identifiers required; unknown terms represented explicitly. |
| Debt payment | ID, debt ID, actual cash event ID, date, principal, interest, fees | Link one cash movement; sum components; no orphan links. |
| Scenario | ID, name, reference snapshot/date, dated overrides, horizon | No actual mutation; reference identifiable. |
| Forecast result | Reference/horizon, assumption set, monthly cash/debt results, warnings | Derived, not canonical actual record; reproducible. |
| Preferences | Locale, theme | Nonfinancial; separately stored when feasible. |

## Import/export and lifecycle

Candidate XLSX workbook round-trips the complete dataset; CSV exchanges normalized tables, potentially a named collection of files with manifest rather than a lossy single table. Exact column names, encoding, delimiters, dates, optional fields, version migration and CSV full-dataset packaging are deferred. Preserve currency/ID/date semantics, quoted text and decimal precision across supported exports. Imported data remains staged until validation; report duplicate IDs, unresolved links, malformed values and unsupported versions. Reject mixed-currency aggregation until a conversion policy is approved. No password, secret, bank credential or full payment-card number is required. Validate permissions, unsaved state, recovery and data retention in design; do not imply encrypted local files.
