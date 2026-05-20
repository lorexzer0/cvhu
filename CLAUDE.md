@AGENTS.md

# cvhu.hu — Magyar önéletrajz készítő

A free, no-signup, no-tracking Hungarian CV builder. The user fills a form, sees their CV render live, picks a template + color, downloads a clean PDF. That's the whole product.

## Vision

- **Free, forever.** No paywall, no "premium templates," no watermarks. Competitors like cv-hu.com gate downloads behind paid plans; we don't.
- **Hungarian-first.** All UI copy, sample data, and conventions are Hungarian. English support is a Phase 5+ stretch goal, not a v1 concern.
- **Privacy by default.** No backend, no accounts, no analytics that follow users. CV data lives in `localStorage`; nothing leaves the browser unless the user clicks "share link" (which encodes data in the URL itself).
- **The PDF is the product.** Live preview is for confidence; the PDF is what the user emails to an employer. It must be selectable-text, vector-quality, and look identical to the on-screen preview.

## Stack

- **Next.js 16** (App Router) — SSG for marketing pages, client-only editor. See `AGENTS.md` for Next 16 caveats.
- **React 19**
- **Tailwind CSS 4** for styling
- **Zustand** + `localStorage` for CV state
- **Zod** for the CV schema (single source of truth for shape + validation)
- **@react-pdf/renderer** for the actual PDF — true vector PDFs, not html2canvas raster
- **lucide-react** for icons
- **TypeScript strict**, no `any` without justification

No auth, no database, no API routes (yet). If a future feature needs a backend, document why before adding one.

## Project layout

```
app/                    # Next.js App Router
  layout.tsx            # Root layout, fonts, metadata
  page.tsx              # Landing page
  szerkeszto/           # /szerkeszto - the builder
  sablonok/             # /sablonok - template gallery (marketing)
  peldak/               # /peldak - filled sample CVs
components/
  editor/               # form sections, live-preview wrapper
  templates/            # one folder per template (Klasszikus, Modern, Minimal)
                        # each exports both an HTML preview and a react-pdf doc
  ui/                   # primitives (Button, Input, Card, etc.)
lib/
  cv-schema.ts          # Zod schema, types, default empty CV, sample CV
  cn.ts                 # clsx + tailwind-merge helper
  storage.ts            # localStorage hydration helpers
store/
  cv-store.ts           # Zustand store
docs/                   # phase + feature documentation
public/                 # static assets (template previews, fonts if self-hosted)
```

## Coding standards

- **Hungarian for user-facing strings, English for code.** Variable names, function names, comments → English. UI labels, button text, placeholders → Hungarian (with proper ékezet).
- **Server Components by default.** Add `"use client"` only where state, effects, or browser APIs are needed (basically the editor and PDF viewer).
- **Single source of truth: Zod schema in `lib/cv-schema.ts`.** Types derive from it (`z.infer<typeof cvSchema>`). Templates and forms read from these types.
- **Templates are pure functions of CV data + theme.** No store access from inside a template — pass props. This keeps PDF rendering trivial and lets us snapshot-test.
- **No premature abstraction.** Three similar fields with slightly different labels is fine. Don't build a generic form renderer until you have ten of them.
- **No comments explaining what code does.** The only comments worth writing explain non-obvious *why* — a workaround, a hidden constraint, a Hungarian-specific edge case (e.g., reversed name order).
- **Hungarian name order:** `Vezetéknév Keresztnév` (family name first), but allow the user to override the display order.
- **Accessibility:** Keep semantic HTML. Form labels are real `<label>` elements. Color contrast meets WCAG AA in all templates.

## Don't

- Don't add analytics, telemetry, or third-party scripts without explicit user request.
- Don't add a "Pro" tier, an upsell, or any monetization hook.
- Don't store CV data on any server.
- Don't add features that only work with JavaScript enabled if a no-JS fallback is cheap (e.g., the landing page should render without JS).
- Don't ship locked-down templates. Every template is selectable by every user.

## Phases

See `docs/` — one markdown file per phase, plus `docs/architecture.md` for the data model and `docs/vision.md` for the long-form pitch.

## Workflow

- Each phase is its own git commit, with the phase doc updated to reflect what was actually built (vs. planned).
- If a phase doc and the code disagree, the code is truth; update the doc.
- Use `npm run dev` for the dev server, `npm run build` to verify production builds before committing a phase.
