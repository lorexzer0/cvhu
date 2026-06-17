import type { MetadataRoute } from "next";
import { SITE_URL as baseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/szerkeszto`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/sablonok`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/peldak`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
