"use client";

import { useCvStore } from "@/store/cv-store";
import { templates, templateIds } from "@/components/templates/registry";
import { cn } from "@/lib/cn";

export function TemplatePicker() {
  const templateId = useCvStore((s) => s.ui.templateId);
  const setTemplate = useCvStore((s) => s.setTemplate);

  return (
    <div className="grid grid-cols-3 gap-2">
      {templateIds.map((id) => {
        const meta = templates[id].meta;
        const active = templateId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTemplate(id)}
            className={cn(
              "rounded-md border p-3 text-left text-xs transition",
              active
                ? "border-accent bg-accent-soft text-accent"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300",
            )}
            aria-pressed={active}
          >
            <span className="block text-sm font-semibold text-current">{meta.name}</span>
            <span className={cn("mt-1 block text-[11px]", active ? "text-accent/80" : "text-zinc-500")}>
              {meta.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
