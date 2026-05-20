import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function AkademiaiPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";
  const contact = joinNonEmpty([personal.email, personal.phone, personal.location], " · ");
  const links = joinNonEmpty([personal.website, personal.linkedin], " · ");

  return (
    <article
      className="min-h-[1123px] bg-white px-14 py-12 text-[11px] leading-relaxed text-zinc-900"
      style={{ aspectRatio: "210 / 297" }}
    >
      <header className="border-b-4 border-double pb-5 text-center" style={{ borderColor: theme.accent }}>
        <h1 className="text-[26px] font-semibold tracking-[0.05em] text-zinc-950">
          {name.toUpperCase()}
        </h1>
        {personal.title ? (
          <p className="mt-1 text-sm text-zinc-600">{personal.title}</p>
        ) : null}
        {(contact || links) && (
          <div className="mt-3 space-y-0.5 text-[10px] text-zinc-700">
            {contact ? <p>{contact}</p> : null}
            {links ? <p>{links}</p> : null}
          </div>
        )}
      </header>

      <div className="mt-6 space-y-5">
        {summary ? (
          <Section accent={theme.accent} title="Összefoglaló">
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </Section>
        ) : null}
        {experience.length > 0 ? (
          <Section accent={theme.accent} title="Szakmai tapasztalat">
            <div className="space-y-3">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">
                      {e.position}
                      {e.company ? <span className="font-normal"> — {e.company}</span> : null}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  {e.location ? <p className="text-[10px] text-zinc-500">{e.location}</p> : null}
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
          <Section accent={theme.accent} title="Tudományos végzettség">
            <div className="space-y-2">
              {education.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">
                      {[e.degree, e.field].filter(Boolean).join(", ")}
                    </p>
                    <p className="text-[10px] text-zinc-500">
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  <p className="italic text-zinc-700">{e.institution}</p>
                  {e.description ? <p className="text-zinc-700">{e.description}</p> : null}
                </div>
              ))}
            </div>
          </Section>
        ) : null}
        {skills.length > 0 ? (
          <Section accent={theme.accent} title="Kompetenciák">
            <p className="text-zinc-800">{skills.map((s) => s.name).join(", ")}</p>
          </Section>
        ) : null}
        {languages.length > 0 ? (
          <Section accent={theme.accent} title="Nyelvtudás">
            <p className="text-zinc-800">
              {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(", ")}
            </p>
          </Section>
        ) : null}
        {(other.hobbies || other.drivingLicense || other.references) && (
          <Section accent={theme.accent} title="Kiegészítő információk">
            <dl className="text-zinc-800">
              {other.hobbies ? <div><dt className="inline font-medium">Érdeklődés: </dt><dd className="inline">{other.hobbies}</dd></div> : null}
              {other.drivingLicense ? <div><dt className="inline font-medium">Jogosítvány: </dt><dd className="inline">{other.drivingLicense}</dd></div> : null}
              {other.references ? <div><dt className="inline font-medium">Ajánlók: </dt><dd className="inline">{other.references}</dd></div> : null}
            </dl>
          </Section>
        )}
      </div>
    </article>
  );
}

function Section({ accent, title, children }: { accent: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2
        className="mb-1.5 border-b pb-0.5 text-[10px] font-semibold uppercase tracking-[0.25em]"
        style={{ color: accent, borderColor: accent }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
