"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  type Cv,
  type Personal,
  type Other,
  type RepeatableSection,
  type ExperienceItem,
  type EducationItem,
  type SkillItem,
  type LanguageItem,
  cvSchema,
  emptyCv,
  emptyItemFor,
  sampleCv,
} from "@/lib/cv-schema";

type ItemPatch<S extends RepeatableSection> = S extends "experience"
  ? Partial<ExperienceItem>
  : S extends "education"
  ? Partial<EducationItem>
  : S extends "skills"
  ? Partial<SkillItem>
  : S extends "languages"
  ? Partial<LanguageItem>
  : never;

type Ui = {
  templateId: string;
  accent: string;
};

type CvStore = {
  cv: Cv;
  ui: Ui;
  hydrated: boolean;
  setHydrated: () => void;

  updatePersonal: (patch: Partial<Personal>) => void;
  setSummary: (s: string) => void;
  updateOther: (patch: Partial<Other>) => void;

  addItem: (section: RepeatableSection) => void;
  updateItem: <S extends RepeatableSection>(section: S, id: string, patch: ItemPatch<S>) => void;
  removeItem: (section: RepeatableSection, id: string) => void;
  moveItem: (section: RepeatableSection, id: string, direction: "up" | "down") => void;

  setTemplate: (id: string) => void;
  setAccent: (color: string) => void;

  loadSample: () => void;
  setCv: (cv: Cv) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (json: string) => { ok: true } | { ok: false; error: string };
};

const STORAGE_KEY = "cvhun:cv:v1";

export const useCvStore = create<CvStore>()(
  persist(
    (set, get) => ({
      cv: emptyCv(),
      ui: { templateId: "klasszikus", accent: "#1e3a8a" },
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),

      updatePersonal: (patch) =>
        set((state) => ({ cv: { ...state.cv, personal: { ...state.cv.personal, ...patch } } })),
      setSummary: (s) => set((state) => ({ cv: { ...state.cv, summary: s } })),
      updateOther: (patch) =>
        set((state) => ({ cv: { ...state.cv, other: { ...state.cv.other, ...patch } } })),

      addItem: (section) =>
        set((state) => ({
          cv: { ...state.cv, [section]: [...state.cv[section], emptyItemFor(section)] },
        })),

      updateItem: (section, id, patch) =>
        set((state) => ({
          cv: {
            ...state.cv,
            [section]: state.cv[section].map((item) =>
              item.id === id ? { ...item, ...patch } : item,
            ),
          },
        })),

      removeItem: (section, id) =>
        set((state) => ({
          cv: { ...state.cv, [section]: state.cv[section].filter((item) => item.id !== id) },
        })),

      moveItem: (section, id, direction) =>
        set((state) => {
          const items = [...state.cv[section]];
          const idx = items.findIndex((i) => i.id === id);
          if (idx === -1) return state;
          const swap = direction === "up" ? idx - 1 : idx + 1;
          if (swap < 0 || swap >= items.length) return state;
          [items[idx], items[swap]] = [items[swap], items[idx]];
          return { cv: { ...state.cv, [section]: items } };
        }),

      setTemplate: (id) => set((state) => ({ ui: { ...state.ui, templateId: id } })),
      setAccent: (color) => set((state) => ({ ui: { ...state.ui, accent: color } })),

      loadSample: () => set({ cv: sampleCv() }),
      setCv: (cv) => set({ cv }),
      reset: () => set({ cv: emptyCv() }),

      exportJson: () => JSON.stringify(get().cv, null, 2),
      importJson: (json) => {
        try {
          const parsed = JSON.parse(json);
          const result = cvSchema.safeParse(parsed);
          if (!result.success) {
            return { ok: false, error: "Érvénytelen önéletrajz formátum." };
          }
          set({ cv: result.data });
          return { ok: true };
        } catch {
          return { ok: false, error: "Érvénytelen JSON." };
        }
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cv: state.cv, ui: state.ui }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);
