export type ClientStatus = "prospect" | "negociere" | "activ" | "finalizat" | "pierdut";

export const CLIENT_STATUSES: { key: ClientStatus; label: string }[] = [
  { key: "prospect", label: "Prospect" },
  { key: "negociere", label: "Negociere" },
  { key: "activ", label: "Activ" },
  { key: "finalizat", label: "Finalizat" },
  { key: "pierdut", label: "Pierdut" },
];

export type Client = {
  id: string;
  name: string;
  service: string;
  price: number; // valoarea totala convenita
  received: number; // cat ai incasat pana acum
  progress: number; // 0-100, cat din munca e facuta
  status: ClientStatus;
  note?: string;
  createdAt: string;
};

export type Goal = {
  id: string;
  text: string;
  target?: number;
  current?: number;
  done: boolean;
  createdAt: string;
};

export type Idea = {
  id: string;
  text: string;
  createdAt: string;
};

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

/** Total contractat — suma preturilor pentru clientii care nu sunt pierduti. */
export function totalContracted(clients: Client[]): number {
  return clients
    .filter((c) => c.status !== "pierdut")
    .reduce((sum, c) => sum + c.price, 0);
}

/** Total incasat efectiv. */
export function totalReceived(clients: Client[]): number {
  return clients.reduce((sum, c) => sum + c.received, 0);
}

/** Cat mai ai de incasat din ce e contractat. */
export function totalOutstanding(clients: Client[]): number {
  return clients
    .filter((c) => c.status !== "pierdut")
    .reduce((sum, c) => sum + Math.max(0, c.price - c.received), 0);
}

/** Media pe client, doar pentru clientii care au adus bani. */
export function averageValue(clients: Client[]): number {
  const paying = clients.filter((c) => c.price > 0 && c.status !== "pierdut");
  if (paying.length === 0) return 0;
  return totalContracted(clients) / paying.length;
}

/** Rata de conversie: clienti castigati din total abordati. */
export function conversionRate(clients: Client[]): number {
  const decided = clients.filter(
    (c) => c.status === "activ" || c.status === "finalizat" || c.status === "pierdut"
  );
  if (decided.length === 0) return 0;
  const won = decided.filter((c) => c.status !== "pierdut").length;
  return (won / decided.length) * 100;
}

/** Cat la suta din munca totala e facuta, ponderat dupa valoarea fiecarui client. */
export function weightedProgress(clients: Client[]): number {
  const active = clients.filter(
    (c) => c.status === "activ" || c.status === "finalizat"
  );
  const totalValue = active.reduce((s, c) => s + c.price, 0);
  if (totalValue === 0) return 0;
  const done = active.reduce((s, c) => s + (c.price * c.progress) / 100, 0);
  return (done / totalValue) * 100;
}

export function countByStatus(clients: Client[]): Record<ClientStatus, number> {
  const out = {
    prospect: 0,
    negociere: 0,
    activ: 0,
    finalizat: 0,
    pierdut: 0,
  } as Record<ClientStatus, number>;
  clients.forEach((c) => {
    out[c.status] += 1;
  });
  return out;
}

export function fmtMoney(n: number): string {
  return `${Math.round(n).toLocaleString("ro-RO")} lei`;
}
