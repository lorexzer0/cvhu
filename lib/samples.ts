import type { Cv } from "./cv-schema";

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export type SampleId = "it" | "marketing" | "fris-diplomas";

export type SampleMeta = {
  id: SampleId;
  title: string;
  role: string;
  description: string;
  templateId: "klasszikus" | "modern" | "minimal";
  accent: string;
};

export const sampleMetas: SampleMeta[] = [
  {
    id: "it",
    title: "Junior frontend fejlesztő",
    role: "IT",
    description: "Két év tapasztalat, React és TypeScript, Modern sablon navy színnel.",
    templateId: "modern",
    accent: "#1e3a8a",
  },
  {
    id: "marketing",
    title: "Marketing menedzser",
    role: "Marketing",
    description: "Öt év B2B tapasztalat, kampánymenedzsment, Klasszikus sablon bordó színnel.",
    templateId: "klasszikus",
    accent: "#7f1d1d",
  },
  {
    id: "fris-diplomas",
    title: "Friss diplomás közgazdász",
    role: "Friss diplomás",
    description: "Vékony tapasztalat, gyakornoki munkák, Minimal sablon türkiz színnel.",
    templateId: "minimal",
    accent: "#0f766e",
  },
];

export function getSample(id: SampleId): Cv {
  return samples[id]();
}

const samples: Record<SampleId, () => Cv> = {
  it: () => ({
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
  }),
  marketing: () => ({
    personal: {
      firstName: "Péter",
      lastName: "Nagy",
      title: "Marketing menedzser",
      email: "nagy.peter@example.com",
      phone: "+36 20 987 6543",
      location: "Budapest, Magyarország",
      website: "",
      linkedin: "linkedin.com/in/nagypeter",
      photo: "",
    },
    summary:
      "Tapasztalt B2B marketing szakember öt év eredménnyel a SaaS és e-kereskedelmi területen. Erősségem az adatvezérelt kampánytervezés és a tartalomstratégia kialakítása. Csapatvezetői tapasztalattal rendelkezem.",
    experience: [
      {
        id: uid(),
        company: "SaaSify Zrt.",
        position: "Marketing menedzser",
        location: "Budapest",
        startDate: "2021-04",
        endDate: "",
        description:
          "Hatfős marketing csapat vezetése.\nKampányok tervezése és kivitelezése (éves költés: 60M Ft).\nLead generálás 180%-os növelése 18 hónap alatt.\nTartalom- és SEO-stratégia kialakítása.",
      },
      {
        id: uid(),
        company: "Webshop Kft.",
        position: "Marketing specialista",
        location: "Budapest",
        startDate: "2019-02",
        endDate: "2021-03",
        description:
          "Google Ads és Meta Ads kampányok kezelése.\nE-mail marketing automatizációk építése (HubSpot).\nKonverzió-optimalizálás (CRO).",
      },
    ],
    education: [
      {
        id: uid(),
        institution: "Budapesti Corvinus Egyetem",
        degree: "MSc",
        field: "Marketing",
        startDate: "2017-09",
        endDate: "2019-06",
        description: "Szakdolgozat: B2B SaaS növekedési csatornák hatékonyságának összehasonlítása.",
      },
      {
        id: uid(),
        institution: "Budapesti Corvinus Egyetem",
        degree: "BA",
        field: "Gazdálkodás és menedzsment",
        startDate: "2014-09",
        endDate: "2017-06",
        description: "",
      },
    ],
    skills: [
      { id: uid(), name: "Google Ads", level: 5 },
      { id: uid(), name: "Meta Ads", level: 4 },
      { id: uid(), name: "HubSpot", level: 4 },
      { id: uid(), name: "GA4", level: 4 },
      { id: uid(), name: "SEO", level: 4 },
      { id: uid(), name: "Csapatvezetés", level: 4 },
    ],
    languages: [
      { id: uid(), name: "Magyar", level: "Anyanyelvi" },
      { id: uid(), name: "Angol", level: "C2" },
    ],
    other: {
      hobbies: "Hosszútávfutás, kerékpározás, podcastok.",
      drivingLicense: "B kategória",
      references: "Kérésre.",
    },
  }),
  "fris-diplomas": () => ({
    personal: {
      firstName: "Eszter",
      lastName: "Tóth",
      title: "Friss diplomás közgazdász",
      email: "toth.eszter@example.com",
      phone: "+36 70 555 1212",
      location: "Szeged, Magyarország",
      website: "",
      linkedin: "linkedin.com/in/tothEszter",
      photo: "",
    },
    summary:
      "Frissen végzett közgazdász, érdeklődési területem a pénzügyi elemzés és a vállalati stratégia. Egyetemi évek alatt két szakmai gyakorlatot teljesítettem. Keresem az első teljes munkaidős pozíciómat egy ambiciózus csapatban.",
    experience: [
      {
        id: uid(),
        company: "Erste Bank",
        position: "Pénzügyi elemző gyakornok",
        location: "Budapest",
        startDate: "2024-06",
        endDate: "2024-08",
        description:
          "Heti riportok készítése a hitelportfólióról.\nAdatkonszolidáció Excelben és Power BI-ban.",
      },
      {
        id: uid(),
        company: "Diákszövetség",
        position: "Pénzügyi koordinátor (önkéntes)",
        location: "Szeged",
        startDate: "2022-09",
        endDate: "2024-05",
        description:
          "Éves költségvetés tervezése (~12M Ft).\nElszámolások és pályázatok kezelése.",
      },
    ],
    education: [
      {
        id: uid(),
        institution: "Szegedi Tudományegyetem",
        degree: "BA",
        field: "Közgazdaságtan",
        startDate: "2021-09",
        endDate: "2024-06",
        description: "Súlyozott átlag: 4,6. Szakdolgozat: KKV-k finanszírozási döntései.",
      },
    ],
    skills: [
      { id: uid(), name: "Excel", level: 4 },
      { id: uid(), name: "Power BI", level: 3 },
      { id: uid(), name: "SQL", level: 2 },
      { id: uid(), name: "Pénzügyi modellezés", level: 3 },
    ],
    languages: [
      { id: uid(), name: "Magyar", level: "Anyanyelvi" },
      { id: uid(), name: "Angol", level: "B2" },
      { id: uid(), name: "Német", level: "A2" },
    ],
    other: {
      hobbies: "Kerékpározás, főzés, könyvklub.",
      drivingLicense: "B kategória",
      references: "Dr. Szabó László (témavezető) — kérésre.",
    },
  }),
};
