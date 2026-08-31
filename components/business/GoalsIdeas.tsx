"use client";

import { useState } from "react";
import { Goal, Idea, uid, todayISO } from "@/lib/businessData";

export function GoalsPanel({
  goals,
  setGoals,
}: {
  goals: Goal[];
  setGoals: (fn: (prev: Goal[]) => Goal[]) => void;
}) {
  const [text, setText] = useState("");
  const [target, setTarget] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setGoals((prev) => [
      ...prev,
      {
        id: uid(),
        text: text.trim(),
        target: target.trim() ? Number(target) : undefined,
        current: target.trim() ? 0 : undefined,
        done: false,
        createdAt: todayISO(),
      },
    ]);
    setText("");
    setTarget("");
  };

  const active = goals.filter((g) => !g.done);
  const done = goals.filter((g) => g.done);

  return (
    <section className="mb-10">
      <h2 className="font-display text-[20px] text-ink mb-3">Goluri</h2>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="ex. 3 clienți noi până în noiembrie"
          className="flex-1 min-w-[200px] rounded-md border border-line bg-paper-raised px-3 py-2 text-[13px] text-ink"
        />
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="țintă"
          className="w-24 rounded-md border border-line bg-paper-raised px-3 py-2 text-[13px] text-ink"
        />
        <button
          onClick={add}
          className="rounded-md bg-ink text-paper px-4 py-2 text-[13px] font-medium hover:bg-ink/90"
        >
          Setează gol
        </button>
      </div>

      {goals.length === 0 && (
        <p className="text-[13px] text-ink-faint">
          Niciun gol setat. Adaugă unul ca să ai o țintă concretă.
        </p>
      )}

      <div className="space-y-2">
        {active.map((g) => {
          const pct =
            g.target && g.target > 0
              ? Math.min(100, ((g.current ?? 0) / g.target) * 100)
              : null;
          return (
            <div
              key={g.id}
              className="rounded-lg border border-line bg-paper-raised p-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13.5px] text-ink flex-1">{g.text}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() =>
                      setGoals((prev) =>
                        prev.map((x) =>
                          x.id === g.id ? { ...x, done: true } : x
                        )
                      )
                    }
                    className="text-[12px] text-sage hover:underline"
                  >
                    Gata
                  </button>
                  <button
                    onClick={() =>
                      setGoals((prev) => prev.filter((x) => x.id !== g.id))
                    }
                    className="text-[12px] text-ink-faint hover:text-rust"
                  >
                    ×
                  </button>
                </div>
              </div>
              {g.target !== undefined && (
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    type="number"
                    value={g.current ?? 0}
                    onChange={(e) =>
                      setGoals((prev) =>
                        prev.map((x) =>
                          x.id === g.id
                            ? { ...x, current: Number(e.target.value) || 0 }
                            : x
                        )
                      )
                    }
                    className="w-20 rounded border border-line bg-paper px-2 py-1 text-[12.5px] text-ink"
                  />
                  <span className="text-[12px] text-ink-faint">
                    din {g.target}
                  </span>
                  <div className="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber transition-[width] duration-300"
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                  <span className="text-[12px] text-ink-soft w-9 text-right">
                    {(pct ?? 0).toFixed(0)}%
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {done.length > 0 && (
        <details className="mt-3">
          <summary className="text-[12px] text-ink-faint cursor-pointer hover:text-ink">
            Goluri atinse ({done.length})
          </summary>
          <ul className="mt-2 space-y-1">
            {done.map((g) => (
              <li
                key={g.id}
                className="flex items-center justify-between text-[13px] text-ink-faint line-through py-1"
              >
                {g.text}
                <button
                  onClick={() =>
                    setGoals((prev) => prev.filter((x) => x.id !== g.id))
                  }
                  className="no-underline hover:text-rust"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

export function IdeasPanel({
  ideas,
  setIdeas,
}: {
  ideas: Idea[];
  setIdeas: (fn: (prev: Idea[]) => Idea[]) => void;
}) {
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setIdeas((prev) => [
      { id: uid(), text: text.trim(), createdAt: todayISO() },
      ...prev,
    ]);
    setText("");
  };

  return (
    <section className="mb-10">
      <h2 className="font-display text-[20px] text-ink mb-1">Idei</h2>
      <p className="text-[13px] text-ink-soft mb-3">
        Notează rapid orice idee de extindere, ca să n-o pierzi.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="ex. pachet lunar de mentenanță site"
          className="flex-1 min-w-[200px] rounded-md border border-line bg-paper-raised px-3 py-2 text-[13px] text-ink"
        />
        <button
          onClick={add}
          className="rounded-md border border-line px-4 py-2 text-[13px] font-medium text-ink-soft hover:border-line-strong hover:text-ink"
        >
          Adaugă idee
        </button>
      </div>

      {ideas.length === 0 ? (
        <p className="text-[13px] text-ink-faint">Nicio idee notată încă.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <div
              key={idea.id}
              className="group inline-flex items-start gap-2 rounded-lg border border-line bg-paper-raised px-3 py-2 max-w-full"
            >
              <span className="text-[13px] text-ink">{idea.text}</span>
              <button
                onClick={() =>
                  setIdeas((prev) => prev.filter((x) => x.id !== idea.id))
                }
                className="text-[12px] text-ink-faint hover:text-rust shrink-0"
                aria-label="Șterge ideea"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
