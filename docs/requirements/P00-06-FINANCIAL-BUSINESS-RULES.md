# P00.06 — Financial Business Rules

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Financial rules

Formula and allocation details below are proposed unless explicitly marked confirmed. They are modeling choices, not advice. Amounts use illustrative currency units.

| ID | Authority | Rule |
| --- | --- | --- |
| BR-01 | Confirmed | Actual, planned and hypothetical states are distinct. A future planned item does not become actual merely because its due date passes. |
| BR-02 | Proposed | Amounts are positive magnitudes with explicit type/direction; zero is allowed only for opening balances or explicit zero commitments. Dates and categories are validated; corrections preserve meaning. |
| BR-03 | Proposed | Group by local calendar date and month, not by UTC timestamp. Period start inclusive and next month start exclusive. |
| BR-04 | Proposed | Corrections or confirmed removal update derived views and links; linked payment/actual records cannot be orphaned. Reject or explicitly resolve dependencies. |
| BR-05 | Proposed | Closing cash = opening cash + cash inflows - cash outflows. Opening cash is a dated stock, not income. Without an opening balance, report net flow and mark absolute cash unknown. Negative cash is not clamped. |
| BR-06 | Confirmed principle; proposed detail | Count each cash event once. A financed purchase creates liability, not a second cash outflow; down payment is cash once. Internal transfers (if supported) net to zero. Debt principal payments reduce liabilities and cash, not ordinary consumption. |
| BR-07 | Proposed | Budget remaining = budget - matched actual expenses in same period/category; planned commitments and budget ceilings are different concepts; do not sum both as forecast cash outflows. |
| BR-08 | Proposed | Recurrences expand only within start/end and horizon, with unique occurrence IDs; proposed month-end rule clamps to last day. Cancellation skips one occurrence without deleting history. |
| BR-09 | Proposed | A posted actual linked to a planned occurrence replaces that occurrence in the forecast. For partial payments maintain only unpaid residual; overpayment is not a negative scheduled obligation. |
| BR-10 | Proposed | Forecast starts from a dated actual state. For current partial month use actual-to-date plus remaining planned events, never full month plus actual. Negative closing cash flags a funding gap, not an actual overdraft or assumed payment. |
| BR-11 | Proposed | Principal balance = opening principal + new principal + capitalized charges explicitly allowed by terms - principal repaid. Interest/fees not capitalized are separate payable amounts. Respect reference date, avoid counting historical balances twice. |
| BR-12 | Proposed | Payment total = principal + interest + fees; cash decreases once. Principal allocation must not exceed outstanding principal; excess is rejected or explicitly reallocated/refunded. No silent overpayment or negative principal. |
| BR-13 | Confirmed estimate; proposed detail | Known zero-interest debt uses explicit zero rate. Candidate supported fixed-rate monthly model uses monthly periodic rate = nominal annual rate/12, interest on opening principal, documented rounding and explicit payment allocation. Unknown terms, other compounding, variable rates, penalties or early-pay fees are not assumed zero; display incomplete/unsupported or supplied external schedule. |
| BR-14 | Proposed | Debt-free date is conditional on modeled payments clearing principal and modeled outstanding charges. If payment is insufficient, balance grows, funding gap exists, terms are unknown or horizon ends first, identify the condition; do not present an unconditional payoff date. Contractual payments remain scheduled even when cash is deficient. |
| BR-15 | Confirmed | Scenarios are isolated overlays on a selected reference snapshot; creating, editing or deleting them must not post actual transactions. Candidate behavior: explicit rebase when underlying state changes. |
| BR-16 | Confirmed principle; proposed detail | Recompute dependent baseline outputs after valid changes; scenario outputs use identified reference snapshot plus overrides. Disclose horizon, reference date, assumptions and uncertainty; distinguish actual versus forecast. |
| BR-17 | Confirmed principle; proposed detail | Local XLSX/CSV, no database or required account. Validate before replacement; failed save/import retains old dataset; never publish personal data. XLSX full round-trip and CSV table exchange are proposed, exact schema deferred. |
| BR-18 | Proposed | Stable IDs, unique references, supported schema version, valid dates, currency and amounts. Reject invalid or ambiguous input before mutation; formula-like user text remains literal. No silent duplicates or coercion. |
| BR-19 | Confirmed principle; proposed detail | Both languages and themes are presentation preferences; changing them never changes underlying financial records or calculation semantics. |
| BR-20 | Proposed | Single base currency per dataset initially; reject mixed-currency totals without explicit conversion. Use decimal arithmetic and currency minor units; candidate rounding half-even at posted event boundaries, with explicit final installment adjustment. |

## Worked reconciliation

Synthetic example: opening cash 1000.00, income 500.00, ordinary expense 150.00, a financed 600.00 purchase with zero down payment and an actual payment of 110.00 allocated 90.00 principal, 15.00 interest, 5.00 fees. Closing cash = 1240.00; remaining principal = 510.00 (assuming no other balance movements). Financed purchase contributes no initial cash movement. Cash outflows are 260.00, not 860.00; interest and fees are not additional cash outflows beyond the 110.00 payment. A 200.00 scheduled future payment remains separate from posted actuals.
