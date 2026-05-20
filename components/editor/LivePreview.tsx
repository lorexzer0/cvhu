"use client";

import { useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Button } from "@/components/ui/Button";
import { getTemplate } from "@/components/templates/registry";
import { buildPdfBlob } from "@/components/templates/build-pdf";

export function LivePreview() {
  const cv = useCvStore((s) => s.cv);
  const templateId = useCvStore((s) => s.ui.templateId);
  const accent = useCvStore((s) => s.ui.accent);
  const [busy, setBusy] = useState(false);

  const { Preview } = getTemplate(templateId);

  async function openPdf() {
    setBusy(true);
    try {
      const blob = await buildPdfBlob(templateId, cv, { accent });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-600">
        <span>Élő előnézet</span>
        <Button variant="secondary" size="sm" onClick={openPdf} disabled={busy}>
          {busy ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
          ) : (
            <ExternalLink className="size-3.5" aria-hidden />
          )}
          PDF megnyitása
        </Button>
      </div>
      <div className="max-h-[calc(100vh-12rem)] overflow-y-auto">
        <Preview cv={cv} theme={{ accent }} />
      </div>
    </div>
  );
}
