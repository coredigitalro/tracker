"use client";

import { useState } from "react";
import { PHASES } from "@/lib/routineData";

function startOfWeekISO(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  return monday.toISOString().slice(0, 10);
}

function buildContext(): string {
  const weekId = startOfWeekISO();
  const lines: string[] = [];

  for (const phase of PHASES) {
    let raw: Record<string, boolean> = {};
    try {
      const stored = window.localStorage.getItem(
        `regim:checks:${phase.id}:${weekId}`
      );
      raw = stored ? JSON.parse(stored) : {};
    } catch {
      raw = {};
    }
    const hasAnyChecks = Object.keys(raw).length > 0;
    if (!hasAnyChecks) continue;

    for (const block of phase.blocks) {
      for (const [dayKey, content] of Object.entries(block.slots)) {
        const cellId = `${block.id}:${dayKey}`;
        const done = !!raw[cellId];
        lines.push(`${dayKey} — ${content}: ${done ? "făcut" : "nefăcut"}`);
      }
    }
  }

  if (lines.length === 0) {
    return "Utilizatorul nu a bifat încă nimic în programul din săptămâna curentă. Încurajează-l să înceapă și explică pe scurt de ce urmărirea zilnică ajută cu un program atât de încărcat.";
  }

  return `Task-urile din săptămâna curentă a programului (studiu, sală, business, etc), bifate sau nu:\n${lines.join("\n")}\n\nAnalizează tiparele și dă sugestii concrete.`;
}

export default function ProgressReviewPanel() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    setOpen(true);
    setLoading(true);
    setError("");
    setReview("");
    try {
      const res = await fetch("/api/groq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "progress-review",
          context: buildContext(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Eroare necunoscută.");
      setReview(data.reply);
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
        {loading ? "Analizez..." : "✦ Analizează progresul săptămânii (AI)"}
      </button>

      {open && (
        <div className="mt-4 rounded-xl border border-line bg-paper-raised p-5 max-w-2xl">
          {loading && (
            <p className="text-[13px] text-ink-faint">
              Mă uit la ce ai bifat săptămâna asta...
            </p>
          )}
          {error && <p className="text-[13px] text-rust">{error}</p>}
          {review && (
            <div className="text-[13.5px] text-ink leading-relaxed whitespace-pre-wrap">
              {review}
            </div>
          )}
          {!loading && (review || error) && (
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
