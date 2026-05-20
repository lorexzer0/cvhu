import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Példák",
  description: "Kitöltött önéletrajz példák különböző munkakörökre.",
};

export default function ExamplesPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Példák</h1>
      <p className="text-zinc-600">
        Hamarosan: kitöltött minta önéletrajzok különböző szakmákhoz, amiket egy kattintással betölthetsz.
      </p>
    </div>
  );
}
