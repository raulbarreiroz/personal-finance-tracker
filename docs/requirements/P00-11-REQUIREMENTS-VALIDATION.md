# P00.11 — Requirements Validation

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Review and decision register

Owner approval is pending. No implementation tests have been executed. Decisions below are not approvals.

| ID | Open decision | Candidate recommendation | Impact |
| --- | --- | --- | --- |
| D01 | Single cash pool or multiple accounts/transfers? | Single pool initially; multiple accounts conditional. | FR-EXP-009, BR-05/06; cockpit balances |
| D02 | Base currency and rounding? | Single currency per dataset, minor units, half-even rounding with explicit final adjustment. | BR-20, NFR-04; mixed currency handling |
| D03 | Supported debt terms and allocation? | Explicit zero/fixed monthly or supplied schedule; unknown terms incomplete. | BR-11–14; payoff correctness |
| D04 | Planning cadence, matching, partial settlement? | Monthly recurrence plus one-off; stable occurrence ID; explicit residual/settled status. | BR-08/09; forecast duplication |
| D05 | Forecast horizon and deficit semantics? | User-selected months, show negative cash; contract dues remain scheduled and conditional. | FR-SIM-007; BR-10/14 |
| D06 | XLSX vs CSV canonical format and save behavior? | XLSX complete dataset, CSV tables; explicit save, staging and recovery. | FR-DAT-*; BR-17/18 |
| D07 | Scenario snapshot/rebase behavior? | Immutable reference with explicit rebase; never post real data. | BR-15/16 |
| D08 | Platform, offline support, performance and accessibility? | Agree supported browsers/devices, 10k records/60 months/2s candidate plus accessible keyboard/contrast. | NFR-08–10, NFR-14/15 |
| D09 | Privacy and local protection boundaries? | No financial network egress; plain files unless encryption explicitly designed; warn user about file custody. | NFR-01/06/07/12 |
| D10 | Actual correction/deletion, categories and opening cash UX? | Explicit confirmation, dependency resolution, dated opening stock and unknown state when absent. | FR-EXP-*; BR-02/04/05 |
| D11 | Default language/theme and locale format? | System preference where available, English fallback, explicit overrides. | FR-UI-*; BR-19 |

## Risks

Incorrect cash/debt counting (high): reconciliation fixtures X01/X02. Unsupported contractual terms (high): incomplete forecast, D03. File loss or malformed imports (high): transactional staging, recoverability, D06. Financial data exposure (high): local-only processing and synthetic repo data. Scope creep (medium): conditional features and explicit out-of-scope. Ambiguous locale/currency (medium): D02/D11 and locale-independent data.

## Review gates (not completed)

- [ ] Owner resolves or explicitly defers D01–D11 with scope impact recorded.
- [ ] Review each candidate FR, NFR and BR with acceptance fixture, including failure cases.
- [ ] Verify objective, use-case, rule and acceptance trace coverage and cross-module consistency.
- [ ] Confirm logical information requirements and scope exclusions.
- [ ] Record reviewer, date, accepted commit, accepted/rejected IDs and disposition of unresolved issues.
- [ ] Owner explicitly authorizes PR readiness and merge.
- [ ] Owner separately authorizes closing P00 and starting P01.

No approval, merge, tag, release or phase transition is implied by this package. The README on main remains unchanged.
