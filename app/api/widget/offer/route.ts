import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
export const OPTIONS = options;
const B = z.object({ key: z.string().regex(/^[a-f0-9]{32}$/), id: z.string().uuid() });
export async function POST(req: Request) {
  const p = B.safeParse(await req.json().catch(() => null)); if (!p.success) return json({ error: "Invalid" }, 400);
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id").eq("widget_key", p.data.key).maybeSingle(); if (!owner) return json({ error: "Unknown key" }, 404);
  const { data: o } = await db.from("offers").select("clicks").eq("id", p.data.id).eq("user_id", owner.id).maybeSingle(); if (!o) return json({ error: "Unknown offer" }, 404);
  await db.from("offers").update({ clicks: o.clicks + 1 }).eq("id", p.data.id);
  return json({ ok: true });
}
