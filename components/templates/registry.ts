import type { ComponentType } from "react";
import type { TemplateMeta, TemplateProps } from "./types";
import { KlasszikusPreview } from "./Klasszikus/Preview";
import { ModernPreview } from "./Modern/Preview";
import { MinimalPreview } from "./Minimal/Preview";

export type TemplateId = "klasszikus" | "modern" | "minimal";

type TemplateEntry = {
  meta: TemplateMeta;
  Preview: ComponentType<TemplateProps>;
  loadPdf: () => Promise<ComponentType<TemplateProps>>;
};

export const templates: Record<TemplateId, TemplateEntry> = {
  klasszikus: {
    meta: {
      id: "klasszikus",
      name: "Klasszikus",
      description: "Egyhasábos, formális. ATS-barát, hagyományos pozíciókra ideális.",
    },
    Preview: KlasszikusPreview,
    loadPdf: () => import("./Klasszikus/Pdf").then((m) => m.default),
  },
  modern: {
    meta: {
      id: "modern",
      name: "Modern",
      description: "Színes oldalsáv készségekkel és kontakttal. IT és vállalati pozíciókra.",
    },
    Preview: ModernPreview,
    loadPdf: () => import("./Modern/Pdf").then((m) => m.default),
  },
  minimal: {
    meta: {
      id: "minimal",
      name: "Minimal",
      description: "Tipográfia-központú, sok fehér térrel. Friss diplomásoknak és tervezőknek.",
    },
    Preview: MinimalPreview,
    loadPdf: () => import("./Minimal/Pdf").then((m) => m.default),
  },
};

export const templateIds = Object.keys(templates) as TemplateId[];

export function getTemplate(id: string): TemplateEntry {
  if (id in templates) return templates[id as TemplateId];
  return templates.klasszikus;
}
