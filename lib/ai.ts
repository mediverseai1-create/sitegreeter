import { planById } from "./content";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Db = any;
export type Turn = { role: "user" | "model"; text: string };

export async function aiAllowed(db: Db, userId: string) {
  const { data: p } = await db.from("profiles").select("plan").eq("id", userId).single();
  const limit = planById(p?.plan).limits.ai;
  const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
  const { count } = await db.from("usage_events").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("kind", "ai").gte("created_at", since.toISOString());
  const used = count ?? 0;
  return { ok: used < limit, limit, used };
}
export async function recordAi(db: Db, userId: string) { await db.from("usage_events").insert({ user_id: userId, kind: "ai" }); }

export async function gemini(o: { system: string; turns: Turn[]; json?: boolean }): Promise<{ ok: true; text: string } | { ok: false; status: number }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { ok: false, status: 503 };
  const models = [...new Set([process.env.GEMINI_MODEL || "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-flash-latest"])];
  // Gemini rejects requests that end on a model turn, so collapse such transcripts into one user message.
  const ends = o.turns[o.turns.length - 1]?.role === "model";
  const contents = ends || o.json
    ? [{ role: "user", parts: [{ text: o.turns.map((m) => `${m.role === "user" ? "Visitor" : "Gia"}: ${m.text}`).join("\n") }] }]
    : o.turns.map((m) => ({ role: m.role, parts: [{ text: m.text }] }));
  const call = (model: string) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, signal: AbortSignal.timeout(12000),
    body: JSON.stringify({ systemInstruction: { parts: [{ text: o.system }] }, contents, generationConfig: o.json ? { responseMimeType: "application/json" } : {} }),
  });
  let last = 502;
  for (const model of models) {
    for (let i = 0; i < (model === models[0] ? 2 : 1); i++) {
      try {
        const r = await call(model);
        if (r.ok) { const j = await r.json(); return { ok: true, text: j.candidates?.[0]?.content?.parts?.[0]?.text ?? "" }; }
        last = r.status; console.error("Gemini error", model, r.status);
        if (r.status !== 503 && r.status !== 429) break; // try the next model
        await new Promise((ok) => setTimeout(ok, 700));
      } catch { last = 502; break; }
    }
  }
  return { ok: false, status: last };
}

export const GIA = (guidance?: string, company?: string) =>
  `You are Gia, the AI agent on ${company || "a B2B company"}'s website. Be concise (max 3 sentences), professional and specific. Ask at most one question. Answer only from the guidance below. Never state or imply product capabilities, prices, integrations or commitments that the guidance does not contain. When the guidance does not cover a question, say a member of the team will confirm and ask one qualifying question instead. If the visitor wants to meet or talk to a person, tell them they can pick a time with the booking link below the chat. Guidance from the owner: ${guidance || "none"}.`;
