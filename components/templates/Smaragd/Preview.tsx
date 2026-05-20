import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function SmaragdPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location], " · ");

  return (
    <article className="min-h-[1123px] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="flex items-center gap-8 px-12 py-12 text-white" style={{ backgroundColor: theme.accent }}>
        {personal.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={personal.photo} alt="" className="size-28 shrink-0 rounded-full object-cover ring-4 ring-white/60" />
        ) : (
          <div className="flex size-28 shrink-0 items-center justify-center rounded-full bg-white/15 text-3xl font-bold">
            {(personal.firstName?.[0] || "?") + (personal.lastName?.[0] || "")}
          </div>
        )}
        <div>
          <h1 className="text-[36px] font-semibold leading-tight">{name}</h1>
          {personal.title ? <p className="mt-1 text-base opacity-90">{personal.title}</p> : null}
          {contact ? <p className="mt-3 text-[10px] opacity-85">{contact}</p> : null}
          {(personal.website || personal.linkedin) ? (
            <p className="text-[10px] opacity-85">{joinNonEmpty([personal.website, personal.linkedin], " · ")}</p>
          ) : null}
        </div>
      </header>

      <div className="px-12 py-10 space-y-6">
        {summary ? (
          <Section title="Profil" accent={theme.accent}>
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}
        {experience.length > 0 ? (
          <Section title="Tapasztalat" accent={theme.accent}>
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id} className="grid grid-cols-[5rem_1fr] gap-3">
                  <p className="pt-0.5 text-[10px] uppercase tracking-wider" style={{ color: theme.accent }}>
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <div>
                    <p className="font-semibold text-zinc-950">{e.position}</p>
                    <p className="text-zinc-600">{joinNonEmpty([e.company, e.location])}</p>
                    {e.description ? (
                      <ul className="mt-1 list-disc pl-4 text-zinc-800">
                        {bulletLines(e.description).map((l, i) => <li key={i}>{l}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        {education.length > 0 ? (
          <Section title="Tanulmányok" accent={theme.accent}>
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.id} className="grid grid-cols-[5rem_1fr] gap-3">
                  <p className="pt-0.5 text-[10px] uppercase tracking-wider" style={{ color: theme.accent }}>
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <div>
                    <p className="font-semibold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                    <p className="text-zinc-600">{e.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        <div className="grid grid-cols-2 gap-8">
          {skills.length > 0 ? (
            <Section title="Készségek" accent={theme.accent}>
              <p className="text-zinc-800">{skills.map((s) => s.name).join(" · ")}</p>
            </Section>
          ) : <div />}
          {languages.length > 0 ? (
            <Section title="Nyelvek" accent={theme.accent}>
              <ul className="space-y-0.5 text-zinc-800">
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
      <h2 className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: accent }}>{title}</h2>
      {children}
    </section>
  );
}
