"use client";

import { useState } from "react";
import { PHASES } from "@/lib/routineData";
import WeekGrid from "./WeekGrid";

const accentDot: Record<string, string> = {
  amber: "bg-amber",
  sage: "bg-sage",
  rust: "bg-rust",
};

const accentText: Record<string, string> = {
  amber: "text-amber-deep",
  sage: "text-sage",
  rust: "text-rust",
};

export default function PhaseTabs() {
  const [active, setActive] = useState(PHASES[0].id);
  const phase = PHASES.find((p) => p.id === active) ?? PHASES[0];

  return (
    <div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {PHASES.map((p) => {
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              onClick={() => setActive(p.id)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink-soft hover:border-line-strong"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${accentDot[p.accent]}`}
              />
              Faza {p.index}
            </button>
          );
        })}
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h2 className="font-display text-[26px] leading-tight text-ink">
            {phase.name}
          </h2>
          <span className={`text-[13px] font-medium ${accentText[phase.accent]}`}>
            {phase.window}
          </span>
        </div>
        <p className="text-[14px] text-ink-soft mt-2 max-w-2xl leading-relaxed">
          {phase.summary}
        </p>
      </div>

      <div className="rounded-xl border border-line bg-paper-raised p-4 md:p-6">
        <WeekGrid phase={phase} />
      </div>
    </div>
  );
}
