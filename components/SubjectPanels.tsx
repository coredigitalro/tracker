"use client";

import { MATH_BLOCKS, BAC_SUBJECTS, C2_PAPERS } from "@/lib/routineData";
import { useLocalStorage } from "@/lib/useLocalStorage";

const accentBg: Record<string, string> = {
  amber: "bg-amber-soft",
  sage: "bg-sage-soft",
  rust: "bg-rust-soft",
};
const accentText: Record<string, string> = {
  amber: "text-amber-deep",
  sage: "text-sage",
  rust: "text-rust",
};

function MathBlocks() {
  const [done, setDone] = useLocalStorage<Record<string, boolean>>(
    "regim:math-blocks",
    {}
  );
  return (
    <section>
      <h3 className="font-display text-[20px] text-ink mb-1">
        Matematică ASE — ordinea blocurilor
      </h3>
      <p className="text-[13px] text-ink-soft mb-4 max-w-2xl">
        Grilă, 10 întrebări, 2.5 ore, 50% din media de admitere. Bibliografie
        oficială: manuale Burtea sau Ganga, clasele IX-XII. Ordinea contează —
        fiecare bloc se bazează pe cel anterior.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {MATH_BLOCKS.map((b) => {
          const complete = !!done[b.id];
          return (
            <div
              key={b.id}
              className="rounded-lg border border-line bg-paper-raised p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[14px] font-medium text-ink">{b.title}</p>
                  <p className="text-[12px] text-ink-faint">{b.scope}</p>
                </div>
                <button
                  onClick={() =>
                    setDone((prev) => ({ ...prev, [b.id]: !prev[b.id] }))
                  }
                  className={`shrink-0 text-[11px] font-medium rounded-full px-2.5 py-1 border transition-colors ${
                    complete
                      ? "bg-sage-soft border-sage/40 text-sage"
                      : "border-line text-ink-faint hover:border-line-strong"
                  }`}
                >
                  {complete ? "Parcurs" : "Marchează"}
                </button>
              </div>
              <ul className="mt-3 space-y-1.5">
                {b.topics.map((t, i) => (
                  <li
                    key={i}
                    className="text-[12.5px] text-ink-soft leading-snug pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[7px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-ink-faint"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BacSubjects() {
  return (
    <section>
      <h3 className="font-display text-[20px] text-ink mb-1">Bacalaureat</h3>
      <p className="text-[13px] text-ink-soft mb-4 max-w-2xl">
        Matematica se suprapune cu blocurile ASE de mai sus. Timp dedicat separat
        merge la Română și Biologie.
      </p>
      <div className="grid sm:grid-cols-3 gap-3">
        {BAC_SUBJECTS.map((s) => (
          <div
            key={s.id}
            className="rounded-lg border border-line bg-paper-raised p-4"
          >
            <span
              className={`inline-block text-[11px] font-medium rounded-full px-2 py-0.5 mb-2 ${accentBg[s.accent]} ${accentText[s.accent]}`}
            >
              {s.name}
            </span>
            <ul className="space-y-1.5 mt-1">
              {s.points.map((p, i) => (
                <li
                  key={i}
                  className="text-[12.5px] text-ink-soft leading-snug pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[7px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-ink-faint"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function C2Section() {
  return (
    <section>
      <h3 className="font-display text-[20px] text-ink mb-1">
        Cambridge C2 Proficiency
      </h3>
      <p className="text-[13px] text-ink-soft mb-4 max-w-2xl">
        4 probe, ~4 ore total. Prag de promovare: Cambridge Scale 200+. Dacă data
        e mai devreme de mijlocul lui septembrie, comprimă rotația la 3-4
        săptămâni de practică zilnică.
      </p>
      <div className="rounded-lg border border-line bg-paper-raised overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-line bg-paper">
              <th className="text-left text-[11px] font-medium text-ink-faint px-4 py-2.5">
                Probă
              </th>
              <th className="text-left text-[11px] font-medium text-ink-faint px-4 py-2.5">
                Pondere
              </th>
              <th className="text-left text-[11px] font-medium text-ink-faint px-4 py-2.5">
                Durată
              </th>
              <th className="text-left text-[11px] font-medium text-ink-faint px-4 py-2.5">
                Focus săptămânal
              </th>
            </tr>
          </thead>
          <tbody>
            {C2_PAPERS.map((p, i) => (
              <tr
                key={p.name}
                className={i > 0 ? "border-t border-line" : ""}
              >
                <td className="px-4 py-2.5 text-[13px] font-medium text-ink whitespace-nowrap">
                  {p.name}
                </td>
                <td className="px-4 py-2.5 text-[13px] text-amber-deep font-medium">
                  {p.weight}
                </td>
                <td className="px-4 py-2.5 text-[13px] text-ink-soft whitespace-nowrap">
                  {p.time}
                </td>
                <td className="px-4 py-2.5 text-[12.5px] text-ink-soft">
                  {p.focus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function SubjectPanels() {
  return (
    <div className="space-y-10">
      <MathBlocks />
      <BacSubjects />
      <C2Section />
    </div>
  );
}
