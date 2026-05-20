import type { Metadata } from "next";
import { EditorShell } from "@/components/editor/EditorShell";

export const metadata: Metadata = {
  title: "Szerkesztő",
  description: "Készítsd el az önéletrajzodat élő előnézettel.",
};

export default function EditorPage() {
  return <EditorShell />;
}
