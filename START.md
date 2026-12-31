# START — Developer and agent entry point

Repository: https://github.com/raulbarreiroz/personal-finance-tracker

## Start every session
1. Verify current main, latest release, open issues and PRs. If governance PR #3 is still open, read its branch documentation and coordinate integration before changing overlapping files.
2. Read [AGENTS](AGENTS.md), [CONTRIBUTING](CONTRIBUTING.md), [project state](docs/engineering/PROJECT-STATE.md), [architecture](docs/engineering/ARCHITECTURE.md), [technical debt](docs/engineering/TECHNICAL-DEBT.md), [workflow](docs/engineering/DEVELOPMENT-WORKFLOW.md), [changelog](CHANGELOG.md) and relevant [requirements](docs/requirements/). Consult historical handoffs only as needed.
3. Confirm the approved scope, claim an issue, record affected paths and coordinate concurrent work. Do not repeat completed phases or rewrite historical releases. If no approved task exists, propose next scope to the maintainer before implementation.

## Mandatory documentation update before closing any feature or fix
| Document | Update condition |
|---|---|
| CHANGELOG.md | User-visible feature, fix or breaking change: add Unreleased entry. |
| docs/engineering/PROJECT-STATE.md | Milestone, scope, blocker, release or material status change; use issues for granular live ownership. |
| docs/engineering/ARCHITECTURE.md | Component, data model, interface, dependency or deployment design changes. |
| docs/engineering/TECHNICAL-DEBT.md | Newly discovered, resolved or reprioritized debt; link evidence and issue. |
| docs/requirements/ | Approved requirement or acceptance change; preserve traceability and historical baselines, use versioned amendments. |
| docs/engineering/decisions/ | New or superseding architectural decision: create ADR. |
| docs/engineering/DEVELOPMENT-WORKFLOW.md | Build, testing, CI, collaboration or release procedure changes. |
| AGENTS.md, CONTRIBUTING.md, START.md | Durable changes to contributor instructions or onboarding. |
| README.md | User-facing usage, setup, capabilities or links change. |
| docs/engineering/handoffs/ | New release or significant handoff: add dated/versioned snapshot, never rewrite prior release history. |

## Definition of done
Include relevant documentation and tests in the same PR as implementation. In the PR list each document updated or explain why no update is applicable. Link issue, commit, actual test/CI results, limitations and remaining work. Do not claim completion before validation and integration. Keep documentation in English; communicate with the maintainer in Spanish. Never commit secrets or personal financial data. Preserve local-only storage, MIT, bilingual UI and themes unless an approved decision changes scope. Do not publish a release without approved scope and verified gates.

## Resume prompt
Read START.md and follow its instructions. Treat the repository as the source of truth. Verify live state, continue the approved work without redundant phases, and update the relevant documentation before handing off.
