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

- [ ] Run `yarn install` and `yarn build`, then fix anything the full
      type-check surfaces (the project was authored without a local
      `node_modules`), and commit `yarn.lock`.
- [ ] Review both pages in a browser at 390px, 768px, 1280px and 1920px.
- [ ] Fill in the pending data listed in the README (framework used on VAF
      Legal and AYH Grupo, stack of the Casapp mobile features and the Global
      Circuit applications).
- [ ] Replace the inherited employer periods with real project dates where they
      are known, and switch those entries to `precision: 'exact'`.
- [ ] Enable GitHub Pages with the GitHub Actions source so the workflow can publish.
- [ ] Optional: self-host Fraunces and Inter as subset woff2 files to drop the
      Google Fonts request.
