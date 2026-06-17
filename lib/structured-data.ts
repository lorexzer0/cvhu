import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, absoluteUrl } from "./site";

// Schema.org JSON-LD builders. Pure data — fed to <JsonLd>. Keeping them here
// means the shapes are testable and reused across pages without drift.

export function webApplicationLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "hu",
    // The whole pitch: free, forever, no paywall.
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "HUF",
    },
    isAccessibleForFree: true,
  };
}

export function faqPageLd(faqs: ReadonlyArray<{ q: string; a: string }>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(
  items: ReadonlyArray<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
