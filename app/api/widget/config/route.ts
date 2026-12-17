import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
export const OPTIONS = options;
export const dynamic = "force-dynamic";

const q = z.object({ key: z.string().regex(/^[a-f0-9]{32}$/), path: z.string().max(300).default("/") });
export async function GET(req: Request) {
  const u = new URL(req.url); const p = q.safeParse({ key: u.searchParams.get("key"), path: u.searchParams.get("path") ?? "/" });
  if (!p.success) return json({ error: "Invalid key" }, 400);
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id,company").eq("widget_key", p.data.key).maybeSingle();
  if (!owner) return json({ error: "Unknown key" }, 404);
  const { data: offers } = await db.from("offers").select("id,headline,body,url,match_path").eq("user_id", owner.id).eq("active", true);
  const match = (offers ?? []).find((o) => o.match_path === "*" || p.data.path.startsWith(o.match_path));
  if (match) await db.from("offers").update({ impressions: ((await db.from("offers").select("impressions").eq("id", match.id).single()).data?.impressions ?? 0) + 1 }).eq("id", match.id);
  return json({ company: owner.company ?? "", offer: match ? { id: match.id, headline: match.headline, body: match.body, url: match.url } : null });
}
