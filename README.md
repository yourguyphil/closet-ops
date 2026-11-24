# ClosetOps

ClosetOps is a static planning app and operations handbook for a single-laptop apartment home lab. It does not contact, scan, or manage hardware. All initial values are plans, unverified inventory, or illustrative estimates.

## Run locally

Use Node.js 22.12 or newer and npm. From this directory:

```sh
npm ci
npm run dev
```

For a production build and preview:

```sh
npm run build
npm run preview
```

The site uses relative asset URLs and hash routing, so `/#/storage` and `/<repository>/#/storage` work without server-side rewrites.

## Planning tools

- **Hardware and capacity:** update the inventory, size RAM headroom, and project data and backup capacity.
- **Shopping:** choose presets; track estimates, purchases, and remaining budget; copy the to-buy list or export CSV.
- **Power:** estimate idle/load-weighted running cost and compare laptop, mini PC, and desktop scenarios.
- **Roadmap:** track 11 phases, task status, dependencies, notes, and completion dates.
- **Operations:** maintain a service registry and thermal test log; find commands and runbooks with **Ctrl+K** or **Cmd+K**.

Edits stay in this browser and origin. They do not sync across devices, browser profiles, localhost, or the deployed site. Use **Planning data → Export JSON** for a backup. **Import JSON** validates the version and structure and asks before replacing the current plan. Backups may contain private details you entered; never enter credentials or commit exported plans.

## Publish with GitHub Pages

If the repository does not already exist, authenticate to GitHub, initialize this folder, and push it:

```sh
gh auth login
git init -b main
git add .
git commit -m "Build ClosetOps planning handbook"
gh repo create closet-ops --public --source=. --remote=origin --push
```

On GitHub go to **Settings → Pages → Build and deployment → Source → GitHub Actions**. Then run **Actions → Verify and publish Pages → Run workflow** once. Subsequent pushes to `main` verify, build, and publish automatically. The URL is shown in the `github-pages` deployment environment. The free public site should contain only generic documentation and seed values.

## Verify changes

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser tests serve `dist/` below `/closet-ops/` to exercise project-site asset loading and hash refreshes.

## Source map

- `src/content/` — handbook chapters with Markdown code samples and decision guidance.
- `src/navigation.ts`, `src/diagrams.tsx` — site map, labeled diagrams, and linkable sections.
- `src/seed.ts`, `src/model.ts` — editable defaults, schema validation, and pure planning calculations.
- `src/components.tsx`, `src/planners.tsx`, `src/lists.tsx`, `src/cost.tsx` — reusable form controls and planning tools.
- `src/style.css` — shared theme and responsive layouts.

MIT licensed; see `LICENSE`.
