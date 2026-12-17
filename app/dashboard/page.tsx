import Link from "next/link";
import { supabaseServer } from "@/lib/supabase";
import { planById } from "@/lib/content";

export default async function Overview() {
  const sb = await supabaseServer(); const user = (await sb.auth.getSession()).data.session?.user; // already verified by the dashboard layout
  const since = new Date(); since.setDate(1); since.setHours(0, 0, 0, 0);
  const [{ data: prof }, leads, convs, ai, recent] = await Promise.all([
    sb.from("profiles").select("plan,full_name").eq("id", user!.id).single(),
    sb.from("leads").select("status", { count: "exact" }),
    sb.from("conversations").select("id", { count: "exact", head: true }),
    sb.from("usage_events").select("id", { count: "exact", head: true }).eq("kind", "ai").gte("created_at", since.toISOString()),
    sb.from("leads").select("id,name,company,status,score,created_at").order("created_at", { ascending: false }).limit(5),
  ]);
  const plan = planById(prof?.plan); const rows = leads.data ?? [];
  const by = (s: string) => rows.filter((r) => r.status === s).length;
  const used = ai.count ?? 0; const pct = Math.min(100, Math.round((used / plan.limits.ai) * 100));
  const stats = [["Leads", leads.count ?? 0], ["Qualified", by("qualified")], ["Won", by("won")], ["Conversations", convs.count ?? 0]];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome{prof?.full_name ? `, ${prof.full_name}` : ""}</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{stats.map(([l, v]) => <div key={l as string} className="card p-5"><div className="text-sm text-slate-500">{l}</div><div className="text-3xl font-bold">{v}</div></div>)}</div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="card p-6 lg:col-span-2"><div className="flex justify-between mb-4"><h2 className="font-bold">Funnel</h2></div>
          {["new", "contacted", "qualified", "won", "lost"].map((s) => { const n = by(s); const w = rows.length ? (n / rows.length) * 100 : 0; return <div key={s} className="flex items-center gap-3 mb-2 text-sm"><span className="w-20 capitalize">{s}</span><div className="flex-1 h-3 bg-mist rounded-full"><div className="h-3 rounded-full bg-brand" style={{ width: `${w}%` }} /></div><span className="w-8 text-right">{n}</span></div>; })}
          {rows.length === 0 && <p className="text-sm text-slate-500 mt-2">No leads yet. <Link className="text-brand" href="/dashboard/leads">Add your first lead</Link>.</p>}</div>
        <div className="card p-6"><h2 className="font-bold">AI usage this month</h2><div className="text-3xl font-bold mt-2">{used}<span className="text-base text-slate-500"> / {plan.limits.ai}</span></div><div className="h-3 bg-mist rounded-full mt-3"><div className="h-3 rounded-full bg-brand" style={{ width: `${pct}%` }} /></div><p className="text-sm mt-3 text-slate-600">Plan: <b>{plan.name}</b> · <Link className="text-brand" href="/dashboard/billing">Manage</Link></p></div>
      </div>
      <div className="card p-6"><h2 className="font-bold mb-3">Recent leads</h2>
        <table className="w-full text-sm"><tbody>{(recent.data ?? []).map((l) => <tr key={l.id} className="border-t border-line"><td className="py-2">{l.name}</td><td>{l.company}</td><td className="capitalize">{l.status}</td><td className="text-right">{l.score ?? 0}</td></tr>)}</tbody></table></div>
    </div>
  );
}
