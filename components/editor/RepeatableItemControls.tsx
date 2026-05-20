"use client";

import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { RepeatableSection } from "@/lib/cv-schema";
import { useCvStore } from "@/store/cv-store";

type Props = {
  section: RepeatableSection;
  id: string;
  isFirst: boolean;
  isLast: boolean;
};

export function RepeatableItemControls({ section, id, isFirst, isLast }: Props) {
  const moveItem = useCvStore((s) => s.moveItem);
  const removeItem = useCvStore((s) => s.removeItem);

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => moveItem(section, id, "up")}
        disabled={isFirst}
        aria-label="Mozgatás felfelé"
      >
        <ArrowUp className="size-4" aria-hidden />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => moveItem(section, id, "down")}
        disabled={isLast}
        aria-label="Mozgatás lefelé"
      >
        <ArrowDown className="size-4" aria-hidden />
      </Button>
      <Button
        variant="danger"
        size="sm"
        onClick={() => removeItem(section, id)}
        aria-label="Eltávolítás"
      >
        <Trash2 className="size-4" aria-hidden />
      </Button>
    </div>
  );
}
