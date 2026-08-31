const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Groq retrage/redenumește modele din când în când (ex. llama-3.3-70b-versatile
// a fost retras pe 17 iunie 2026). Ținem o listă de fallback: dacă modelul
// principal dă 404 (model_not_found), încercăm următorul din listă înainte
// să renunțăm. Lista curentă, verificată: console.groq.com/docs/models
export const GROQ_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

function getKeys(): string[] {
  return [process.env.GROQ_API_KEY_1, process.env.GROQ_API_KEY_2].filter(
    (k): k is string => !!k && k.trim().length > 0
  );
}

// Simple in-memory rotation so consecutive requests alternate keys —
// resets on cold start / redeploy, which is fine for spreading load.
let cursor = 0;

export function hasGroqKeys(): boolean {
  return getKeys().length > 0;
}

async function callGroq(
  key: string,
  model: string,
  messages: ChatMessage[]
) {
  return fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.6,
    }),
  });
}

function isModelError(status: number, body: string): boolean {
  return status === 404 || body.includes("model_not_found") || body.includes("does not exist");
}

/**
 * Trimite o cerere de chat completion către Groq.
 *
 * Rotește între cheile configurate (dacă una dă 401/429, încearcă
 * următoarea) ȘI între modelele din GROQ_MODELS (dacă unul a fost
 * retras — 404/model_not_found — încearcă următorul din listă),
 * ca aplicația să nu se blocheze complet când Groq schimbă lineup-ul.
 */
export async function groqChat(messages: ChatMessage[]): Promise<string> {
  const keys = getKeys();
  if (keys.length === 0) {
    throw new Error(
      "Nicio cheie Groq configurată. Adaugă GROQ_API_KEY_1 (și opțional GROQ_API_KEY_2) în variabilele de mediu."
    );
  }

  const startIndex = cursor % keys.length;
  cursor += 1;

  let lastError = "Eroare necunoscută";

  for (const model of GROQ_MODELS) {
    for (let attempt = 0; attempt < keys.length; attempt++) {
      const idx = (startIndex + attempt) % keys.length;
      const key = keys[idx];
      try {
        const res = await callGroq(key, model, messages);
        if (res.ok) {
          const data = await res.json();
          const text = data?.choices?.[0]?.message?.content;
          if (typeof text === "string" && text.length > 0) return text;
          lastError = "Răspuns gol de la Groq.";
          continue;
        }

        const errBody = await res.text();

        // Model retras sau redenumit — trecem la următorul model din
        // listă, nu la următoarea cheie (problema nu e cheia).
        if (isModelError(res.status, errBody)) {
          lastError = `Modelul ${model} nu mai e disponibil pe Groq.`;
          break; // ieșim din bucla de chei, încercăm modelul următor
        }

        // Cheie epuizată sau invalidă — încercăm cealaltă cheie, același model.
        if (res.status === 429 || res.status === 401) {
          lastError = `Cheia ${idx + 1} a eșuat (${res.status}).`;
          continue;
        }

        lastError = `Groq a răspuns cu eroare ${res.status}: ${errBody.slice(0, 200)}`;
        continue;
      } catch (e) {
        lastError = e instanceof Error ? e.message : "Eroare de rețea.";
        continue;
      }
    }
  }

  throw new Error(lastError);
}
