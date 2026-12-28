# P00.05 — Non Functional Requirements

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Non-functional requirements

All are candidate acceptance obligations. NFR-01/02/03/12/13 directly elaborate confirmed constraints; quantitative and deployment-specific targets are proposed, not agreed.

| ID | Requirement | Objective | Use case | Rules |
| --- | --- | --- | --- | --- |
| NFR-01 | No financial record or financial-derived telemetry shall be transmitted to remote services during core workflows. | O6 | UC-06 | BR-17 |
| NFR-02 | Core workflows shall operate without a database service or database engine requirement. | O6 | UC-06 | BR-17 |
| NFR-03 | Core use shall require no account or login. | O6 | UC-06 | BR-17 |
| NFR-04 | Financial arithmetic shall use documented decimal precision and rounding. | O5 | UC-05 | BR-20 |
| NFR-05 | Identical versioned input and assumptions shall produce identical forecast results. | O5 | UC-04 | BR-16, BR-20 |
| NFR-06 | A failed save shall not silently destroy the last valid saved dataset. | O6 | UC-06 | BR-17 |
| NFR-07 | User-supplied text shall not execute spreadsheet formulas or scripts through import or export. | O6 | UC-06 | BR-18 |
| NFR-08 | Core financial workflows shall operate offline after required application assets are available. | O6 | UC-06 | BR-17 |
| NFR-09 | All core operations shall be keyboard accessible with visible focus. | O7 | UC-07 | BR-19 |
| NFR-10 | Text and essential controls shall meet proposed WCAG 2.2 AA contrast targets in both themes. | O7 | UC-07 | BR-19 |
| NFR-11 | The application shall report import validation errors using record location and reason. | O6 | UC-06 | BR-18 |
| NFR-12 | Published repository artifacts shall exclude personal financial records and credentials. | O6 | UC-06 | BR-17 |
| NFR-13 | The public source shall retain the MIT license notice. | O6 | UC-06 | BR-17 |
| NFR-14 | The proposed reference workload shall complete a 60-month forecast over 10,000 transactions within 2 seconds on an agreed reference device. | O5 | UC-05 | BR-16 |
| NFR-15 | The UI shall distinguish financial status without relying on color alone. | O7 | UC-07 | BR-19 |

Compatibility matrix, supported platform versions, device specification, exact performance measurement and accessibility audit depth require owner decision or later design validation. No results are claimed yet.
