import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
import { aiAllowed, recordAi, gemini, GIA, type Turn } from "@/lib/ai";
export const OPTIONS = options;

const B = z.object({ key: z.string().regex(/^[a-f0-9]{32}$/), session: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/), message: z.string().min(1).max(1000), path: z.string().max(300).optional() });
export async function POST(req: Request) {
  const p = B.safeParse(await req.json().catch(() => null)); if (!p.success) return json({ error: "Invalid request" }, 400);
  const { key, session, message, path } = p.data;
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id,company").eq("widget_key", key).maybeSingle();
  if (!owner) return json({ error: "Unknown key" }, 404);

  const { data: conv } = await db.from("conversations").select("id,transcript").eq("session_id", session).eq("user_id", owner.id).maybeSingle();
  const transcript: Turn[] = (conv?.transcript as Turn[]) ?? [];
  if (transcript.filter((t) => t.role === "user").length >= 30) return json({ text: "This conversation has reached its length limit. Please pick a time with the team below.", limited: true });
  transcript.push({ role: "user", text: message });

  const allow = await aiAllowed(db, owner.id);
  let reply = "Thank you. A member of the team will follow up with you. You can also pick a time below.";
  let limited = false;
  if (allow.ok) {
    const { data: pb } = await db.from("playbooks").select("guidance,tone").eq("user_id", owner.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
    const r = await gemini({ system: GIA(pb ? `${pb.guidance} Tone: ${pb.tone}.` : undefined, owner.company ?? undefined) + (path ? ` The visitor is on the page ${path}.` : ""), turns: transcript.slice(-12) });
    if (r.ok && r.text) { reply = r.text; await recordAi(db, owner.id); } else limited = true;
  } else limited = true;
  transcript.push({ role: "model", text: reply });

  if (conv) await db.from("conversations").update({ transcript }).eq("id", conv.id);
  else await db.from("conversations").insert({ user_id: owner.id, session_id: session, source: "widget", title: message.slice(0, 60), transcript });
  return json({ text: reply, limited });
}
