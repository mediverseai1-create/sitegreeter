import { headers } from "next/headers";
import { supabaseServer } from "@/lib/supabase";
export default async function Install() {
  const sb = await supabaseServer(); const user = (await sb.auth.getSession()).data.session?.user;
  const { data: p } = await sb.from("profiles").select("widget_key").eq("id", user!.id).single();
  const h = await headers(); const host = h.get("x-forwarded-host") ?? h.get("host") ?? ""; const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost") ? process.env.NEXT_PUBLIC_SITE_URL : `${proto}://${host}`;
  const key = p?.widget_key;
  const snippet = `<script src="${origin}/widget.js" data-key="${key}" async></script>`;
  return (<div className="space-y-6 max-w-3xl"><h1 className="text-3xl font-bold">Install Gia on your website</h1>
    <div className="card p-6"><h2 className="font-bold text-ink">1. Add this line before the closing body tag</h2><pre className="mt-3 bg-mist rounded-lg p-4 text-sm overflow-x-auto">{snippet}</pre><p className="text-sm mt-3">Visitors can chat with Gia, share details and see your active offers. Conversations and leads appear in this dashboard.</p></div>
    <div className="card p-6"><h2 className="font-bold text-ink">2. Share your booking page</h2><pre className="mt-3 bg-mist rounded-lg p-4 text-sm overflow-x-auto">{`${origin}/book/${key}`}</pre><p className="text-sm mt-3">Set your available hours in Meetings. Gia links to this page inside the chat.</p></div></div>);
}
