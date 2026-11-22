# Working rules

- `main` is final-approved code only; all ongoing work lives on `development`.
- One git worktree per tool: Antigravity works only in `../hoopClub-agy` on its own `feat/` branch.
- OpenCode (integrator) is the only tool allowed to commit to `development`.
- Do not edit files owned by another tool's current task.
- Shared files (`src/data/home.ts`, `globals.css`) require the user's approval before editing.
- No new dependencies; no GSAP/animation work until the user says so.
- Every task ends with `pnpm lint`, `pnpm build`, and a no-horizontal-overflow check at 1440px and 390px.
- Then report the changed files and any unresolved items.
- Never push to `main`; never force-push.
