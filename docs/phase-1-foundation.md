# Phase 1 — Foundation

**Goal:** A deployable Next.js app with the landing page, layout shell, and routing structure for all future pages. No CV functionality yet — just a real, branded site you can ship.

## Scope

- Replace the create-next-app boilerplate landing with a Hungarian landing page that explains the product and links to `/szerkeszto`.
- Root layout: Hungarian `lang="hu"`, real metadata (title, description, OG tags), self-hosted Inter font (or Geist already wired) with full Latin-Extended support.
- Header (logo + nav: Szerkesztő, Sablonok, Példák) and footer (lightweight: "Ingyenes, regisztráció nélkül").
- Routing skeleton: `/szerkeszto`, `/sablonok`, `/peldak` — each renders a "Hamarosan" (coming soon) placeholder. They exist so navigation works end to end.
- `lib/cn.ts` helper (clsx + tailwind-merge).
- Update `globals.css` to set sensible defaults (font, base text size, neutral palette via Tailwind 4 theme tokens).
- Remove all create-next-app demo assets (`next.svg`, `vercel.svg`, etc.) and the demo content from `app/page.tsx`.

## Deliverables

- `app/layout.tsx` — Hungarian root layout, metadata, fonts.
- `app/page.tsx` — landing page (hero, what we offer, CTA, "why us" section, FAQ).
- `app/szerkeszto/page.tsx`, `app/sablonok/page.tsx`, `app/peldak/page.tsx` — placeholders.
- `components/site/Header.tsx`, `components/site/Footer.tsx`.
- `lib/cn.ts`.

## Out of scope (this phase)

- Anything CV-data related.
- Templates.
- PDF.

## Done when

- `npm run dev` shows the landing page in Hungarian with working header navigation to all three placeholder routes.
- `npm run build` succeeds.
- No leftover create-next-app boilerplate.
