export function pdfFilename(lastName: string, firstName: string): string {
  const raw = [lastName, firstName].filter(Boolean).join("_") || "Oneletrajz";
  const ascii = raw
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  return `Oneletrajz_${ascii || "CV"}.pdf`;
}
