import type { MetadataRoute } from "next";
import { SITE_URL as baseUrl } from "@/lib/site";
import { templateIds } from "@/components/templates/registry";
import { sampleMetas } from "@/lib/samples";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/szerkeszto`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/sablonok`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/peldak`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...templateIds.map((id) => ({
      url: `${baseUrl}/sablonok/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...sampleMetas.map((s) => ({
      url: `${baseUrl}/peldak/${s.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
