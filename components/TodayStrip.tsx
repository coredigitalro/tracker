"use client";

const DAY_NAMES = [
  "duminică",
  "luni",
  "marți",
  "miercuri",
  "joi",
  "vineri",
  "sâmbătă",
];
const MONTH_NAMES = [
  "ianuarie",
  "februarie",
  "martie",
  "aprilie",
  "mai",
  "iunie",
  "iulie",
  "august",
  "septembrie",
  "octombrie",
  "noiembrie",
  "decembrie",
];

export default function TodayStrip() {
  const now = new Date();
  const label = `${DAY_NAMES[now.getDay()]}, ${now.getDate()} ${MONTH_NAMES[now.getMonth()]}`;

  return (
    <div className="flex items-end justify-between border-b border-line pb-6 mb-8 flex-wrap gap-4">
      <div>
        <p className="text-[13px] text-ink-faint mb-1">{label}</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Programul tău
        </h1>
      </div>
      <p className="text-[13px] text-ink-soft max-w-xs text-right leading-relaxed">
        Document viu — bifează pe măsură ce faci, ajustează fazele când se
        schimbă lucrurile.
      </p>
    </div>
  );
}
