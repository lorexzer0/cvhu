"use client";

import { useCvStore } from "@/store/cv-store";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Section } from "./Section";

export function OtherSection() {
  const other = useCvStore((s) => s.cv.other);
  const updateOther = useCvStore((s) => s.updateOther);

  return (
    <Section
      title="Egyéb"
      description="Hobbi, jogosítvány, ajánlók — opcionális kiegészítő mezők."
      defaultOpen={false}
    >
      <div className="space-y-4">
        <div>
          <Label htmlFor="hobbies">Hobbi és érdeklődési kör</Label>
          <Textarea
            id="hobbies"
            rows={2}
            value={other.hobbies}
            onChange={(e) => updateOther({ hobbies: e.target.value })}
            placeholder="Olvasás, túrázás, fotózás."
          />
        </div>
        <div>
          <Label htmlFor="drivingLicense">Jogosítvány</Label>
          <Input
            id="drivingLicense"
            value={other.drivingLicense}
            onChange={(e) => updateOther({ drivingLicense: e.target.value })}
            placeholder="B kategória"
          />
        </div>
        <div>
          <Label htmlFor="references">Ajánlók</Label>
          <Textarea
            id="references"
            rows={2}
            value={other.references}
            onChange={(e) => updateOther({ references: e.target.value })}
            placeholder="Kérésre."
          />
        </div>
      </div>
    </Section>
  );
}
