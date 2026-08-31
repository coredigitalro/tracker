"use client";

import { WorkoutSession, computeStreak, sessionVolume } from "@/lib/gymData";

function startOfWeekISO(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  return monday.toISOString().slice(0, 10);
}

export default function GymStats({ sessions }: { sessions: WorkoutSession[] }) {
  const streak = computeStreak(sessions);
  const weekStart = startOfWeekISO();
  const thisWeek = sessions.filter((s) => s.date >= weekStart);
  const totalVolume = sessions.reduce((sum, s) => sum + sessionVolume(s), 0);

  const stats = [
    { label: "Serie curentă", value: `${streak}`, unit: streak === 1 ? "zi" : "zile" },
    { label: "Săptămâna asta", value: `${thisWeek.length}`, unit: thisWeek.length === 1 ? "antrenament" : "antrenamente" },
    { label: "Total înregistrat", value: `${sessions.length}`, unit: "sesiuni" },
    { label: "Volum total", value: totalVolume >= 1000 ? `${(totalVolume / 1000).toFixed(1)}k` : `${totalVolume}`, unit: "kg ridicați" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-lg border border-line bg-paper-raised px-4 py-3.5"
        >
          <p className="font-display text-[28px] leading-none text-ink">
            {s.value}
            <span className="text-[13px] font-sans text-ink-faint ml-1.5">
              {s.unit}
            </span>
          </p>
          <p className="text-[12px] text-ink-faint mt-1.5">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
