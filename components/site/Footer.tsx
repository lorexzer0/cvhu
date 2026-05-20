import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-[1800px] flex-col gap-2 px-4 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-semibold text-zinc-900">cvhu.hu</span> — ingyenes magyar önéletrajz készítő.
          Regisztráció nélkül, követés nélkül.
        </p>
        <nav className="flex gap-4">
          <Link href="/szerkeszto" className="hover:text-zinc-900">Szerkesztő</Link>
          <Link href="/sablonok" className="hover:text-zinc-900">Sablonok</Link>
          <Link href="/peldak" className="hover:text-zinc-900">Példák</Link>
        </nav>
      </div>
    </footer>
  );
}
