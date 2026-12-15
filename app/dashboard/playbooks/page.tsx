import { supabaseServer } from "@/lib/supabase";
import { addPlaybook, deleteRow } from "@/lib/actions";
export default async function P() {
  const sb = await supabaseServer(); const { data } = await sb.from("playbooks").select("*").order("created_at", { ascending: false });
  return (<div className="space-y-6"><h1 className="text-3xl font-bold">Playbooks</h1><p className="text-slate-600">Guidance that shapes how Gia speaks and when she escalates.</p>
    <form action={addPlaybook} className="card p-5 grid gap-3"><input name="name" required placeholder="Playbook name (e.g. Pricing page visitors)" /><textarea name="guidance" required rows={4} placeholder="Goals, tone, approved facts, when to hand off to a human…" className="border border-line rounded-xl p-3" /><select name="tone"><option>friendly</option><option>professional</option><option>concise</option></select><button className="btn btn-dark w-fit">Save playbook</button></form>
    <div className="grid md:grid-cols-2 gap-4">{(data ?? []).map((p) => <div key={p.id} className="card p-5"><div className="flex justify-between"><b>{p.name}</b><span className="text-xs text-slate-500">{p.tone}</span></div><p className="text-sm mt-2 text-slate-600 whitespace-pre-wrap">{p.guidance}</p><form action={deleteRow} className="mt-3"><input type="hidden" name="id" value={p.id} /><input type="hidden" name="table" value="playbooks" /><button className="text-red-600 text-sm">Delete</button></form></div>)}</div></div>);
}
