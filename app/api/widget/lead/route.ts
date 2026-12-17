import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
import { aiAllowed, recordAi, gemini, type Turn } from "@/lib/ai";
export const OPTIONS = options;

const B = z.object({ key: z.string().regex(/^[a-f0-9]{32}$/), session: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/), name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(120).optional() });
export async function POST(req: Request) {
  const p = B.safeParse(await req.json().catch(() => null)); if (!p.success) return json({ error: "Please enter a valid name and email." }, 400);
  const { key, session, name, email, company } = p.data;
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id").eq("widget_key", key).maybeSingle(); if (!owner) return json({ error: "Unknown key" }, 404);
  const { data: conv } = await db.from("conversations").select("id,transcript").eq("session_id", session).eq("user_id", owner.id).maybeSingle();

  let score = 0, notes: string | null = null;
  if (conv && (await aiAllowed(db, owner.id)).ok) {
    const r = await gemini({ json: true, system: 'Score this B2B lead from 0 to 100 for sales readiness based on the conversation. Respond only as JSON {"score":number,"reason":string}.', turns: conv.transcript as Turn[] });
    if (r.ok) { try { const j = JSON.parse(r.text); score = Math.max(0, Math.min(100, Math.round(Number(j.score) || 0))); notes = String(j.reason ?? "").slice(0, 500); await recordAi(db, owner.id); } catch { /* keep defaults */ } }
  }
  const { data: lead } = await db.from("leads").insert({ user_id: owner.id, name, email, company: company ?? null, source: "widget", score, notes }).select("id").single();
  if (lead && conv) await db.from("conversations").update({ lead_id: lead.id }).eq("id", conv.id);
  return json({ ok: true });
}
