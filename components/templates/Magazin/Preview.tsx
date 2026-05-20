import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function MagazinPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article className="min-h-[1123px] bg-white px-10 py-10 text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <header className="mb-6 grid grid-cols-[1fr_auto] items-end gap-4 border-b-4 pb-4" style={{ borderColor: theme.accent }}>
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Önéletrajz · {new Date().getFullYear()}</p>
          <h1 className="mt-1 text-[42px] font-black leading-[0.95] tracking-tight text-zinc-950">
            {name}
          </h1>
          {personal.title ? (
            <p className="mt-2 text-base font-semibold" style={{ color: theme.accent }}>{personal.title}</p>
          ) : null}
        </div>
        {personal.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={personal.photo} alt="" className="size-24 rounded-sm object-cover" />
        ) : null}
      </header>

      <p className="mb-6 text-right text-[10px] text-zinc-600">
        {joinNonEmpty([personal.email, personal.phone, personal.location, personal.website, personal.linkedin], " · ")}
      </p>

      {summary ? (
        <p className="mb-6 border-l-4 pl-4 text-base italic text-zinc-700" style={{ borderColor: theme.accent }}>
          „{summary}"
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-5">
          {experience.length > 0 ? (
            <Section title="Tapasztalat" accent={theme.accent}>
              <div className="space-y-3">
                {experience.map((e) => (
                  <div key={e.id}>
                    <p className="font-bold text-zinc-950">{e.position}</p>
                    <p className="text-[10px] text-zinc-500">
                      {joinNonEmpty([e.company, e.location, formatDateRange(e.startDate, e.endDate)])}
                    </p>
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
        </div>
        <div className="space-y-5">
          {education.length > 0 ? (
            <Section title="Tanulmányok" accent={theme.accent}>
              <div className="space-y-2">
                {education.map((e) => (
                  <div key={e.id}>
                    <p className="font-bold text-zinc-950">{[e.degree, e.field].filter(Boolean).join(" · ")}</p>
                    <p className="text-[10px] text-zinc-500">
                      {joinNonEmpty([e.institution, formatDateRange(e.startDate, e.endDate)])}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}
          {skills.length > 0 ? (
            <Section title="Készségek" accent={theme.accent}>
              <p className="text-zinc-800">{skills.map((s) => s.name).join(" · ")}</p>
            </Section>
          ) : null}
          {languages.length > 0 ? (
            <Section title="Nyelvek" accent={theme.accent}>
              <ul className="text-zinc-800">
                {languages.map((l) => (
                  <li key={l.id}>{l.name}{l.level ? ` (${l.level})` : ""}</li>
                ))}
              </ul>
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
    <section>
      <h2 className="mb-2 border-b pb-1 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: accent, borderColor: accent }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
