# Release candidate acceptance ledger

Baseline: CONSOLIDATED-05 owner validation: 32 unit tests, 4 Chromium E2E, zero audit findings. RC1 owner validation (2026-12-29): 33 unit tests, 5 Chromium E2E, zero audit findings, forecast 268 ms. Evidence references below indicate coverage, not acceptance certification. No release authorization is implied.

RC3 owner validation (2026-12-30, source commit 89df00b): 34 unit tests, 7 Chromium E2E, zero audit findings, forecast 219 ms on local Node 22.23.2. Pinned-runtime CI remains pending. Individual review distinguishes partial evidence from exact fixture acceptance.

| Acceptance | Evidence reference | Status |
|---|---|---|
| AC-FR-EXP-001 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-EXP-002 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-EXP-003 | acceptance-ui-hardening.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-EXP-004 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-EXP-005 | acceptance-ui-hardening.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-EXP-006 | acceptance-ui-hardening.spec.ts | Reviewed: cancel preserves row; confirm removes row; CI passed |
| AC-FR-EXP-007 | acceptance-ui-hardening.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-EXP-008 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-EXP-009 | No individually verified evidence recorded | Deferred by D01 |
| AC-FR-BUD-001 | acceptance-ui-hardening.spec.ts | Reviewed: January allocation 100, February unaffected; CI passed |
| AC-FR-BUD-002 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-003 | acceptance-ui-hardening.spec.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-004 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-005 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-006 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-007 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-BUD-008 | acceptance-expense-budget.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DEB-001 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DEB-002 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 90, interest 15, fees 5, cash 110 |
| AC-FR-DEB-003 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DEB-004 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DEB-005 | domain.test.ts; contractual-cash.test.ts | Local RC3 pass: unknown rate yields unknown payoff and retains contractual cash |
| AC-FR-DEB-006 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 600 less 90 equals 510 |
| AC-FR-DEB-007 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DEB-008 | acceptance-hardening-02.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-DEB-009 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-SIM-001 | acceptance-final-gate.spec.ts | RC4 local pass: named snapshot; exact fixture review pending |
| AC-FR-SIM-002 | scenario-recurring.test.ts | Local RC3 pass: bounded recurring income adds 200, baseline unchanged |
| AC-FR-SIM-003 | domain.test.ts; scenario-recurring.test.ts | RC4 local pass: overlay isolation and snapshot deletion; acceptance-final-gate.spec.ts |
| AC-FR-SIM-004 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-SIM-005 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-SIM-006 | acceptance-closure.test.ts | Exact fixture authored; local regression passed at 9270062 |
| AC-FR-SIM-007 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-SIM-008 | acceptance-closure.spec.ts | Assumptions UI implemented; local regression passed at 9270062 |
| AC-FR-COC-001 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-COC-002 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-COC-003 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-COC-004 | acceptance-hardening-02.spec.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-COC-005 | acceptance-hardening-02.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-COC-006 | acceptance-debt-simulator-cockpit.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DAT-001 | acceptance-persistence-security.test.ts | Reviewed: valid workbook round trip preserves complete fixture; CI passed |
| AC-FR-DAT-002 | acceptance-persistence-security.test.ts | Reviewed: workbook save/reopen deep equality; CI passed |
| AC-FR-DAT-003 | acceptance-persistence-security.test.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-DAT-004 | acceptance-persistence-security.test.ts | Reviewed: quoted comma and decimal round trip; CI passed |
| AC-FR-DAT-005 | acceptance-closure.spec.ts | Combined diagnostics and preservation test authored; local regression passed at 9270062 |
| AC-FR-DAT-006 | acceptance-persistence-security.test.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-DAT-007 | replacement.spec.ts | Local RC3 pass: save/discard/cancel replacement |
| AC-FR-DAT-008 | acceptance-persistence-security.test.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-DAT-009 | acceptance-persistence-security.test.ts | Reviewed: linked debt and entry identities preserved; CI passed |
| AC-FR-UI-001 | acceptance-ui-hardening.spec.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-FR-UI-002 | acceptance-ui-hardening.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-FR-UI-003 | acceptance-final-gate.spec.ts | RC4 local pass: locale change preserves actuals; stable identity review pending |
| AC-FR-UI-004 | acceptance-final-gate.spec.ts; smoke.spec.ts | RC4 local pass: cross-module actuals; exact fixture review pending |
| AC-FR-UI-005 | acceptance-transversal.spec.ts | RC4 fixture reviewed and passed; latest local regression passed at 9270062 |
| AC-NFR-01 | acceptance-transversal.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-NFR-02 | package.json; CI workflow; acceptance-transversal.spec.ts | Direct dependencies and local-only architecture inspected; clean runtime local regression passed at 9270062 |
| AC-NFR-03 | acceptance-final-gate.spec.ts | RC4 local pass: fresh application requires no credentials |
| AC-NFR-04 | acceptance-persistence-security.test.ts | Reviewed: exact minor-unit decimal addition; repeat-operation coverage remains partial |
| AC-NFR-05 | consolidated.test.ts | Local RC3 pass: repeated fixed fixture deep equality |
| AC-NFR-06 | acceptance-closure.spec.ts | Prior workbook recovery test authored; local regression passed at 9270062 |
| AC-NFR-07 | acceptance-persistence-security.test.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-NFR-08 | acceptance-transversal.spec.ts | RC4 local test passed; exact acceptance scope review pending |
| AC-NFR-09 | acceptance-transversal.spec.ts | Partial keyboard navigation pass; all seven use cases not certified |
| AC-NFR-10 | acceptance-hardening-02.spec.ts | Core palette contrast passed; component-wide coverage pending |
| AC-NFR-11 | acceptance-closure.spec.ts | Date field and duplicate row diagnostics authored; filename and complete field diagnostics pending |
| AC-NFR-12 | PR content inspection at 5ceb2a0 | 48 changed paths scanned for selected private-key/token patterns; no matches; full history and release audit pending |
| AC-NFR-13 | LICENSE; acceptance-final-gate.spec.ts | Repository MIT notice inspected; RC4 distribution passed; latest local regression passed at 9270062 |
| AC-NFR-14 | consolidated.test.ts | Partial: 10k/60 months 103 ms locally; pinned runtime and platform acceptance pending |
| AC-NFR-15 | src/main.tsx | Explicit bilingual deficit label implemented; paid/planned semantics and regression pending |

RC4 owner validation (2026-12-30, exact source ea132a8571bb318b4b1726e3d634545bb0bffbfb): 52/52 unit, 17/17 Chromium E2E, 9/9 gates, zero npm audit findings, 103 ms forecast (10k records/60 months). Evidence: PFT-RC4-FINAL-GATE-20261230T185340Z.log, owner supplied privately. Node 22.23.2 / npm 12.0.2; required Node 26.15.1 remains unverified. Build succeeded with lazy ExcelJS size warning and install engine/deprecation warnings. No raw owner log published. Upcoming commitments now sorted by due date and stable key. Remaining open/partial criteria require targeted UI, contrast, write failure, diagnostics, privacy and distribution checks. No release claim.

Release gate: resolve open criteria, validate exact commit using pinned CI runtime, review public files for secrets, verify Pages deployment, then tag and publish.

Closure candidate 5ceb2a0: 53 unit and 20 E2E authored; CI run 52829137944 queued, no result. Prior RC4 evidence is not a pass for this candidate. Security scan limited to selected regex signatures in 48 listed changed paths; no comprehensive secret scanner or history audit executed.

## Closure validation
Exact tested source: 9270062d13a7be2ff4ea9568375068fa65b5888b. Two independent owner runs on Node 22.23.2 passed build, 53 unit tests, 20 Chromium E2E, npm audit, service worker syntax and distribution LICENSE. Forecast 146 ms and 152 ms. Confirmed private evidence PFT-CLOSURE-20261230T203204Z.log; earlier run filename not independently verified. CI 52832759748 queued at last inspection. Pinned Node 26.15.1 and remaining acceptance scope are not certified. This documentation-only update does not change application or tests.

## RC4 official CI and targeted review — 2026-12-31
Run 52834680638 at 1f430a909efab858e28390484e807d14c9225119 completed successfully: setup-node, install, build, unit, audit and Chromium E2E steps passed. Exact version log not independently inspected. Reviewed UI and persistence test sources at this SHA. Remaining partial criteria are not waived: category-only correction, exact amount correction, direction-specific category, two-record CSV export, aggregate payoff, complete localization, keyboard-only use cases, component contrast, offline editing, full diagnostics, secret history and paid/planned semantics. No release certification yet.
