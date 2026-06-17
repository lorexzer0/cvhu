import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sampleMetas, getSample } from "@/lib/samples";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Önéletrajz minták és példák",
  description:
    "Kitöltött magyar önéletrajz minták IT, marketing és friss diplomás pozíciókra. Egy kattintással betölthetők a szerkesztőbe, ingyen.",
  alternates: { canonical: "/peldak" },
};

export default function ExamplesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <JsonLd
        data={breadcrumbLd([
          { name: "Főoldal", path: "/" },
          { name: "Példák", path: "/peldak" },
        ])}
      />
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
          Példák
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Három kitöltött minta különböző szakmákra. Töltsd be valamelyiket egy kattintással és írd át a saját adataidra.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        {sampleMetas.map((s) => {
          const cv = getSample(s.id);
          return (
            <article key={s.id} className="flex flex-col gap-4">
              <Link href={`/peldak/${s.id}`} className="group flex flex-col gap-4">
                <TemplateThumb templateId={s.templateId} cv={cv} accent={s.accent} />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
                    {s.role}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-zinc-950 group-hover:text-accent">
                    {s.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">{s.description}</p>
                </div>
              </Link>
              <Link
                href={`/szerkeszto?sample=${s.id}&template=${s.templateId}&accent=${encodeURIComponent(s.accent)}`}
                className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition hover:opacity-90"
              >
                Indítsd ezzel az adattal
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </article>
          );
        })}
      </div>

      <p className="mt-10 text-xs text-zinc-500">
        Figyelem: a példák kitalált adatokat tartalmaznak. Bármilyen egyezés valós személyekkel a véletlen műve.
      </p>
    </div>
  );
}
