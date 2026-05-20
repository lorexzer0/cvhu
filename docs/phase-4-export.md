# Phase 4 — Export + polish

**Goal:** A user can click one button and get a PDF. Plus the small things that make the builder feel finished: accent color, photo upload, mobile layout.

## Scope

### Download

- `Letöltés PDF-ben` button in the editor toolbar.
- Uses `@react-pdf/renderer`'s `pdf()` to render to a Blob, then triggers download via `<a download>` with filename `Önéletrajz_<LastName>_<FirstName>.pdf` (falls back to `Onletrajz.pdf` if name is empty; ASCII-safe).
- Loading state while rendering (large CVs or first render can take ~1 second).

### Color picker

- `components/editor/ThemePicker.tsx` — 6 preset accent colors (navy, deep-green, burgundy, charcoal, plum, teal) + an `<input type="color">` for custom.
- Selected accent lives in the Zustand store under `ui.accent`.
- Both `Preview.tsx` and `Pdf.tsx` of each template accept and apply `theme.accent`.

### Photo upload

- In `PersonalSection`: file input restricted to `image/jpeg, image/png`.
- Client-side resize/compress to max 600×600px JPEG using a `<canvas>`; result stored as a base64 data URL in `personal.photo`.
- Show preview thumbnail with a "Eltávolítás" button.
- Hard limit: refuse files >5MB before reading; warn if base64 result is >500KB.
- `Klasszikus` ignores the photo; `Modern` shows it in the sidebar; `Minimal` shows it as a small round avatar.

### Mobile responsiveness

- Below `md` (768px): single column. Form takes full width. A floating bottom-right "Előnézet" button opens the preview as a full-screen modal/sheet.
- Above `md`: side-by-side. Preview is sticky.
- Make sure the form is usable with the on-screen keyboard up (sticky toolbar avoided on mobile).

### Print fallback

- `@media print` rules so `Ctrl+P` on the preview produces a clean printout even without our PDF flow. Hides the form, expands the preview to A4.

### Misc polish

- `Új önéletrajz` confirms before wiping data.
- Schema-validation errors (e.g., bad email) shown inline below the field, not as a global banner.
- Toast on "Mentve" when autosave fires (subtle, bottom-right, auto-dismiss).

## Out of scope (this phase)

- Share-via-URL — nice idea but base64 URLs get long; deferred.
- DOCX export — `@react-pdf` can't do it; would require a different library and isn't worth it for v1.

## Done when

- A first-time user can produce a downloaded PDF in under 10 minutes.
- The PDF visually matches the on-screen preview.
- Photo upload works on Chrome, Firefox, Safari.
- Mobile layout (tested at 375px width) is usable.
- `npm run build` produces no warnings.
