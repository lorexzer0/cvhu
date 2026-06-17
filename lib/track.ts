// Fire-and-forget anonymous event ping. No cookie, no body, no identifier:
// the reverse proxy answers /_e/* with 204 and only the request path is logged,
// so we get aggregate counts with nothing that identifies a user. This is what
// keeps the "no-tracking" promise honest — see docs/phase-9-analytics.md.
export function track(event: string): void {
  if (typeof navigator === "undefined" || typeof navigator.sendBeacon !== "function") return;
  try {
    navigator.sendBeacon(`/_e/${event}`);
  } catch {
    // Analytics must never break the app.
  }
}
