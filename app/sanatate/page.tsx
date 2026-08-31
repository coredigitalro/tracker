"use client";

import { useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import {
  HealthNote,
  Severity,
  SEVERITIES,
  uid,
  todayISO,
  fmtDate,
  recurringThemes,
} from "@/lib/healthData";

const sevStyle: Record<Severity, string> = {
  usor: "bg-line text-ink-soft",
  moderat: "bg-amber-soft text-amber-deep",
  puternic: "bg-rust-soft text-rust",
};

export default function HealthPage() {
  const [notes, setNotes] = useLocalStorage<HealthNote[]>(
    "regim:health-notes",
    []
  );
  const [what, setWhat] = useState("");
  const [context, setContext] = useState("");
  const [severity, setSeverity] = useState<Severity>("usor");
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState("");

  const add = () => {
    if (!what.trim()) {
      setError("Scrie ce ai observat.");
      return;
    }
    setNotes((prev) => [
      ...prev,
      {
        id: uid(),
        date,
        what: what.trim(),
        severity,
        context: context.trim() || undefined,
        resolved: false,
      },
    ]);
    setWhat("");
    setContext("");
    setSeverity("usor");
    setDate(todayISO());
    setError("");
  };

  const active = notes.filter((n) => !n.resolved);
  const resolved = notes.filter((n) => n.resolved);
  const themes = recurringThemes(notes);

  const sorted = (list: HealthNote[]) =>
    [...list].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-3xl">
      <div className="border-b border-line pb-6 mb-6">
        <p className="text-[13px] text-ink-faint mb-1">jurnal personal</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Sănătate
        </h1>
      </div>

      <div className="rounded-lg border border-line bg-paper p-4 mb-8">
        <p className="text-[13px] text-ink-soft leading-relaxed">
          Notează aici ce observi ciudat, ca să ai un istoric concret când
          mergi la medic — &bdquo;de trei săptămâni, mai ales dimineața&rdquo; ajută
          mult mai mult decât o încercare de a-ți aminti pe loc.
        </p>
        <p className="text-[13px] text-ink-soft leading-relaxed mt-2">
          Nu e un instrument de diagnostic. Pentru orice te îngrijorează, sau
          dacă ceva se agravează, mergi la medic — un jurnal nu înlocuiește
          un consult.
        </p>
      </div>

      <section className="mb-8">
        <h2 className="font-display text-[20px] text-ink mb-3">
          Adaugă o observație
        </h2>
        <div className="rounded-lg border border-line bg-paper-raised p-4 space-y-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-ink-faint">Ce ai observat</span>
            <input
              value={what}
              onChange={(e) => setWhat(e.target.value)}
              placeholder="ex. amețeli când mă ridic repede"
              className="rounded-md border border-line bg-paper px-3 py-2 text-[13px] text-ink"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-ink-faint">
              Context (opțional) — când apare, ce pare să-l declanșeze
            </span>
            <input
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="ex. mai ales după antrenament, sau când n-am mâncat"
              className="rounded-md border border-line bg-paper px-3 py-2 text-[13px] text-ink"
            />
          </label>

          <div className="flex flex-wrap gap-4 items-end">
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
              <span className="text-[12px] text-ink-faint">Intensitate</span>
              <div className="flex gap-1.5">
                {SEVERITIES.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSeverity(s.key)}
                    className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium border transition-colors ${
                      severity === s.key
                        ? "bg-ink text-paper border-ink"
                        : "border-line text-ink-soft hover:border-line-strong"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={add}
              className="rounded-md bg-ink text-paper px-4 py-2 text-[13px] font-medium hover:bg-ink/90"
            >
              Salvează
            </button>
          </div>

          {error && <p className="text-[13px] text-rust">{error}</p>}
        </div>
      </section>

      {themes.length > 0 && (
        <section className="mb-8">
          <h2 className="font-display text-[20px] text-ink mb-1">
            Ce se repetă
          </h2>
          <p className="text-[13px] text-ink-soft mb-3">
            Lucruri pe care le-ai notat de mai multe ori — merită menționate la
            medic.
          </p>
          <ul className="space-y-1.5">
            {themes.map((t) => (
              <li
                key={t.what}
                className="rounded-lg border border-amber-soft bg-amber-soft/40 px-3.5 py-2.5 flex items-center justify-between gap-3"
              >
                <span className="text-[13px] text-ink">{t.what}</span>
                <span className="text-[12px] text-amber-deep shrink-0">
                  de {t.count} ori · ultima {fmtDate(t.lastDate)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="font-display text-[20px] text-ink mb-3">
          Observații active
        </h2>
        {active.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line px-6 py-10 text-center">
            <p className="text-[13px] text-ink-faint">
              Nimic notat momentan.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {sorted(active).map((n) => (
              <div
                key={n.id}
                className="rounded-lg border border-line bg-paper-raised p-4"
              >
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      className={`text-[11px] font-medium rounded-full px-2 py-0.5 ${sevStyle[n.severity]}`}
                    >
                      {SEVERITIES.find((s) => s.key === n.severity)?.label}
                    </span>
                    <span className="text-[12px] text-ink-faint">
                      {fmtDate(n.date)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      onClick={() =>
                        setNotes((prev) =>
                          prev.map((x) =>
                            x.id === n.id ? { ...x, resolved: true } : x
                          )
                        )
                      }
                      className="text-[12px] text-sage hover:underline"
                    >
                      A trecut
                    </button>
                    <button
                      onClick={() =>
                        setNotes((prev) => prev.filter((x) => x.id !== n.id))
                      }
                      className="text-[12px] text-ink-faint hover:text-rust"
                    >
                      ×
                    </button>
                  </div>
                </div>
                <p className="text-[13.5px] text-ink mt-1.5">{n.what}</p>
                {n.context && (
                  <p className="text-[12.5px] text-ink-faint mt-1 italic">
                    {n.context}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {resolved.length > 0 && (
          <details className="mt-4">
            <summary className="text-[12px] text-ink-faint cursor-pointer hover:text-ink">
              Au trecut ({resolved.length})
            </summary>
            <ul className="mt-2 space-y-1">
              {sorted(resolved).map((n) => (
                <li
                  key={n.id}
                  className="flex items-center justify-between text-[13px] text-ink-faint border-b border-line py-1.5"
                >
                  <span>
                    {n.what}{" "}
                    <span className="text-[11px]">— {fmtDate(n.date)}</span>
                  </span>
                  <button
                    onClick={() =>
                      setNotes((prev) => prev.filter((x) => x.id !== n.id))
                    }
                    className="hover:text-rust"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>
    </div>
  );
}
