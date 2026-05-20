import type { Cv } from "@/lib/cv-schema";

export type Theme = {
  accent: string;
};

export type TemplateProps = {
  cv: Cv;
  theme: Theme;
};

export type TemplateMeta = {
  id: string;
  name: string;
  description: string;
};
