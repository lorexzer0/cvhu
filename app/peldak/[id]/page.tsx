import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { sampleMetas, getSample, type SampleId } from "@/lib/samples";
import { templates } from "@/components/templates/registry";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/structured-data";

// Only the known samples exist as routes; anything else is a hard 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return sampleMetas.map((s) => ({ id: s.id }));
}

function findSample(id: string) {
  return sampleMetas.find((s) => s.id === id);
}

// "2023-09" -> "2023.09"; empty end date -> "jelenleg".
function formatRange(start: string, end: string): string {
  const fmt = (d: string) => d.replace("-", ".");
  return `${fmt(start)} – ${end ? fmt(end) : "jelenleg"}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const s = findSample(id);
  if (!s) return {};
  return {
    title: `${s.title} — önéletrajz minta`,
    description: `${s.description} Ingyenes magyar önéletrajz minta, egy kattintással betölthető a szerkesztőbe.`,
    alternates: { canonical: `/peldak/${id}` },
  };
}

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = findSample(id);
  if (!s) notFound();

  const cv = getSample(s.id as SampleId);
  const templateName = templates[s.templateId].meta.name;
  const editorHref = `/szerkeszto?sample=${s.id}&template=${s.templateId}&accent=${encodeURIComponent(s.accent)}`;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd
        data={breadcrumbLd([
          { name: "Főoldal", path: "/" },
          { name: "Példák", path: "/peldak" },
          { name: s.title, path: `/peldak/${s.id}` },
        ])}
      />

      <nav aria-label="Útvonal" className="mb-8 flex items-center gap-1 text-sm text-zinc-500">
        <Link href="/" className="transition hover:text-zinc-900">
          Főoldal
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <Link href="/peldak" className="transition hover:text-zinc-900">
          Példák
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <span className="text-zinc-900">{s.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <TemplateThumb templateId={s.templateId} cv={cv} accent={s.accent} />
        </div>

        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-accent">{s.role}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {s.title} — önéletrajz minta
          </h1>
          <p className="mt-4 text-lg text-zinc-600">{cv.summary}</p>
          <p className="mt-3 text-sm text-zinc-500">
            {templateName} sablon · {s.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={editorHref}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
            >
              Indítsd ezzel az adattal
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/peldak"
              className="inline-flex h-11 items-center rounded-md border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
            >
              Összes példa
            </Link>
          </div>

          <section className="mt-12 space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950">Tapasztalat</h2>
              <ul className="mt-3 space-y-3">
                {cv.experience.map((e) => (
                  <li key={e.id}>
                    <p className="text-sm font-medium text-zinc-900">
                      {e.position} · {e.company}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {formatRange(e.startDate, e.endDate)}
                      {e.location ? ` · ${e.location}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-zinc-950">Tanulmányok</h2>
              <ul className="mt-3 space-y-3">
                {cv.education.map((ed) => (
                  <li key={ed.id}>
                    <p className="text-sm font-medium text-zinc-900">
                      {ed.degree}
                      {ed.field ? ` — ${ed.field}` : ""}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {ed.institution} · {formatRange(ed.startDate, ed.endDate)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {cv.skills.length > 0 ? (
              <div>
                <h2 className="text-lg font-semibold text-zinc-950">Készségek</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cv.skills.map((sk) => (
                    <li
                      key={sk.id}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {sk.name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {cv.languages.length > 0 ? (
              <div>
                <h2 className="text-lg font-semibold text-zinc-950">Nyelvek</h2>
                <ul className="mt-3 space-y-1">
                  {cv.languages.map((l) => (
                    <li key={l.id} className="text-sm text-zinc-700">
                      {l.name} — {l.level}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
