"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Button } from "@/components/ui/Button";
import { getTemplate } from "@/components/templates/registry";
import { buildPdfBlob } from "@/components/templates/build-pdf";
import { pdfFilename } from "@/lib/filename";
import { track } from "@/lib/track";

export function LivePreview() {
  const cv = useCvStore((s) => s.cv);
  const templateId = useCvStore((s) => s.ui.templateId);
  const accent = useCvStore((s) => s.ui.accent);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { Preview } = getTemplate(templateId);

  async function downloadPdf() {
    setBusy(true);
    setError(null);
    try {
      const blob = await buildPdfBlob(templateId, cv, { accent });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = pdfFilename(cv.personal.lastName, cv.personal.firstName);
      document.body.appendChild(a);
      a.click();
      a.remove();
      track("pdf");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nem sikerült létrehozni a PDF-et.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-600">
        <span>Élő előnézet</span>
        <Button variant="primary" size="sm" onClick={downloadPdf} disabled={busy}>
          {busy ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
          ) : (
            <Download className="size-3.5" aria-hidden />
          )}
          Letöltés PDF-ben
        </Button>
      </div>
      {error ? (
        <div className="border-b border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700">
          {error}
        </div>
      ) : null}
      <div
        id="cv-preview-print-area"
        className="max-h-[calc(100vh-12rem)] overflow-y-auto [scrollbar-gutter:stable]"
      >
        <Preview cv={cv} theme={{ accent }} />
      </div>
    </div>
  );
}
