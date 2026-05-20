import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function MinimalPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contactLine = joinNonEmpty(
    [personal.email, personal.phone, personal.location, personal.website, personal.linkedin],
    " · ",
  );

  return (
    <article className="min-h-[1123px] bg-white px-14 py-16 text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="text-center">
        <h1
          className="text-4xl font-light tracking-tight"
          style={{ color: theme.accent }}
        >
          {name}
        </h1>
        {personal.title ? (
          <p className="mt-2 text-sm font-medium text-zinc-700">{personal.title}</p>
        ) : null}
        {contactLine ? (
          <p className="mt-3 text-[10px] text-zinc-500">{contactLine}</p>
        ) : null}
      </header>
      <hr className="my-6 border-zinc-200" />

      <div className="space-y-8">
        {summary ? (
          <Section title="Bemutatkozás" accent={theme.accent}>
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}

        {experience.length > 0 ? (
          <Section title="Tapasztalat" accent={theme.accent}>
            <div className="space-y-5">
              {experience.map((e) => (
                <div key={e.id} className="grid grid-cols-[6rem_1fr] gap-4">
                  <p className="text-[10px] text-zinc-500">
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <div>
                    <p className="font-medium text-zinc-950">{e.position || "Pozíció"}</p>
                    <p className="text-zinc-600">{joinNonEmpty([e.company, e.location])}</p>
                    {e.description ? (
                      <ul className="mt-2 list-disc pl-4 text-zinc-800">
                        {bulletLines(e.description).map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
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
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.id} className="grid grid-cols-[6rem_1fr] gap-4">
                  <p className="text-[10px] text-zinc-500">
                    {formatDateRange(e.startDate, e.endDate)}
                  </p>
                  <div>
                    <p className="font-medium text-zinc-950">
                      {[e.degree, e.field].filter(Boolean).join(" · ") || "Végzettség"}
                    </p>
                    <p className="text-zinc-600">{e.institution}</p>
                    {e.description ? (
                      <p className="mt-1 text-zinc-700">{e.description}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {(skills.length > 0 || languages.length > 0) && (
          <div className="grid grid-cols-2 gap-8">
            {skills.length > 0 ? (
              <Section title="Készségek" accent={theme.accent}>
                <p className="text-zinc-800">{skills.map((s) => s.name).join(" · ")}</p>
              </Section>
            ) : (
              <div />
            )}
            {languages.length > 0 ? (
              <Section title="Nyelvek" accent={theme.accent}>
                <ul className="space-y-0.5 text-zinc-800">
                  {languages.map((l) => (
                    <li key={l.id}>
                      <span className="font-medium">{l.name}</span>
                      {l.level ? <span className="text-zinc-600"> — {l.level}</span> : null}
                    </li>
                  ))}
                </ul>
              </Section>
            ) : null}
          </div>
        )}

        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section title="Egyéb" accent={theme.accent}>
            <dl className="space-y-0.5 text-zinc-800">
              {other.hobbies ? (
                <div>
                  <dt className="inline font-medium">Hobbi: </dt>
                  <dd className="inline">{other.hobbies}</dd>
                </div>
              ) : null}
              {other.drivingLicense ? (
                <div>
                  <dt className="inline font-medium">Jogosítvány: </dt>
                  <dd className="inline">{other.drivingLicense}</dd>
                </div>
              ) : null}
              {other.references ? (
                <div>
                  <dt className="inline font-medium">Ajánlók: </dt>
                  <dd className="inline">{other.references}</dd>
                </div>
              ) : null}
            </dl>
          </Section>
        )}
      </div>
    </article>
  );
}

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2
        className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em]"
        style={{ color: accent }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
