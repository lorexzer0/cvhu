# Phase 7 — Karton PDF fix, preview clipping, wide-screen layout

**Goal:** Three small but visible defects called out from real usage.

## Scope

### 1. Karton PDF — name/title overlap

The Karton template's headerCard rendered the title text overlapping the bottom of the name in the PDF (visible in the live PDF, not in the HTML preview). Fix:

- Reduced `name` fontSize 24 → 22 and set explicit `lineHeight: 1.2` and `marginBottom: 4`.
- Title now has explicit `lineHeight: 1.3` and inherits its position from the new spacing.
- Wrapped the name+title pair in a `headerText` View with `flex: 1, paddingRight: 12` so it claims the available width consistently whether or not there's a photo.

Other templates were spot-checked and don't reproduce the issue.

### 2. Preview right-edge clipping

When the article overflowed the preview frame vertically, the browser added a vertical scrollbar inside the `overflow-y-auto` container, which reduced visible width by ~16px and clipped the right edge of the CV. Fix: add `scrollbar-gutter: stable` to the preview wrapper, so the scrollbar gutter is always reserved and the inner article width is stable whether or not the scrollbar is shown.

### 3. Wide-screen layout (up to 3440×1440)

The editor was capped at `max-w-7xl` (1280px), leaving ~1080px of empty space per side on a 3440px display. Adjustments:

- **Header / Footer / Editor container**: bumped from `max-w-6xl` / `max-w-7xl` to `max-w-[1800px]`.
- **Editor grid**: was a fixed 50/50 split. Now:
  - `lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]` — 40/60 starting at 1024px (form narrower, preview wider).
  - `xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]` — at ≥1280px the form is capped at 520px and the preview claims the rest, so on huge monitors the preview can approach native A4 width while the form stays comfortably narrow.
- **`/sablonok`**: container bumped to `max-w-[1400px]` and the grid now goes `md:grid-cols-3 xl:grid-cols-4` so all 13 templates fit in 4 columns on a wide screen.

Landing and `/peldak` keep their narrower `max-w-6xl` because the content is text-heavy and benefits from a measure under ~70ch.

### 4. Drive-by copy fix

`PhotoUploader`'s helper text claimed the photo was only used by Modern and Minimal. With 13 templates that's no longer true (e.g., Modern, Indusztriális, Korall, Smaragd, Magazin, Karton all use it). Replaced with the neutral *"A kép a böngésződben marad kizárólag."*

## Out of scope

- Resizing the actual A4 article inside the preview to fit super-wide preview areas — keeping the article at 100% width of the preview frame is fine; the inner content scales naturally.
- Reflowing forms into multiple columns on huge screens — vertical form is still the right UX.

## Done when

- Karton PDF renders the title cleanly below the name (no overlap).
- Live preview never clips the right edge regardless of vertical scroll.
- On a 3440×1440 display, the editor fills the screen meaningfully — form on the left at ~520px, preview on the right at A4-like proportions — instead of being lost in the middle.
- `npm run build` succeeds.
