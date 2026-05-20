import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function NaplementePreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  const gradient = `linear-gradient(135deg, ${theme.accent} 0%, #f97316 55%, #fbbf24 100%)`;

  return (
    <article className="min-h-[1123px] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="relative px-12 py-14 text-white" style={{ background: gradient }}>
        <p className="text-[10px] uppercase tracking-[0.3em] opacity-80">{personal.title || "Önéletrajz"}</p>
        <h1 className="mt-3 text-[44px] font-extrabold leading-[1.02] tracking-tight">{name}</h1>
        {contact ? <p className="mt-5 text-[10px] opacity-95">{contact}</p> : null}
        <div className="absolute -bottom-3 left-12 right-12 h-6 rounded-md bg-white shadow" />
      </header>

      <div className="px-12 pb-10 pt-10 space-y-6">
        {summary ? (
          <Section title="Bemutatkozás" accent={theme.accent}>
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}
        {experience.length > 0 ? (
          <Section title="Tapasztalat" accent={theme.accent}>
            <div className="space-y-3">
              {experience.map((e) => (
                <div key={e.id} className="rounded-md border border-zinc-200 px-3 py-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">{e.position}</p>
                    <p className="rounded-full px-2 py-0.5 text-[9.5px] font-medium text-white" style={{ backgroundColor: theme.accent }}>
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  <p className="text-zinc-600">{joinNonEmpty([e.company, e.location])}</p>
                  {e.description ? (
                    <ul className="mt-1 list-disc pl-4 text-zinc-800">
                      {bulletLines(e.description).map((l, i) => <li key={i}>{l}</li>)}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        {education.length > 0 ? (
          <Section title="Tanulmányok" accent={theme.accent}>
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.id} className="rounded-md border border-zinc-200 px-3 py-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                    <p className="text-[10px] text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                  </div>
                  <p className="text-zinc-600">{e.institution}</p>
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        <div className="grid grid-cols-2 gap-6">
          {skills.length > 0 ? (
            <Section title="Készségek" accent={theme.accent}>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span key={s.id} className="rounded-full border px-2 py-0.5 text-[10px] font-medium" style={{ borderColor: theme.accent, color: theme.accent }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </Section>
          ) : <div />}
          {languages.length > 0 ? (
            <Section title="Nyelvek" accent={theme.accent}>
              <ul className="space-y-0.5">
                {languages.map((l) => (
                  <li key={l.id}><span className="font-semibold">{l.name}</span>{l.level ? <span className="text-zinc-600"> · {l.level}</span> : null}</li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>
        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section title="Egyéb" accent={theme.accent}>
            {other.drivingLicense ? <p>Jogosítvány: {other.drivingLicense}</p> : null}
            {other.hobbies ? <p>{other.hobbies}</p> : null}
            {other.references ? <p>Ajánlók: {other.references}</p> : null}
          </Section>
        )}
      </div>
    </article>
  );
}

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-bold" style={{ color: accent }}>{title}</h2>
      {children}
    </section>
  );
}
