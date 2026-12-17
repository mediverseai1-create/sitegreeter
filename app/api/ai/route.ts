import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase";
import { aiAllowed, recordAi, gemini, GIA } from "@/lib/ai";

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

  const allow = await aiAllowed(sb, user.id);
  if (!allow.ok) return NextResponse.json({ error: `Monthly AI limit (${allow.limit}) reached. Upgrade your plan in Billing.` }, { status: 402 });

  const { action, messages, guidance } = parsed.data;
  const system = {
    reply: GIA(guidance),
    score: 'Score this lead from 0-100 for sales readiness. Respond ONLY as JSON {"score":number,"reason":string}.',
    summarize: 'Summarize this conversation in 2-3 sentences and list next steps. Respond ONLY as JSON {"summary":string,"next_steps":string[]}.',
  }[action];
  const r = await gemini({ system, turns: messages, json: action !== "reply" });
  if (!r.ok) return NextResponse.json({ error: r.status === 503 || r.status === 429 ? "The AI provider is busy right now. Please try again in a moment." : "The AI provider returned an error. Try again." }, { status: 502 });
  await recordAi(sb, user.id);
  if (action === "reply") return NextResponse.json({ text: r.text });
  try { return NextResponse.json({ data: JSON.parse(r.text) }); } catch { return NextResponse.json({ error: "Could not parse AI output" }, { status: 502 }); }
}
