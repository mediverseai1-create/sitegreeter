import { supabaseServer } from "@/lib/supabase";
import { plans, planById } from "@/lib/content";
export default async function B({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: want } = await searchParams;
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: prof } = await sb.from("profiles").select("plan").eq("id", user!.id).single();
  const { data: pays } = await sb.from("payments").select("*").order("created_at", { ascending: false }).limit(10);
  const cur = planById(prof?.plan);
  return (<div className="space-y-6"><h1 className="text-3xl font-bold">Billing</h1>
    <div className="card p-6">Current plan: <b>{cur.name}</b> ({cur.limits.conversations} conversations, {cur.limits.ai} AI replies / month)</div>
    {want && want !== cur.id && <p className="text-sm bg-white border border-line rounded-xl p-4">Complete checkout for the <b>{planById(want).name}</b> plan below. <b>Use the same email as this account ({user!.email})</b> so your payment can be matched. Your plan updates after Stripe confirms the payment, not on redirect.</p>}
    <div className="grid md:grid-cols-3 gap-4">{plans.filter((p) => p.id !== "free").map((p) => (<div key={p.id} className="card p-6"><b>{p.name}</b> <span className="text-slate-500">{p.price}{p.per}</span><ul className="text-sm mt-3 space-y-1">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
      {p.id === cur.id ? <span className="btn btn-outline mt-4 w-full">Current plan</span> : <a href={`${p.link}?prefilled_email=${encodeURIComponent(user!.email ?? "")}`} className="btn btn-dark mt-4 w-full">{p.id === "scale" || cur.id === "scale" ? "Switch" : "Upgrade"} to {p.name}</a>}</div>))}</div>
    <div className="card p-6"><h2 className="font-bold mb-2">Payment history</h2>{(pays ?? []).length ? <table className="w-full text-sm"><tbody>{pays!.map((p) => <tr key={p.id} className="border-t border-line"><td className="py-2">{new Date(p.created_at).toLocaleDateString()}</td><td>{p.plan}</td><td className="text-right">${(p.amount / 100).toFixed(2)}</td></tr>)}</tbody></table> : <p className="text-sm text-slate-500">No verified payments yet.</p>}</div></div>);
}
