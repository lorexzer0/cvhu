# Phase 6 — 10 more templates + Modern sidebar fix

**Goal:** Expand from 3 to 13 templates, give users much more visual variety. Fix the Modern template's sidebar height so it always fills the full A4 page.

## Scope

### Modern sidebar fix

The Modern template's colored sidebar previously ended where its content ended, leaving an unsightly white gap at the bottom of the page when the main column was taller. Fixed in two places:

- **Preview**: article now has `aspectRatio: 210/297` and `min-h-[1123px]` so the grid container is always A4-shaped; CSS grid stretches both columns to full article height.
- **PDF**: sidebar and main view both get `height: "100%"`, so they fill the full A4 page even when content is short.

Same `min-h` + aspect-ratio treatment applied to Klasszikus and Minimal previews for consistency — all preview articles now render as proper A4 pages.

### 10 new templates

Each new template is a folder under `components/templates/<Name>/` with `Preview.tsx` (HTML/Tailwind) and `Pdf.tsx` (`@react-pdf/renderer`), following the same contract as the original three. Each has a default accent color chosen to complement its style.

| ID | Name | Layout | Default accent | Target |
| --- | --- | --- | --- | --- |
| `akademiai` | Akadémiai | Single column, double-border header, centered name | `#1f2937` graphite | Research, academia, medical |
| `kreativ` | Kreatív | Full-bleed colored hero, left-bar accents on items | `#7c3aed` violet | Marketing, design |
| `kompakt` | Kompakt | Two columns (60/40), dense, contact in upper-right | `#0891b2` cyan | Senior multi-role applicants |
| `tipografia` | Tipográfia | 48pt name split across two lines, lots of whitespace | `#dc2626` red | Creative directors, design |
| `indusztrialis` | Indusztriális | Black left sidebar, accent stripe, mono dates | `#f59e0b` amber | Engineering, manufacturing |
| `korall` | Korall | Tinted left sidebar, round photo, accent-pill dots | `#e11d48` rose | Customer-facing, education |
| `smaragd` | Smaragd | Full-width colored hero with photo + name | `#047857` emerald | Finance, consulting |
| `naplemente` | Naplemente | Sunset-gradient hero (CSS gradient preview / solid PDF), card-style items | `#db2777` pink | Hospitality, creative |
| `magazin` | Magazin | Editorial header with year label, pull-quote summary, two-column body | `#0f172a` ink | PR, communications |
| `karton` | Karton | All sections rendered as bordered white cards on a tinted page | `#2563eb` blue | Tech, startup |

Total templates after Phase 6: **13** (3 from Phase 3 + 10 new).

### Registry changes

- `TemplateId` union extended to all 13 IDs.
- `TemplateEntry.meta` gains `defaultAccent: string` so pages can render thumbnails with the template's chosen accent without hard-coding it.
- `templateIds` array auto-derived; pages that iterate it (`/sablonok`, `/szerkeszto`) get the new templates for free.

### Page updates

- **Landing (`/`)**: switched from iterating all templates to a curated `featured` array of 3 standouts (Kreatív / Smaragd / Minimal). Showing all 13 thumbnails on the landing would be visual noise.
- **`/sablonok`**: iterates all 13 templates in a 3-column grid, rotating through 3 sample CVs for thumbnail data. Links pass `?template=<id>&accent=<defaultAccent>` so the editor opens with the template's preferred accent applied.
- **`/peldak`**: unchanged — still highlights three role-specific samples; updating the sample → template mapping is straightforward later if desired.

## Out of scope

- Per-template font choices — all templates still use Inter. A future phase could add serif/display alternatives via Font.register.
- Italic faces — still not registered (we strip `fontStyle:"italic"` from PDFs everywhere).
- Template-specific photo crop or background-image options.

## Done when

- All 13 templates render correctly in the live preview with sample data and with empty data (no crashes on missing fields).
- All 13 templates download as a clean PDF with Hungarian characters intact.
- Modern preview shows a full A4 page with the sidebar reaching the bottom regardless of content length.
- `npm run build` succeeds with no warnings.
