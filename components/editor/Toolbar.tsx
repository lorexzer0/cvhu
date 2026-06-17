"use client";

import { useRef } from "react";
import { Download, FileUp, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCvStore } from "@/store/cv-store";
import { track } from "@/lib/track";

export function Toolbar() {
  const loadSample = useCvStore((s) => s.loadSample);
  const reset = useCvStore((s) => s.reset);
  const exportJson = useCvStore((s) => s.exportJson);
  const importJson = useCvStore((s) => s.importJson);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleLoadSample() {
    loadSample();
    track("sample");
  }

  function handleReset() {
    if (window.confirm("Biztos törlöd az összes adatot? Ez nem visszavonható.")) {
      reset();
    }
  }

  function handleExport() {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "oneletrajz.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      const result = importJson(text);
      if (!result.ok) {
        window.alert(result.error);
      }
    });
    e.target.value = "";
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="secondary" size="sm" onClick={handleLoadSample}>
        <Sparkles className="size-4" aria-hidden /> Mintaadat
      </Button>
      <Button variant="secondary" size="sm" onClick={handleExport}>
        <Download className="size-4" aria-hidden /> Exportálás JSON
      </Button>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
      >
        <FileUp className="size-4" aria-hidden /> Importálás JSON
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={handleImport}
      />
      <Button variant="ghost" size="sm" onClick={handleReset}>
        <RotateCcw className="size-4" aria-hidden /> Új önéletrajz
      </Button>
    </div>
  );
}
