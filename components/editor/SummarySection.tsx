"use client";

import { useCvStore } from "@/store/cv-store";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { Section } from "./Section";

export function SummarySection() {
  const summary = useCvStore((s) => s.cv.summary);
  const setSummary = useCvStore((s) => s.setSummary);

  return (
    <Section
      title="Bemutatkozás"
      description="Pár mondatos önjellemzés. Mutasd be magad, a tapasztalataidat és a céljaidat."
    >
      <Label htmlFor="summary">Bemutatkozó szöveg</Label>
      <Textarea
        id="summary"
        rows={5}
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        placeholder="Lelkes junior frontend fejlesztő, két év React tapasztalattal..."
      />
    </Section>
  );
}
