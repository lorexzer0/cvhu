import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function KreativPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <article className="min-h-[1123px] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="px-12 py-12 text-white" style={{ backgroundColor: theme.accent }}>
        <p className="text-xs uppercase tracking-[0.3em] opacity-80">{personal.title || "Önéletrajz"}</p>
        <h1 className="mt-3 text-[40px] font-bold leading-[1.05] tracking-tight">{name}</h1>
        {contact ? <p className="mt-5 text-[10px] opacity-90">{contact}</p> : null}
      </header>

      <div className="px-12 py-10 space-y-6">
        {summary ? (
          <Section accent={theme.accent} title="Rólam">
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}
        {experience.length > 0 ? (
          <Section accent={theme.accent} title="Tapasztalat">
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id} className="border-l-4 pl-4" style={{ borderColor: theme.accent }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-zinc-950">{e.position || "Pozíció"}</p>
                    <p className="text-[10px] text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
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
          <Section accent={theme.accent} title="Tanulmányok">
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.id} className="border-l-4 pl-4" style={{ borderColor: theme.accent }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-zinc-950">
                      {[e.degree, e.field].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-[10px] text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                  </div>
                  <p className="text-zinc-600">{e.institution}</p>
                  {e.description ? <p className="text-zinc-700">{e.description}</p> : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        <div className="grid grid-cols-2 gap-6">
          {skills.length > 0 ? (
            <Section accent={theme.accent} title="Készségek">
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-full px-3 py-1 text-[10px] font-medium text-white"
                    style={{ backgroundColor: theme.accent }}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </Section>
          ) : <div />}
          {languages.length > 0 ? (
            <Section accent={theme.accent} title="Nyelvek">
              <ul className="space-y-0.5">
                {languages.map((l) => (
                  <li key={l.id}>
                    <span className="font-semibold">{l.name}</span>
                    {l.level ? <span className="text-zinc-600"> · {l.level}</span> : null}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>
        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section accent={theme.accent} title="Egyéb">
            {other.hobbies ? <p><span className="font-semibold">Hobbi: </span>{other.hobbies}</p> : null}
            {other.drivingLicense ? <p><span className="font-semibold">Jogosítvány: </span>{other.drivingLicense}</p> : null}
            {other.references ? <p><span className="font-semibold">Ajánlók: </span>{other.references}</p> : null}
          </Section>
        )}
      </div>
    </article>
  );
}

function Section({ accent, title, children }: { accent: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-sm font-bold uppercase tracking-wider" style={{ color: accent }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
