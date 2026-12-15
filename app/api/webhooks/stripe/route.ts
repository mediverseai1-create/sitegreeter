import { NextResponse } from "next/server";
import crypto from "crypto";
import { supabaseAdmin } from "@/lib/supabase";

// Verifies Stripe's signature, then activates the plan matched by amount.
const byAmount: Record<number, string> = { 4700: "starter", 5700: "growth", 9700: "scale" };
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  const sig = req.headers.get("stripe-signature") ?? "";
  const parts = Object.fromEntries(sig.split(",").map((p) => p.split("=") as [string, string]));
  const expected = crypto.createHmac("sha256", secret).update(`${parts.t}.${raw}`).digest("hex");
  const ok = parts.v1 && parts.v1.length === expected.length && crypto.timingSafeEqual(Buffer.from(parts.v1), Buffer.from(expected));
  if (!ok || Math.abs(Date.now() / 1000 - Number(parts.t)) > 600) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const evt = JSON.parse(raw);
  if (evt.type === "checkout.session.completed" && evt.data.object.payment_status === "paid") {
    const s = evt.data.object; const email = s.customer_details?.email ?? s.customer_email; const plan = byAmount[s.amount_total];
    if (email && plan) {
      const db = supabaseAdmin();
      const { data: p } = await db.from("profiles").select("id").ilike("email", email).maybeSingle();
      await db.from("payments").upsert({ user_id: p?.id ?? null, email, plan, stripe_session_id: s.id, amount: s.amount_total }, { onConflict: "stripe_session_id" });
      if (p) await db.from("profiles").update({ plan }).eq("id", p.id);
    }
  }
  return NextResponse.json({ received: true });
}
