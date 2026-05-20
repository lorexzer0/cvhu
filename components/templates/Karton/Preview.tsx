import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function KartonPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article className="min-h-[1123px] bg-zinc-50 px-10 py-10 text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="mb-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950">{name}</h1>
            {personal.title ? <p style={{ color: theme.accent }} className="mt-1 text-base font-semibold">{personal.title}</p> : null}
          </div>
          {personal.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={personal.photo} alt="" className="size-20 rounded-lg object-cover" />
          ) : null}
        </div>
        <p className="mt-3 text-[10px] text-zinc-600">
          {joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ")}
        </p>
      </header>

      <div className="space-y-3">
        {summary ? (
          <Card title="Bemutatkozás" accent={theme.accent}>
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Card>
        ) : null}
        {experience.length > 0 ? (
          <Card title="Tapasztalat" accent={theme.accent}>
            <div className="space-y-3">
              {experience.map((e) => (
                <div key={e.id}>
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
          </Card>
        ) : null}
        {education.length > 0 ? (
          <Card title="Tanulmányok" accent={theme.accent}>
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                    <p className="text-[10px] text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                  </div>
                  <p className="text-zinc-600">{e.institution}</p>
                </div>
              ))}
            </div>
          </Card>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          {skills.length > 0 ? (
            <Card title="Készségek" accent={theme.accent}>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span key={s.id} className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-800">{s.name}</span>
                ))}
              </div>
            </Card>
          ) : <div />}
          {languages.length > 0 ? (
            <Card title="Nyelvek" accent={theme.accent}>
              <ul className="space-y-0.5">
                {languages.map((l) => (
                  <li key={l.id}><span className="font-semibold">{l.name}</span>{l.level ? <span className="text-zinc-600"> · {l.level}</span> : null}</li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>
        {(other.hobbies || other.drivingLicense || other.references) && (
          <Card title="Egyéb" accent={theme.accent}>
            {other.drivingLicense ? <p>Jogosítvány: {other.drivingLicense}</p> : null}
            {other.hobbies ? <p>{other.hobbies}</p> : null}
            {other.references ? <p>Ajánlók: {other.references}</p> : null}
          </Card>
        )}
      </div>
    </article>
  );
}

function Card({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: accent }}>{title}</h2>
      {children}
    </section>
  );
}
