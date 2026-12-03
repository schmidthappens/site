# Open questions for Martin

Collected during the autonomous build on 2026-12-03. Each item says where it shows on the site.

## Only you can answer

1. **LinkedIn URL**: done 2026-12-03.
2. **Contact**: do you want an email on the site? Not shown anywhere yet. The imprint needs one in any case.
3. **Photo**: done 2026-12-03. Home "Currently" card and CV head (`src/assets/portrait.jpg`, `portrait-head.jpg`; metadata stripped). Swap the files to change it.
4. **Personal paragraph**: done 2026-12-03 (home section 05, CV "Outside work").
5. **Skills**: `src/data/skills.ts` is derived from LinkedIn and the repos. Please confirm or edit.
6. **Education**: done from the 2025 CV (degrees, certifications, languages).
6a. **Qyotta**: LinkedIn says "CEO, Qyotta GmbH, Nov 2011 – May 2013"; the 2025 CV says "Founder & CTO, qyotta UG, Nov 2011 – Apr 2013". The site follows LinkedIn. Which is right?

## Decisions

7. **Projects public?** The Software Factory and the ARCC toolbox are described on `/projects/`. Confirm that both may be public (employment / IP check).
8. **Positioning line**: home says "builds platforms, and the teams behind them" and the sentence in `site.positioning`. Keep, sharpen, or replace.
9. **Employer name**: the site names Europace in the role line and CV (as LinkedIn does). Fine, or keep it generic?
10a. **ARCC card builder**: `/tools/arcc/` is public with the site. The checks mirror the fill-in guide; confirm the tool may go live with ARCC (same employment / IP check as item 12).
10. **Design extensions**: review `design/EXTENSIONS.md` (dark theme, copper highlight, web components) and accept as v2.3 or change.

## Before going live

11. **Imprint and privacy**: postal address and contact are TODO. The site must not go live without them.
12. **Employment / IP check** for the article and the ARCC repo.
13. **Factory mark**: the vector is a trace; a clean redraw is recommended.
14. **Repository public, DNS, deploy**: the workflow is manual-only; DNS for schmidthappens.de must point to GitHub Pages.
