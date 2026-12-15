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
  const { sb } = await ctx(); const t = z.enum(["leads", "playbooks", "conversations"]).parse(fd.get("table"));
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
