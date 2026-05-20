# Phase 5 — Launch polish (SEO + samples)

**Goal:** The marketing pages that turn a Google search into a builder user. SEO basics so we actually show up. No new product features.

## Scope

### `/sablonok` — template gallery

- Server component, SSG.
- Hero: "Ingyenes magyar önéletrajz sablonok".
- Grid of 3 template cards: thumbnail, name, short description, "Próbáld ki" button → links to `/szerkeszto?template=<id>` (editor reads `?template=` on mount and applies it).
- Thumbnails are real `.png` exports of the templates rendered with sample data, generated once and committed to `public/templates/`.

### `/peldak` — sample CVs

- Server component, SSG.
- 3 filled examples for different roles:
  - **IT — Junior frontend fejlesztő** (Modern template, navy accent)
  - **Marketing — Marketing menedzser** (Klasszikus template, burgundy accent)
  - **Friss diplomás — Közgazdász hallgató** (Minimal template, teal accent)
- Each example renders the live HTML template directly on the page (not a screenshot), so it looks crisp. Includes a "Indítsd ki ezzel az adattal" button that loads the sample data into the editor.

### SEO basics

- Per-page metadata (`generateMetadata`) — Hungarian title + description targeting `"ingyenes önéletrajz"`, `"önéletrajz minta"`, `"cv készítő magyar"`.
- `app/sitemap.ts` — lists `/`, `/szerkeszto`, `/sablonok`, `/peldak`.
- `app/robots.ts` — allow all, point to sitemap.
- Open Graph image: one well-designed PNG, 1200×630, in `public/og.png`. Same image used site-wide unless a page overrides.
- `app/icon.tsx` or a real `favicon.ico` — clean, simple mark.

### Landing page polish

- Add real screenshots of the 3 templates to the landing page (using the same PNGs from `/sablonok`).
- Add an FAQ accordion (~5 questions: "Tényleg ingyenes?", "Hol tárolódnak az adataim?", "ATS-barát?", "Lehet több verzió?", "Lehet szerkeszteni később?").

### Repo hygiene

- `README.md` — what the project is, how to run it locally, the "no backend, no tracking" pitch.
- License: MIT.

## Out of scope (this phase)

- English UI.
- More templates.
- Job-board integrations.

## Done when

- All marketing pages render with real content and pass Lighthouse SEO 95+.
- Sitemap is valid XML.
- The 3 sample CVs are visibly distinct and look professional.
- `npm run build` succeeds with zero warnings.
