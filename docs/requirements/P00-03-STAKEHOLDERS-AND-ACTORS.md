# P00.03 — Stakeholders And Actors

**Version:** 0.1.0-draft | **Status:** Candidate for owner review; not approved | **Date:** 2026-12-28

## Stakeholders and actors

| ID | Role | Needs / responsibility |
| --- | --- | --- |
| A01 | Personal finance user (primary runtime actor) | Owns local data; records actuals, plans commitments, manages debt, compares scenarios, changes preferences. |
| A02 | Project owner | Approves scope, decisions, baseline and merge; resolves open product questions. |
| A03 | Open-source contributor | Uses synthetic examples; proposes changes against stable IDs and license. |
| A04 | Reviewer / test engineer | Verifies traceability, fixtures, privacy, integrity and usability; records reproducible evidence. |
| A05 | Local file system / spreadsheet tool (external interface) | Receives or supplies user-selected files; not a trusted source of truth until validation. |

## Responsibilities and boundaries

A01 is not required to register or disclose account details. A02 is the only phase-gate authority identified. A03 and A04 do not receive real user financial records. File access does not imply permission to transmit or overwrite files. No multi-user roles, credentials or administrative UI are required. A single person may occupy several stakeholder roles.
