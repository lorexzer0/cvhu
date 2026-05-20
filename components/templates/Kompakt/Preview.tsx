import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function KompaktPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article
      className="min-h-[1123px] bg-white px-10 py-10 text-[10px] leading-snug text-zinc-900"
      style={{ aspectRatio: "210 / 297" }}
    >
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b pb-3" style={{ borderColor: theme.accent }}>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950">{name}</h1>
          {personal.title ? <p style={{ color: theme.accent }} className="text-xs font-semibold uppercase tracking-wider">{personal.title}</p> : null}
        </div>
        <ul className="text-right text-[9.5px] text-zinc-700">
          {personal.email ? <li>{personal.email}</li> : null}
          {personal.phone ? <li>{personal.phone}</li> : null}
          {personal.location ? <li>{personal.location}</li> : null}
          {personal.linkedin ? <li>{personal.linkedin}</li> : null}
          {personal.website ? <li>{personal.website}</li> : null}
        </ul>
      </header>

      {summary ? (
        <p className="mb-4 whitespace-pre-line text-zinc-800">{summary}</p>
      ) : null}

      <div className="grid grid-cols-[60%_40%] gap-x-6">
        <div className="space-y-4">
          {experience.length > 0 ? (
            <Section accent={theme.accent} title="Tapasztalat">
              <div className="space-y-2">
                {experience.map((e) => (
                  <div key={e.id}>
                    <p className="font-semibold text-zinc-950">{e.position}</p>
                    <p className="text-[9.5px] text-zinc-500">
                      {joinNonEmpty([e.company, e.location, formatDateRange(e.startDate, e.endDate)])}
                    </p>
                    {e.description ? (
                      <ul className="mt-0.5 list-disc pl-4 text-zinc-800">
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
              <div className="space-y-1.5">
                {education.map((e) => (
                  <div key={e.id}>
                    <p className="font-semibold text-zinc-950">
                      {[e.degree, e.field].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-[9.5px] text-zinc-500">
                      {joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}
                    </p>
                    {e.description ? <p className="text-zinc-700">{e.description}</p> : null}
                  </div>
                ))}
              </div>
            </Section>
          ) : null}
        </div>
        <div className="space-y-4">
          {skills.length > 0 ? (
            <Section accent={theme.accent} title="Készségek">
              <ul className="space-y-0.5">
                {skills.map((s) => (
                  <li key={s.id} className="flex justify-between">
                    <span>{s.name}</span>
                    {s.level > 0 ? (
                      <span className="inline-flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="size-1.5 rounded-full" style={{ backgroundColor: i < s.level ? theme.accent : "#d4d4d8" }} />
                        ))}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
          {languages.length > 0 ? (
            <Section accent={theme.accent} title="Nyelvek">
              <ul className="space-y-0.5">
                {languages.map((l) => (
                  <li key={l.id}>
                    <span className="font-semibold">{l.name}</span>
                    {l.level ? <span className="text-zinc-600"> — {l.level}</span> : null}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
          {(other.hobbies || other.drivingLicense || other.references) && (
            <Section accent={theme.accent} title="Egyéb">
              {other.drivingLicense ? <p>Jogosítvány: {other.drivingLicense}</p> : null}
              {other.hobbies ? <p>Hobbi: {other.hobbies}</p> : null}
              {other.references ? <p className="text-zinc-700">Ajánlók: {other.references}</p> : null}
            </Section>
          )}
        </div>
      </div>
    </article>
  );
}

function Section({ accent, title, children }: { accent: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
