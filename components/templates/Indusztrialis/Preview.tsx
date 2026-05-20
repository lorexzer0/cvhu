import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function IndusztrialisPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article className="grid min-h-[1123px] grid-cols-[32%_68%] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <aside className="relative bg-zinc-900 p-8 text-zinc-200">
        <div className="absolute left-0 top-0 h-1 w-full" style={{ backgroundColor: theme.accent }} />
        {personal.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={personal.photo} alt="" className="mb-5 size-24 rounded-sm object-cover ring-2 ring-white/30" />
        ) : null}
        <h2 className="mb-2 mt-2 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.accent }}>Kapcsolat</h2>
        <ul className="space-y-0.5 text-[10px]">
          {personal.email ? <li>{personal.email}</li> : null}
          {personal.phone ? <li>{personal.phone}</li> : null}
          {personal.location ? <li>{personal.location}</li> : null}
          {personal.linkedin ? <li>{personal.linkedin}</li> : null}
          {personal.website ? <li>{personal.website}</li> : null}
        </ul>
        {skills.length > 0 ? (
          <>
            <h2 className="mb-2 mt-5 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.accent }}>Készségek</h2>
            <ul className="space-y-1.5">
              {skills.map((s) => (
                <li key={s.id}>
                  <p className="text-[10px]">{s.name}</p>
                  {s.level > 0 ? (
                    <div className="mt-0.5 h-0.5 w-full bg-white/20">
                      <div className="h-0.5" style={{ width: `${s.level * 20}%`, backgroundColor: theme.accent }} />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {languages.length > 0 ? (
          <>
            <h2 className="mb-2 mt-5 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: theme.accent }}>Nyelvek</h2>
            <ul className="space-y-0.5 text-[10px]">
              {languages.map((l) => (
                <li key={l.id}>{l.name}{l.level ? ` — ${l.level}` : ""}</li>
              ))}
            </ul>
          </>
        ) : null}
      </aside>

      <div className="px-10 py-10">
        <header className="border-b border-zinc-300 pb-4">
          <h1 className="text-3xl font-bold uppercase tracking-tight text-zinc-950">{name}</h1>
          {personal.title ? <p style={{ color: theme.accent }} className="mt-1 text-sm font-bold uppercase tracking-widest">{personal.title}</p> : null}
        </header>

        <div className="mt-6 space-y-5">
          {summary ? (
            <Section accent={theme.accent} title="Profil">
              <p className="whitespace-pre-line text-zinc-800">{summary}</p>
            </Section>
          ) : null}
          {experience.length > 0 ? (
            <Section accent={theme.accent} title="Tapasztalat">
              <div className="space-y-3">
                {experience.map((e) => (
                  <div key={e.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-zinc-950">{e.position}</p>
                      <p className="text-[10px] font-mono text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                    </div>
                    <p className="text-zinc-600">{joinNonEmpty([e.company, e.location])}</p>
                    {e.description ? (
                      <ul className="mt-1 list-disc pl-5 text-zinc-800">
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
                  <div key={e.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                      <p className="text-[10px] font-mono text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                    </div>
                    <p className="text-zinc-600">{e.institution}</p>
                  </div>
                ))}
              </div>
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
      <h2 className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em]">
        <span className="inline-block size-2" style={{ backgroundColor: accent }} />
        <span style={{ color: accent }}>{title}</span>
      </h2>
      {children}
    </section>
  );
}
