"use client";

import { useState } from "react";
import {
  WorkoutSession,
  ExerciseEntry,
  COMMON_EXERCISES,
  todayISO,
} from "@/lib/gymData";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const TYPES: WorkoutSession["type"][] = ["Sală", "Box", "Înot"];

export default function NewSessionForm({
  onSave,
}: {
  onSave: (session: WorkoutSession) => void;
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(todayISO());
  const [type, setType] = useState<WorkoutSession["type"]>("Sală");
  const [exercises, setExercises] = useState<ExerciseEntry[]>([]);
  const [note, setNote] = useState("");
  const [exerciseInput, setExerciseInput] = useState("");
  const [error, setError] = useState("");

  const reset = () => {
    setDate(todayISO());
    setType("Sală");
    setExercises([]);
    setNote("");
    setExerciseInput("");
    setError("");
  };

  const addExercise = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setExercises((prev) => [
      ...prev,
      { id: uid(), name: trimmed, sets: [{ id: uid(), weight: 0, reps: 0 }] },
    ]);
    setExerciseInput("");
  };

  const addSet = (exId: string) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exId
          ? { ...ex, sets: [...ex.sets, { id: uid(), weight: 0, reps: 0 }] }
          : ex
      )
    );
  };

  const removeSet = (exId: string, setId: string) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exId
          ? { ...ex, sets: ex.sets.filter((s) => s.id !== setId) }
          : ex
      )
    );
  };

  const updateSet = (
    exId: string,
    setId: string,
    field: "weight" | "reps",
    value: number
  ) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exId
          ? {
              ...ex,
              sets: ex.sets.map((s) =>
                s.id === setId ? { ...s, [field]: value } : s
              ),
            }
          : ex
      )
    );
  };

  const removeExercise = (exId: string) => {
    setExercises((prev) => prev.filter((ex) => ex.id !== exId));
  };

  const handleSave = () => {
    if (type === "Sală" && exercises.length === 0) {
      setError("Adaugă cel puțin un exercițiu, sau schimbă tipul antrenamentului.");
      return;
    }
    onSave({
      id: uid(),
      date,
      type,
      exercises,
      note: note.trim() || undefined,
    });
    reset();
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="mb-8 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-[14px] font-medium hover:bg-ink/90 transition-colors"
      >
        + Adaugă antrenament
      </button>
    );
  }

  return (
    <div className="mb-8 rounded-xl border border-line bg-paper-raised p-5 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-[20px] text-ink">Antrenament nou</h3>
        <button
          onClick={() => {
            reset();
            setOpen(false);
          }}
          className="text-[13px] text-ink-faint hover:text-ink"
        >
          Anulează
        </button>
      </div>

      <div className="flex flex-wrap gap-4 mb-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] text-ink-faint">Data</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
          />
        </label>
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-ink-faint">Tip</span>
          <div className="flex gap-1.5">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium border transition-colors ${
                  type === t
                    ? "bg-ink text-paper border-ink"
                    : "border-line text-ink-soft hover:border-line-strong"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {type === "Sală" && (
        <div className="mb-5">
          <span className="text-[12px] text-ink-faint block mb-2">
            Exerciții
          </span>

          {exercises.map((ex) => (
            <div
              key={ex.id}
              className="mb-3 rounded-lg border border-line bg-paper p-3.5"
            >
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[14px] font-medium text-ink">{ex.name}</p>
                <button
                  onClick={() => removeExercise(ex.id)}
                  className="text-[12px] text-ink-faint hover:text-rust"
                >
                  Șterge
                </button>
              </div>
              <div className="space-y-1.5">
                {ex.sets.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <span className="text-[12px] text-ink-faint w-12 shrink-0">
                      Set {i + 1}
                    </span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      value={s.weight || ""}
                      placeholder="0"
                      onChange={(e) =>
                        updateSet(ex.id, s.id, "weight", Number(e.target.value))
                      }
                      className="w-20 rounded-md border border-line bg-paper-raised px-2 py-1 text-[13px] text-ink"
                    />
                    <span className="text-[12px] text-ink-faint">kg ×</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={s.reps || ""}
                      placeholder="0"
                      onChange={(e) =>
                        updateSet(ex.id, s.id, "reps", Number(e.target.value))
                      }
                      className="w-16 rounded-md border border-line bg-paper-raised px-2 py-1 text-[13px] text-ink"
                    />
                    <span className="text-[12px] text-ink-faint">reps</span>
                    <button
                      onClick={() => removeSet(ex.id, s.id)}
                      className="ml-auto text-[12px] text-ink-faint hover:text-rust"
                      aria-label="Șterge set"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => addSet(ex.id)}
                className="mt-2 text-[12px] font-medium text-amber-deep hover:underline"
              >
                + set
              </button>
            </div>
          ))}

          <div className="flex flex-wrap gap-1.5 mb-2">
            {COMMON_EXERCISES.filter(
              (name) => !exercises.some((ex) => ex.name === name)
            )
              .slice(0, 6)
              .map((name) => (
                <button
                  key={name}
                  onClick={() => addExercise(name)}
                  className="rounded-full border border-line px-2.5 py-1 text-[12px] text-ink-soft hover:border-line-strong"
                >
                  + {name}
                </button>
              ))}
          </div>
          <div className="flex gap-2">
            <input
              value={exerciseInput}
              onChange={(e) => setExerciseInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addExercise(exerciseInput);
                }
              }}
              placeholder="Alt exercițiu..."
              className="flex-1 rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
            />
            <button
              onClick={() => addExercise(exerciseInput)}
              className="rounded-md border border-line px-3 py-1.5 text-[13px] text-ink-soft hover:border-line-strong"
            >
              Adaugă
            </button>
          </div>
        </div>
      )}

      <label className="flex flex-col gap-1.5 mb-5">
        <span className="text-[12px] text-ink-faint">Notă (opțional)</span>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="cum te-ai simțit, ce ai observat..."
          className="rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
        />
      </label>

      {error && (
        <p className="text-[13px] text-rust mb-3">{error}</p>
      )}

      <button
        onClick={handleSave}
        className="rounded-full bg-ink text-paper px-5 py-2.5 text-[14px] font-medium hover:bg-ink/90 transition-colors"
      >
        Salvează antrenamentul
      </button>
    </div>
  );
}
