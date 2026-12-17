import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase";
import { json, options } from "@/lib/cors";
import { buildSlots, defaultAvailability } from "@/lib/slots";
import { sendEmail } from "@/lib/email";
export const OPTIONS = options;

const B = z.object({ key: z.string().regex(/^[a-f0-9]{32}$/), name: z.string().min(1).max(120), email: z.string().email().max(200), startsAt: z.string().datetime() });
export async function POST(req: Request) {
  const p = B.safeParse(await req.json().catch(() => null)); if (!p.success) return json({ error: "Please enter a valid name, email and time." }, 400);
  const { key, name, email, startsAt } = p.data;
  const db = supabaseAdmin();
  const { data: owner } = await db.from("profiles").select("id,email").eq("widget_key", key).maybeSingle(); if (!owner) return json({ error: "Unknown key" }, 404);
  const { data: av } = await db.from("availability").select("*").eq("user_id", owner.id).maybeSingle();
  const { data: taken } = await db.from("meetings").select("starts_at").eq("user_id", owner.id).eq("status", "booked");
  const set = new Set((taken ?? []).map((m) => new Date(m.starts_at).toISOString()));
  const iso = new Date(startsAt).toISOString();
  if (!buildSlots(av ?? defaultAvailability, set).includes(iso)) return json({ error: "That time is no longer available. Please choose another." }, 409);

  let { data: lead } = await db.from("leads").select("id").eq("user_id", owner.id).ilike("email", email).maybeSingle();
  if (!lead) ({ data: lead } = await db.from("leads").insert({ user_id: owner.id, name, email, source: "booking", status: "qualified", score: 80 }).select("id").single());
  const { error } = await db.from("meetings").insert({ user_id: owner.id, lead_id: lead?.id ?? null, name, email, starts_at: iso });
  if (error) return json({ error: "That time was just taken. Please choose another." }, 409);
  const when = new Date(iso).toUTCString();
  await sendEmail(email, "Your meeting is confirmed", `Hi ${name},\n\nYour meeting is confirmed for ${when}.\n\nThank you.`);
  if (owner.email) await sendEmail(owner.email, `New meeting: ${name}`, `${name} (${email}) booked ${when}.`);
  return json({ ok: true, startsAt: iso });
}
