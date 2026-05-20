"use client";

import { Plus } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Section } from "./Section";
import { RepeatableItemControls } from "./RepeatableItemControls";

const levelOptions = [
  { value: 0, label: "Nincs megadva" },
  { value: 1, label: "Kezdő" },
  { value: 2, label: "Alap" },
  { value: 3, label: "Középhaladó" },
  { value: 4, label: "Haladó" },
  { value: 5, label: "Szakértő" },
];

export function SkillsSection() {
  const items = useCvStore((s) => s.cv.skills);
  const updateItem = useCvStore((s) => s.updateItem);
  const addItem = useCvStore((s) => s.addItem);

  return (
    <Section
      title="Készségek"
      description="Szakmai és technikai készségek. A szint megjelenítése opcionális."
    >
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="grid items-end gap-2 rounded-md border border-zinc-200 p-3 sm:grid-cols-[1fr_180px_auto]"
          >
            <div>
              <Label>Készség</Label>
              <Input
                value={item.name}
                onChange={(e) => updateItem("skills", item.id, { name: e.target.value })}
                placeholder="React"
              />
            </div>
            <div>
              <Label>Szint</Label>
              <select
                value={item.level}
                onChange={(e) =>
                  updateItem("skills", item.id, { level: Number(e.target.value) as 0 | 1 | 2 | 3 | 4 | 5 })
                }
                className="block h-[38px] w-full rounded-md border border-zinc-300 bg-white px-2 text-sm text-zinc-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {levelOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <RepeatableItemControls
              section="skills"
              id={item.id}
              isFirst={idx === 0}
              isLast={idx === items.length - 1}
            />
          </div>
        ))}
        <Button variant="secondary" onClick={() => addItem("skills")}>
          <Plus className="size-4" aria-hidden /> Új készség
        </Button>
      </div>
    </Section>
  );
}
