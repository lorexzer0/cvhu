import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import {
  templates,
  templateIds,
  type TemplateId,
} from "@/components/templates/registry";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured-data";
import { getSample, type SampleId } from "@/lib/samples";

// Only the known templates exist as routes; anything else is a hard 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return templateIds.map((id) => ({ id }));
}

function isTemplateId(id: string): id is TemplateId {
  return id in templates;
}

// Same rotation the gallery uses, so the detail preview matches its thumbnail.
const sampleRotation: SampleId[] = ["marketing", "it", "fris-diplomas"];

function sampleForTemplate(id: TemplateId): SampleId {
  return sampleRotation[templateIds.indexOf(id) % sampleRotation.length];
}

const features = [
  "Teljesen ingyenes, vízjel nélkül",
  "Letöltés valódi, szövegalapú PDF-ben",
  "Magyar ékezetek és név­sorrend támogatása",
  "Az adataid a böngésződben maradnak",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  if (!isTemplateId(id)) return {};
  const meta = templates[id].meta;
  return {
    title: `${meta.name} önéletrajz sablon`,
    description: `${meta.description} Ingyenes, letölthető PDF-ben, regisztráció nélkül.`,
    alternates: { canonical: `/sablonok/${id}` },
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!isTemplateId(id)) notFound();

  const meta = templates[id].meta;
  const cv = getSample(sampleForTemplate(id));
  const editorHref = `/szerkeszto?template=${id}&accent=${encodeURIComponent(meta.defaultAccent)}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Főoldal", path: "/" },
          { name: "Sablonok", path: "/sablonok" },
          { name: meta.name, path: `/sablonok/${id}` },
        ])}
      />

      <nav
        aria-label="Útvonal"
        className="mb-8 flex items-center gap-1 text-sm text-zinc-500"
      >
        <Link href="/" className="transition hover:text-zinc-900">
          Főoldal
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <Link href="/sablonok" className="transition hover:text-zinc-900">
          Sablonok
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <span className="text-zinc-900">{meta.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <TemplateThumb templateId={id} cv={cv} accent={meta.defaultAccent} />
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {meta.name} önéletrajz sablon
          </h1>
          <p className="mt-4 text-lg text-zinc-600">{meta.description}</p>
          <p className="mt-4 text-zinc-600">
            A {meta.name} sablont ingyen használhatod: töltsd ki az űrlapot, nézd élőben,
            ahogy formálódik az önéletrajzod, és töltsd le PDF-ben. Bármikor válthatsz másik
            sablonra vagy színre — az adataid megmaradnak.
          </p>

          <ul className="mt-6 space-y-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-zinc-700">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={editorHref}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
            >
              Próbáld ki ezt a sablont
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/sablonok"
              className="inline-flex h-11 items-center rounded-md border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
            >
              Összes sablon
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
