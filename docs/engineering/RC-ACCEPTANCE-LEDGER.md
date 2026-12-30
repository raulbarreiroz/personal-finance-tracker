# Release candidate acceptance ledger

Baseline: CONSOLIDATED-05 owner validation: 32 unit tests, 4 Chromium E2E, zero audit findings. RC1 owner validation (2026-12-29): 33 unit tests, 5 Chromium E2E, zero audit findings, forecast 268 ms. Evidence references below indicate coverage, not acceptance certification. No release authorization is implied.

| Acceptance | Evidence reference | Status |
|---|---|---|
| AC-FR-EXP-001 | No individually verified evidence recorded | Open |
| AC-FR-EXP-002 | No individually verified evidence recorded | Open |
| AC-FR-EXP-003 | No individually verified evidence recorded | Open |
| AC-FR-EXP-004 | No individually verified evidence recorded | Open |
| AC-FR-EXP-005 | No individually verified evidence recorded | Open |
| AC-FR-EXP-006 | No individually verified evidence recorded | Open |
| AC-FR-EXP-007 | No individually verified evidence recorded | Open |
| AC-FR-EXP-008 | domain.test.ts | Partial evidence; review fixture |
| AC-FR-EXP-009 | No individually verified evidence recorded | Deferred by D01 |
| AC-FR-BUD-001 | No individually verified evidence recorded | Open |
| AC-FR-BUD-002 | No individually verified evidence recorded | Open |
| AC-FR-BUD-003 | No individually verified evidence recorded | Open |
| AC-FR-BUD-004 | No individually verified evidence recorded | Open |
| AC-FR-BUD-005 | domain.test.ts | Partial evidence; review fixture |
| AC-FR-BUD-006 | No individually verified evidence recorded | Open |
| AC-FR-BUD-007 | domain.test.ts; explicit-amortization.test.ts | Partial evidence; review fixture |
| AC-FR-BUD-008 | No individually verified evidence recorded | Open |
| AC-FR-DEB-001 | No individually verified evidence recorded | Open |
| AC-FR-DEB-002 | domain.test.ts | Partial evidence; review fixture |
| AC-FR-DEB-003 | No individually verified evidence recorded | Open |
| AC-FR-DEB-004 | No individually verified evidence recorded | Open |
| AC-FR-DEB-005 | domain.test.ts; contractual-cash.test.ts | Partial evidence; review fixture |
| AC-FR-DEB-006 | No individually verified evidence recorded | Open |
| AC-FR-DEB-007 | funding.test.ts | Partial evidence; review fixture |
| AC-FR-DEB-008 | financed-purchase.spec.ts (down payment case) | Partial evidence; review fixture |
| AC-FR-DEB-009 | No individually verified evidence recorded | Open |
| AC-FR-SIM-001 | No individually verified evidence recorded | Open |
| AC-FR-SIM-002 | scenario-recurring.test.ts (new domain test) | Partial evidence; review fixture |
| AC-FR-SIM-003 | No individually verified evidence recorded | Open |
| AC-FR-SIM-004 | No individually verified evidence recorded | Open |
| AC-FR-SIM-005 | No individually verified evidence recorded | Open |
| AC-FR-SIM-006 | scenario-principal.test.ts | Partial evidence; review fixture |
| AC-FR-SIM-007 | No individually verified evidence recorded | Open |
| AC-FR-SIM-008 | No individually verified evidence recorded | Open |
| AC-FR-COC-001 | No individually verified evidence recorded | Open |
| AC-FR-COC-002 | No individually verified evidence recorded | Open |
| AC-FR-COC-003 | No individually verified evidence recorded | Open |
| AC-FR-COC-004 | No individually verified evidence recorded | Open |
| AC-FR-COC-005 | No individually verified evidence recorded | Open |
| AC-FR-COC-006 | No individually verified evidence recorded | Open |
| AC-FR-DAT-001 | No individually verified evidence recorded | Open |
| AC-FR-DAT-002 | domain.test.ts; persistence.spec.ts (passed) | Partial evidence; review fixture |
| AC-FR-DAT-003 | No individually verified evidence recorded | Open |
| AC-FR-DAT-004 | No individually verified evidence recorded | Open |
| AC-FR-DAT-005 | persistence.spec.ts rejects malformed import; parser stops at first error | Partial; multi-error reporting missing |
| AC-FR-DAT-006 | No individually verified evidence recorded | Open |
| AC-FR-DAT-007 | src/main.tsx confirm dialog | Gap: explicit save/discard/cancel missing |
| AC-FR-DAT-008 | No individually verified evidence recorded | Open |
| AC-FR-DAT-009 | No individually verified evidence recorded | Open |
| AC-FR-UI-001 | No individually verified evidence recorded | Open |
| AC-FR-UI-002 | src/main.tsx translated labels; raw domain errors | Gap: incomplete error translation |
| AC-FR-UI-003 | No individually verified evidence recorded | Open |
| AC-FR-UI-004 | No individually verified evidence recorded | Open |
| AC-FR-UI-005 | No individually verified evidence recorded | Open |
| AC-NFR-01 | No individually verified evidence recorded | Open |
| AC-NFR-02 | No individually verified evidence recorded | Open |
| AC-NFR-03 | No individually verified evidence recorded | Open |
| AC-NFR-04 | hardening.test.ts; domain.test.ts | Partial evidence; review fixture |
| AC-NFR-05 | consolidated.test.ts | Partial evidence; review fixture |
| AC-NFR-06 | No individually verified evidence recorded | Open |
| AC-NFR-07 | No individually verified evidence recorded | Open |
| AC-NFR-08 | offline.spec.ts (reload only) | Partial evidence; review fixture |
| AC-NFR-09 | accessibility.spec.ts (partial) | Partial evidence; review fixture |
| AC-NFR-10 | No individually verified evidence recorded | Open |
| AC-NFR-11 | No individually verified evidence recorded | Open |
| AC-NFR-12 | No individually verified evidence recorded | Open |
| AC-NFR-13 | No individually verified evidence recorded | Open |
| AC-NFR-14 | consolidated.test.ts (local runtime) | Partial evidence; review fixture |
| AC-NFR-15 | No individually verified evidence recorded | Open |

Release gate: resolve open criteria, validate exact commit using pinned CI runtime, review public files for secrets, verify Pages deployment, then tag and publish.
