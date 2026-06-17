import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "cvhu — Ingyenes magyar önéletrajz készítő",
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    lang: "hu",
    background_color: "#fafafa",
    theme_color: "#1e3a8a",
    icons: [{ src: "/icon.png", type: "image/png", sizes: "any" }],
  };
}
