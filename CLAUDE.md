# Folio — project instructions

Folio is a 5-room editorial mockup website (fictional design studio) built to exercise an
**Astro 6 + Svelte 5 + Cloudflare Workers static-assets** stack with measurable SEO/Lighthouse outcomes.
The application lives in **`folio/`** (a subdirectory of this planning repo). Planning artifacts live in
`_bmad-output/planning-artifacts/` (PRD, UX DESIGN.md/EXPERIENCE.md, architecture.md, epics.md).

## Autonomous build workflow (BMad)

Build the backlog in `_bmad-output/planning-artifacts/epics.md` **autonomously**, one story at a time,
without waiting to be relaunched per story. The loop for each story:

1. **Create the story spec** (bmad-create-story logic): pick the next `backlog` story from
   `_bmad-output/implementation-artifacts/sprint-status.yaml` (in order), write a context-rich spec to
   `_bmad-output/implementation-artifacts/{story-key}.md` with Tasks/Subtasks, ACs, and Dev Notes citing
   the PRD/architecture/UX. Mark it `ready-for-dev`.
2. **Implement** (bmad-dev-story logic): work the tasks in order, verify (build + smoke; this project has
   **no unit-test framework by design** — Lighthouse CI is the v1 gate), update the story file (tasks,
   File List, Completion Notes, Change Log), set Status `review`.
3. **Commit**: at the end of each story, commit **directly to `main`** with a message like
   `feat(folio): <summary> (Story X.Y)`. Stage `folio/` + the story file + `sprint-status.yaml`.
   `folio/node_modules` and `folio/dist` are gitignored — never commit them.
4. **Advance**: mark the story `done` in `sprint-status.yaml`, set the next story `backlog→…`, continue.

**Pause for the user at each epic/deploy boundary** (after Stories 1.10, 2.5, 3.9 — the Cloudflare deploy +
Lighthouse checkpoints) so they can verify a live deploy before the next epic begins. Also HALT on the
standard dev-story conditions: ambiguity, new dependencies beyond the story spec, repeated failures, or
anything requiring credentials the agent doesn't have (e.g. `wrangler login` / Cloudflare account for
deploy stories).

## Hard constraints (from PRD/architecture — do not reopen)

- Pure static (`output: 'static'`); **no `@astrojs/cloudflare` adapter** in v1.
- ≤4 Svelte islands (3 in v1); native View Transitions for the color-wash (not an island).
- Two fonts only (General Sans + JetBrains Mono, self-hosted); 5 pastel room colors + ink + one gray.
- All visual values come from `--folio-*` CSS tokens (DESIGN.md) — never hardcode hex/size/radius.
- Dependency-minimal: no CSS framework, no test framework, no UI kit, no MDX.
- `mailto:` form only; env-var domain (`PUBLIC_SITE_URL`) drives canonical/OG/sitemap.
