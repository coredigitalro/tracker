"use client";

import { useState } from "react";
import { WorkoutSession, sessionVolume } from "@/lib/gymData";

function buildContext(sessions: WorkoutSession[]): string {
  if (sessions.length === 0) {
    return "Utilizatorul nu are încă niciun antrenament înregistrat. Sugerează un plan de start pentru cineva care reia sala după o pauză.";
  }
  const sorted = [...sessions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const recent = sorted.slice(0, 8);
  const lines = recent.map((s) => {
    const exList = s.exercises
      .map(
        (ex) =>
          `${ex.name}: ${ex.sets.map((set) => `${set.weight}kg×${set.reps}`).join(", ")}`
      )
      .join(" | ");
    return `${s.date} (${s.type}, volum ${sessionVolume(s)}kg): ${exList || "fără exerciții notate"}${s.note ? ` — notă: ${s.note}` : ""}`;
  });
  return `Ultimele antrenamente ale utilizatorului:\n${lines.join("\n")}\n\nGenerează planul pentru următoarea sesiune de sală, ținând cont de progresie față de ultimele greutăți/repetări.`;
}

export default function WorkoutPlanPanel({
  sessions,
}: {
  sessions: WorkoutSession[];
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    setOpen(true);
    setLoading(true);
    setError("");
    setPlan("");
    try {
      const res = await fetch("/api/groq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "workout-plan",
          context: buildContext(sessions),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Eroare necunoscută.");
      setPlan(data.reply);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ceva n-a mers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-8">
      <button
        onClick={generate}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[14px] font-medium text-ink-soft hover:border-line-strong hover:text-ink transition-colors disabled:opacity-50"
      >
        {loading ? "Generez planul..." : "✦ Generează plan de antrenament (AI)"}
      </button>

      {open && (
        <div className="mt-4 rounded-xl border border-line bg-paper-raised p-5">
          {loading && (
            <p className="text-[13px] text-ink-faint">
              Analizez istoricul tău de antrenamente...
            </p>
          )}
          {error && <p className="text-[13px] text-rust">{error}</p>}
          {plan && (
            <div className="text-[13.5px] text-ink leading-relaxed whitespace-pre-wrap">
              {plan}
            </div>
          )}
          {!loading && (plan || error) && (
            <button
              onClick={() => setOpen(false)}
              className="mt-4 text-[12px] text-ink-faint hover:text-ink"
            >
              Închide
            </button>
          )}
        </div>
      )}
    </div>
  );
}
