// Single source of truth for site-wide constants used by metadata,
// sitemap, robots, and structured data. Keep the canonical origin here so
// no file hardcodes the URL twice.
export const SITE_URL = "https://cvhu.hu";
export const SITE_NAME = "cvhu";
export const SITE_TITLE = "cvhu — Ingyenes magyar önéletrajz készítő";
export const SITE_DESCRIPTION =
  "Készítsd el a magyar önéletrajzodat ingyen, regisztráció nélkül. Több sablon, élő előnézet, letöltés PDF-ben.";

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
