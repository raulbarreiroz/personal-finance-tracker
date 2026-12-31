# Candidate evidence and release gate

Owner validation on 2026-12-29: CONSOLIDATED_04_VALIDATION=PASSED, Node 22.23.2, npm 12.0.2, build 534 ms, 32 unit tests, three Chromium E2E tests, npm audit zero known vulnerabilities, 10,000-record/60-month forecast 188 ms. The Node version differs from the pinned CI version. Evidence is for the preceding candidate only.

| Area | Evidence | Remaining gate |
|---|---|---|
| Expense tracker | smoke transaction; reconciliation tests | individual edit/delete/category acceptance |
| Budget | recurrence, residual, funding tests | full browser workflow |
| Debt | amortization, explicit schedules, unknown terms tests | financed purchase and payoff UI acceptance |
| Simulator | isolation and extra principal tests | full browser workflow |
| Cockpit | smoke, funding and forecast tests | aggregate acceptance |
| Persistence | round-trip and workbook guard tests | malicious input and browser save/open acceptance |
| Accessibility | keyboard skip link, semantic headers, mobile test | full WCAG contrast and keyboard review |
| Offline | Chromium reload with service worker | deployed subpath verification |
| Performance | synthetic 10k/60-month test | pinned CI runtime verification |
| Release | none | all acceptance gates, CI, Pages, release |

FR-EXP-009 is deferred by D01. All other criteria in P00-09 remain individually unverified unless explicitly covered by a recorded test; passing the suite does not imply full acceptance. Do not merge or release on this document alone.
