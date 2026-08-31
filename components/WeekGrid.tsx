"use client";

import { DAYS, Phase } from "@/lib/routineData";
import { useLocalStorage } from "@/lib/useLocalStorage";

function startOfWeek(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  return monday.toISOString().slice(0, 10);
}

export default function WeekGrid({ phase }: { phase: Phase }) {
  const weekId = startOfWeek();
  const storageKey = `regim:checks:${phase.id}:${weekId}`;
  const [checks, setChecks, hydrated] = useLocalStorage<Record<string, boolean>>(
    storageKey,
    {}
  );

  const toggle = (cellId: string) => {
    setChecks((prev) => ({ ...prev, [cellId]: !prev[cellId] }));
  };

  const total = phase.blocks.reduce(
    (n, b) => n + Object.keys(b.slots).length,
    0
  );
  const done = hydrated
    ? Object.values(checks).filter(Boolean).length
    : 0;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <p className="text-[13px] text-ink-faint">
          Săptămâna curentă · {done}/{total} bifate
        </p>
      </div>
      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full border-collapse min-w-[760px]">
          <thead>
            <tr>
              <th className="w-32 text-left text-[12px] font-medium text-ink-faint pb-2 pr-2 align-bottom">
                &nbsp;
              </th>
              {DAYS.map((d) => (
                <th
                  key={d.key}
                  className="text-[12px] font-medium text-ink-soft pb-2 px-1.5 align-bottom text-center"
                >
                  {d.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {phase.blocks.map((block) => (
              <tr key={block.id} className="border-t border-line">
                <td className="py-2 pr-2 text-[13px] font-medium text-ink-soft align-top whitespace-nowrap">
                  {block.time}
                </td>
                {DAYS.map((d) => {
                  const content = block.slots[d.key];
                  if (!content) {
                    return (
                      <td key={d.key} className="px-1.5 py-2 align-top">
                        <span className="block text-center text-line-strong text-[13px]">
                          —
                        </span>
                      </td>
                    );
                  }
                  const cellId = `${block.id}:${d.key}`;
                  const checked = !!checks[cellId];
                  return (
                    <td key={d.key} className="px-1.5 py-2 align-top">
                      <button
                        onClick={() => toggle(cellId)}
                        className={`w-full h-full min-h-[52px] rounded-md border px-2 py-1.5 text-left text-[12px] leading-snug transition-colors ${
                          checked
                            ? "bg-sage-soft border-sage/40 text-ink line-through decoration-ink-faint"
                            : "bg-paper-raised border-line text-ink hover:border-line-strong"
                        }`}
                      >
                        {content}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
