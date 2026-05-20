"use client";

import { useCvStore } from "@/store/cv-store";
import { PlaceholderTemplate } from "./PlaceholderTemplate";

export function LivePreview() {
  const cv = useCvStore((s) => s.cv);

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-600">
        Élő előnézet
      </div>
      <div className="max-h-[calc(100vh-12rem)] overflow-y-auto">
        <PlaceholderTemplate cv={cv} />
      </div>
    </div>
  );
}
