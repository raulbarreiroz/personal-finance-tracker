# P00.09 — Acceptance Criteria

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Acceptance catalogue

Given an isolated synthetic dataset with otherwise zero events and explicit zero interest where stated, when the operation is performed, then the observable result below is required. Unless explicitly testing an unknown opening balance, fixtures use known opening cash zero. Use consistent reference dates and base currency (two decimal minor units). Actual tests are deferred; no test has passed yet. Conditional requirement FR-EXP-009 is tested only if approved.

| Acceptance ID | Requirement | Expected result / fixture | Method | Execution |
| --- | --- | --- | --- | --- |
| AC-FR-EXP-001 | FR-EXP-001 | Save income 100.00 on Jan 5; January income becomes 100.00. | Functional test | Not run |
| AC-FR-EXP-002 | FR-EXP-002 | Save expense 40.00 on Jan 6; January expense becomes 40.00. | Functional test | Not run |
| AC-FR-EXP-003 | FR-EXP-003 | Change Food to Transport; category totals move by exactly 40.00. | Functional test | Not run |
| AC-FR-EXP-004 | FR-EXP-004 | Jan 31 and Feb 1 entries appear only in their respective months. | Functional test | Not run |
| AC-FR-EXP-005 | FR-EXP-005 | Change expense 40.00 to 45.00; totals reflect 45.00, not 85.00. | Functional test | Not run |
| AC-FR-EXP-006 | FR-EXP-006 | Cancel leaves entry unchanged; confirm removes its contribution. | Functional test | Not run |
| AC-FR-EXP-007 | FR-EXP-007 | Add Utilities; it is selectable for the matching transaction type. | Functional test | Not run |
| AC-FR-EXP-008 | FR-EXP-008 | Opening balance 200.00 and net flow 60.00 yield closing cash 260.00. | Functional test | Not run |
| AC-FR-EXP-009 | FR-EXP-009 | Proposed: transfer 50.00 changes individual balances but not consolidated cash or income/expense. | Functional test | Not run |
| AC-FR-BUD-001 | FR-BUD-001 | Allocate 100.00 to Food in January; February remains unchanged. | Functional test | Not run |
| AC-FR-BUD-002 | FR-BUD-002 | Plan 200.00 in February; January actual income is unchanged. | Functional test | Not run |
| AC-FR-BUD-003 | FR-BUD-003 | Budget 100.00 and actual 70.00 yield 30.00 remaining. | Functional test | Not run |
| AC-FR-BUD-004 | FR-BUD-004 | A March expense of 80.00 reduces March projected cash only. | Functional test | Not run |
| AC-FR-BUD-005 | FR-BUD-005 | Monthly 20.00 from Jan through Mar produces three occurrences, none in Apr. | Functional test | Not run |
| AC-FR-BUD-006 | FR-BUD-006 | Cancel February occurrence; January and March remain. | Functional test | Not run |
| AC-FR-BUD-007 | FR-BUD-007 | Plan 100.00, actual 95.00: forecast does not retain the matched 100.00. | Functional test | Not run |
| AC-FR-BUD-008 | FR-BUD-008 | Opening 0.00, projected net -20.00; February deficit flag appears. | Functional test | Not run |
| AC-FR-DEB-001 | FR-DEB-001 | Enter debt 600.00 as of Jan 1; opening liability is 600.00. | Functional test | Not run |
| AC-FR-DEB-002 | FR-DEB-002 | Pay 110.00: principal 90.00, interest 15.00, fees 5.00; principal falls by 90.00, cash by 110.00. | Functional test | Not run |
| AC-FR-DEB-003 | FR-DEB-003 | 600.00 at zero interest, 200.00 monthly from Jan; estimated payoff Mar. | Functional test | Not run |
| AC-FR-DEB-004 | FR-DEB-004 | Schedule 200.00 on Feb 10; one upcoming payment appears. | Functional test | Not run |
| AC-FR-DEB-005 | FR-DEB-005 | Unknown rate produces an incomplete forecast, not an assumed zero rate. | Functional test | Not run |
| AC-FR-DEB-006 | FR-DEB-006 | 600.00 less principal 90.00 equals 510.00. | Functional test | Not run |
| AC-FR-DEB-007 | FR-DEB-007 | Available 100.00, due 200.00; unmet liquidity warning appears. | Functional test | Not run |
| AC-FR-DEB-008 | FR-DEB-008 | 600.00 financed with no down payment adds 600.00 liability and zero cash outflow at purchase. | Functional test | Not run |
| AC-FR-DEB-009 | FR-DEB-009 | Zero payment and positive principal: no payoff date within horizon. | Functional test | Not run |
| AC-FR-SIM-001 | FR-SIM-001 | Create scenario A; real records remain identical. | Functional test | Not run |
| AC-FR-SIM-002 | FR-SIM-002 | Add 100.00 monthly income for two months; alternative cash exceeds baseline by 200.00. | Functional test | Not run |
| AC-FR-SIM-003 | FR-SIM-003 | Delete scenario; actual transaction IDs and amounts are unchanged. | Functional test | Not run |
| AC-FR-SIM-004 | FR-SIM-004 | Add 50.00 starting Feb; Jan unchanged, Feb increases by 50.00. | Functional test | Not run |
| AC-FR-SIM-005 | FR-SIM-005 | Add 40.00 expense in Mar; Mar cash falls by 40.00. | Functional test | Not run |
| AC-FR-SIM-006 | FR-SIM-006 | Extra 50.00 with no fees reduces eligible principal and cash by 50.00. | Functional test | Not run |
| AC-FR-SIM-007 | FR-SIM-007 | Choose 6 months; exactly six monthly periods appear. | Functional test | Not run |
| AC-FR-SIM-008 | FR-SIM-008 | Result shows starting balance, dates, amounts and rate status. | Functional test | Not run |
| AC-FR-COC-001 | FR-COC-001 | Income 100.00, expense 40.00, payment 20.00 gives net 40.00 once. | Functional test | Not run |
| AC-FR-COC-002 | FR-COC-002 | Opening 200.00 and net flows 60.00 then -20.00 yield 260.00 and 240.00. | Functional test | Not run |
| AC-FR-COC-003 | FR-COC-003 | Two upcoming items sort by due date; matched paid item is excluded. | Functional test | Not run |
| AC-FR-COC-004 | FR-COC-004 | Two principal balances 100.00 and 200.00 yield debt 300.00, not cash. | Functional test | Not run |
| AC-FR-COC-005 | FR-COC-005 | One debt has unknown terms; aggregate payoff date is unavailable. | Functional test | Not run |
| AC-FR-COC-006 | FR-COC-006 | Edit income from 100.00 to 120.00; related monthly and forward cash rise by 20.00. | Functional test | Not run |
| AC-FR-DAT-001 | FR-DAT-001 | Import synthetic valid workbook; all supported records are recognized. | Functional test | Not run |
| AC-FR-DAT-002 | FR-DAT-002 | Save and reopen; equivalent entities and amounts are recovered. | Functional test | Not run |
| AC-FR-DAT-003 | FR-DAT-003 | Export two records; values and stable IDs remain intact. | Functional test | Not run |
| AC-FR-DAT-004 | FR-DAT-004 | Import valid quoted text containing comma and decimal values correctly. | Functional test | Not run |
| AC-FR-DAT-005 | FR-DAT-005 | File with invalid date and duplicate ID reports both errors; current dataset unchanged. | Functional test | Not run |
| AC-FR-DAT-006 | FR-DAT-006 | New dataset starts without fabricated transactions or opening cash. | Functional test | Not run |
| AC-FR-DAT-007 | FR-DAT-007 | Edit an amount; attempt to replace dataset triggers save/discard/cancel choice where supported. | Functional test | Not run |
| AC-FR-DAT-008 | FR-DAT-008 | Version 999 is rejected with an actionable message; prior data intact. | Functional test | Not run |
| AC-FR-DAT-009 | FR-DAT-009 | Save/reopen transaction linked to debt; both IDs and association survive. | Functional test | Not run |
| AC-FR-UI-001 | FR-UI-001 | Visit every module in both modes; theme is consistent. | Functional test | Not run |
| AC-FR-UI-002 | FR-UI-002 | Visit every module in both locales; labels, errors and navigation are translated. | Functional test | Not run |
| AC-FR-UI-003 | FR-UI-003 | Switch locale with 1234.56 recorded; underlying value and IDs unchanged. | Functional test | Not run |
| AC-FR-UI-004 | FR-UI-004 | Record expense in M01, navigate to M05; same updated record is reflected. | Functional test | Not run |
| AC-FR-UI-005 | FR-UI-005 | Choose Spanish/dark; restart retains both, without storing financial records in preferences. | Functional test | Not run |
| AC-NFR-01 | NFR-01 | Monitor network while importing, recording, forecasting and saving; no financial payload leaves device. | Quality test / inspection | Not run |
| AC-NFR-02 | NFR-02 | Run on clean supported environment without a database; all five workflows and file operations succeed. | Quality test / inspection | Not run |
| AC-NFR-03 | NFR-03 | Open clean installation with no credentials and create a dataset. | Quality test / inspection | Not run |
| AC-NFR-04 | NFR-04 | 0.10 + 0.20 equals 0.30; repeat calculations produce identical minor-unit outputs. | Quality test / inspection | Not run |
| AC-NFR-05 | NFR-05 | Run the same fixture twice with fixed reference date; all financial outputs match. | Quality test / inspection | Not run |
| AC-NFR-06 | NFR-06 | Simulate write failure; prior file remains readable or independently recoverable; failure is identified. | Quality test / inspection | Not run |
| AC-NFR-07 | NFR-07 | Import/export text beginning =, +, -, @ and HTML; it remains literal when opened in supported software. | Quality test / inspection | Not run |
| AC-NFR-08 | NFR-08 | Disable network after loading; create, edit, forecast, save and reopen locally. | Quality test / inspection | Not run |
| AC-NFR-09 | NFR-09 | Complete UC-01 to UC-07 without a pointer; no keyboard trap. | Quality test / inspection | Not run |
| AC-NFR-10 | NFR-10 | Normal text contrast >=4.5:1, large text >=3:1 and applicable control boundaries >=3:1. | Quality test / inspection | Not run |
| AC-NFR-11 | NFR-11 | Invalid row reports file/table, row and field; no financial payload in remote logging. | Quality test / inspection | Not run |
| AC-NFR-12 | NFR-12 | Inspect release/PR contents and sample data; only synthetic fixtures and no secrets. | Quality test / inspection | Not run |
| AC-NFR-13 | NFR-13 | Inspect repository and distribution; MIT notice is present. | Quality test / inspection | Not run |
| AC-NFR-14 | NFR-14 | Measure from calculation request to result on agreed platform; threshold and device require approval. | Quality test / inspection | Not run |
| AC-NFR-15 | NFR-15 | Deficit, paid and planned indicators include text or icon semantics in both themes. | Quality test / inspection | Not run |

## Cross-module regression fixtures

- X01: BR-06/11/12 — use P00.06 worked reconciliation; assert exact cash 1240.00 and principal 510.00, verify M01/M03/M05 agree.
- X02: BR-09/10 — opening 200.00, actual income 100.00, matched plan expense 80.00 with actual 70.00 and residual 10.00 explicitly outstanding: forecast 220.00; no duplicate full 80.00. If marked fully settled, forecast 230.00.
- X03: BR-15/16 — scenario adds 100.00 monthly for two months; difference 200.00, baseline and actual unchanged before/after export.
- X04: BR-17/18 — save and reload linked debt/payment/scenario, compare identity, decimal values and associations; corrupted import does not replace dataset.
- X05: BR-13/14 — interest unknown, negative amortization and funding shortfall each show uncertainty; no unconditional debt-free date.
