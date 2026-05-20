import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CVHun — Ingyenes magyar önéletrajz készítő",
    template: "%s · CVHun",
  },
  description:
    "Készítsd el a magyar önéletrajzodat ingyen, regisztráció nélkül. Több sablon, élő előnézet, letöltés PDF-ben.",
  keywords: [
    "önéletrajz",
    "önéletrajz minta",
    "ingyenes önéletrajz",
    "cv készítő",
    "magyar önéletrajz",
    "önéletrajz sablon",
  ],
  authors: [{ name: "CVHun" }],
  openGraph: {
    type: "website",
    locale: "hu_HU",
    title: "CVHun — Ingyenes magyar önéletrajz készítő",
    description:
      "Ingyenes magyar önéletrajz készítő. Élő előnézet, több sablon, letöltés PDF-ben — regisztráció nélkül.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-50 font-sans text-zinc-900">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
