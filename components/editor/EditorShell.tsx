"use client";

import { Suspense, useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Button } from "@/components/ui/Button";
import { Toolbar } from "./Toolbar";
import { PersonalSection } from "./PersonalSection";
import { SummarySection } from "./SummarySection";
import { ExperienceSection } from "./ExperienceSection";
import { EducationSection } from "./EducationSection";
import { SkillsSection } from "./SkillsSection";
import { LanguagesSection } from "./LanguagesSection";
import { OtherSection } from "./OtherSection";
import { LivePreview } from "./LivePreview";
import { TemplatePicker } from "./TemplatePicker";
import { ThemePicker } from "./ThemePicker";
import { UrlPrefill } from "./UrlPrefill";

export function EditorShell() {
  const hydrated = useCvStore((s) => s.hydrated);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (previewOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [previewOpen]);

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-zinc-500">Betöltés…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1800px] px-4 py-6 sm:px-6">
      <Suspense fallback={null}>
        <UrlPrefill />
      </Suspense>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">Szerkesztő</h1>
          <p className="text-xs text-zinc-500">Az adataid automatikusan mentődnek a böngésződben.</p>
        </div>
        <Toolbar />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
        <div className="space-y-4">
          <PersonalSection />
          <SummarySection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <LanguagesSection />
          <OtherSection />
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-6 space-y-3">
            <TemplatePicker />
            <ThemePicker />
            <LivePreview />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPreviewOpen(true)}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground shadow-lg lg:hidden"
      >
        <Eye className="size-4" aria-hidden /> Előnézet
      </button>

      {previewOpen ? (
        <div className="fixed inset-0 z-40 flex flex-col bg-zinc-900/40 lg:hidden">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3">
            <span className="text-sm font-medium text-zinc-900">Élő előnézet</span>
            <Button variant="ghost" size="sm" onClick={() => setPreviewOpen(false)}>
              <EyeOff className="size-4" aria-hidden /> Bezárás
            </Button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4">
            <TemplatePicker />
            <ThemePicker />
            <LivePreview />
          </div>
        </div>
      ) : null}
    </div>
  );
}
