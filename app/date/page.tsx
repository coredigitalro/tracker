"use client";

import { useState, useEffect, useRef } from "react";
import {
  downloadBackup,
  restoreBackup,
  getLastSaved,
  collectAll,
  wipeAll,
} from "@/lib/memory";

const SECTION_LABELS: { prefix: string; label: string }[] = [
  { prefix: "regim:checks:", label: "Bife program" },
  { prefix: "regim:math-blocks", label: "Blocuri Matematică" },
  { prefix: "regim:gym-sessions", label: "Antrenamente" },
  { prefix: "regim:body-entries", label: "Măsurători corp" },
  { prefix: "regim:business-clients", label: "Clienți" },
  { prefix: "regim:business-goals", label: "Goluri business" },
  { prefix: "regim:business-ideas", label: "Idei business" },
  { prefix: "regim:health-notes", label: "Observații sănătate" },
];

export default function DataPage() {
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [counts, setCounts] = useState<{ label: string; n: number }[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmWipe, setConfirmWipe] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = () => {
    setLastSaved(getLastSaved());
    const all = collectAll();
    const rows = SECTION_LABELS.map(({ prefix, label }) => {
      let n = 0;
      for (const [key, value] of Object.entries(all)) {
        if (!key.startsWith(prefix)) continue;
        if (Array.isArray(value)) n += value.length;
        else if (value && typeof value === "object")
          n += Object.values(value).filter(Boolean).length;
      }
      return { label, n };
    });
    setCounts(rows);
  };

  useEffect(() => {
    // Citirea din localStorage e posibilă doar după montare, deci
    // sincronizarea aici e corectă, nu ceva de mutat în render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, []);

  const onFile = async (file: File) => {
    setMessage("");
    setError("");
    const text = await file.text();
    const result = restoreBackup(text);
    if (result.ok) {
      setMessage(
        `Restaurat cu succes (${result.keysRestored} secțiuni). Reîncarcă pagina ca să vezi datele.`
      );
      refresh();
    } else {
      setError(result.error);
    }
  };

  const fmtWhen = (iso: string | null) => {
    if (!iso) return "niciodată";
    const d = new Date(iso);
    return d.toLocaleString("ro-RO");
  };

  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-3xl">
      <div className="border-b border-line pb-6 mb-8">
        <p className="text-[13px] text-ink-faint mb-1">memorie & backup</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Datele tale
        </h1>
      </div>

      <div className="rounded-lg border border-line bg-paper p-4 mb-8">
        <p className="text-[13px] text-ink-soft leading-relaxed">
          Tot ce introduci se salvează automat în browser, imediat, fără buton
          de salvare. Ultima salvare:{" "}
          <span className="text-ink font-medium">{fmtWhen(lastSaved)}</span>.
        </p>
        <p className="text-[13px] text-ink-soft leading-relaxed mt-2">
          Datele stau doar pe dispozitivul ăsta. Dacă ștergi datele browserului
          sau schimbi telefonul, se pierd — de aceea descarcă din când în când
          un backup.
        </p>
      </div>

      <section className="mb-8">
        <h2 className="font-display text-[20px] text-ink mb-3">Ce ai salvat</h2>
        <div className="rounded-lg border border-line bg-paper-raised divide-y divide-line">
          {counts.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between px-4 py-2.5"
            >
              <span className="text-[13px] text-ink-soft">{c.label}</span>
              <span className="text-[13px] font-medium text-ink">
                {c.n === 0 ? "—" : c.n}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-display text-[20px] text-ink mb-3">Backup</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => {
              downloadBackup();
              setMessage("Backup descărcat.");
              setError("");
            }}
            className="rounded-md bg-ink text-paper px-4 py-2.5 text-[13.5px] font-medium hover:bg-ink/90"
          >
            Descarcă backup
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="rounded-md border border-line px-4 py-2.5 text-[13.5px] font-medium text-ink-soft hover:border-line-strong hover:text-ink"
          >
            Restaurează dintr-un fișier
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onFile(f);
              e.target.value = "";
            }}
          />
        </div>
        {message && <p className="text-[13px] text-sage mt-3">{message}</p>}
        {error && <p className="text-[13px] text-rust mt-3">{error}</p>}
        <p className="text-[12px] text-ink-faint mt-3">
          Restaurarea suprascrie secțiunile care există în backup, dar nu șterge
          ce ai adăugat între timp în alte secțiuni.
        </p>
      </section>

      <section>
        <h2 className="font-display text-[20px] text-ink mb-3">Șterge tot</h2>
        {!confirmWipe ? (
          <button
            onClick={() => setConfirmWipe(true)}
            className="rounded-md border border-line px-4 py-2.5 text-[13.5px] text-ink-faint hover:border-rust hover:text-rust"
          >
            Șterge toate datele
          </button>
        ) : (
          <div className="rounded-lg border border-rust bg-rust-soft/40 p-4">
            <p className="text-[13px] text-ink mb-3">
              Sigur? Se șterge tot — program, antrenamente, clienți, sănătate.
              Ireversibil. Descarcă un backup întâi dacă vrei să poți reveni.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const n = wipeAll();
                  setConfirmWipe(false);
                  setMessage(`Șterse ${n} secțiuni. Reîncarcă pagina.`);
                  refresh();
                }}
                className="rounded-md bg-rust text-paper px-4 py-2 text-[13px] font-medium"
              >
                Da, șterge tot
              </button>
              <button
                onClick={() => setConfirmWipe(false)}
                className="rounded-md border border-line px-4 py-2 text-[13px] text-ink-soft"
              >
                Anulează
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
