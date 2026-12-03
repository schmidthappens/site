# Design system extensions for the web (proposal v2.3)

Design system v2.2 (`design/system/`) covers brand masters, palette, type, icons and basic components. A website needs a few things v2.2 does not define. This file lists what the site adds, so the additions can be reviewed and, if accepted, moved into the system as v2.3. Nothing here changes a master asset.

Status: proposal, used on the site, not yet accepted by Martin.

## 1. Dark theme

v2.2 has no dark ground. The site derives one from Forest Green.

| Token | Light | Dark | Note |
|---|---|---|---|
| `--bg` | `#FBF6EE` | `#0D2418` (Night) | Night is Forest Green, darkened |
| `--paper` / `--sheet` | `#F3ECDF` / `#FFFDF8` | `#123222` | quiet surfaces |
| `--raised` | `#FFFDF8` | `#143726` | cards |
| `--line` | `#E3DACA` | `#244A33` | borders |
| `--ink` | `#183D2B` (Forest) | `#F4F1E7` (Cream) | headlines |
| `--text` | `#22392C` | `#E6DFD0` | body |
| `--muted` | `#56695C` | `#A9B699` | secondary text, AA on both grounds |
| `--mist` | `#D6DFCB` | `#244A33` | secondary button, badges |
| `--btn` / `--on-btn` | Forest / Cream | `#E6DFD0` / Night | primary button flips on dark |

## 2. Highlight colour per theme

Amber `#E0A84A` on Cream has a contrast ratio of 1.9:1, too low for text. The site therefore uses:

- Light theme: **Copper `#A65A2A`** for highlighted text, focus rings and markers (4.7:1 on the light ground, passes AA).
- Dark theme: **Amber `#E0A84A`**, as in v2.2 (7.7:1 on Night).

Amber's role stays the same: sparse highlight, never a logo colour.

## 3. Logo on dark ground

The B3-02 layers brighten one step on Night, so the three layers stay distinct:

| Layer | Light ground | Dark ground |
|---|---|---|
| top | `#A8B59A` | `#C2CDB2` |
| middle | `#4F8A55` | `#5E9F62` |
| bottom | `#0B5232` | `#2E7A4C` |

The SVG favicon switches with `prefers-color-scheme`. The SF-B3-02 Factory is never recoloured; on dark ground it sits on a cream stage (see the colophon page).

## 4. Web components

- **Top bar**: mark, wordmark, main navigation with a copper/amber underline on the current page, theme switch.
- **Section title**: number in the highlight colour, Newsreader title, optional "All …" link right.
- **Focus card**: raised card with a 48 px Mist icon tile and a design system icon.
- **Feature card**: article with topic badge, date, reading time, italic hook in the highlight colour, and a small tilted ARCC card as picture.
- **Project card**: picture (Factory master, B3-02, or card sketch), kind label in small caps, status badge.
- **Timeline**: year range, pin (filled highlight for the current role), role, organisation, one paragraph.
- **Closing band**: Forest/Pine panel with a serif sentence and buttons.
- **Sketch diagrams** (article): hand-drawn strokes via an SVG displacement filter, dots running along arrows, paused under `prefers-reduced-motion`.

## 5. Open points

- The SF-B3-02 vector is a trace from a raster board. A designer should redraw it from the reference before production use (see `design/tools/README.md`).
- Open Graph images are rendered from HTML by `design/tools/og.mjs`; a template for future articles is the `arcc` entry there.
