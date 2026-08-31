"use client";

import { useState } from "react";
import {
  Client,
  ClientStatus,
  CLIENT_STATUSES,
  uid,
  todayISO,
  fmtMoney,
} from "@/lib/businessData";

const statusStyle: Record<ClientStatus, string> = {
  prospect: "bg-line text-ink-soft",
  negociere: "bg-amber-soft text-amber-deep",
  activ: "bg-sage-soft text-sage",
  finalizat: "bg-sage-soft text-sage",
  pierdut: "bg-rust-soft text-rust",
};

export default function ClientsTable({
  clients,
  setClients,
}: {
  clients: Client[];
  setClients: (fn: (prev: Client[]) => Client[]) => void;
}) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const add = () => {
    if (!name.trim()) {
      setError("Numele clientului e obligatoriu.");
      return;
    }
    setClients((prev) => [
      ...prev,
      {
        id: uid(),
        name: name.trim(),
        service: service.trim(),
        price: Number(price) || 0,
        received: 0,
        progress: 0,
        status: "prospect",
        createdAt: todayISO(),
      },
    ]);
    setName("");
    setService("");
    setPrice("");
    setError("");
    setAdding(false);
  };

  const update = (id: string, patch: Partial<Client>) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  };

  const remove = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h2 className="font-display text-[20px] text-ink">Clienți</h2>
        <button
          onClick={() => setAdding((a) => !a)}
          className="text-[13px] font-medium text-amber-deep hover:underline"
        >
          {adding ? "Anulează" : "+ Adaugă client"}
        </button>
      </div>

      {adding && (
        <div className="rounded-lg border border-line bg-paper-raised p-4 mb-4">
          <div className="flex flex-wrap gap-3 items-end">
            <label className="flex flex-col gap-1.5 flex-1 min-w-[160px]">
              <span className="text-[12px] text-ink-faint">Nume client</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ex. Liviu Construcții"
                className="rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <label className="flex flex-col gap-1.5 flex-1 min-w-[160px]">
              <span className="text-[12px] text-ink-faint">Serviciu</span>
              <input
                value={service}
                onChange={(e) => setService(e.target.value)}
                placeholder="ex. site + Google Ads"
                className="rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] text-ink-faint">Preț (lei)</span>
              <input
                type="number"
                inputMode="numeric"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="2500"
                className="w-28 rounded-md border border-line bg-paper px-3 py-1.5 text-[13px] text-ink"
              />
            </label>
            <button
              onClick={add}
              className="rounded-md bg-ink text-paper px-4 py-2 text-[13px] font-medium hover:bg-ink/90"
            >
              Adaugă
            </button>
          </div>
          {error && <p className="text-[13px] text-rust mt-2">{error}</p>}
        </div>
      )}

      {clients.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line px-6 py-12 text-center">
          <p className="font-display text-[18px] text-ink-soft mb-1">
            Niciun client încă
          </p>
          <p className="text-[13px] text-ink-faint">
            Adaugă primul client ca să începi să urmărești venituri și progres.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-paper-raised">
          <table className="w-full border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-line bg-paper">
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Client</th>
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Serviciu</th>
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Preț</th>
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Încasat</th>
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Progres</th>
                <th className="text-left text-[11px] font-medium text-ink-faint px-3 py-2.5">Etapă</th>
                <th className="px-3 py-2.5"></th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c, i) => (
                <tr key={c.id} className={i > 0 ? "border-t border-line" : ""}>
                  <td className="px-3 py-2.5 text-[13px] font-medium text-ink whitespace-nowrap">
                    {c.name}
                  </td>
                  <td className="px-3 py-2.5 text-[12.5px] text-ink-soft">
                    {c.service || "—"}
                  </td>
                  <td className="px-3 py-2.5">
                    <input
                      type="number"
                      value={c.price || ""}
                      onChange={(e) =>
                        update(c.id, { price: Number(e.target.value) || 0 })
                      }
                      className="w-24 rounded border border-line bg-paper px-2 py-1 text-[12.5px] text-ink"
                    />
                  </td>
                  <td className="px-3 py-2.5">
                    <input
                      type="number"
                      value={c.received || ""}
                      onChange={(e) =>
                        update(c.id, { received: Number(e.target.value) || 0 })
                      }
                      className="w-24 rounded border border-line bg-paper px-2 py-1 text-[12.5px] text-ink"
                    />
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={c.progress}
                        onChange={(e) =>
                          update(c.id, { progress: Number(e.target.value) })
                        }
                        className="w-20"
                      />
                      <span className="text-[12px] text-ink-soft w-9">
                        {c.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <select
                      value={c.status}
                      onChange={(e) =>
                        update(c.id, { status: e.target.value as ClientStatus })
                      }
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium border-0 ${statusStyle[c.status]}`}
                    >
                      {CLIENT_STATUSES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <button
                      onClick={() => remove(c.id)}
                      className="text-[12px] text-ink-faint hover:text-rust"
                    >
                      Șterge
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-line-strong bg-paper">
                <td className="px-3 py-2.5 text-[12px] font-medium text-ink-soft" colSpan={2}>
                  Total
                </td>
                <td className="px-3 py-2.5 text-[12.5px] font-medium text-ink">
                  {fmtMoney(clients.reduce((s, c) => s + c.price, 0))}
                </td>
                <td className="px-3 py-2.5 text-[12.5px] font-medium text-sage">
                  {fmtMoney(clients.reduce((s, c) => s + c.received, 0))}
                </td>
                <td colSpan={3}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </section>
  );
}
