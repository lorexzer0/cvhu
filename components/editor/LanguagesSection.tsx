"use client";

import { Plus } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Section } from "./Section";
import { RepeatableItemControls } from "./RepeatableItemControls";

export function LanguagesSection() {
  const items = useCvStore((s) => s.cv.languages);
  const updateItem = useCvStore((s) => s.updateItem);
  const addItem = useCvStore((s) => s.addItem);

  return (
    <Section
      title="Nyelvek"
      description="Beszélt nyelvek és szintjük (pl. C1, B2, anyanyelvi)."
    >
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="grid items-end gap-2 rounded-md border border-zinc-200 p-3 sm:grid-cols-[1fr_1fr_auto]"
          >
            <div>
              <Label>Nyelv</Label>
              <Input
                value={item.name}
                onChange={(e) => updateItem("languages", item.id, { name: e.target.value })}
                placeholder="Angol"
              />
            </div>
            <div>
              <Label>Szint</Label>
              <Input
                value={item.level}
                onChange={(e) => updateItem("languages", item.id, { level: e.target.value })}
                placeholder="C1"
              />
            </div>
            <RepeatableItemControls
              section="languages"
              id={item.id}
              isFirst={idx === 0}
              isLast={idx === items.length - 1}
            />
          </div>
        ))}
        <Button variant="secondary" onClick={() => addItem("languages")}>
          <Plus className="size-4" aria-hidden /> Új nyelv
        </Button>
      </div>
    </Section>
  );
}
