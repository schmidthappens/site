# schmidthappens.de

Martin Schmidt's personal website: home, writing, projects, CV. Astro (static) with MDX, deployed to GitHub Pages under the custom domain schmidthappens.de.

## Rules

- Language on the site: English. Short, plain sentences; no superlatives.
- Nothing work-internal: no internal projects, meetings, roles or strategy details from the employer. Public LinkedIn facts are fine.
- Do not invent personal facts (address, contact, CV entries). Mark gaps as TODO.
- Imprint and privacy pages contain TODOs and must be completed before the site goes live.
- Repo is private for now; the deploy workflow is manual only until the repo is public.
- Commits: conventional commits (`feat:`, `fix:`, `docs:`), no ticket id## Structure

- Design: `design/system/` is design system v2.2 (do not edit; it is Martin's download). `design/EXTENSIONS.md` lists what the site adds (dark theme, copper highlight, web components), proposed as v2.3. Brand marks are traced from the boards in `design/sources/` (`design/tools/README.md`). The SF-B3-02 Factory is a locked master: scale only, never recolour or redraw.
- `src/styles/global.css`: tokens and all components. Light = cream with copper highlight; dark = night green with amber highlight. Default follows the OS; the top-bar button stores the choice in `localStorage.theme`.
- `src/layouts/Base.astro`: page frame (top bar, optional in-page nav, footer), SEO/Open Graph/JSON-LD head, inline script (theme, card flip, copy button, sketch animation).
- Components: `Mark.astro` (B3-02), `Factory.astro` (SF-B3-02), `Icon.astro` (icons from `design/system/icons`), `ProjectArt.astro`.
- Data: `src/data/site.ts` (site info, positioning, main nav, articles), `experience.ts`, `skills.ts` (draft), `projects.ts`, `focus.ts`.
- Pages: `/` home, `/writing/`, `/articles/<slug>/`, `/projects/`, `/cv/` (prints to PDF), `/tools/arcc/` (ARCC card builder), `/404`, `/rss.xml`. Dev-only (injected in `astro.config.mjs` from `src/dev/`, not published): `/colophon/`, `/imprint/`, `/privacy/`.
- New article: add a page under `src/pages/articles/`, an entry in `articles`, and an Open Graph card in `design/tools/og.mjs` (`node design/tools/og.mjs` writes `public/og/*.png`).
- ARCC card builder: pure logic in `src/scripts/arcc.ts` (checks, text/Markdown export, share-link encoding), DOM in `src/scripts/arcc-ui.ts`. Everything renders via `textContent`, never `innerHTML`; the card lives in `localStorage` (`arcc-card-v1`) or the URL fragment `#c=`. Checks follow the fill-in guide in `schmidthappens/ai-agentic-architecture`; change both together.
- Home motif "tech grows into forest": round portrait with growth rings that double as circuit traces (rotate with scroll), a trace in the left gutter whose junctions turn from chip to leaf, and a low-poly forest with circuit trees above the closing band (`src/lib/forest.ts`, deterministic). All motion is CSS scroll-driven animation, static without support or with reduced motion.
- Page transitions: CSS-only cross-document view transitions at the end of `global.css`, off for reduced motion.
- Portrait: `src/assets/portrait.jpg` is the 1600 px colour master. `portrait-cut.png` (home) is a cut-out in warm black and white: mask from `swift design/tools/portrait-mask.swift <in> <mask.png>` (macOS Vision, runs locally), alpha edge tightened, luminance with a gentle S-curve and a slight warm lift in the midtones only (no sepia). `portrait-head.jpg` (CV) and `public/og/portrait.jpg` put that cut-out on sage #A8B59A. Resize with sharp so EXIF is stripped.
- `public/`: favicons, `og/`, `robots.txt`, `CNAME`.
- Plan and open questions: `docs/plan.md`, `docs/open-questions.md`.

n.

## Commands

- `npm install`, `npm run dev` (http://localhost:4321), `npm run build` and `npm test` (Node test runner on `tests/*.test.ts`; both must pass before every commit).

## Sources

- The ARCC article mirrors the claude.ai artifact THnQ (https://claude.ai/artifact/THnQ38rZomE7bSQHJTUiZY), version 1796307005-56ce. Edit here from now on; the artifact is no longer kept in sync.
- ARCC toolbox: github.com/schmidthappens/ai-agentic-architecture (`arcc/`).
