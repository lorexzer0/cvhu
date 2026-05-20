import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sablonok",
  description: "Ingyenes magyar önéletrajz sablonok — válassz a kedvedre.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Sablonok</h1>
      <p className="text-zinc-600">
        Hamarosan: háromféle ingyenes önéletrajz sablon közül választhatsz.
      </p>
    </div>
  );
}
