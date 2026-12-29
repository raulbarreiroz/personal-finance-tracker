# P00.04 — Functional Requirements

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Atomic functional requirements

Every row is candidate elaboration of confirmed scope unless marked conditional; acceptance ID is AC- plus the complete requirement ID. All are proposed V1 Must except conditional FR-EXP-009.

| ID | The system shall | Objective | Use case | Rules | Status |
| --- | --- | --- | --- | --- | --- |
| FR-EXP-001 | Record an actual income with date, amount and category. | O1 | UC-01 | BR-01, BR-02 | Candidate elaboration |
| FR-EXP-002 | Record an actual expense with date, amount and category. | O1 | UC-01 | BR-01, BR-02 | Candidate elaboration |
| FR-EXP-003 | Assign a category to a transaction. | O1 | UC-01 | BR-02 | Candidate elaboration |
| FR-EXP-004 | Filter actual transaction history by calendar month. | O1 | UC-01 | BR-03 | Candidate elaboration |
| FR-EXP-005 | Correct an existing actual transaction. | O1 | UC-01 | BR-04 | Candidate elaboration |
| FR-EXP-006 | Remove an actual transaction after explicit confirmation. | O1 | UC-01 | BR-04 | Candidate elaboration |
| FR-EXP-007 | Create a custom category. | O1 | UC-01 | BR-02 | Candidate elaboration |
| FR-EXP-008 | Record an opening cash balance as of a specified date. | O1 | UC-01 | BR-05 | Candidate elaboration |
| FR-EXP-009 | Record a transfer between tracked cash accounts, if multiple accounts are approved. | O1 | UC-01 | BR-06 | Proposed conditional |
| FR-BUD-001 | Create a budget allocation for a calendar month and category. | O2 | UC-02 | BR-03, BR-07 | Candidate elaboration |
| FR-BUD-002 | Record a planned future income. | O2 | UC-02 | BR-01, BR-07 | Candidate elaboration |
| FR-BUD-003 | Compare actual expense against the matching budget allocation. | O2 | UC-02 | BR-07 | Candidate elaboration |
| FR-BUD-004 | Record a planned future expense. | O2 | UC-02 | BR-01, BR-07 | Candidate elaboration |
| FR-BUD-005 | Define a recurring planned commitment with start, cadence and optional end. | O2 | UC-02 | BR-08 | Candidate elaboration |
| FR-BUD-006 | Cancel an individual planned occurrence. | O2 | UC-02 | BR-08 | Candidate elaboration |
| FR-BUD-007 | Match a planned occurrence to its actual transaction. | O2 | UC-02 | BR-09 | Candidate elaboration |
| FR-BUD-008 | Flag months whose projected closing cash is negative. | O2 | UC-02 | BR-05, BR-10 | Candidate elaboration |
| FR-DEB-001 | Register a debt with outstanding balance and balance reference date. | O3 | UC-03 | BR-11 | Candidate elaboration |
| FR-DEB-002 | Record debt payment components allocated to principal, interest and fees. | O3 | UC-03 | BR-11, BR-12 | Candidate elaboration |
| FR-DEB-003 | Project a debt payoff date using explicit payment and interest assumptions. | O3 | UC-03 | BR-13, BR-14 | Candidate elaboration |
| FR-DEB-004 | Record scheduled debt payment amount and due date. | O3 | UC-03 | BR-09, BR-11 | Candidate elaboration |
| FR-DEB-005 | Record known interest method and rate or mark terms unknown. | O3 | UC-03 | BR-13 | Candidate elaboration |
| FR-DEB-006 | Show principal outstanding after posted principal movements. | O3 | UC-03 | BR-11, BR-12 | Candidate elaboration |
| FR-DEB-007 | Flag scheduled payments that cannot be met from projected cash. | O3 | UC-03 | BR-10, BR-14 | Candidate elaboration |
| FR-DEB-008 | Record a financed purchase linked to its debt. | O3 | UC-03 | BR-06, BR-11 | Candidate elaboration |
| FR-DEB-009 | Identify when payoff cannot be reached within the selected horizon. | O3 | UC-03 | BR-13, BR-14 | Candidate elaboration |
| FR-SIM-001 | Create a named hypothetical scenario from a reference state. | O4 | UC-04 | BR-15 | Candidate elaboration |
| FR-SIM-002 | Compare scenario results against the baseline forecast. | O4 | UC-04 | BR-15, BR-16 | Candidate elaboration |
| FR-SIM-003 | Isolate hypothetical changes from actual records. | O4 | UC-04 | BR-01, BR-15 | Candidate elaboration |
| FR-SIM-004 | Apply a hypothetical dated change in income. | O4 | UC-04 | BR-15, BR-16 | Candidate elaboration |
| FR-SIM-005 | Apply a hypothetical dated change in expenses. | O4 | UC-04 | BR-15, BR-16 | Candidate elaboration |
| FR-SIM-006 | Apply a hypothetical additional principal repayment. | O4 | UC-04 | BR-12, BR-15 | Candidate elaboration |
| FR-SIM-007 | Select a forecast horizon in calendar months. | O4 | UC-04 | BR-10, BR-16 | Candidate elaboration |
| FR-SIM-008 | Display inputs and assumptions used in a scenario result. | O4 | UC-04 | BR-13, BR-16 | Candidate elaboration |
| FR-COC-001 | Display consolidated actual income, cash outflows and net cash flow for a selected month. | O5 | UC-05 | BR-05, BR-06 | Candidate elaboration |
| FR-COC-002 | Display projected closing cash by month. | O5 | UC-05 | BR-05, BR-10 | Candidate elaboration |
| FR-COC-003 | Display upcoming unpaid commitments by due date. | O5 | UC-05 | BR-08, BR-09 | Candidate elaboration |
| FR-COC-004 | Display total known outstanding debt independently of cash. | O5 | UC-05 | BR-11 | Candidate elaboration |
| FR-COC-005 | Show estimated debt-free date or explicit unavailable status. | O5 | UC-05 | BR-13, BR-14 | Candidate elaboration |
| FR-COC-006 | Refresh dependent financial outputs after a valid change. | O5 | UC-05 | BR-16 | Candidate elaboration |
| FR-DAT-001 | Import a supported local XLSX file. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-002 | Save a complete financial dataset as a local XLSX file. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-003 | Export supported tables as CSV files. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-004 | Import supported CSV records from local files. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-005 | Report invalid import data before committing changes. | O6 | UC-06 | BR-17, BR-18 | Candidate elaboration |
| FR-DAT-006 | Allow creation of an empty local dataset. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-007 | Expose unsaved financial changes before closing or replacing the dataset. | O6 | UC-06 | BR-17 | Candidate elaboration |
| FR-DAT-008 | Reject unsupported schema versions without overwriting current data. | O6 | UC-06 | BR-17, BR-18 | Candidate elaboration |
| FR-DAT-009 | Preserve stable identity across local save and reopen. | O6 | UC-06 | BR-17, BR-18 | Candidate elaboration |
| FR-UI-001 | Switch between light and dark modes on all five modules. | O7 | UC-07 | BR-19 | Candidate elaboration |
| FR-UI-002 | Switch between English and Spanish on all five modules. | O7 | UC-07 | BR-19 | Candidate elaboration |
| FR-UI-003 | Preserve financial dataset and numeric values when switching language. | O7 | UC-07 | BR-19 | Candidate elaboration |
| FR-UI-004 | Navigate among five workflows without opening a separate dataset. | O7 | UC-07 | BR-16, BR-19 | Candidate elaboration |
| FR-UI-005 | Retain user-selected theme and language across normal restarts where local preferences are available. | O7 | UC-07 | BR-19 | Candidate elaboration |
