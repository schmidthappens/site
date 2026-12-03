# schmidthappens. — Design System v2.2

## Brand masters

### Main identity
- Primary mark: `B3-02 · Chromatic Flow`
- Horizontal lockup: symbol left, `schmidthappens.` wordmark right
- Stacked lockup: symbol above wordmark
- Palette: Forest Green, Pine, Sage, Mist, Cream

### Software Factory identity
- **Authoritative master: `SF-B3-02 · Isometric Factory`**
- The user-provided reference image is the source of truth for the Factory mark.
- It consists of three isometric, rounded stack layers.
- The upper layer is the light Sage factory platform with three light windows on the right-facing side.
- The middle layer is Pine; the bottom foundation layer is Deep Forest.
- A short chimney collar rises from the top platform and carries the distinctive dark-green curling smoke/flame shape.
- Preserve the exact silhouette, proportions, isometric perspective, layer order, window placement, chimney position, and curl.
- Do not redraw it as a generic factory pictogram, change the roof geometry, simplify away the curl, add extra layers, or substitute another factory symbol.
- Permitted derivatives: proportional scaling, export optimization, and background/container adaptations that do not alter the mark.
- Master asset status: visual reference supplied in conversation; a clean vector master should be traced/constructed from that reference before production use.

## Color palette
| Token | Hex | Role |
|---|---|---|
| Forest Green | `#183D2B` | Primary brand, text, base Factory layer |
| Pine | `#2E5D45` | Secondary brand, middle Factory layer |
| Moss | `#647D63` | Supporting accent |
| Sage | `#A8B59A` | Tertiary brand color, upper Factory platform, top B3-02 layer |
| Amber | `#E0A84A` | Highlight / accent color for selected emphasis and status details |
| Mist | `#D6DFCB` | Borders and soft surfaces |
| Cream | `#F4F1E7` | Main background |

## Typography
- Headlines / editorial: Newsreader (preferred) or Helvetica Neue (alternative)
- UI / body / interfaces: Inter
- Code / technical labels: `ui-monospace` system stack

Suggested hierarchy:
- Editorial display: Newsreader Regular / Medium / Semibold / Bold, 48–72 px
- Alternative headline treatment: Helvetica Neue Regular / Medium / Bold, 36–48 px
- UI headings: Inter Medium / Semibold, 24–32 px
- Body: Inter Regular, 16–18 px, line-height 1.55
- Code and technical labels: `ui-monospace`, 11–13 px

## Icon system
- 24 × 24 viewBox, outline icons, 1.8 px stroke, round caps and joins.
- Default stroke: Forest Green. Use Pine for active states and Sage for quiet emphasis.
- Keep icons optically centered and avoid mixing filled and outline styles in one context.
- Factory icon is an exception: it is a branded illustrative mark, not a generic UI glyph. Use the exact SF-B3-02 master.

## UI principles
- Modular: components compose cleanly.
- Efficient: clear hierarchy and low interaction friction.
- Consistent: repeatable spacing, radii, and icon geometry.
- Distinctive: restrained organic details; avoid generic SaaS gradients.

## Components
- Primary button: Forest background, Cream text, 14 px radius.
- Secondary button: Mist background, Forest text.
- Ghost button: transparent, Forest text, subtle hover surface.
- Cards: Cream / raised cream surface, 22 px radius, soft shadow.
- Inputs: Cream surface, Mist border, Forest focus ring.
- Status badges: Sage or Mist background, Forest text.

## Spacing and shape
Use a 4 px base spacing scale. Prefer 8 / 14 / 22 px corner radii.
Favor rounded rectangles and restrained organic curves; avoid excessive pill shapes.

## Governance
When a branded asset is designated a master, future variants must be derived from that exact master.
Do not reinterpret it during routine system updates. If a redesign is desired, create a separately named concept and compare it explicitly.


## Accent color usage — Amber
- Amber `#E0A84A` is the dedicated highlight color.
- Use sparingly for selected highlights, small emphasis markers, badges, and meaningful status or interaction details.
- Do not use Amber as a replacement for Forest Green in primary brand elements.
- Do not recolor the B3-02 logo layers or the SF-B3-02 Factory master with Amber.
- Sage remains the logo highlight and the Factory's upper platform color.


## Typography update — v2.2
- Newsreader: preferred editorial and display headline family.
- Helvetica Neue: alternative headline family, especially for more neutral or compact contexts.
- Inter: all UI, navigation, interface labels, and body text.
- `ui-monospace`: code, logs, technical labels, and developer-facing snippets.
- Fraunces and JetBrains Mono are no longer part of the system.
