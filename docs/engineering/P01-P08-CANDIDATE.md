# Engineering candidate — P01–P08
Baseline: P00 PR #1, main a747297d53d9a6705cd0e94bd7c50d63bf702b1d. This is an in-progress implementation candidate, not release approval.

## P01 architecture
Static React SPA; pure TypeScript domain functions, view layer, local file adapter. No backend, account, telemetry or database. Financial state in memory only; theme/language are localStorage preferences. Browser download/open. Currency minor-unit integers; interest uses bigint half-even; no currency conversion. Content security policy prohibits network connections. ExcelJS is used for XLSX; audit remediation pins patched transitive packages unzipper 0.12.5 and uuid 11.1.1 (compatible CJS release; newer majors not selected due to ExcelJS compatibility). Sources: https://ecma-international.org/publications-and-standards/standards/ecma-262/ and https://nodejs.org/en/about/previous-releases; npm registry dist-tags queried on 2026-12-28. Build target ECMAScript 2026, Node 26.15.1 LTS, TypeScript 7.1.2, React 19.3.1, Vite 8.4.6. Direct dependencies and lockfile are exact.

## P02 design
Five module navigation with shared dataset; month/horizon toolbar and local file operations. Responsive CSS, English/Spanish labels and light/dark preferences. Accessibility and translation coverage still need independent verification.

## P03–P05 implementation map
| Area | Code | Evidence / remaining work |
|---|---|---|
| FR-EXP | domain.ts, main.tsx | actual entry, edit/delete, month, categories, opening; single pool; deferred transfer. |
| FR-BUD | domain.ts, main.tsx | allocation, planned income/expense, recurrence, match residual, cancellation, deficit; historical/overdue handling needs fuller tests. |
| FR-DEB | domain.ts, main.tsx | principal, allocations, due schedule, zero/fixed/unknown payoff; contractual payment shortfall and financed-purchase linkage need further work. |
| FR-SIM | domain.ts, main.tsx | immutable snapshot, explicit rebase, dated cash overlay, side-by-side forecasts; additional principal override and scenario editing not complete. |
| FR-COC | domain.ts, main.tsx | aggregation, obligations, conditional payoff and forecast; funding-aware payoff and debt-free aggregate incomplete. |
| FR-DAT | files.ts | XLSX/CSV round-trip, staged validation; workbook and CSV records use JSON cells, not final normalized table columns. |
| FR-UI | main.tsx, style.css | two languages/themes, five navigation targets; full localization of validation errors pending. |

## P06 verification
Reproduce: install Node 26.15.1, npm ci, npm run build, npm test, npx playwright install chromium, npm run e2e, npm audit. Synthetic fixtures only. Seven domain tests cover BR-05/06/08/09/11/13/15/17/18/20. Initial Chromium smoke failed before page load because system browser binary was absent. No claim of full 69-criterion acceptance, offline, cross-browser, accessibility, security or performance validation.

## P07–P08 gate
Do not merge the implementation candidate or publish v1.0.0 until outstanding acceptance criteria and browser smoke, offline, accessibility, performance, secure import, CI, live deployment checks pass. This document explicitly supersedes any inference that the version number represents production readiness.

Local validation: Node 26.15.1: build passed, seven tests passed; final npm audit reported zero known vulnerabilities. Playwright browser download returned HTTP 403.
