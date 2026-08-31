"use client";

import { WorkoutSession, fmtDate, sessionVolume } from "@/lib/gymData";

const typeColor: Record<WorkoutSession["type"], string> = {
  "Sală": "bg-amber-soft text-amber-deep",
  "Box": "bg-rust-soft text-rust",
  "Înot": "bg-sage-soft text-sage",
};

export default function SessionHistory({
  sessions,
  onDelete,
}: {
  sessions: WorkoutSession[];
  onDelete: (id: string) => void;
}) {
  if (sessions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line px-6 py-14 text-center">
        <p className="font-display text-[18px] text-ink-soft mb-1">
          Niciun antrenament încă
        </p>
        <p className="text-[13px] text-ink-faint">
          Adaugă primul antrenament ca să începi jurnalul.
        </p>
      </div>
    );
  }

  const sorted = [...sessions].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="space-y-3">
      {sorted.map((s) => (
        <div
          key={s.id}
          className="rounded-lg border border-line bg-paper-raised p-4"
        >
          <div className="flex items-start justify-between gap-3 mb-1">
            <div className="flex items-center gap-2.5">
              <span
                className={`text-[11px] font-medium rounded-full px-2 py-0.5 ${typeColor[s.type]}`}
              >
                {s.type}
              </span>
              <span className="text-[13px] font-medium text-ink">
                {fmtDate(s.date)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {s.exercises.length > 0 && (
                <span className="text-[12px] text-ink-faint">
                  {sessionVolume(s).toLocaleString("ro-RO")} kg volum
                </span>
              )}
              <button
                onClick={() => onDelete(s.id)}
                className="text-[12px] text-ink-faint hover:text-rust"
              >
                Șterge
              </button>
            </div>
          </div>

          {s.exercises.length > 0 && (
            <ul className="mt-2.5 space-y-1">
              {s.exercises.map((ex) => (
                <li key={ex.id} className="text-[13px] text-ink-soft">
                  <span className="text-ink">{ex.name}</span>{" "}
                  <span className="text-ink-faint">
                    —{" "}
                    {ex.sets
                      .map((set) => `${set.weight}kg×${set.reps}`)
                      .join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {s.note && (
            <p className="text-[12.5px] text-ink-faint mt-2 italic">
              {s.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
