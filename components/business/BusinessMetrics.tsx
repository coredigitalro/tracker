"use client";

import {
  Client,
  totalContracted,
  totalReceived,
  totalOutstanding,
  averageValue,
  conversionRate,
  weightedProgress,
  countByStatus,
  CLIENT_STATUSES,
  fmtMoney,
} from "@/lib/businessData";

function Bar({ pct, color }: { pct: number; color: string }) {
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div className="h-1.5 w-full rounded-full bg-line overflow-hidden mt-2">
      <div
        className="h-full rounded-full transition-[width] duration-300"
        style={{ width: `${clamped}%`, background: color }}
      />
    </div>
  );
}

export default function BusinessMetrics({ clients }: { clients: Client[] }) {
  const contracted = totalContracted(clients);
  const received = totalReceived(clients);
  const outstanding = totalOutstanding(clients);
  const avg = averageValue(clients);
  const conv = conversionRate(clients);
  const progress = weightedProgress(clients);
  const counts = countByStatus(clients);

  const collectedPct = contracted > 0 ? (received / contracted) * 100 : 0;

  return (
    <div className="mb-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <p className="font-display text-[24px] leading-none text-ink">
            {fmtMoney(received)}
          </p>
          <p className="text-[12px] text-ink-faint mt-1.5">Încasat</p>
          <Bar pct={collectedPct} color="var(--sage)" />
          <p className="text-[11px] text-ink-faint mt-1">
            {collectedPct.toFixed(0)}% din contractat
          </p>
        </div>

        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <p className="font-display text-[24px] leading-none text-ink">
            {fmtMoney(outstanding)}
          </p>
          <p className="text-[12px] text-ink-faint mt-1.5">De încasat</p>
          <Bar
            pct={contracted > 0 ? (outstanding / contracted) * 100 : 0}
            color="var(--amber)"
          />
          <p className="text-[11px] text-ink-faint mt-1">
            din {fmtMoney(contracted)} contractat
          </p>
        </div>

        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <p className="font-display text-[24px] leading-none text-ink">
            {conv.toFixed(0)}
            <span className="text-[13px] font-sans text-ink-faint ml-0.5">%</span>
          </p>
          <p className="text-[12px] text-ink-faint mt-1.5">Rată de conversie</p>
          <Bar pct={conv} color="var(--rust)" />
          <p className="text-[11px] text-ink-faint mt-1">
            din clienții cu decizie luată
          </p>
        </div>

        <div className="rounded-lg border border-line bg-paper-raised p-4">
          <p className="font-display text-[24px] leading-none text-ink">
            {progress.toFixed(0)}
            <span className="text-[13px] font-sans text-ink-faint ml-0.5">%</span>
          </p>
          <p className="text-[12px] text-ink-faint mt-1.5">Muncă livrată</p>
          <Bar pct={progress} color="var(--sage)" />
          <p className="text-[11px] text-ink-faint mt-1">
            ponderat după valoare
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-line bg-paper-raised p-4">
        <p className="text-[12px] text-ink-faint mb-3">Clienți pe etape</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {CLIENT_STATUSES.map((s) => {
            const n = counts[s.key];
            const pct = clients.length > 0 ? (n / clients.length) * 100 : 0;
            return (
              <div key={s.key} className="min-w-[92px]">
                <p className="font-display text-[20px] leading-none text-ink">
                  {n}
                </p>
                <p className="text-[12px] text-ink-soft mt-1">{s.label}</p>
                <p className="text-[11px] text-ink-faint">{pct.toFixed(0)}%</p>
              </div>
            );
          })}
          <div className="min-w-[92px]">
            <p className="font-display text-[20px] leading-none text-ink">
              {avg > 0 ? fmtMoney(avg) : "—"}
            </p>
            <p className="text-[12px] text-ink-soft mt-1">Medie / client</p>
          </div>
        </div>
      </div>
    </div>
  );
}
