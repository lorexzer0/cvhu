import { getTemplate } from "@/components/templates/registry";
import type { Cv } from "@/lib/cv-schema";

type Props = {
  templateId: string;
  cv: Cv;
  accent: string;
  scale?: number;
};

export function TemplateThumb({ templateId, cv, accent, scale = 0.42 }: Props) {
  const { Preview } = getTemplate(templateId);
  const inverse = `${(100 / scale).toFixed(2)}%`;
  return (
    <div className="relative aspect-[210/297] w-full overflow-hidden rounded-md border border-zinc-200 bg-white shadow-sm">
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left"
        style={{
          transform: `scale(${scale})`,
          width: inverse,
          height: inverse,
        }}
      >
        <Preview cv={cv} theme={{ accent }} />
      </div>
    </div>
  );
}
