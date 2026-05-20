"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCvStore } from "@/store/cv-store";
import { getSample, type SampleId } from "@/lib/samples";
import { templateIds } from "@/components/templates/registry";

const validSamples: SampleId[] = ["it", "marketing", "fris-diplomas"];

export function UrlPrefill() {
  const params = useSearchParams();
  const setCv = useCvStore((s) => s.setCv);
  const setTemplate = useCvStore((s) => s.setTemplate);
  const setAccent = useCvStore((s) => s.setAccent);
  const hydrated = useCvStore((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    const sample = params.get("sample");
    const template = params.get("template");
    const accent = params.get("accent");
    let changed = false;
    if (sample && validSamples.includes(sample as SampleId)) {
      setCv(getSample(sample as SampleId));
      changed = true;
    }
    if (template && templateIds.includes(template as (typeof templateIds)[number])) {
      setTemplate(template);
      changed = true;
    }
    if (accent && /^#[0-9a-fA-F]{6}$/.test(accent)) {
      setAccent(accent);
      changed = true;
    }
    if (changed) {
      const url = new URL(window.location.href);
      url.search = "";
      window.history.replaceState({}, "", url.toString());
    }
  }, [hydrated, params, setCv, setTemplate, setAccent]);

  return null;
}
