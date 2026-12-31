# Development workflow
1. Sync main, inspect open issues/PRs, claim a scoped issue and list affected paths. Coordinate shared domain/UI files with other owners. Use one branch per issue (feat/, fix/, docs/); separate worktrees are recommended for parallel local work.
2. Implement minimal changes, tests and relevant docs; avoid unrelated refactors. Use pinned Node from .nvmrc and npm ci.
3. Run npm run build, npm test, npm audit --audit-level=high, npx playwright install chromium, npm run e2e. Record commit, environment and actual results; never publish private data.
4. Open PR linking issue, scope, acceptance, risks and evidence. Review overlap, sync main, rerun checks after changes. Maintainer merges only validated changes. CI enforcement via branch protection is recommended, not verified configured.
5. Update changelog and project state at milestones. Release only approved scope with semantic version, verified Pages workflow and public URL. Never move historical tags. Pages workflow currently supports v1.* tags and manual dispatch; review before other major releases.
