"use client";

import { useState, useRef, useEffect } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setError("");
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/groq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "chat", messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Eroare necunoscută.");
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ceva n-a mers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-5 md:px-10 py-8 md:py-10 max-w-3xl h-screen flex flex-col">
      <div className="border-b border-line pb-6 mb-6 shrink-0">
        <p className="text-[13px] text-ink-faint mb-1">asistent AI</p>
        <h1 className="font-display text-[34px] md:text-[40px] leading-none text-ink">
          Chat
        </h1>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto rounded-xl border border-line bg-paper-raised p-4 md:p-5 mb-4 space-y-4"
      >
        {messages.length === 0 && (
          <p className="text-[13px] text-ink-faint py-8 text-center">
            Întreabă orice — despre program, materii, sau altceva.
          </p>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-ink text-paper"
                  : "bg-paper border border-line text-ink"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-lg px-3.5 py-2.5 bg-paper border border-line text-ink-faint text-[13.5px]">
              scrie...
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-[13px] text-rust mb-3">{error}</p>}

      <div className="flex gap-2 shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="Scrie un mesaj..."
          className="flex-1 rounded-md border border-line bg-paper-raised px-3.5 py-2.5 text-[14px] text-ink"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="rounded-md bg-ink text-paper px-4 py-2.5 text-[14px] font-medium disabled:opacity-40 hover:bg-ink/90 transition-colors"
        >
          Trimite
        </button>
      </div>
    </div>
  );
}
