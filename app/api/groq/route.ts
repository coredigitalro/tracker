import { NextRequest, NextResponse } from "next/server";
import { groqChat, hasGroqKeys } from "@/lib/groq";

export const runtime = "nodejs";

type Body =
  | { mode: "chat"; messages: { role: "user" | "assistant"; content: string }[] }
  | { mode: "workout-plan"; context: string }
  | { mode: "progress-review"; context: string };

const SYSTEM_CHAT =
  "Ești un asistent util integrat într-un dashboard personal de organizare (școală, admitere ASE Cibernetică, auto școală, sală, business, engleză C2). Răspunde în română, concis și direct, cu ton prietenos dar fără politețuri inutile.";

const SYSTEM_WORKOUT =
  "Ești antrenor de fitness. Primești istoricul de antrenamente al utilizatorului (exerciții, seturi, greutăți, repetări, tipuri de antrenament) și generezi un plan de antrenament pentru următoarea sesiune sau săptămână. Fii concret: exerciții exacte, seturi, repetări, progresie față de ultima dată când a făcut exercițiul respectiv. Răspunde în română, structurat cu titluri scurte, fără introduceri lungi.";

const SYSTEM_PROGRESS =
  "Ești un coach de organizare personală. Primești ce task-uri din programul săptămânal au fost bifate (făcute) și ce nu, pe categorii (studiu, sală, business, etc). Analizezi tiparele — ce e neglijat, ce merge bine — și dai 3-5 sugestii concrete și scurte pentru săptămâna următoare. Răspunde în română, fără introduceri lungi, direct la observații și sugestii.";

export async function POST(req: NextRequest) {
  if (!hasGroqKeys()) {
    return NextResponse.json(
      {
        error:
          "AI-ul nu e configurat încă. Adaugă GROQ_API_KEY_1 în variabilele de mediu (Vercel → Settings → Environment Variables) și redeployează.",
      },
      { status: 503 }
    );
  }

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cerere invalidă." }, { status: 400 });
  }

  try {
    if (body.mode === "chat") {
      const messages = [
        { role: "system" as const, content: SYSTEM_CHAT },
        ...body.messages.slice(-20),
      ];
      const reply = await groqChat(messages);
      return NextResponse.json({ reply });
    }

    if (body.mode === "workout-plan") {
      const messages = [
        { role: "system" as const, content: SYSTEM_WORKOUT },
        { role: "user" as const, content: body.context },
      ];
      const reply = await groqChat(messages);
      return NextResponse.json({ reply });
    }

    if (body.mode === "progress-review") {
      const messages = [
        { role: "system" as const, content: SYSTEM_PROGRESS },
        { role: "user" as const, content: body.context },
      ];
      const reply = await groqChat(messages);
      return NextResponse.json({ reply });
    }

    return NextResponse.json({ error: "Mod necunoscut." }, { status: 400 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Eroare necunoscută.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
