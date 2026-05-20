import type { TemplateProps } from "../types";
import { bulletLines, formatDateRange, fullName, joinNonEmpty } from "../shared";

export function ModernPreview({ cv, theme }: TemplateProps) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const name = fullName(personal.lastName, personal.firstName) || "Vezetéknév Keresztnév";

  return (
    <article className="grid min-h-[1123px] grid-cols-[34%_66%] bg-white text-[11px] leading-relaxed text-zinc-900" style={{ aspectRatio: "210 / 297" }}>
      <aside
        className="p-8 text-white"
        style={{ backgroundColor: theme.accent }}
      >
        {personal.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={personal.photo}
            alt=""
            className="mb-5 size-28 rounded-full object-cover"
          />
        ) : null}
        <SidebarTitle>Kapcsolat</SidebarTitle>
        <ul className="space-y-1 text-[10.5px] text-white/90">
          {personal.email ? <li>{personal.email}</li> : null}
          {personal.phone ? <li>{personal.phone}</li> : null}
          {personal.location ? <li>{personal.location}</li> : null}
          {personal.website ? <li>{personal.website}</li> : null}
          {personal.linkedin ? <li>{personal.linkedin}</li> : null}
        </ul>

        {skills.length > 0 ? (
          <>
            <SidebarTitle className="mt-6">Készségek</SidebarTitle>
            <ul className="space-y-1.5">
              {skills.map((s) => (
                <li key={s.id}>
                  <div className="flex items-center justify-between text-[10.5px] text-white/90">
                    <span>{s.name}</span>
                  </div>
                  {s.level > 0 ? (
                    <div className="mt-1 h-1 w-full rounded bg-white/20">
                      <div
                        className="h-1 rounded bg-white"
                        style={{ width: `${s.level * 20}%` }}
                      />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {languages.length > 0 ? (
          <>
            <SidebarTitle className="mt-6">Nyelvek</SidebarTitle>
            <ul className="space-y-0.5 text-[10.5px] text-white/90">
              {languages.map((l) => (
                <li key={l.id}>
                  <span className="font-medium">{l.name}</span>
                  {l.level ? <span className="text-white/80"> — {l.level}</span> : null}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {(other.hobbies || other.drivingLicense) && (
          <>
            <SidebarTitle className="mt-6">Egyéb</SidebarTitle>
            <ul className="space-y-0.5 text-[10.5px] text-white/90">
              {other.drivingLicense ? <li>Jogosítvány: {other.drivingLicense}</li> : null}
              {other.hobbies ? <li>{other.hobbies}</li> : null}
            </ul>
          </>
        )}
      </aside>

      <div className="p-8">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">{name}</h1>
          {personal.title ? (
            <p className="mt-1 text-base" style={{ color: theme.accent }}>
              {personal.title}
            </p>
          ) : null}
        </header>

        {summary ? (
          <MainSection accent={theme.accent} title="Bemutatkozás">
            <p className="whitespace-pre-line text-zinc-800">{summary}</p>
          </MainSection>
        ) : null}

        {experience.length > 0 ? (
          <MainSection accent={theme.accent} title="Szakmai tapasztalat">
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-zinc-950">{e.position || "Pozíció"}</p>
                    <p className="text-[10px] text-zinc-500">
                      {formatDateRange(e.startDate, e.endDate)}
                    </p>
                  </div>
                  <p className="text-[11px] text-zinc-700">
                    {joinNonEmpty([e.company, e.location])}
                  </p>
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
          </MainSection>
        ) : null}

        {education.length > 0 ? (
          <MainSection accent={theme.accent} title="Tanulmányok">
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
          </MainSection>
        ) : null}

        {other.references ? (
          <MainSection accent={theme.accent} title="Ajánlók">
            <p className="text-zinc-800">{other.references}</p>
          </MainSection>
        ) : null}
      </div>
    </article>
  );
}

function SidebarTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`mb-2 border-b border-white/30 pb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white ${className}`}
    >
      {children}
    </h2>
  );
}

function MainSection({
  accent,
  title,
  children,
}: {
  accent: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-5">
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
