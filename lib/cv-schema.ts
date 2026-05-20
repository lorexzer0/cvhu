import { z } from "zod";

export const personalSchema = z.object({
  firstName: z.string().default(""),
  lastName: z.string().default(""),
  title: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  website: z.string().default(""),
  linkedin: z.string().default(""),
  photo: z.string().default(""),
});

export const experienceItemSchema = z.object({
  id: z.string(),
  company: z.string().default(""),
  position: z.string().default(""),
  location: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  description: z.string().default(""),
});

export const educationItemSchema = z.object({
  id: z.string(),
  institution: z.string().default(""),
  degree: z.string().default(""),
  field: z.string().default(""),
  startDate: z.string().default(""),
  endDate: z.string().default(""),
  description: z.string().default(""),
});

export const skillItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  level: z.number().int().min(0).max(5).default(0),
});

export const languageItemSchema = z.object({
  id: z.string(),
  name: z.string().default(""),
  level: z.string().default(""),
});

export const otherSchema = z.object({
  hobbies: z.string().default(""),
  drivingLicense: z.string().default(""),
  references: z.string().default(""),
});

export const cvSchema = z.object({
  personal: personalSchema.default({} as never),
  summary: z.string().default(""),
  experience: z.array(experienceItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
  skills: z.array(skillItemSchema).default([]),
  languages: z.array(languageItemSchema).default([]),
  other: otherSchema.default({} as never),
});

export type Cv = z.infer<typeof cvSchema>;
export type Personal = z.infer<typeof personalSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type SkillItem = z.infer<typeof skillItemSchema>;
export type LanguageItem = z.infer<typeof languageItemSchema>;
export type Other = z.infer<typeof otherSchema>;

export type RepeatableSection = "experience" | "education" | "skills" | "languages";

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function emptyExperience(): ExperienceItem {
  return {
    id: uid(),
    company: "",
    position: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  };
}

export function emptyEducation(): EducationItem {
  return {
    id: uid(),
    institution: "",
    degree: "",
    field: "",
    startDate: "",
    endDate: "",
    description: "",
  };
}

export function emptySkill(): SkillItem {
  return { id: uid(), name: "", level: 0 };
}

export function emptyLanguage(): LanguageItem {
  return { id: uid(), name: "", level: "" };
}

export function emptyItemFor(section: RepeatableSection) {
  switch (section) {
    case "experience":
      return emptyExperience();
    case "education":
      return emptyEducation();
    case "skills":
      return emptySkill();
    case "languages":
      return emptyLanguage();
  }
}

export function emptyCv(): Cv {
  return {
    personal: {
      firstName: "",
      lastName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      photo: "",
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    other: { hobbies: "", drivingLicense: "", references: "" },
  };
}

export function sampleCv(): Cv {
  return {
    personal: {
      firstName: "Anna",
      lastName: "Kovács",
      title: "Junior frontend fejlesztő",
      email: "kovacs.anna@example.com",
      phone: "+36 30 123 4567",
      location: "Budapest, Magyarország",
      website: "annakovacs.dev",
      linkedin: "linkedin.com/in/annakovacs",
      photo: "",
    },
    summary:
      "Lelkes junior frontend fejlesztő, két év React és TypeScript tapasztalattal. Élvezem a tiszta, akadálymentes felhasználói felületek építését és a csapatmunkát. Jelenleg egy SaaS termék fejlesztésén dolgozom.",
    experience: [
      {
        id: uid(),
        company: "Tech Kft.",
        position: "Junior frontend fejlesztő",
        location: "Budapest",
        startDate: "2023-09",
        endDate: "",
        description:
          "React és TypeScript alapú admin felület fejlesztése.\nTeljesítményoptimalizálás (Lighthouse 70 → 95).\nÚj fejlesztők beillesztésének támogatása.",
      },
      {
        id: uid(),
        company: "Webstúdió Bt.",
        position: "Gyakornok",
        location: "Budapest",
        startDate: "2022-06",
        endDate: "2023-08",
        description:
          "Marketing weboldalak fejlesztése HTML, CSS és JavaScript használatával.\nKisebb WordPress plugin testreszabások.",
      },
    ],
    education: [
      {
        id: uid(),
        institution: "Budapesti Műszaki és Gazdaságtudományi Egyetem",
        degree: "BSc",
        field: "Mérnökinformatikus",
        startDate: "2020-09",
        endDate: "2024-06",
        description: "Specializáció: szoftverfejlesztés. Szakdolgozat: akadálymentes webes komponensek.",
      },
    ],
    skills: [
      { id: uid(), name: "React", level: 4 },
      { id: uid(), name: "TypeScript", level: 4 },
      { id: uid(), name: "Tailwind CSS", level: 4 },
      { id: uid(), name: "Node.js", level: 3 },
      { id: uid(), name: "Git", level: 4 },
    ],
    languages: [
      { id: uid(), name: "Magyar", level: "Anyanyelvi" },
      { id: uid(), name: "Angol", level: "C1" },
      { id: uid(), name: "Német", level: "B1" },
    ],
    other: {
      hobbies: "Olvasás, túrázás, fotózás.",
      drivingLicense: "B kategória",
      references: "Kérésre.",
    },
  };
}
