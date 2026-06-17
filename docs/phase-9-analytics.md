# Phase 9 — Non-volatile aggregate analytics

**Goal:** Know how many people actually use the tool — visits and key in-app actions — **without spending a dime** and **without breaking the "no-tracking" promise** the product is marketed on.

## Principle: aggregate, not individual

"Non-volatile" here means **the numbers persist on a server we control**, not that an identifier is forced to persist on the user's device. We deliberately do **not**:

- set cookies or write to `localStorage` for analytics,
- fingerprint the browser (canvas, fonts, screen, etc.),
- assign any per-user / per-device ID,
- send data to a third party.

Because nothing is stored on or read from the user's device for analytics, this needs **no consent banner** under the ePrivacy directive, and because we keep only anonymised aggregates it stays clean under GDPR. This is what lets the landing page keep saying *"nincs követés"* honestly. See `docs/vision.md` (Privacy by default).

> If any future step would attach a durable per-user identifier, it stops being this phase and needs an explicit decision + a consent flow. Don't cross that line silently.

## What ships

Nothing in the app bundle is required for **visit** counting — it all lives on the VPS (`docs/phase-8-docker.md`). Only the optional event beacon (step 2) touches app code.

### 1. Visits — reverse-proxy access log + GoAccess (zero app code)

The app already runs behind a reverse proxy (Caddy/nginx) that writes an access log. Point GoAccess at it for a live, single-file HTML dashboard:

```bash
# Caddy example (JSON log). Run on the VPS, or in a tiny sidecar container.
goaccess /var/log/caddy/access.log \
  --log-format=CADDY \
  --anonymize-ip \
  -o /opt/cvhu.hu/stats/index.html \
  --real-time-html
```

- `--anonymize-ip` masks the last octet so **no storable personal data** lands in the report.
- Output is one static HTML file. Serve it behind HTTP basic-auth (a one-line proxy directive) so it isn't public.
- Cost: $0. No container required (GoAccess is a single binary), no database.

**Caddy** needs structured logging enabled for the site:

```caddyfile
cvhu.hu {
  reverse_proxy 127.0.0.1:${HOST_PORT}
  log {
    output file /var/log/caddy/access.log
    format json
  }
}
```

**nginx** already writes `access.log` in the `combined` format; use `--log-format=COMBINED` and a `map` to anonymise IPs if you don't want GoAccess to do it.

### 2. In-app events — anonymous beacon (small app code)

PDF generation is **100% client-side** (`components/templates/build-pdf.ts` → `pdf().toBlob()`, called from `components/editor/LivePreview.tsx`). The server never sees a download, so server logs can't count it. To count downloads (and other key actions) we emit a fire-and-forget ping with **no body, no cookie, no identifier**:

```ts
// LivePreview.tsx, inside downloadPdf() after a.click()
navigator.sendBeacon("/_e/pdf");
```

Other useful, equally anonymous events: `"/_e/sample"` (Mintaadat), `"/_e/share"` (share link), `"/_e/template/<id>"` (template chosen). Keep the path the *only* signal — never append query data.

The proxy answers `/_e/*` with `204` and logs the hit. **No Next route, no backend, no storage beyond the log line:**

```caddyfile
handle /_e/* {
  respond 204
}
```

```nginx
location /_e/ { return 204; }   # still written to access.log
```

GoAccess then reports hits per `/_e/*` path = your funnel (visits → sample loaded → PDF downloaded), fully anonymous. `navigator.sendBeacon` neither reads nor writes anything on the device, so it stays consent-free.

> A small wrapper in `lib/track.ts` keeps call sites tidy and makes it trivial to no-op in dev:
> ```ts
> export function track(event: string) {
>   if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
>     navigator.sendBeacon(`/_e/${event}`);
>   }
> }
> ```

### 3. Optional upgrade — self-hosted Umami (only if you want dashboards)

If the GoAccess report isn't enough and you want charts/retention:

- Run **Umami** in Docker next to the app; it can reuse the VPS Postgres (ports 5432/5433 are already bound — confirm one is free or add a dedicated DB).
- Configure it **cookieless** (Umami's default is already privacy-friendly; disable any IP/UA storage you don't need).
- Still $0, still GDPR-friendly, still no consent banner if kept anonymous.

Trade-off: adds a container + a DB to operate and back up. **Start with GoAccess** (steps 1–2); only add Umami if you outgrow it.

## Honesty step (required if step 2 ships)

Add one line near the footer / privacy note so the "no-tracking" claim stays precise:

> *"Anonim, összesített látogatottsági statisztikát vezetünk — sütik és személyes azonosítás nélkül."*

This is consistent with, not a contradiction of, the privacy pitch: we count events, we never identify people.

## Out of scope

- Any per-user/per-session identifier, fingerprint, or evercookie.
- Third-party analytics SaaS (Google Analytics, etc.).
- A/B testing infrastructure.
- Storing raw client IPs (always anonymise at the proxy).

## Done when

- GoAccess produces a protected `stats/index.html` from the proxy log with IPs anonymised.
- (If shipped) the PDF-download beacon shows up as `/_e/pdf` hits in the report, with no cookies set (verify in DevTools → Application → Cookies is empty).
- The footer note about anonymous aggregate stats is live.
- No analytics code reads or writes `localStorage`/cookies; `npm run build` stays warning-free.
