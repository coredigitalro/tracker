export type BodyEntry = {
  id: string;
  date: string; // yyyy-mm-dd
  heightCm?: number;
  weightKg?: number;
};

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function sortedByDate(entries: BodyEntry[]): BodyEntry[] {
  return [...entries].sort((a, b) => (a.date < b.date ? -1 : 1));
}

export function latest(entries: BodyEntry[]): BodyEntry | null {
  const s = sortedByDate(entries);
  return s.length ? s[s.length - 1] : null;
}

/** Prima valoare inregistrata pentru un camp (punct de plecare). */
export function firstValue(
  entries: BodyEntry[],
  field: "heightCm" | "weightKg"
): number | null {
  const s = sortedByDate(entries).filter((e) => typeof e[field] === "number");
  return s.length ? (s[0][field] as number) : null;
}

/** Ultima valoare inregistrata pentru un camp. */
export function latestValue(
  entries: BodyEntry[],
  field: "heightCm" | "weightKg"
): number | null {
  const s = sortedByDate(entries).filter((e) => typeof e[field] === "number");
  return s.length ? (s[s.length - 1][field] as number) : null;
}

/** Diferenta intre prima si ultima masuratoare. */
export function delta(
  entries: BodyEntry[],
  field: "heightCm" | "weightKg"
): number | null {
  const first = firstValue(entries, field);
  const last = latestValue(entries, field);
  if (first === null || last === null) return null;
  return last - first;
}

/** Seria de valori pentru grafic, in ordine cronologica. */
export function series(
  entries: BodyEntry[],
  field: "heightCm" | "weightKg"
): { date: string; value: number }[] {
  return sortedByDate(entries)
    .filter((e) => typeof e[field] === "number")
    .map((e) => ({ date: e.date, value: e[field] as number }));
}
