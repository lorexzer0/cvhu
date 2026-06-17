import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Static route segment config: one branded 1200x630 card reused site-wide.
export const alt = "cvhu — Ingyenes magyar önéletrajz készítő";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Inter ships in public/fonts (self-hosted); read it so Hungarian ékezetek
  // render — the ImageResponse default font lacks full latin-ext coverage.
  const [interRegular, interBold] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/Inter-Regular.ttf")),
    readFile(join(process.cwd(), "public/fonts/Inter-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #1e3a8a 0%, #0f766e 100%)",
          color: "white",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          cvhu.hu
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            Ingyenes magyar önéletrajz készítő
          </div>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 400, color: "#e2e8f0" }}>
            Élő előnézet · Több sablon · Letöltés PDF-ben
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 400, color: "#cbd5e1" }}>
          Regisztráció nélkül · Nincs vízjel · Nincs követés
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interRegular, weight: 400, style: "normal" },
        { name: "Inter", data: interBold, weight: 700, style: "normal" },
      ],
    },
  );
}
