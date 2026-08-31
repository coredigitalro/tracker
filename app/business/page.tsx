"use client";

import { useLocalStorage } from "@/lib/useLocalStorage";
import { Client, Goal, Idea } from "@/lib/businessData";
import BusinessMetrics from "@/components/business/BusinessMetrics";
import ClientsTable from "@/components/business/ClientsTable";
import { GoalsPanel, IdeasPanel } from "@/components/business/GoalsIdeas";

export default function BusinessPage() {
  const [clients, setClients] = useLocalStorage<Client[]>(
    "regim:business-clients",
    []
  );
  const [goals, setGoals] = useLocalStorage<Goal[]>("regim:business-goals", []);
  const [ideas, setIdeas] = useLocalStorage<Idea[]>("regim:business-ideas", []);

  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-5xl">
      <div className="border-b border-line pb-6 mb-8">
        <p className="text-[13px] text-ink-faint mb-1">clienți, venituri, extindere</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Business
        </h1>
      </div>

      <BusinessMetrics clients={clients} />
      <ClientsTable clients={clients} setClients={setClients} />
      <GoalsPanel goals={goals} setGoals={setGoals} />
      <IdeasPanel ideas={ideas} setIdeas={setIdeas} />
    </div>
  );
}
