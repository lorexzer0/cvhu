import Link from "next/link";
import { ArrowRight, FileDown, Lock, Sparkles } from "lucide-react";
import { templates, templateIds } from "@/components/templates/registry";
import { TemplateThumb } from "@/components/site/TemplateThumb";
import { Faq } from "@/components/site/Faq";
import { getSample } from "@/lib/samples";

const steps = [
  {
    n: "1",
    title: "Töltsd ki az adataidat",
    body: "Egy egyszerű űrlapba beírod a tapasztalataidat, tanulmányaidat és készségeidet.",
  },
  {
    n: "2",
    title: "Válassz sablont és színt",
    body: "Háromféle sablon és több színkombináció közül választhatsz. Bármikor válthatsz.",
  },
  {
    n: "3",
    title: "Letöltöd PDF-ben",
    body: "Egy kattintással letöltöd a profi minőségű PDF-et. Nincs vízjel, nincs regisztráció.",
  },
];

const benefits = [
  {
    icon: FileDown,
    title: "Tényleg ingyenes",
    body: "Nincs „Pro” verzió, nincs vízjel, nincs rejtett ár. Soha.",
  },
  {
    icon: Lock,
    title: "Privát adatkezelés",
    body: "Az adataid a böngésződben maradnak. Nincs szerver, nincs követés.",
  },
  {
    icon: Sparkles,
    title: "ATS-barát sablonok",
    body: "A sablonok átmennek a HR-rendszerek automatikus szűrésén.",
  },
];

const samplesByTemplate = {
  klasszikus: { sampleId: "marketing" as const, accent: "#7f1d1d" },
  modern: { sampleId: "it" as const, accent: "#1e3a8a" },
  minimal: { sampleId: "fris-diplomas" as const, accent: "#0f766e" },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 sm:py-28">
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
            Ingyenes · Regisztráció nélkül · Adataid nálad maradnak
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Készítsd el a magyar önéletrajzodat ingyen — pár perc alatt.
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600">
            Töltsd ki az űrlapot, nézd élőben, hogyan formálódik az önéletrajzod, és töltsd le PDF-ben.
            Nincs fizetős verzió, nincs vízjel, nincs felhasználói fiók.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/szerkeszto"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
            >
              Készítsd el most
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/sablonok"
              className="inline-flex h-11 items-center rounded-md border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
            >
              Sablonok megtekintése
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Hogyan működik?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.n} className="rounded-lg border border-zinc-200 bg-white p-6">
                <div className="flex size-8 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                  {step.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-950">{step.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Sablonok
            </h2>
            <Link
              href="/sablonok"
              className="text-sm font-medium text-accent transition hover:opacity-80"
            >
              Az összes →
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {templateIds.map((id) => {
              const meta = templates[id].meta;
              const sample = samplesByTemplate[id];
              const cv = getSample(sample.sampleId);
              return (
                <Link
                  key={id}
                  href={`/szerkeszto?template=${id}`}
                  className="group flex flex-col gap-3"
                >
                  <TemplateThumb templateId={id} cv={cv} accent={sample.accent} />
                  <div>
                    <h3 className="text-base font-semibold text-zinc-950 group-hover:text-accent">
                      {meta.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600">{meta.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Miért minket válassz?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex flex-col gap-3">
                <b.icon className="size-6 text-accent" aria-hidden />
                <h3 className="text-lg font-semibold text-zinc-950">{b.title}</h3>
                <p className="text-sm text-zinc-600">{b.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/szerkeszto"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
            >
              Indítsd most
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <Faq />
    </div>
  );
}
