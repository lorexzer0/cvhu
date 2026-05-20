export function formatDateRange(start: string, end: string): string {
  if (!start && !end) return "";
  if (start && !end) return `${start} – Jelenleg`;
  if (!start && end) return end;
  return `${start} – ${end}`;
}

export function bulletLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function fullName(lastName: string, firstName: string): string {
  return [lastName, firstName].filter(Boolean).join(" ").trim();
}

export function joinNonEmpty(items: Array<string | undefined | null>, sep = " · "): string {
  return items.filter((x): x is string => !!x && x.length > 0).join(sep);
}
