# Plan: schmidthappens.de as a professional personal site

Started 2026-12-03. Owner: Martin. Built by Claude in a 24-hour autonomous run; Martin reviews afterwards.
Status per item: `[ ]` open, `[x]` done, `[~]` partly, `[?]` needs Martin.

## Goal

A calm, credible home on the web for an engineering leader and architect in Berlin: who he is, what he works on, how he thinks (writing, tools), and his track record. Readers: engineering leaders, architects, engineers, recruiters and peers. The site must look like it belongs to the schmidthappens. design system, not like a template.

## Inputs

- Design system v2.2 (`design/system/`, copied from Martin's download): palette, type, icons, B3-02 mark, SF-B3-02 Factory master spec, components.
- Design system boards v2.0/v2.1 (raster images Martin pasted): source for tracing the B3-02 mark and the SF-B3-02 Factory master.
- Martin's LinkedIn experience and About text.
- The ARCC article (claude.ai artifact, now mirrored here).
- Research on strong personal sites (summary below).

## What good sites in this space do (research, 2026-12-03)

Read: lethain.com (Will Larson), architectelevator.com (Gregor Hohpe), brittanychiang.com, larahogan.me, simonwillison.net.

- One positioning sentence at the top that names the role and one or two topics (Hohpe).
- Writing is the proof of thinking: a short featured block with title, one-line hook and date (Larson's starred posts, Hohpe's article series).
- Experience as a compact timeline with year ranges, role, employer, one or two lines of impact, and a printable or PDF CV (Chiang).
- Tools and projects as cards: what it does, stack tags, link, status (Chiang, Willison's releases).
- One quiet contact path, feed in the footer, a colophon line. No hire pitch, no tag clouds or sponsor blocks at this size.
- A signature idea gets its own page (Hohpe's "Gregor's Law"). For Martin: ARCC.

## Phases

### 1. Brand assets from the inputs
- [ ] Trace the B3-02 "Chromatic Flow" mark from the v2.1 board into a clean vector (potrace per colour layer), replacing the hand-drawn approximation.
- [ ] Logo lockup in the nav, favicon (SVG, light and dark), PNG favicons, Apple touch icon.
- [ ] Use the design system's own icon set (`design/system/icons`) on the site.
- [ ] Trace the SF-B3-02 Factory master as a vector for the Software Factory project card (spec: tracing from the reference is the sanctioned way to get a vector master).
- [ ] Open Graph image (1200 × 630) for link previews, per page type.

### 2. Align with design system v2.2 and extend it where the web needs more
- [ ] Tokens: adopt `--sh-*` names, add Moss and Mist, radii 8/14/22, soft shadow, 4 px spacing.
- [ ] Components: primary, secondary, ghost buttons (14 px radius, not pills); cards (22 px radius, raised cream, soft shadow); status badges (Sage/Mist).
- [ ] Extension document (`design/EXTENSIONS.md`, proposal v2.3): dark theme tokens, light-mode text highlight (copper, because Amber fails contrast on cream), web components (section label, timeline, article card, ARCC index card, sketch diagrams), logo usage on dark ground.

### 3. Information architecture and content
- [ ] Home: positioning line, featured writing, focus areas, selected projects, experience timeline, quiet contact line.
- [ ] Writing index (`/writing/`) with dates, one-line hooks, reading time, and RSS feed.
- [ ] Projects: ARCC toolbox and the Software Factory, as cards with status. Both marked `[?]` for Martin to confirm what may be public.
- [ ] ARCC gets a signature-idea landing via the article; article gets date, reading time, back link, "more writing".
- [ ] CV page (`/cv/`) that prints cleanly to PDF (print stylesheet), linked from the timeline.
- [ ] Colophon in the footer.
- [?] Personal paragraph, LinkedIn URL, photo, contact email: only Martin can supply these.

### 4. Professional polish
- [ ] Meta description, canonical, Open Graph and Twitter tags on every page.
- [ ] JSON-LD (`Person` on home, `Article` on articles).
- [ ] Sitemap, robots.txt, RSS, 404 page.
- [ ] Accessibility: skip link, focus styles, reduced motion, contrast in both themes, alt texts.
- [ ] Performance: static, self-hosted fonts, no tracking, small JS.

### 5. Quality
- [ ] Build passes; internal links checked.
- [ ] Screenshots of every page in light and dark at desktop and phone width.
- [ ] Lighthouse run (performance, accessibility, best practices, SEO).
- [ ] Docs: `AGENTS.md`, this plan, open questions for Martin.

## Not in scope now

Contact form, talks page, newsletter, analytics, comments, a second language. Going live: needs the employment check, imprint address, and a public repo.

## Open questions for Martin

Collected in `docs/open-questions.md` as they come up.
