import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
import { buildSlots, defaultAvailability } from "@/lib/slots";
export const OPTIONS = options;
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key") ?? "";
  if (!/^[a-f0-9]{32}$/.test(key)) return json({ error: "Invalid key" }, 400);
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id,company").eq("widget_key", key).maybeSingle(); if (!owner) return json({ error: "Unknown key" }, 404);
  const { data: av } = await db.from("availability").select("*").eq("user_id", owner.id).maybeSingle();
  const { data: taken } = await db.from("meetings").select("starts_at").eq("user_id", owner.id).eq("status", "booked").gte("starts_at", new Date().toISOString());
  const set = new Set((taken ?? []).map((m) => new Date(m.starts_at).toISOString()));
  return json({ company: owner.company ?? "", minutes: (av ?? defaultAvailability).slot_minutes, slots: buildSlots(av ?? defaultAvailability, set) });
}
