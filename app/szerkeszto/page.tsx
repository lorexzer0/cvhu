import type { Metadata } from "next";
import { EditorShell } from "@/components/editor/EditorShell";

export const metadata: Metadata = {
  title: "Önéletrajz szerkesztő",
  description:
    "Készítsd el az önéletrajzodat élő előnézettel, és töltsd le PDF-ben — ingyen, regisztráció nélkül.",
  alternates: { canonical: "/szerkeszto" },
};

export default function EditorPage() {
  return <EditorShell />;
}
