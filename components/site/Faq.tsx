// Exported so the FAQPage JSON-LD on the landing page stays in sync with the
// rendered accordion — one source of truth for both.
export const faqs = [
  {
    q: "Tényleg ingyenes?",
    a: "Igen. Soha nem lesz fizetős verzió, vízjel vagy „prémium” sablon. A forrás nyílt és bárki használhatja.",
  },
  {
    q: "Hol tárolódnak az adataim?",
    a: "Kizárólag a böngésződben (localStorage). Nincs szerverünk, ami az adatokat tárolná, és nincs követőszkript.",
  },
  {
    q: "ATS-barát a sablon?",
    a: "Igen. A Klasszikus és Minimal sablonok strukturált, egyhasábos elrendezést használnak, amit a HR-rendszerek (ATS) jól tudnak feldolgozni. A Modern is olvasható, de a szöveg-elsőség miatt a Klasszikust ajánljuk nagyvállalati pályázatokhoz.",
  },
  {
    q: "Tudok több verziót létrehozni?",
    a: "Igen — exportáld az aktuális önéletrajzot JSON-ként a szerkesztőből, és bármikor importáld vissza. Így tarthatsz külön változatot különböző munkákra.",
  },
  {
    q: "Mi van, ha bezárom a böngészőt?",
    a: "Az adataid megmaradnak, amíg ki nem üríted a böngésződ tárolóját. Ha biztosra mész, exportáld időnként JSON-ba.",
  },
];

export function Faq() {
  return (
    <section className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Gyakori kérdések
        </h2>
        <div className="mt-8 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-base font-medium text-zinc-950 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="ml-2 inline-block text-zinc-400 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-zinc-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
