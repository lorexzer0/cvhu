import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function KorallPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article className="min-h-[1123px] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <div className="grid h-full grid-cols-[40%_60%] gap-0">
        <aside className="rounded-none p-9" style={{ backgroundColor: `${theme.accent}14` }}>
          {personal.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={personal.photo} alt="" className="mb-5 size-32 rounded-full object-cover" style={{ outline: `4px solid ${theme.accent}` }} />
          ) : (
            <div className="mb-5 size-32 rounded-full" style={{ backgroundColor: theme.accent }} />
          )}
          <h1 className="text-[26px] font-bold leading-tight text-zinc-950">{name}</h1>
          {personal.title ? <p style={{ color: theme.accent }} className="mt-1 text-sm font-medium">{personal.title}</p> : null}

          <div className="mt-6 space-y-4">
            <SubSection title="Kapcsolat" accent={theme.accent}>
              <ul className="space-y-0.5 text-zinc-700">
                {personal.email ? <li>{personal.email}</li> : null}
                {personal.phone ? <li>{personal.phone}</li> : null}
                {personal.location ? <li>{personal.location}</li> : null}
                {personal.linkedin ? <li>{personal.linkedin}</li> : null}
                {personal.website ? <li>{personal.website}</li> : null}
              </ul>
            </SubSection>

            {skills.length > 0 ? (
              <SubSection title="Készségek" accent={theme.accent}>
                <ul className="space-y-1">
                  {skills.map((s) => (
                    <li key={s.id}>
                      <div className="flex justify-between text-zinc-800">
                        <span>{s.name}</span>
                      </div>
                      {s.level > 0 ? (
                        <div className="mt-0.5 h-1 w-full rounded-full bg-white">
                          <div className="h-1 rounded-full" style={{ width: `${s.level * 20}%`, backgroundColor: theme.accent }} />
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </SubSection>
            ) : null}

            {languages.length > 0 ? (
              <SubSection title="Nyelvek" accent={theme.accent}>
                <ul className="space-y-0.5 text-zinc-800">
                  {languages.map((l) => (
                    <li key={l.id}>
                      <span className="font-semibold">{l.name}</span>
                      {l.level ? <span className="text-zinc-600"> · {l.level}</span> : null}
                    </li>
                  ))}
                </ul>
              </SubSection>
            ) : null}
          </div>
        </aside>

        <div className="p-9">
          {summary ? (
            <Section title="Bemutatkozás" accent={theme.accent}>
              <p className="whitespace-pre-line text-zinc-800">{summary}</p>
            </Section>
          ) : null}
          {experience.length > 0 ? (
            <Section title="Tapasztalat" accent={theme.accent}>
              <div className="space-y-3">
                {experience.map((e) => (
                  <div key={e.id} className="relative pl-4">
                    <span className="absolute left-0 top-1.5 size-2 rounded-full" style={{ backgroundColor: theme.accent }} />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-zinc-950">{e.position}</p>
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
            <Section title="Tanulmányok" accent={theme.accent}>
              <div className="space-y-2">
                {education.map((e) => (
                  <div key={e.id} className="relative pl-4">
                    <span className="absolute left-0 top-1.5 size-2 rounded-full" style={{ backgroundColor: theme.accent }} />
                    <p className="font-semibold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                    <p className="text-zinc-600">{joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}</p>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}
          {(other.hobbies || other.drivingLicense || other.references) && (
            <Section title="Egyéb" accent={theme.accent}>
              {other.drivingLicense ? <p>Jogosítvány: {other.drivingLicense}</p> : null}
              {other.hobbies ? <p>{other.hobbies}</p> : null}
              {other.references ? <p>Ajánlók: {other.references}</p> : null}
            </Section>
          )}
        </div>
      </div>
    </article>
  );
}

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h2 className="mb-2 text-sm font-bold tracking-wide" style={{ color: accent }}>{title}</h2>
      {children}
    </section>
  );
}

function SubSection({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>{title}</h3>
      {children}
    </section>
  );
}
