import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function TipografiaPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const last = personal.lastName || "Vezetéknév";
  const first = personal.firstName || "Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ");

  return (
    <article className="min-h-[1123px] bg-white px-16 py-20 text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="mb-10">
        <h1 className="text-[64px] font-light leading-[0.95] tracking-[-0.04em] text-zinc-950">
          {last}
          <br />
          <span style={{ color: theme.accent }}>{first}.</span>
        </h1>
        <div className="mt-6 h-1 w-20" style={{ backgroundColor: theme.accent }} />
        {personal.title ? (
          <p className="mt-4 text-base font-medium text-zinc-700">{personal.title}</p>
        ) : null}
        {contact ? <p className="mt-1 text-[10px] text-zinc-500">{contact}</p> : null}
      </header>

      <div className="space-y-8">
        {summary ? (
          <p className="whitespace-pre-line text-zinc-700">{summary}</p>
        ) : null}

        {experience.length > 0 ? (
          <Section title="Tapasztalat">
            <div className="space-y-5">
              {experience.map((e) => (
                <div key={e.id}>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <p className="mt-0.5 text-base font-medium text-zinc-950">{e.position}</p>
                  <p className="text-zinc-600">{joinNonEmpty([e.company, e.location])}</p>
                  {e.description ? (
                    <ul className="mt-2 list-disc pl-4 text-zinc-800">
                      {bulletLines(e.description).map((l, i) => <li key={i}>{l}</li>)}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {education.length > 0 ? (
          <Section title="Tanulmányok">
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.id}>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <p className="mt-0.5 font-medium text-zinc-950">
                    {[e.degree, e.field].filter(Boolean).join(" · ")}
                  </p>
                  <p className="text-zinc-600">{e.institution}</p>
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        <div className="grid grid-cols-2 gap-x-12">
          {skills.length > 0 ? (
            <Section title="Készségek">
              <p className="text-zinc-800">{skills.map((s) => s.name).join(", ")}</p>
            </Section>
          ) : <div />}
          {languages.length > 0 ? (
            <Section title="Nyelvek">
              <ul className="text-zinc-800">
                {languages.map((l) => (
                  <li key={l.id}>{l.name}{l.level ? ` (${l.level})` : ""}</li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>

        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section title="Egyéb">
            {other.drivingLicense ? <p className="text-zinc-700">Jogosítvány — {other.drivingLicense}</p> : null}
            {other.hobbies ? <p className="text-zinc-700">{other.hobbies}</p> : null}
            {other.references ? <p className="text-zinc-700">Ajánlók: {other.references}</p> : null}
          </Section>
        )}
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-400">{title}</h2>
      {children}
    </section>
  );
}
