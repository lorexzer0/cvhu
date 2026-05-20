# cvhu.hu — Magyar önéletrajz készítő

A free, no-signup, no-tracking Hungarian CV builder. Fill in a form, see the CV render live, pick a template + color, download a clean PDF. That's the whole product.

Live editor at `/szerkeszto`, template gallery at `/sablonok`, filled samples at `/peldak`.

## What makes it different

- **Free, forever.** No paywall, no "Pro" tier, no watermark. Competitors like cv-hu.com gate the download — we don't.
- **Hungarian-first.** Hungarian UI, Hungarian sample CVs, proper handling of ékezetes characters (ő, ű, á, é, …) in both the live preview and the PDF.
- **Privacy by default.** No backend, no accounts, no analytics. CV data lives in `localStorage`; nothing leaves the browser. PDF rendering is fully client-side.
- **The PDF is the product.** Real vector PDF via `@react-pdf/renderer` (not a screenshot of HTML), selectable text, ATS-readable.

## Stack

- Next.js 16 (App Router) — SSG for marketing pages, client-only editor
- React 19 + TypeScript (strict)
- Tailwind CSS 4
- Zustand + `localStorage` (`persist` middleware)
- Zod (CV schema, single source of truth)
- `@react-pdf/renderer` (vector PDF)
- Inter font self-hosted in `public/fonts/` for full Hungarian glyph coverage in PDFs

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Project layout

See [`CLAUDE.md`](CLAUDE.md) for the vision and coding standards, and [`docs/`](docs/) for phase-by-phase documentation.

## License

MIT — see [LICENSE](LICENSE).
