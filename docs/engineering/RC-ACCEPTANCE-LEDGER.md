# Release candidate acceptance ledger

Baseline: CONSOLIDATED-05 owner validation: 32 unit tests, 4 Chromium E2E, zero audit findings. RC1 owner validation (2026-12-29): 33 unit tests, 5 Chromium E2E, zero audit findings, forecast 268 ms. Evidence references below indicate coverage, not acceptance certification. No release authorization is implied.

RC3 owner validation (2026-12-30, source commit 89df00b): 34 unit tests, 7 Chromium E2E, zero audit findings, forecast 219 ms on local Node 22.23.2. Pinned-runtime CI remains pending. Individual review distinguishes partial evidence from exact fixture acceptance.

| Acceptance | Evidence reference | Status |
|---|---|---|
| AC-FR-EXP-001 | smoke.spec.ts; persistence.spec.ts | Partial: income creation observed; exact January fixture not tested |
| AC-FR-EXP-002 | No individually verified evidence recorded | Open |
| AC-FR-EXP-003 | No individually verified evidence recorded | Open |
| AC-FR-EXP-004 | No individually verified evidence recorded | Open |
| AC-FR-EXP-005 | No individually verified evidence recorded | Open |
| AC-FR-EXP-006 | No individually verified evidence recorded | Open |
| AC-FR-EXP-007 | smoke.spec.ts; persistence.spec.ts | Partial: custom income category created and selected |
| AC-FR-EXP-008 | domain.test.ts | Partial evidence; review fixture |
| AC-FR-EXP-009 | No individually verified evidence recorded | Deferred by D01 |
| AC-FR-BUD-001 | No individually verified evidence recorded | Open |
| AC-FR-BUD-002 | No individually verified evidence recorded | Open |
| AC-FR-BUD-003 | No individually verified evidence recorded | Open |
| AC-FR-BUD-004 | No individually verified evidence recorded | Open |
| AC-FR-BUD-005 | domain.test.ts | Partial evidence; review fixture |
| AC-FR-BUD-006 | No individually verified evidence recorded | Open |
| AC-FR-BUD-007 | domain.test.ts; explicit-amortization.test.ts | Partial: matched residual tested with different amounts |
| AC-FR-BUD-008 | domain.test.ts | Partial: negative opening flags deficit; exact negative net fixture missing |
| AC-FR-DEB-001 | No individually verified evidence recorded | Open |
| AC-FR-DEB-002 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 90, interest 15, fees 5, cash 110 |
| AC-FR-DEB-003 | No individually verified evidence recorded | Open |
| AC-FR-DEB-004 | No individually verified evidence recorded | Open |
| AC-FR-DEB-005 | domain.test.ts; contractual-cash.test.ts | Local RC3 pass: unknown rate yields unknown payoff and retains contractual cash |
| AC-FR-DEB-006 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 600 less 90 equals 510 |
| AC-FR-DEB-007 | funding.test.ts | Partial: earlier obligation shortfall tested without debt association |
| AC-FR-DEB-008 | financed-purchase.spec.ts (down payment case) | Partial evidence; review fixture |
| AC-FR-DEB-009 | No individually verified evidence recorded | Open |
| AC-FR-SIM-001 | No individually verified evidence recorded | Open |
| AC-FR-SIM-002 | scenario-recurring.test.ts | Local RC3 pass: bounded recurring income adds 200, baseline unchanged |
| AC-FR-SIM-003 | domain.test.ts; scenario-recurring.test.ts | Partial: overlay isolation verified; deletion not tested |
| AC-FR-SIM-004 | No individually verified evidence recorded | Open |
| AC-FR-SIM-005 | No individually verified evidence recorded | Open |
| AC-FR-SIM-006 | scenario-principal.test.ts | Partial evidence; review fixture |
| AC-FR-SIM-007 | No individually verified evidence recorded | Open |
| AC-FR-SIM-008 | No individually verified evidence recorded | Open |
| AC-FR-COC-001 | No individually verified evidence recorded | Open |
| AC-FR-COC-002 | domain.test.ts; explicit-amortization.test.ts | Partial: multi-month cash and reconciliation tested with different fixtures |
| AC-FR-COC-003 | No individually verified evidence recorded | Open |
| AC-FR-COC-004 | No individually verified evidence recorded | Open |
| AC-FR-COC-005 | No individually verified evidence recorded | Open |
| AC-FR-COC-006 | smoke.spec.ts | Partial: new income reflected in cockpit; edit and forward cash not tested |
| AC-FR-DAT-001 | persistence.spec.ts | Partial: workbook with one income reopened |
| AC-FR-DAT-002 | domain.test.ts; persistence.spec.ts (passed) | Partial evidence; review fixture |
| AC-FR-DAT-003 | No individually verified evidence recorded | Open |
| AC-FR-DAT-004 | domain.test.ts | Partial: quoted comma category round-trip; decimal transaction fixture missing |
| AC-FR-DAT-005 | import-diagnostics.test.ts; persistence.spec.ts | Partial: combined date/ID diagnostics and preservation tested separately |
| AC-FR-DAT-006 | No individually verified evidence recorded | Open |
| AC-FR-DAT-007 | replacement.spec.ts | Local RC3 pass: save/discard/cancel replacement |
| AC-FR-DAT-008 | domain.test.ts | Partial: version 2 rejected; version 999 and preservation not jointly tested |
| AC-FR-DAT-009 | No individually verified evidence recorded | Open |
| AC-FR-UI-001 | smoke.spec.ts | Partial: dark theme verified in one module |
| AC-FR-UI-002 | smoke.spec.ts; replacement.spec.ts | Partial: Spanish heading and CSV header error verified; all modules/errors not covered |
| AC-FR-UI-003 | No individually verified evidence recorded | Open |
| AC-FR-UI-004 | No individually verified evidence recorded | Open |
| AC-FR-UI-005 | No individually verified evidence recorded | Open |
| AC-NFR-01 | smoke.spec.ts | Partial: no external requests during smoke flow; full import/export network test pending |
| AC-NFR-02 | No individually verified evidence recorded | Open |
| AC-NFR-03 | No individually verified evidence recorded | Open |
| AC-NFR-04 | hardening.test.ts; domain.test.ts | Partial evidence; review fixture |
| AC-NFR-05 | consolidated.test.ts | Local RC3 pass: repeated fixed fixture deep equality |
| AC-NFR-06 | No individually verified evidence recorded | Open |
| AC-NFR-07 | No individually verified evidence recorded | Open |
| AC-NFR-08 | offline.spec.ts (reload only) | Partial evidence; review fixture |
| AC-NFR-09 | accessibility.spec.ts (partial) | Partial evidence; review fixture |
| AC-NFR-10 | No individually verified evidence recorded | Open |
| AC-NFR-11 | No individually verified evidence recorded | Open |
| AC-NFR-12 | No individually verified evidence recorded | Open |
| AC-NFR-13 | No individually verified evidence recorded | Open |
| AC-NFR-14 | consolidated.test.ts | Partial: 10k/60 months 219 ms locally; pinned runtime and platform acceptance pending |
| AC-NFR-15 | No individually verified evidence recorded | Open |

Release gate: resolve open criteria, validate exact commit using pinned CI runtime, review public files for secrets, verify Pages deployment, then tag and publish.
