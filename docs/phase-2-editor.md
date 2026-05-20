# Phase 2 — Editor + data model

**Goal:** The user can fill out their CV in a form and see it render live next to the form. Data persists across page reloads. No PDF yet; live preview uses a single placeholder template.

## Scope

- **Zod schema** in `lib/cv-schema.ts` — single source of truth (see `architecture.md` for shape). Export the schema, the inferred TS type, an `emptyCv` constant, and a `sampleCv` constant.
- **Zustand store** in `store/cv-store.ts` — actions: `update(path, value)`, `addItem(section)`, `removeItem(section, id)`, `reorderItem(section, fromIdx, toIdx)`, `reset()`, `loadSample()`.
- **localStorage hydration** in `lib/storage.ts` — load on mount, debounced save on change, schema-validate on load (fall back to empty if invalid).
- **Editor page** (`app/szerkeszto/page.tsx`) — client component, two-column layout: form on the left, live preview on the right. Mobile: preview behind a "Előnézet" toggle/sheet.
- **Form sections** in `components/editor/`:
  - `PersonalSection` — name, title, email, phone, location, links
  - `SummarySection` — single textarea
  - `ExperienceSection` — repeatable, add/remove/reorder
  - `EducationSection` — repeatable
  - `SkillsSection` — repeatable, optional level (1–5)
  - `LanguagesSection` — repeatable, name + level
  - `OtherSection` — hobbies, driving license, references
- **Form primitives** in `components/ui/`: `Input`, `Textarea`, `Label`, `Button`, `Card`, `Select`. Built on plain HTML + Tailwind.
- **Live preview** in `components/editor/LivePreview.tsx` — wraps a single placeholder template that just renders all the data in a basic single-column layout. Real templates come in Phase 3.
- **Toolbar** above the form: `Új önéletrajz`, `Mintaadat betöltése`, `Exportálás JSON`, `Importálás JSON`. (These help us test and also serve real user needs.)

## Deliverables

- `lib/cv-schema.ts`, `lib/storage.ts`
- `store/cv-store.ts`
- `app/szerkeszto/page.tsx` (now real)
- `components/editor/*`
- `components/ui/*`

## Out of scope (this phase)

- More than one template (the placeholder is enough).
- PDF export.
- Color picker.
- Photo upload (placeholder field is fine, but no real upload yet).
- Drag-and-drop reorder — buttons (up/down) are sufficient for v1.

## Done when

- A user can fill out every section, refresh the page, and see their data restored.
- Adding/removing items in repeatable sections works without React key warnings.
- "Mintaadat betöltése" populates a realistic Hungarian sample CV.
- Live preview updates within ~100ms of typing.
