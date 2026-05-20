"use client";

import { Plus } from "lucide-react";
import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Section } from "./Section";
import { RepeatableItemControls } from "./RepeatableItemControls";

export function EducationSection() {
  const items = useCvStore((s) => s.cv.education);
  const updateItem = useCvStore((s) => s.updateItem);
  const addItem = useCvStore((s) => s.addItem);

  return (
    <Section
      title="Tanulmányok"
      description="Iskolák, képzések időrendben visszafelé."
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.id} className="rounded-md border border-zinc-200 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-500">
                {idx + 1}. tanulmány
              </span>
              <RepeatableItemControls
                section="education"
                id={item.id}
                isFirst={idx === 0}
                isLast={idx === items.length - 1}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label>Intézmény</Label>
                <Input
                  value={item.institution}
                  onChange={(e) =>
                    updateItem("education", item.id, { institution: e.target.value })
                  }
                  placeholder="Budapesti Műszaki és Gazdaságtudományi Egyetem"
                />
              </div>
              <div>
                <Label>Végzettség / fokozat</Label>
                <Input
                  value={item.degree}
                  onChange={(e) =>
                    updateItem("education", item.id, { degree: e.target.value })
                  }
                  placeholder="BSc"
                />
              </div>
              <div>
                <Label>Szak / szakirány</Label>
                <Input
                  value={item.field}
                  onChange={(e) =>
                    updateItem("education", item.id, { field: e.target.value })
                  }
                  placeholder="Mérnökinformatikus"
                />
              </div>
              <div>
                <Label>Kezdés (ÉÉÉÉ-HH)</Label>
                <Input
                  value={item.startDate}
                  onChange={(e) =>
                    updateItem("education", item.id, { startDate: e.target.value })
                  }
                  placeholder="2020-09"
                />
              </div>
              <div>
                <Label>Befejezés</Label>
                <Input
                  value={item.endDate}
                  onChange={(e) =>
                    updateItem("education", item.id, { endDate: e.target.value })
                  }
                  placeholder="2024-06"
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Leírás</Label>
                <Textarea
                  value={item.description}
                  onChange={(e) =>
                    updateItem("education", item.id, { description: e.target.value })
                  }
                  rows={3}
                  placeholder="Specializáció, szakdolgozat, díjak..."
                />
              </div>
            </div>
          </div>
        ))}
        <Button variant="secondary" onClick={() => addItem("education")}>
          <Plus className="size-4" aria-hidden /> Új tanulmány
        </Button>
      </div>
    </Section>
  );
}
