const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
export const GROQ_MODEL = "llama-3.3-70b-versatile";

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

async function callGroq(keys: string[], keyIndex: number, messages: ChatMessage[]) {
  const key = keys[keyIndex % keys.length];
  return fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: 0.6,
    }),
  });
}

/**
 * Sends a chat completion request to Groq, rotating between the
 * configured keys. If the key currently up fails with a rate-limit
 * or auth error and a second key is configured, retries once with
 * the other key before giving up.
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

  let lastError: string = "Eroare necunoscută";

  for (let attempt = 0; attempt < keys.length; attempt++) {
    const idx = (startIndex + attempt) % keys.length;
    try {
      const res = await callGroq(keys, idx, messages);
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (typeof text === "string" && text.length > 0) return text;
        lastError = "Răspuns gol de la Groq.";
        continue;
      }
      // Rate limited or unauthorized on this key — try the next one.
      if (res.status === 429 || res.status === 401) {
        lastError = `Cheia ${idx + 1} a eșuat (${res.status}).`;
        continue;
      }
      const errBody = await res.text();
      lastError = `Groq a răspuns cu eroare ${res.status}: ${errBody.slice(0, 200)}`;
      continue;
    } catch (e) {
      lastError = e instanceof Error ? e.message : "Eroare de rețea.";
      continue;
    }
  }

  throw new Error(lastError);
}
