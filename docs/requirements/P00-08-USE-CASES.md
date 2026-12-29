# P00.08 — Use Cases

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Use cases

Primary actor A01 for all. A05 participates in UC-06.

### UC-01 — Record and reconcile actuals

- Preconditions: A01 has an open dataset.
- Main flow: Select month; record income/expense; assign category; correct or remove if needed; review totals.
- Alternative / failure: Invalid amounts/dates are rejected; linked deletion requires resolution.
- Postconditions: Actual totals and opening/closing cash reconcile; future and scenario records unchanged.

### UC-02 — Plan a future month

- Preconditions: A01 has a dataset and selected month.
- Main flow: Create budget allocation; enter planned income/expense; add recurrence; match actual when paid; review variance and deficit.
- Alternative / failure: Cancel occurrence; unknown opening cash marked unknown; invalid date rejected.
- Postconditions: Actuals remain distinct; matched commitments do not duplicate cash.

### UC-03 — Manage debt

- Preconditions: A01 has balance as-of and known/unknown terms.
- Main flow: Create debt; set scheduled payment; link financed purchase if applicable; post itemized payment; view balances and payoff.
- Alternative / failure: Unknown terms, insufficient cash or non-amortizing debt produce explicit limitations.
- Postconditions: Cash and principal reconcile; estimated date conditional.

### UC-04 — Compare hypothetical scenario

- Preconditions: Baseline reference and horizon selected.
- Main flow: Create scenario; change dated income/expense or extra principal; compare with baseline; inspect assumptions; discard.
- Alternative / failure: Unsupported debt model flags incomplete; invalid override rejected; snapshot change requires explicit handling.
- Postconditions: Actual data unchanged; baseline and alternative distinguishable.

### UC-05 — Review cockpit

- Preconditions: Dataset open.
- Main flow: Select month; review actual totals, debt, upcoming items and projected cash; change a record in another module; return.
- Alternative / failure: Empty or unknown data shown explicitly; negative cash labeled deficit.
- Postconditions: Indicators agree with source data and assumptions.

### UC-06 — Manage local files

- Preconditions: User has local file access.
- Main flow: Create or open dataset; stage import; validate; save XLSX; export/import CSV; reopen and verify.
- Alternative / failure: Invalid version, bad rows, duplicate IDs, failed writes or unsaved changes trigger safe handling.
- Postconditions: No financial upload, no DB or mandatory account; supported records recoverable.

### UC-07 — Change presentation

- Preconditions: Dataset open.
- Main flow: Navigate all modules; switch Spanish/English; switch dark/light; restart if supported.
- Alternative / failure: Missing translation or storage limitation reported without corrupting records.
- Postconditions: Navigation and preferences work; values and identity unchanged.
