# schmidthappens.de

Martin Schmidt's personal website: about, focus, experience, writing. Astro (static) with MDX, deployed to GitHub Pages under the custom domain schmidthappens.de.

## Rules

- Language on the site: English. Short, plain sentences; no superlatives.
- Nothing work-internal: no internal projects, meetings, roles or strategy details from the employer. Public LinkedIn facts are fine.
- Do not invent personal facts (address, contact, CV entries). Mark gaps as TODO.
- Imprint and privacy pages contain TODOs and must be completed before the site goes live.
- Repo is private for now; the deploy workflow is manual only until the repo is public.
- Commits: conventional commits (`feat:`, `fix:`, `docs:`), no ticket ids.

## Structure

- `src/styles/global.css`: design tokens and all components (schmidthappens kit v2.1: Forest, Pine, Sage, Bernstein, Cream; Newsreader + Inter, self-hosted via Fontsource, no Google Fonts requests). Light theme = cream (as in the schmidthappens factory dashboard), dark theme = night green. Default follows the OS; the nav button stores the choice in `localStorage.theme`.
- Home is a one-page CV (numbered sections, label column left), deliberately different from the article layout.
- `src/layouts/Base.astro`: page frame, section nav, footer, sketch filters and the small inline script (sketch animation, card flip, copy button).
- `src/pages/index.astro`: home. Data in `src/data/site.ts` (site info, article list), `src/data/experience.ts` (CV) and `src/data/skills.ts` (draft, to be confirmed by Martin).
- `src/pages/articles/<slug>.astro`: one page per article; add each to `articles` in `src/data/site.ts`. New articles may be `.mdx`.
- `src/pages/imprint.astro`, `src/pages/privacy.astro`: legal pages.
- `public/CNAME`: custom domain.

## Commands

- `npm install`, `npm run dev` (http://localhost:4321), `npm run build` (must pass before every commit).

## Sources

- The ARCC article mirrors the claude.ai artifact THnQ (https://claude.ai/artifact/THnQ38rZomE7bSQHJTUiZY), version 1796307005-56ce. Edit here from now on; the artifact is no longer kept in sync.
- ARCC toolbox: github.com/schmidthappens/ai-agentic-architecture (`arcc/`).
