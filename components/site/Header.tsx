import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/szerkeszto", label: "Szerkesztő" },
  { href: "/sablonok", label: "Sablonok" },
  { href: "/peldak", label: "Példák" },
];

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <Image src="/logo.png" alt="" width={28} height={28} priority className="size-7" />
          <span>
            cv<span className="text-accent">hu</span>
            <span className="text-zinc-400">.hu</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
