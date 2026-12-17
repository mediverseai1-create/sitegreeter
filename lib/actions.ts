"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { supabaseServer } from "./supabase";

async function ctx() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login"); return { sb, user };
}
const Lead = z.object({ name: z.string().min(1).max(120), email: z.string().email(), company: z.string().max(120).optional(), notes: z.string().max(2000).optional() });
export async function addLead(fd: FormData) {
  const { sb, user } = await ctx();
  const p = Lead.safeParse(Object.fromEntries(fd)); if (!p.success) return;
  await sb.from("leads").insert({ ...p.data, user_id: user.id }); revalidatePath("/dashboard/leads"); revalidatePath("/dashboard");
}
export async function setLeadStatus(fd: FormData) {
  const { sb } = await ctx(); const status = z.enum(["new", "contacted", "qualified", "won", "lost"]).parse(fd.get("status"));
  await sb.from("leads").update({ status }).eq("id", String(fd.get("id"))); revalidatePath("/dashboard/leads");
}
export async function deleteRow(fd: FormData) {
  const { sb } = await ctx(); const t = z.enum(["leads", "playbooks", "conversations", "offers", "emails", "meetings"]).parse(fd.get("table"));
  await sb.from(t).delete().eq("id", String(fd.get("id"))); revalidatePath("/dashboard", "layout");
}
const PB = z.object({ name: z.string().min(1).max(100), guidance: z.string().min(5).max(4000), tone: z.enum(["friendly", "professional", "concise"]) });
export async function addPlaybook(fd: FormData) {
  const { sb, user } = await ctx(); const p = PB.safeParse(Object.fromEntries(fd)); if (!p.success) return;
  await sb.from("playbooks").insert({ ...p.data, user_id: user.id }); revalidatePath("/dashboard/playbooks");
}
export async function saveProfile(fd: FormData) {
  const { sb, user } = await ctx();
  await sb.from("profiles").update({ full_name: String(fd.get("full_name") ?? "").slice(0, 120), company: String(fd.get("company") ?? "").slice(0, 120) }).eq("id", user.id); revalidatePath("/dashboard/settings");
}
export async function signOut() { const sb = await supabaseServer(); await sb.auth.signOut(); redirect("/"); }

// ---- Offers, availability, email drafts ----
import { aiAllowed, recordAi, gemini, type Turn } from "./ai";
import { sendEmail } from "./email";

const Offer = z.object({ name: z.string().min(1).max(100), headline: z.string().min(1).max(140), body: z.string().max(300).optional(), url: z.string().url().max(500), match_path: z.string().min(1).max(200) });
export async function addOffer(fd: FormData) {
  const { sb, user } = await ctx(); const p = Offer.safeParse(Object.fromEntries(fd)); if (!p.success) redirect("/dashboard/offers?err=Check+the+offer+fields.+The+link+must+be+a+full+URL.");
  await sb.from("offers").insert({ ...p.data, user_id: user.id }); revalidatePath("/dashboard/offers");
}
export async function toggleOffer(fd: FormData) {
  const { sb } = await ctx(); await sb.from("offers").update({ active: fd.get("active") === "true" }).eq("id", String(fd.get("id"))); revalidatePath("/dashboard/offers");
}
const Av = z.object({ start_hour: z.coerce.number().int().min(0).max(23), end_hour: z.coerce.number().int().min(1).max(24), slot_minutes: z.coerce.number().int().refine((n) => [15, 30, 45, 60].includes(n)), utc_offset_hours: z.coerce.number().min(-12).max(14) });
export async function saveAvailability(fd: FormData) {
  const { sb, user } = await ctx(); const p = Av.safeParse(Object.fromEntries(fd));
  const days = fd.getAll("days").map(Number).filter((d) => d >= 0 && d <= 6);
  if (!p.success || p.data.end_hour <= p.data.start_hour || days.length === 0) redirect("/dashboard/meetings?err=Check+your+availability.+Pick+at+least+one+day+and+an+end+time+after+the+start.");
  await sb.from("availability").upsert({ user_id: user.id, days, ...p.data }); revalidatePath("/dashboard/meetings");
}
export async function draftFollowUp(fd: FormData) {
  const { sb, user } = await ctx(); const id = String(fd.get("lead_id"));
  const { data: lead } = await sb.from("leads").select("id,name,email,company,notes").eq("id", id).single();
  if (!lead) redirect("/dashboard/emails?err=Lead+not+found.");
  const allow = await aiAllowed(sb, user.id); if (!allow.ok) redirect("/dashboard/emails?err=Monthly+AI+limit+reached.+Upgrade+in+Billing.");
  const { data: conv } = await sb.from("conversations").select("transcript,summary").eq("lead_id", id).order("created_at", { ascending: false }).limit(1).maybeSingle();
  const turns: Turn[] = (conv?.transcript as Turn[] | undefined)?.length ? (conv!.transcript as Turn[]) : [{ role: "user", text: `No conversation yet. Lead: ${lead.name}${lead.company ? " at " + lead.company : ""}. Notes: ${lead.notes ?? "none"}` }];
  const r = await gemini({ json: true, turns, system: `Write a short B2B follow-up email (max 110 words) to ${lead.name} from the sales team, based strictly on the conversation. Do not invent facts, prices or commitments. Do not mention a chat, a widget or a booking link; invite them to reply to schedule time. Sign off as \"The team\". Plain text, no placeholders. Respond only as JSON {"subject":string,"body":string}.` });
  if (!r.ok) redirect("/dashboard/emails?err=The+AI+provider+is+busy.+Try+again+in+a+moment.");
  let d: { subject?: string; body?: string } = {}; try { d = JSON.parse(r.text); } catch {}
  if (!d.subject || !d.body) redirect("/dashboard/emails?err=Could+not+draft+this+email.+Try+again.");
  await recordAi(sb, user.id);
  await sb.from("emails").insert({ user_id: user.id, lead_id: lead.id, to_email: lead.email, subject: d.subject.slice(0, 200), body: d.body.slice(0, 4000) });
  revalidatePath("/dashboard/emails");
}
export async function updateDraft(fd: FormData) {
  const { sb } = await ctx(); await sb.from("emails").update({ subject: String(fd.get("subject")).slice(0, 200), body: String(fd.get("body")).slice(0, 4000) }).eq("id", String(fd.get("id"))).eq("status", "draft"); revalidatePath("/dashboard/emails");
}
export async function sendDraft(fd: FormData) {
  const { sb } = await ctx(); const id = String(fd.get("id"));
  const { data: m } = await sb.from("emails").select("*").eq("id", id).single(); if (!m || m.status === "sent") return;
  const r = await sendEmail(m.to_email, m.subject, m.body);
  await sb.from("emails").update(r.ok ? { status: "sent", sent_at: new Date().toISOString(), error: null } : { status: "draft", error: r.error }).eq("id", id);
  if (r.ok && m.lead_id) await sb.from("leads").update({ status: "contacted" }).eq("id", m.lead_id).eq("status", "new");
  revalidatePath("/dashboard/emails");
}
