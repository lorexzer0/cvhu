"use client";

import { useCvStore } from "@/store/cv-store";
import { cn } from "@/lib/cn";

const presets = [
  { name: "Navy", value: "#1e3a8a" },
  { name: "Erdő", value: "#065f46" },
  { name: "Bordó", value: "#7f1d1d" },
  { name: "Grafit", value: "#27272a" },
  { name: "Szilva", value: "#581c87" },
  { name: "Türkiz", value: "#0f766e" },
];

export function ThemePicker() {
  const accent = useCvStore((s) => s.ui.accent);
  const setAccent = useCvStore((s) => s.setAccent);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-700">Kiemelőszín</span>
        <label className="flex items-center gap-1 text-[10px] text-zinc-500">
          Egyéni
          <input
            type="color"
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="h-6 w-8 cursor-pointer rounded border border-zinc-300 bg-white"
            aria-label="Egyéni szín választása"
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((p) => {
          const active = accent.toLowerCase() === p.value.toLowerCase();
          return (
            <button
              key={p.value}
              type="button"
              onClick={() => setAccent(p.value)}
              className={cn(
                "size-7 rounded-full border-2 transition",
                active ? "border-zinc-900 ring-2 ring-zinc-300" : "border-white shadow",
              )}
              style={{ backgroundColor: p.value }}
              aria-label={`Szín: ${p.name}`}
              aria-pressed={active}
              title={p.name}
            />
          );
        })}
      </div>
    </div>
  );
}
