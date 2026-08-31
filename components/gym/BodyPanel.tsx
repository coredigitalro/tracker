"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import {
  BodyEntry,
  uid,
  latestValue,
  delta,
  series,
  sortedByDate,
} from "@/lib/bodyData";
import Sparkline from "@/components/Sparkline";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function BodyPanel() {
  const [entries, setEntries] = useLocalStorage<BodyEntry[]>(
    "regim:body-entries",
    []
  );
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(todayISO());
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const save = () => {
    const h = height.trim() ? Number(height) : undefined;
    const w = weight.trim() ? Number(weight) : undefined;
    if (h === undefined && w === undefined) {
      setError("Completează cel puțin înălțimea sau greutatea.");
      return;
    }
    if ((h !== undefined && !Number.isFinite(h)) || (w !== undefined && !Number.isFinite(w))) {
      setError("Valorile trebuie să fie numere.");
      return;
    }
    setEntries((prev) => [
      ...prev,
      { id: uid(), date, heightCm: h, weightKg: w },
    ]);
    setHeight("");
    setWeight("");
    setDate(todayISO());
    setError("");
    setOpen(false);
  };

  const currentH = latestValue(entries, "heightCm");
  const currentW = latestValue(entries, "weightKg");
  const dH = delta(entries, "heightCm");
  const dW = delta(entries, "weightKg");

  const fmtDelta = (d: number | null, unit: string) => {
    if (d === null || d === 0) return null;
    const sign = d > 0 ? "+" : "";
    return `${sign}${d.toFixed(1)}${unit} de la prima măsurătoare`;
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h2 className="font-display text-[20px] text-ink">Măsurători</h2>
        <button
          onClick={() => setOpen((o) => !o)}
          className="text-[13px] font-medium text-amber-deep hover:underline"
        >
          {open ? "Anulează" : "+ Adaugă măsurătoare"}
        </button>
      </div>

      {open && (
        <div className="rounded-lg border border-line bg-paper-raised p-4 mb-4">
          <div className="flex flex-wrap gap-3 items-end">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-ink-faint">Data</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-ink-faint">Înălțime (cm)</span>
              <input
                type="number"
                inputMode="decimal"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="180"
                className="w-28 rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-ink-faint">Greutate (kg)</span>
              <input
                type="number"
                inputMode="decimal"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="75"
                className="w-28 rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <button
              onClick={save}
              className="rounded-md bg-ink text-paper px-4 py-2 text-[13px] font-medium hover:bg-ink/90"
            >
              Salvează
            </button>
          </div>
          {error && <p className="text-[13px] text-rust mt-2">{error}</p>}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-[12px] text-ink-faint">Înălțime</p>
            <p className="font-display text-[24px] leading-none text-ink">
              {currentH !== null ? `${currentH}` : "—"}
              {currentH !== null && (
                <span className="text-[12px] font-sans text-ink-faint ml-1">cm</span>
              )}
            </p>
          </div>
          {fmtDelta(dH, "cm") && (
            <p className="text-[11px] text-sage mb-2">{fmtDelta(dH, "cm")}</p>
          )}
          <Sparkline
            points={series(entries, "heightCm")}
            unit="cm"
            color="var(--sage)"
          />
        </div>

        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-[12px] text-ink-faint">Greutate</p>
            <p className="font-display text-[24px] leading-none text-ink">
              {currentW !== null ? `${currentW}` : "—"}
              {currentW !== null && (
                <span className="text-[12px] font-sans text-ink-faint ml-1">kg</span>
              )}
            </p>
          </div>
          {fmtDelta(dW, "kg") && (
            <p className="text-[11px] text-ink-soft mb-2">{fmtDelta(dW, "kg")}</p>
          )}
          <Sparkline
            points={series(entries, "weightKg")}
            unit="kg"
            color="var(--amber)"
          />
        </div>
      </div>

      {entries.length > 0 && (
        <details className="mt-3">
          <summary className="text-[12px] text-ink-faint cursor-pointer hover:text-ink">
            Toate măsurătorile ({entries.length})
          </summary>
          <ul className="mt-2 space-y-1">
            {sortedByDate(entries)
              .reverse()
              .map((e) => (
                <li
                  key={e.id}
                  className="flex items-center justify-between text-[12.5px] text-ink-soft border-b border-line py-1.5"
                >
                  <span>{e.date}</span>
                  <span className="flex gap-3">
                    {e.heightCm !== undefined && <span>{e.heightCm} cm</span>}
                    {e.weightKg !== undefined && <span>{e.weightKg} kg</span>}
                    <button
                      onClick={() =>
                        setEntries((prev) => prev.filter((x) => x.id !== e.id))
                      }
                      className="text-ink-faint hover:text-rust"
                    >
                      ×
                    </button>
                  </span>
                </li>
              ))}
          </ul>
        </details>
      )}
    </section>
  );
}
