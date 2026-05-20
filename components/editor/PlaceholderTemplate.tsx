import type { Cv } from "@/lib/cv-schema";

function formatDateRange(start: string, end: string) {
  if (!start && !end) return "";
  if (start && !end) return `${start} – Jelenleg`;
  return `${start} – ${end}`;
}

function LevelDots({ level }: { level: number }) {
  if (!level) return null;
  return (
    <span className="ml-2 inline-flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`size-1.5 rounded-full ${i < level ? "bg-accent" : "bg-zinc-300"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function PlaceholderTemplate({ cv }: { cv: Cv }) {
  const { personal, summary, experience, education, skills, languages, other } = cv;
  const fullName = [personal.lastName, personal.firstName].filter(Boolean).join(" ").trim();
  const contactBits = [personal.email, personal.phone, personal.location].filter(Boolean);
  const linkBits = [personal.website, personal.linkedin].filter(Boolean);

  return (
    <article className="space-y-6 bg-white p-10 text-sm leading-relaxed text-zinc-900">
      <header className="border-b border-zinc-200 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
          {fullName || "Vezetéknév Keresztnév"}
        </h1>
        {personal.title ? (
          <p className="mt-1 text-base text-accent">{personal.title}</p>
        ) : null}
        {(contactBits.length > 0 || linkBits.length > 0) && (
          <p className="mt-3 text-xs text-zinc-600">
            {contactBits.join(" · ")}
            {linkBits.length > 0 ? (
              <>
                {contactBits.length > 0 ? " · " : ""}
                {linkBits.join(" · ")}
              </>
            ) : null}
          </p>
        )}
      </header>

      {summary ? (
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
            Bemutatkozás
          </h2>
          <p className="whitespace-pre-line text-zinc-800">{summary}</p>
        </section>
      ) : null}

      {experience.length > 0 ? (
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">
            Tapasztalat
          </h2>
          <div className="space-y-4">
            {experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-medium text-zinc-950">
                    {e.position || "Pozíció"}
                    {e.company ? <span className="text-zinc-700"> · {e.company}</span> : null}
                  </p>
                  <p className="text-xs text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                </div>
                {e.location ? <p className="text-xs text-zinc-500">{e.location}</p> : null}
                {e.description ? (
                  <ul className="mt-2 list-disc pl-5 text-zinc-800">
                    {e.description
                      .split("\n")
                      .filter((line) => line.trim() !== "")
                      .map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {education.length > 0 ? (
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">
            Tanulmányok
          </h2>
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-medium text-zinc-950">
                    {e.degree}
                    {e.field ? ` · ${e.field}` : ""}
                  </p>
                  <p className="text-xs text-zinc-500">{formatDateRange(e.startDate, e.endDate)}</p>
                </div>
                <p className="text-zinc-700">{e.institution}</p>
                {e.description ? (
                  <p className="mt-1 text-zinc-700">{e.description}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {skills.length > 0 ? (
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
            Készségek
          </h2>
          <ul className="grid grid-cols-2 gap-y-1 text-zinc-800">
            {skills.map((s) => (
              <li key={s.id} className="flex items-center">
                <span>{s.name}</span>
                <LevelDots level={s.level} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {languages.length > 0 ? (
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
            Nyelvek
          </h2>
          <ul className="grid grid-cols-2 gap-y-1 text-zinc-800">
            {languages.map((l) => (
              <li key={l.id}>
                <span className="font-medium">{l.name}</span>
                {l.level ? <span className="text-zinc-600"> — {l.level}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {(other.hobbies || other.drivingLicense || other.references) && (
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
            Egyéb
          </h2>
          <dl className="space-y-1 text-zinc-800">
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
        </section>
      )}
    </article>
  );
}
