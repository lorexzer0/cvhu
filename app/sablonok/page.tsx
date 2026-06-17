import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { templates, templateIds } from "@/components/templates/registry";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured-data";
import { getSample, type SampleId } from "@/lib/samples";

// Derived from the registry so the count never drifts from reality.
const templateCount = templateIds.length;

export const metadata: Metadata = {
  title: `${templateCount} ingyenes önéletrajz sablon`,
  description: `${templateCount} ingyenes, ATS-barát magyar önéletrajz sablon — Klasszikustól Kreatívig. Válassz, és kezdj neki regisztráció nélkül, letöltés PDF-ben.`,
  alternates: { canonical: "/sablonok" },
};

const sampleRotation: SampleId[] = ["marketing", "it", "fris-diplomas"];

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbLd([
          { name: "Főoldal", path: "/" },
          { name: "Sablonok", path: "/sablonok" },
        ])}
      />
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          Sablonok
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          {templateCount} ingyenes sablon. Bármelyik letölthető vízjel nélkül, és a szerkesztőben bármikor válthatsz közöttük — az adataid megmaradnak.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-3 xl:grid-cols-4">
        {templateIds.map((id, idx) => {
          const meta = templates[id].meta;
          const sampleId = sampleRotation[idx % sampleRotation.length];
          const cv = getSample(sampleId);
          return (
            <article key={id} className="flex flex-col gap-4">
              <Link href={`/sablonok/${id}`} className="group flex flex-col gap-4">
                <TemplateThumb templateId={id} cv={cv} accent={meta.defaultAccent} />
                <div>
                  <h2 className="text-lg font-semibold text-zinc-950 group-hover:text-accent">
                    {meta.name}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">{meta.description}</p>
                </div>
              </Link>
              <Link
                href={`/szerkeszto?template=${id}&accent=${encodeURIComponent(meta.defaultAccent)}`}
                className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition hover:opacity-90"
              >
                Próbáld ki
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
