import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { webApplicationLd } from "@/lib/structured-data";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  // Required so OG/canonical URLs resolve to absolute; without it Next emits a
  // build warning and social-share previews break.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · cvhu",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "önéletrajz",
    "önéletrajz minta",
    "ingyenes önéletrajz",
    "önéletrajz készítő",
    "cv készítő",
    "magyar önéletrajz",
    "önéletrajz sablon",
    "önéletrajz letöltés pdf",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description:
      "Ingyenes magyar önéletrajz készítő. Élő előnézet, több sablon, letöltés PDF-ben — regisztráció nélkül.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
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
        <JsonLd data={webApplicationLd()} />
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
