# Roadmap

Delivery log for the portfolio. Each line is one pull request against `main`.

## Done

- [x] **#1** `chore: initialize repository` — ignore rules and README baseline
- [x] **#2** `chore: scaffold Vite + React + TypeScript foundation` — build setup and strict tsconfig
- [x] **#3** `chore(tooling): set up ESLint, Prettier and Vitest`
- [x] **#4** `feat(design-system): add editorial theme tokens and base styles`
- [x] **#5** `feat(types): add domain models for the portfolio data layer`
- [x] **#6** `feat(data): add profile, projects and work experience from CV`
- [x] **#7** `feat(skills): add technology experience engine`
- [x] **#8** `test(skills): cover experience engine edge cases`
- [x] **#9** `feat(layout): add app shell, routing and UI primitives`
- [x] **#10** `feat(home): build home page sections`
- [x] **#11** `feat(skills): build skills page with experience visualisations`
- [x] **#12** `refactor: write all content, UI copy and comments in English`
- [x] **#13** `feat(a11y,seo): add metadata, favicon, sitemap and an accessibility pass`
- [x] **#14** `docs: add README and project roadmap`

- [x] **#15** `fix(content): correct CV data, add verification links and separate primary from supporting use`
- [x] **#16** `feat(theme): add a dark theme with a light/dark switch`

## In review

- [ ] **#17** `chore(deploy): publish to GitHub Pages from main`

## Next steps

- [x] Run `yarn install` and `yarn build`, then fix anything the full
      type-check surfaces (the project was authored without a local
      `node_modules`), and commit `yarn.lock`.
- [ ] Review both pages in a browser at 390px, 768px, 1280px and 1920px.
- [x] Fill in the pending data listed in the README (framework used on VAF
      Legal and AYH Grupo, stack of the Casapp mobile features and the Global
      Circuit applications).
- [x] Stop treating an employer period as the measure of a technology:
      `src/data/source/jobs.ts` now declares the months each technology was
      actually used in each role, and the skills page reports those months
      against the role window instead of crediting the whole window.
- [ ] Replace the remaining seeded usage figures with real ones. Each is
      marked `monthsSource: 'estimated'` and surfaces as "estimated" in the UI;
      the count on the skills page is the remaining work.
- [ ] Decide whether Git belongs as declared knowledge. It is the only tool in
      the registry with no declared months, which reads oddly for a developer:
      either declare it across the roles or drop it from the registry.
- [ ] Reconcile the Victorum Group stack. The CV-derived catalog had React and
      JavaScript as its primary stack; the figures now state Angular and
      TypeScript, with React and JavaScript kept as supporting estimates.
- [ ] Add a `period` to a usage record wherever the dates inside a role are
      known (Go from 2026-02, for instance). It narrows the window so the
      timeline bar stops being drawn as a sparse pattern across the whole role.
- [ ] Decide whether `LEVEL_THRESHOLDS` should move now that levels are fed by
      declared months rather than inherited role length.
- [ ] Enable GitHub Pages with the GitHub Actions source so the workflow can publish.
- [ ] Optional: self-host Fraunces and Inter as subset woff2 files to drop the
      Google Fonts request.
