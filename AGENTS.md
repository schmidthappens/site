# schmidthappens.de

Martin Schmidt's personal website: home, writing, projects, CV. Astro (static) with MDX, deployed to GitHub Pages under the custom domain schmidthappens.de: every push to `main` runs tests and build in `.github/workflows/deploy.yml` and publishes `dist/` to the `gh-pages` branch, which Pages serves.

## Rules

- Language on the site: English. Short, plain sentences; no superlatives.
- Nothing work-internal: no internal projects, meetings, roles or strategy details from the employer. Public LinkedIn facts are fine.
- Do not invent personal facts (address, contact, CV entries). Mark gaps as TODO.
- Legal texts (imprint, privacy, disclaimer) are small popovers in `src/components/Legal.astro`, opened from the footer (popover API, no JS needed; `/#imprint`, `/#privacy`, `/#disclaimer` open one). Keep them short. The imprint email `me@schmidthappens.de` is the one allowed contact address on the site. Imprint deliberately shows postcode and city only, no street (owner's decision). Update privacy when the site adds anything that processes data (embeds, analytics, forms, third-party requests). Disclaimer is own wording, modelled on common templates (no third-party text that requires attribution).
- The repo is public: no personal contact data beyond the imprint, no employer-internal details, no secrets in code, docs or commit messages.
- Commits: conventional commits (`feat:`, `fix:`, `docs:`, `content:`, `style:`), no ticket id.
- Articles share one layout and one type scale: a centred column (`--article-w`), text and figures the same width, two columns only where text sits next to a card. Sizes, spacing and accent colours come from the article tokens in `src/styles/variant.css` (`--fs-*`, `--lh-body`, `--article-*` spacing, `--accent`, `--tint`, `--card`). Do not hard-code font sizes or colours in an article page; add or change a token instead. Headings get one serif italic accent word (`<em>`) in the heading colour. Sources are numbered superscript footnotes with a `Notes` list at the end (`ol.fine.refs`, `↩` back links).

## Structure

- Design: `design/system/` is design system v2.2 (do not edit; it is Martin's download). `design/EXTENSIONS.md` lists what the site adds (dark theme, copper highlight, web components), proposed as v2.3. Brand marks are traced from the boards in `design/sources/` (`design/tools/README.md`). The SF-B3-02 Factory is a locked master: scale only, never recolour or redraw.
- `src/styles/global.css`: tokens and base components; `src/styles/variant.css` (loaded after it) is the current look: wide floating pill bar, rounded panels, one amber accent. Light = cream, dark = night green. Light is the default (`data-theme="light"` on `<html>`), whatever the OS says; the sun/moon button switches and stores the choice in `localStorage.theme`.
- `src/layouts/Base.astro`: page frame (top bar, optional in-page nav, footer), SEO/Open Graph/JSON-LD head, inline script (theme, card flip, copy button, sketch animation).
- Components: `Mark.astro` (B3-02), `Factory.astro` (SF-B3-02), `Icon.astro` (icons from `design/system/icons`), `ProjectArt.astro`.
- Data: `src/data/site.ts` (site info, positioning, main nav, articles), `experience.ts`, `skills.ts` (draft), `projects.ts`, `focus.ts`.
- Pages: `/` home, `/writing/`, `/articles/<slug>/`, `/projects/`, `/cv/` (prints to PDF), `/tools/arcc/` (ARCC card builder), `/404`, `/rss.xml`. Dev-only (injected in `astro.config.mjs` from `src/dev/`, not published): `/colophon/`.
- New article: add a page under `src/pages/articles/`, an entry in `articles`, and an Open Graph card in `design/tools/og.mjs` (`node design/tools/og.mjs` writes `public/og/*.png`).
- ARCC card builder: pure logic in `src/scripts/arcc.ts` (checks, text/Markdown export, share-link encoding), UI is the React island `src/components/arcc/ArccBuilder.tsx` (`client:load`). Everything renders as React text, never `dangerouslySetInnerHTML`; the card lives in `localStorage` (`arcc-card-v1`) or the URL fragment `#c=`. Checks follow the fill-in guide in `schmidthappens/ai-agentic-architecture`; change both together.
- UI components: interactive tools are React islands built on shadcn/ui base components in `src/components/ui/` (Radix via `radix-ui`, icons `lucide-react`, `cn()` in `src/lib/utils.ts`). Standing permission: add or regenerate shadcn components (`npx shadcn@latest add <name>`) whenever a tool needs one; fix the generated `cn` import to `@/lib/utils`. Tailwind v4 is scoped through `src/styles/ui.css`, imported only by islands: no global preflight (a minimal reset applies to `[data-slot]` only), utilities limited by `@source` to `src/components/ui` and `src/components/arcc`, shadcn tokens mapped onto the site tokens in `@theme inline`, dark variant on `[data-theme=dark]`. The site's own `button` base rule skips `[data-slot]` elements. Static pages stay plain Astro without React.
- Home hero (`src/components/LineTree.astro`): one continuous line draws a ridge, a hill and a routed trace with nodes; trees, a roped team led by a guide, watercolour washes. The round portrait sits in front. The sun comes down after the line is drawn; on the theme switch it sets behind the ridge and a crescent moon rises, and at night the guide's headlamp flickers on. Low-poly forest above the closing band (`src/lib/forest.ts`, deterministic). No motion with reduced motion.
- Page transitions: CSS-only cross-document view transitions at the end of `global.css`, off for reduced motion.
- Portrait: `src/assets/portrait.jpg` is the 1600 px colour master. `portrait-cut.png` (home) is a cut-out in warm black and white: mask from `swift design/tools/portrait-mask.swift <in> <mask.png>` (macOS Vision, runs locally), alpha edge tightened, luminance with a gentle S-curve and a slight warm lift in the midtones only (no sepia). `portrait-head.jpg` (CV) and `public/og/portrait.jpg` put that cut-out on sage #A8B59A. Resize with sharp so EXIF is stripped.
- `public/`: favicons, `og/`, `robots.txt`, `CNAME`.
- `docs/` holds local planning notes and is not committed (`.gitignore`).


## Commands

- `npm install`, `npm run dev` (http://localhost:4321), `npm run build` and `npm test` (Node test runner on `tests/*.test.ts`; both must pass before every commit).

## Sources

- The ARCC article is edited here; this page is its source.
- ARCC toolbox: github.com/schmidthappens/ai-agentic-architecture (`arcc/`).
