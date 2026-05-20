import type { ComponentType } from "react";
import type { TemplateMeta, TemplateProps } from "./types";
import { KlasszikusPreview } from "./Klasszikus/Preview";
import { ModernPreview } from "./Modern/Preview";
import { MinimalPreview } from "./Minimal/Preview";
import { AkademiaiPreview } from "./Akademiai/Preview";
import { KreativPreview } from "./Kreativ/Preview";
import { KompaktPreview } from "./Kompakt/Preview";
import { TipografiaPreview } from "./Tipografia/Preview";
import { IndusztrialisPreview } from "./Indusztrialis/Preview";
import { KorallPreview } from "./Korall/Preview";
import { SmaragdPreview } from "./Smaragd/Preview";
import { NaplementePreview } from "./Naplemente/Preview";
import { MagazinPreview } from "./Magazin/Preview";
import { KartonPreview } from "./Karton/Preview";

export type TemplateId =
  | "klasszikus"
  | "modern"
  | "minimal"
  | "akademiai"
  | "kreativ"
  | "kompakt"
  | "tipografia"
  | "indusztrialis"
  | "korall"
  | "smaragd"
  | "naplemente"
  | "magazin"
  | "karton";

type TemplateEntry = {
  meta: TemplateMeta & { defaultAccent: string };
  Preview: ComponentType<TemplateProps>;
  loadPdf: () => Promise<ComponentType<TemplateProps>>;
};

export const templates: Record<TemplateId, TemplateEntry> = {
  klasszikus: {
    meta: {
      id: "klasszikus",
      name: "Klasszikus",
      description: "Egyhasábos, formális. ATS-barát, hagyományos pozíciókra ideális.",
      defaultAccent: "#1e3a8a",
    },
    Preview: KlasszikusPreview,
    loadPdf: () => import("./Klasszikus/Pdf").then((m) => m.default),
  },
  modern: {
    meta: {
      id: "modern",
      name: "Modern",
      description: "Színes oldalsáv készségekkel és kontakttal. IT és vállalati pozíciókra.",
      defaultAccent: "#1e3a8a",
    },
    Preview: ModernPreview,
    loadPdf: () => import("./Modern/Pdf").then((m) => m.default),
  },
  minimal: {
    meta: {
      id: "minimal",
      name: "Minimal",
      description: "Tipográfia-központú, sok fehér térrel. Friss diplomásoknak és tervezőknek.",
      defaultAccent: "#0f766e",
    },
    Preview: MinimalPreview,
    loadPdf: () => import("./Minimal/Pdf").then((m) => m.default),
  },
  akademiai: {
    meta: {
      id: "akademiai",
      name: "Akadémiai",
      description: "Europass-szellem, dupla határvonalú, központosított fejléc. Kutatóknak, orvosoknak.",
      defaultAccent: "#1f2937",
    },
    Preview: AkademiaiPreview,
    loadPdf: () => import("./Akademiai/Pdf").then((m) => m.default),
  },
  kreativ: {
    meta: {
      id: "kreativ",
      name: "Kreatív",
      description: "Élénk színes fejléc, vastag tipográfia. Marketingeseknek, designereknek.",
      defaultAccent: "#7c3aed",
    },
    Preview: KreativPreview,
    loadPdf: () => import("./Kreativ/Pdf").then((m) => m.default),
  },
  kompakt: {
    meta: {
      id: "kompakt",
      name: "Kompakt",
      description: "Két hasáb, sűrű információtartalom, kis betűméret. Tapasztalt szakembereknek.",
      defaultAccent: "#0891b2",
    },
    Preview: KompaktPreview,
    loadPdf: () => import("./Kompakt/Pdf").then((m) => m.default),
  },
  tipografia: {
    meta: {
      id: "tipografia",
      name: "Tipográfia",
      description: "Óriási név a fejlécben, sok légtér. Kreatív és vezetői pozíciókra.",
      defaultAccent: "#dc2626",
    },
    Preview: TipografiaPreview,
    loadPdf: () => import("./Tipografia/Pdf").then((m) => m.default),
  },
  indusztrialis: {
    meta: {
      id: "indusztrialis",
      name: "Indusztriális",
      description: "Sötét oldalsáv, monospaced dátumok. Mérnököknek, fejlesztőknek.",
      defaultAccent: "#f59e0b",
    },
    Preview: IndusztrialisPreview,
    loadPdf: () => import("./Indusztrialis/Pdf").then((m) => m.default),
  },
  korall: {
    meta: {
      id: "korall",
      name: "Korall",
      description: "Meleg, lágy oldalsáv kerek fényképpel. Ügyfélközpontú pozíciókra.",
      defaultAccent: "#e11d48",
    },
    Preview: KorallPreview,
    loadPdf: () => import("./Korall/Pdf").then((m) => m.default),
  },
  smaragd: {
    meta: {
      id: "smaragd",
      name: "Smaragd",
      description: "Színes, teljes szélességű fejléc fotóval. Pénzügyi és tanácsadói szerepekre.",
      defaultAccent: "#047857",
    },
    Preview: SmaragdPreview,
    loadPdf: () => import("./Smaragd/Pdf").then((m) => m.default),
  },
  naplemente: {
    meta: {
      id: "naplemente",
      name: "Naplemente",
      description: "Élénk gradiens fejléc, kártyás tartalmi blokkok. Vendéglátáshoz, kreatív iparághoz.",
      defaultAccent: "#db2777",
    },
    Preview: NaplementePreview,
    loadPdf: () => import("./Naplemente/Pdf").then((m) => m.default),
  },
  magazin: {
    meta: {
      id: "magazin",
      name: "Magazin",
      description: "Szerkesztőségi elrendezés idézettel és két hasábbal. PR-hoz, kommunikációhoz.",
      defaultAccent: "#0f172a",
    },
    Preview: MagazinPreview,
    loadPdf: () => import("./Magazin/Pdf").then((m) => m.default),
  },
  karton: {
    meta: {
      id: "karton",
      name: "Karton",
      description: "Kártyás layout finom árnyékokkal. Startup és tech pozíciókra.",
      defaultAccent: "#2563eb",
    },
    Preview: KartonPreview,
    loadPdf: () => import("./Karton/Pdf").then((m) => m.default),
  },
};

export const templateIds = Object.keys(templates) as TemplateId[];

export function getTemplate(id: string): TemplateEntry {
  if (id in templates) return templates[id as TemplateId];
  return templates.klasszikus;
}
