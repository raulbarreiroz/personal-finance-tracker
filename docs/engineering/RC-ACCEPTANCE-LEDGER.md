# Release candidate acceptance ledger

Baseline: CONSOLIDATED-05 owner validation: 32 unit tests, 4 Chromium E2E, zero audit findings. RC1 owner validation (2026-12-29): 33 unit tests, 5 Chromium E2E, zero audit findings, forecast 268 ms. Evidence references below indicate coverage, not acceptance certification. No release authorization is implied.

RC3 owner validation (2026-12-30, source commit 89df00b): 34 unit tests, 7 Chromium E2E, zero audit findings, forecast 219 ms on local Node 22.23.2. Pinned-runtime CI remains pending. Individual review distinguishes partial evidence from exact fixture acceptance.

| Acceptance | Evidence reference | Status |
|---|---|---|
| AC-FR-EXP-001 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-002 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-003 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-004 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-005 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-006 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-007 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-008 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-EXP-009 | No individually verified evidence recorded | Deferred by D01 |
| AC-FR-BUD-001 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-002 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-003 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-004 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-005 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-006 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-007 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-BUD-008 | acceptance-expense-budget.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-001 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-002 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 90, interest 15, fees 5, cash 110 |
| AC-FR-DEB-003 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-004 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-005 | domain.test.ts; contractual-cash.test.ts | Local RC3 pass: unknown rate yields unknown payoff and retains contractual cash |
| AC-FR-DEB-006 | domain.test.ts: BR-05/06/11 reconciliation | Local RC3 pass: principal 600 less 90 equals 510 |
| AC-FR-DEB-007 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-008 | acceptance-hardening-02.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DEB-009 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-SIM-001 | No individually verified evidence recorded | Open |
| AC-FR-SIM-002 | scenario-recurring.test.ts | Local RC3 pass: bounded recurring income adds 200, baseline unchanged |
| AC-FR-SIM-003 | domain.test.ts; scenario-recurring.test.ts | Partial: overlay isolation verified; deletion not tested |
| AC-FR-SIM-004 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-SIM-005 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-SIM-006 | scenario-principal.test.ts | Partial evidence; review fixture |
| AC-FR-SIM-007 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-SIM-008 | No individually verified evidence recorded | Open |
| AC-FR-COC-001 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-COC-002 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-COC-003 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-COC-004 | acceptance-hardening-02.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-COC-005 | acceptance-hardening-02.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-COC-006 | acceptance-debt-simulator-cockpit.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-001 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-002 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-003 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-004 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-005 | import-diagnostics.test.ts; persistence.spec.ts | Partial: combined date/ID diagnostics and preservation tested separately |
| AC-FR-DAT-006 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-007 | replacement.spec.ts | Local RC3 pass: save/discard/cancel replacement |
| AC-FR-DAT-008 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-DAT-009 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-UI-001 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-UI-002 | acceptance-ui-hardening.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-FR-UI-003 | No individually verified evidence recorded | Open |
| AC-FR-UI-004 | No individually verified evidence recorded | Open |
| AC-FR-UI-005 | acceptance-transversal.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-01 | acceptance-transversal.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-02 | No individually verified evidence recorded | Open |
| AC-NFR-03 | No individually verified evidence recorded | Open |
| AC-NFR-04 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-05 | consolidated.test.ts | Local RC3 pass: repeated fixed fixture deep equality |
| AC-NFR-06 | acceptance-hardening-02.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-07 | acceptance-persistence-security.test.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-08 | acceptance-transversal.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-09 | acceptance-transversal.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-10 | acceptance-hardening-02.spec.ts | RC4 test authored; execution pending; full UI/quality scope not yet certified |
| AC-NFR-11 | No individually verified evidence recorded | Open |
| AC-NFR-12 | No individually verified evidence recorded | Open |
| AC-NFR-13 | No individually verified evidence recorded | Open |
| AC-NFR-14 | consolidated.test.ts | Partial: 10k/60 months 219 ms locally; pinned runtime and platform acceptance pending |
| AC-NFR-15 | No individually verified evidence recorded | Open |

RC4 preparation: 52 unit tests and 15 E2E authored (26 additional tests since RC3). Prior RC3 results are historical, not proof of the new head. Upcoming commitments now sorted by due date and stable key. Remaining open/partial criteria require targeted UI, contrast, write failure, diagnostics, privacy and distribution checks. No release claim.

Release gate: resolve open criteria, validate exact commit using pinned CI runtime, review public files for secrets, verify Pages deployment, then tag and publish.
