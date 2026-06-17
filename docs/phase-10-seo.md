# Phase 10 — SEO: own "ingyenes önéletrajz készítő"

**Goal:** Be the best-ranked free Hungarian CV builder for the head terms (`önéletrajz készítő`, `ingyenes önéletrajz`, `önéletrajz minta`, `önéletrajz sablon`) and the long tail (`önéletrajz minta <szakma>`, `<sablon> önéletrajz sablon letöltése`). Build on the Phase 5 basics, fix the correctness gaps, and add structured data competitors don't have.

## Baseline (already shipped, Phase 5)

- `lang="hu"`, self-hosted Inter (no runtime Google Fonts request).
- `app/robots.ts` (allow all + sitemap) and `app/sitemap.ts` (4 routes).
- Root `metadata` with title template, description, keywords, Open Graph.
- Per-page `metadata` on `/szerkeszto`, `/sablonok`, `/peldak`.
- `app/icon.png` favicon.

## Gaps this phase closes

### P0 — correctness bugs that silently break sharing & canonicalisation

1. **`metadataBase` is missing** (`app/layout.tsx`). Without it, Open Graph / canonical URLs resolve relative and social-share previews break; Next also logs a build warning. Set `metadataBase: new URL("https://cvhu.hu")`.
2. **No Open Graph image.** Phase 5 planned `public/og.png` but it was never added, so shares render as a bare link. Add a generated **`app/opengraph-image.tsx`** using `next/og` `ImageResponse` (no static asset to maintain; renders Hungarian text with the bundled Inter TTFs from `public/fonts/`). 1200×630.
3. **No Twitter card metadata.** Add `twitter: { card: "summary_large_image", … }` so X/LinkedIn previews use the OG image.

### P1 — structured data (the real differentiator vs cv-hu.com)

JSON-LD injected as `<script type="application/ld+json">`. Pure data, no UI change, eligible for rich results:

4. **`WebApplication` / `SoftwareApplication`** site-wide (in `app/layout.tsx`): name, `applicationCategory: "BusinessApplication"`, `inLanguage: "hu"`, and an `offers` block with `price: "0"` — tells Google this is a *free* tool, which is our whole pitch.
5. **`FAQPage`** on the landing page, generated from the existing `components/site/Faq.tsx` questions (single source of truth — export the array and feed both the UI and the JSON-LD). Eligible for FAQ rich snippets on Hungarian queries.
6. **`BreadcrumbList`** on `/sablonok` and `/peldak` for breadcrumb rich results.

### P2 — per-page metadata depth & content surface

7. **`alternates.canonical`** on every route (root + the three pages) so each URL self-canonicalises and `?template=`/`?sample=` query variants don't fragment ranking.
8. **Intent-matched titles/descriptions** with numbers and action words (e.g. *"13 ingyenes önéletrajz sablon — letöltés PDF-ben"*). The template/sample counts already exist in `registry.ts` / `lib/samples.ts`; derive them so copy never drifts from reality.
9. **Long-tail content:** `/peldak` (filled samples) and `/sablonok` are the strongest organic surfaces. Give each sample/template a crawlable text block with unique, keyword-relevant copy. Consider per-template detail routes (`/sablonok/<id>`) and per-sample routes (`/peldak/<id>`) for long-tail capture — each indexable, each linked from the gallery, each added to the sitemap.
10. **Internal linking:** keyword-rich anchors landing → sablonok → peldak → szerkeszto (already partly present; make anchors descriptive, not "ide kattints").

### P3 — polish

11. **`app/manifest.ts`** (name, short_name, theme color, icon) — installable PWA signal + cleaner mobile presentation.
12. **`sitemap.ts`:** real `lastModified` per route and include any new detail pages from item 9.
13. The editor (`/szerkeszto`) is client-only; the landing/sablonok/peldak SSG pages carry the SEO weight (confirmed). Keep `/szerkeszto` indexable but don't rely on it for content ranking.
14. Defer `hreflang` until an English version exists (Phase 5+ stretch goal in `CLAUDE.md`).

## Implementation order

P0 → P1 → P2 → P3, smallest-risk first. P0 and P1 are in-repo, no infra, and deliver most of the value (valid social cards + rich-result eligibility). The OG image (`next/og`) reads the Inter TTFs already in `public/fonts/`.

## Out of scope

- Backlink / off-page strategy (this doc is on-page/technical only).
- English UI and `hreflang`.
- Paid SEO tooling.

## Done when

- `npm run build` succeeds with **zero warnings** (no more `metadataBase` warning).
- Each page returns an absolute canonical URL and a valid OG image (verify with a social-card debugger or by inspecting `<head>`).
- Rich Results Test validates the `WebApplication`, `FAQPage`, and `BreadcrumbList` JSON-LD.
- Lighthouse SEO stays 100 on every marketing page.
- `sitemap.xml` and `robots.txt` are valid and list all indexable routes.
