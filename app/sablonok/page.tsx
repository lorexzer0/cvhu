import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { templates, templateIds } from "@/components/templates/registry";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { getSample } from "@/lib/samples";

export const metadata: Metadata = {
  title: "Ingyenes magyar önéletrajz sablonok",
  description:
    "Háromféle ingyenes, ATS-barát önéletrajz sablon: Klasszikus, Modern, Minimal. Válassz, és kezdj neki — regisztráció nélkül.",
};

const samplesByTemplate = {
  klasszikus: { sampleId: "marketing" as const, accent: "#7f1d1d" },
  modern: { sampleId: "it" as const, accent: "#1e3a8a" },
  minimal: { sampleId: "fris-diplomas" as const, accent: "#0f766e" },
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          Sablonok
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Mindhárom sablon ingyenes, vízjel nélkül letölthető. Bármikor válthatsz közöttük a szerkesztőben — az adataid megmaradnak.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {templateIds.map((id) => {
          const meta = templates[id].meta;
          const sample = samplesByTemplate[id];
          const cv = getSample(sample.sampleId);
          return (
            <article key={id} className="flex flex-col gap-4">
              <TemplateThumb templateId={id} cv={cv} accent={sample.accent} />
              <div>
                <h2 className="text-lg font-semibold text-zinc-950">{meta.name}</h2>
                <p className="mt-1 text-sm text-zinc-600">{meta.description}</p>
              </div>
              <Link
                href={`/szerkeszto?template=${id}`}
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
