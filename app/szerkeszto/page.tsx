import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Szerkesztő",
  description: "Készítsd el az önéletrajzodat élő előnézettel.",
};

export default function EditorPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Szerkesztő</h1>
      <p className="text-zinc-600">
        Hamarosan: itt fogod tudni szerkeszteni az önéletrajzodat élő előnézettel.
      </p>
    </div>
  );
}
