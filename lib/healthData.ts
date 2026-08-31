/**
 * Jurnal personal de observații despre sănătate.
 *
 * Scopul e să ții evidența a ce observi și când, ca să poți spune
 * medicului lucruri concrete ("de 3 săptămâni, mai ales dimineața")
 * în loc să încerci să-ți amintești pe loc.
 *
 * Nu e un instrument de diagnostic și nu înlocuiește consultul medical.
 */

export type Severity = "usor" | "moderat" | "puternic";

export const SEVERITIES: { key: Severity; label: string }[] = [
  { key: "usor", label: "Ușor" },
  { key: "moderat", label: "Moderat" },
  { key: "puternic", label: "Puternic" },
];

export type HealthNote = {
  id: string;
  date: string; // yyyy-mm-dd
  what: string; // ce ai observat
  severity: Severity;
  context?: string; // cand apare, ce pare sa-l declanseze
  resolved: boolean;
};

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function fmtDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  const months = [
    "ian", "feb", "mar", "apr", "mai", "iun",
    "iul", "aug", "sep", "oct", "nov", "dec",
  ];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/** Grupează notele după text similar, ca să vezi ce se repetă. */
export function recurringThemes(notes: HealthNote[]): { what: string; count: number; lastDate: string }[] {
  const map = new Map<string, { count: number; lastDate: string }>();
  notes.forEach((n) => {
    const key = n.what.trim().toLowerCase();
    const existing = map.get(key);
    if (existing) {
      existing.count += 1;
      if (n.date > existing.lastDate) existing.lastDate = n.date;
    } else {
      map.set(key, { count: 1, lastDate: n.date });
    }
  });
  return Array.from(map.entries())
    .filter(([, v]) => v.count > 1)
    .map(([what, v]) => ({ what, count: v.count, lastDate: v.lastDate }))
    .sort((a, b) => b.count - a.count);
}
