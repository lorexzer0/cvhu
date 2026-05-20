# Architecture

## Data flow

```
┌────────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Editor form   │────▶│ Zustand store│────▶│  Live preview   │
│  (controlled)  │     │  (CV data)   │     │  (HTML template)│
└────────────────┘     └──────┬───────┘     └─────────────────┘
                              │
                              ▼
                       ┌──────────────┐     ┌─────────────────┐
                       │ localStorage │     │  PDF renderer   │
                       │  (autosave)  │     │  (@react-pdf)   │
                       └──────────────┘     └─────────────────┘
```

All state lives in one Zustand store. Form inputs are controlled and write directly to the store. The live preview subscribes to the store and re-renders on change. The PDF document is built from the same store data on demand (when the user clicks download).

## CV schema (single source of truth)

Defined in `lib/cv-schema.ts` as a Zod schema. Shape:

```ts
{
  personal: {
    firstName: string
    lastName: string
    title?: string         // e.g. "Senior Frontend Developer"
    email: string
    phone?: string
    location?: string      // e.g. "Budapest, Magyarország"
    website?: string
    linkedin?: string
    photo?: string         // base64 data URL
  }
  summary?: string         // "Bemutatkozás" — short intro paragraph
  experience: Array<{
    id: string
    company: string
    position: string
    location?: string
    startDate: string      // "YYYY-MM" or "YYYY"
    endDate?: string       // empty = "Jelenleg" (present)
    description?: string   // bullet points, newline-separated
  }>
  education: Array<{
    id: string
    institution: string
    degree: string
    field?: string
    startDate: string
    endDate?: string
    description?: string
  }>
  skills: Array<{
    id: string
    name: string
    level?: 1 | 2 | 3 | 4 | 5   // optional, rendered as dots/bar
  }>
  languages: Array<{
    id: string
    name: string             // "Angol", "Német", etc.
    level: string            // "Anyanyelvi", "C1", "B2", etc.
  }>
  other?: {
    hobbies?: string
    drivingLicense?: string  // "B kategória"
    references?: string
  }
}
```

`id` fields are UUIDs generated client-side; used as React keys and for reorder/delete.

## Templates

Each template is a folder under `components/templates/<name>/` exporting:

- `Preview.tsx` — HTML/Tailwind component for the on-screen live preview
- `Pdf.tsx` — `@react-pdf/renderer` `<Document>` component

Both receive `{ cv, theme }` props. Theme is `{ accent: string }` (hex color). Templates must:

- Render correctly with an entirely empty CV (no crashes on missing arrays).
- Handle Hungarian characters (ő, ű, á, é, í, ó, ú) in both preview and PDF — for PDF this means registering a font that supports them.
- Fit content to A4 (210×297mm) with sane margins.

## Theming

A small set of accent colors (preset palette + custom hex picker). Templates apply the accent to headings, dividers, or sidebars — never to body text. Body text stays high-contrast for ATS readability.

## Persistence

- `localStorage` key: `cvhun:cv:v1`
- On mount, hydrate from `localStorage`. If missing or invalid (schema parse fails), fall back to empty CV.
- Debounced autosave (500ms) on every store change.
- Schema version bumps mean migration; today we only have v1.

## PDF font

Inter (or similar) self-hosted in `public/fonts/` and registered with `@react-pdf/renderer.Font.register()` for both regular and bold weights. Must include Latin Extended-A glyphs for Hungarian.

## Routing

- `/` — landing page (server component, SSG)
- `/szerkeszto` — the builder (client component)
- `/sablonok` — template gallery (server component, SSG, thumbnails)
- `/peldak` — sample CVs (server component, SSG)

All marketing pages render without JS. Only `/szerkeszto` requires JS.

## Out of scope

- API routes
- Database
- Auth
- Server-side PDF rendering (it's all client-side; the user's data never leaves their browser)
