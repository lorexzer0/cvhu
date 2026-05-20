import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function KlasszikusPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location]);
  const links = joinNonEmpty([personal.website, personal.linkedin]);

  return (
    <article
      className="min-h-[1123px] bg-white px-12 py-12 text-[11px] leading-relaxed text-zinc-900"
      style={{ ["--tpl-accent" as never]: theme.accent, aspectRatio: "210 / 297" }}
    >
      <header className="border-b-2 pb-4" style={{ borderColor: theme.accent }}>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">{name}</h1>
        {personal.title ? (
          <p className="mt-1 text-base font-medium" style={{ color: theme.accent }}>
            {personal.title}
          </p>
        ) : null}
        {(contact || links) && (
          <div className="mt-3 space-y-0.5 text-[10.5px] text-zinc-700">
            {contact ? <p>{contact}</p> : null}
            {links ? <p>{links}</p> : null}
          </div>
        )}
      </header>

      <div className="mt-6 space-y-6">
        {summary ? (
          <Section accent={theme.accent} title="Bemutatkozás">
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}

        {experience.length > 0 ? (
          <Section accent={theme.accent} title="Szakmai tapasztalat">
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">
                      {e.position || "Pozíció"}
                      {e.company ? (
                        <span className="font-normal text-zinc-700"> · {e.company}</span>
                      ) : null}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  {e.location ? (
                    <p className="text-[10px] italic text-zinc-500">{e.location}</p>
                  ) : null}
                  {e.description ? (
                    <ul className="mt-1.5 list-disc pl-5 text-zinc-800">
                      {bulletLines(e.description).map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {education.length > 0 ? (
          <Section accent={theme.accent} title="Tanulmányok">
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">
                      {[e.degree, e.field].filter(Boolean).join(" · ") || "Végzettség"}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  <p className="text-zinc-700">{e.institution}</p>
                  {e.description ? (
                    <p className="mt-1 text-zinc-700">{e.description}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {skills.length > 0 ? (
          <Section accent={theme.accent} title="Készségek">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-zinc-800">
              {skills.map((s) => (
                <li key={s.id} className="flex items-center justify-between">
                  <span>{s.name}</span>
                  {s.level > 0 ? (
                    <span className="ml-3 inline-flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: i < s.level ? theme.accent : "#d4d4d8" }}
                        />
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
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-zinc-800">
              {languages.map((l) => (
                <li key={l.id}>
                  <span className="font-medium">{l.name}</span>
                  {l.level ? <span className="text-zinc-600"> — {l.level}</span> : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section accent={theme.accent} title="Egyéb">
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
  accent,
  title,
  children,
}: {
  accent: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2
        className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em]"
        style={{ color: accent }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
