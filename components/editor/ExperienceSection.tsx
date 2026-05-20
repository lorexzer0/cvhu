"use client";

import { Plus } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Section } from "./Section";
import { RepeatableItemControls } from "./RepeatableItemControls";

export function ExperienceSection() {
  const items = useCvStore((s) => s.cv.experience);
  const updateItem = useCvStore((s) => s.updateItem);
  const addItem = useCvStore((s) => s.addItem);

  return (
    <Section
      title="Tapasztalat"
      description="Munkahelyek időrendben visszafelé (legutóbbi elöl)."
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.id} className="rounded-md border border-zinc-200 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-500">
                {idx + 1}. tapasztalat
              </span>
              <RepeatableItemControls
                section="experience"
                id={item.id}
                isFirst={idx === 0}
                isLast={idx === items.length - 1}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label>Pozíció</Label>
                <Input
                  value={item.position}
                  onChange={(e) =>
                    updateItem("experience", item.id, { position: e.target.value })
                  }
                  placeholder="Junior frontend fejlesztő"
                />
              </div>
              <div>
                <Label>Cég</Label>
                <Input
                  value={item.company}
                  onChange={(e) =>
                    updateItem("experience", item.id, { company: e.target.value })
                  }
                  placeholder="Tech Kft."
                />
              </div>
              <div>
                <Label>Helyszín</Label>
                <Input
                  value={item.location}
                  onChange={(e) =>
                    updateItem("experience", item.id, { location: e.target.value })
                  }
                  placeholder="Budapest"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label>Kezdés (ÉÉÉÉ-HH)</Label>
                  <Input
                    value={item.startDate}
                    onChange={(e) =>
                      updateItem("experience", item.id, { startDate: e.target.value })
                    }
                    placeholder="2023-09"
                  />
                </div>
                <div>
                  <Label>Befejezés</Label>
                  <Input
                    value={item.endDate}
                    onChange={(e) =>
                      updateItem("experience", item.id, { endDate: e.target.value })
                    }
                    placeholder="Üres = Jelenleg"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <Label>Leírás (egy sorban egy pont)</Label>
                <Textarea
                  value={item.description}
                  onChange={(e) =>
                    updateItem("experience", item.id, { description: e.target.value })
                  }
                  rows={4}
                  placeholder={"React és TypeScript admin felület fejlesztése.\nTeljesítményoptimalizálás (Lighthouse 70 → 95)."}
                />
              </div>
            </div>
          </div>
        ))}
        <Button variant="secondary" onClick={() => addItem("experience")}>
          <Plus className="size-4" aria-hidden /> Új tapasztalat
        </Button>
      </div>
    </Section>
  );
}
