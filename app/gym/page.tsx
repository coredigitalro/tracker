"use client";

import { useLocalStorage } from "@/lib/useLocalStorage";
import { WorkoutSession } from "@/lib/gymData";
import GymStats from "@/components/gym/GymStats";
import NewSessionForm from "@/components/gym/NewSessionForm";
import SessionHistory from "@/components/gym/SessionHistory";
import WorkoutPlanPanel from "@/components/gym/WorkoutPlanPanel";
import BodyPanel from "@/components/gym/BodyPanel";

export default function GymPage() {
  const [sessions, setSessions] = useLocalStorage<WorkoutSession[]>(
    "regim:gym-sessions",
    []
  );

  const addSession = (s: WorkoutSession) => {
    setSessions((prev) => [...prev, s]);
  };

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-5xl">
      <div className="border-b border-line pb-6 mb-8">
        <p className="text-[13px] text-ink-faint mb-1">jurnal antrenamente</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Sală &amp; box
        </h1>
      </div>

      <GymStats sessions={sessions} />
      <BodyPanel />
      <WorkoutPlanPanel sessions={sessions} />
      <NewSessionForm onSave={addSession} />
      <SessionHistory sessions={sessions} onDelete={deleteSession} />
    </div>
  );
}
