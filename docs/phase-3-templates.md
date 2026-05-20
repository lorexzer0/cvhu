# Phase 3 — Templates

**Goal:** Three real, distinct templates the user can switch between. Each renders identically in the live preview (HTML) and as a PDF (`@react-pdf/renderer`). The selected template is stored in the Zustand store so it persists.

## The templates

### 1. Klasszikus

Single-column, formal, Europass-inspired. Black/dark-grey text, optional accent color on section headings. Maximum ATS-friendliness — no fancy layouts, no sidebars. Default template.

### 2. Modern

Two-column: narrow sidebar (~30% width) for photo, contact, skills, languages; wide main area for summary + experience + education. Accent color tints the sidebar background. Good for IT / corporate roles.

### 3. Minimal

Single-column, typography-led. Generous whitespace, thin dividers, accent color only on the name and contact-icon row. Good for design-adjacent or junior roles.

## Implementation

Each template is `components/templates/<Name>/` with:

- `Preview.tsx` — React component using Tailwind. Renders an A4-proportioned div (`aspect-[210/297]`).
- `Pdf.tsx` — `@react-pdf/renderer` `<Document>` using `StyleSheet`. Same visual output.
- `meta.ts` — `{ id, name, description, thumbnail }` for the picker UI.

A `components/templates/index.ts` registry exports all three so the picker and preview can iterate.

## Font registration

`@react-pdf/renderer` cannot use web fonts directly — `.ttf` files must be self-hosted in `public/fonts/` and registered via `Font.register()`. Use Inter or similar with Latin Extended-A coverage so Hungarian glyphs (ő, ű) render correctly in the PDF. Set this up once in `components/templates/pdf-fonts.ts` and import from each `Pdf.tsx`.

## Template picker

`components/editor/TemplatePicker.tsx` — a row of 3 cards above (or beside) the live preview showing each template's thumbnail. Clicking switches the live preview and (eventually) the PDF. Selected template ID lives in the Zustand store under `ui.templateId`.

## Out of scope (this phase)

- PDF download UI — Phase 4.
- Color picker UI — Phase 4 (but the templates already accept a `theme.accent` prop, so wiring is trivial when we add it).
- Per-template options (font size sliders, density toggle) — explicitly not building.

## Done when

- All three templates render the sample CV correctly in the live preview.
- All three templates render the sample CV correctly when generated as a PDF (manual check via a temporary "Open PDF in new tab" link in the editor).
- Switching templates is instant; data is preserved.
- Hungarian characters render correctly in both preview and PDF.
