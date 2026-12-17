import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase";
import { planById } from "@/lib/content";

const Body = z.object({
  action: z.enum(["reply", "score", "summarize"]),
  messages: z.array(z.object({ role: z.enum(["user", "model"]), text: z.string().max(4000) })).min(1).max(30),
  guidance: z.string().max(4000).optional(),
});

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return NextResponse.json({ error: "The AI service is temporarily unavailable. Please try again shortly." }, { status: 503 });

  // usage limit (deterministic)
  const { data: prof } = await sb.from("profiles").select("plan").eq("id", user.id).single();
  const limit = planById(prof?.plan).limits.ai;
  const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
  const { count } = await sb.from("usage_events").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("kind", "ai").gte("created_at", since.toISOString());
  if ((count ?? 0) >= limit) return NextResponse.json({ error: `Monthly AI limit (${limit}) reached. Upgrade your plan in Billing.` }, { status: 402 });

  const { action, messages, guidance } = parsed.data;
  const sys = {
    reply: `You are Gia, a friendly AI greeter for a B2B website. Reply briefly (max 3 sentences), ask at most one question, never invent prices or facts not given. Guidance from the owner: ${guidance || "none"}.`,
    score: `Score this lead from 0-100 for sales readiness. Respond ONLY as JSON {"score":number,"reason":string}.`,
    summarize: `Summarize this conversation in 2-3 sentences and list next steps. Respond ONLY as JSON {"summary":string,"next_steps":string[]}.`,
  }[action];
  // Gemini rejects transcripts that end on a model turn, so analysis actions send the transcript as one user message.
  const contents = action === "reply"
    ? messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] }))
    : [{ role: "user", parts: [{ text: messages.map((m) => `${m.role === "user" ? "Visitor" : "Gia"}: ${m.text}`).join("\n") }] }];
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  try {
    const call = () => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY as string },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: contents, generationConfig: action === "reply" ? {} : { responseMimeType: "application/json" } }),
    });
    let r = await call();
    for (let i = 0; i < 3 && (r.status === 503 || r.status === 429); i++) { await new Promise((ok) => setTimeout(ok, 900 * (i + 1))); r = await call(); }
    if (!r.ok) { console.error("Gemini error", r.status, (await r.text()).slice(0, 300)); return NextResponse.json({ error: r.status === 503 || r.status === 429 ? "The AI provider is busy right now. Please try again in a moment." : "The AI provider returned an error. Try again." }, { status: 502 }); }
    const j = await r.json();
    const text: string = j.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    await sb.from("usage_events").insert({ user_id: user.id, kind: "ai" });
    if (action === "reply") return NextResponse.json({ text });
    try { return NextResponse.json({ data: JSON.parse(text) }); } catch { return NextResponse.json({ error: "Could not parse AI output" }, { status: 502 }); }
  } catch { return NextResponse.json({ error: "Network error contacting AI provider" }, { status: 502 }); }
}
