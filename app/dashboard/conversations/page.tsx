import { supabaseServer } from "@/lib/supabase";
import { deleteRow } from "@/lib/actions";
export default async function C() {
  const sb = await supabaseServer(); const { data } = await sb.from("conversations").select("*").order("created_at", { ascending: false }).limit(50);
  return (<div className="space-y-4"><h1 className="text-3xl font-bold">Conversations</h1>
    {(data ?? []).map((c) => (<details key={c.id} className="card p-5"><summary className="cursor-pointer font-semibold">{c.title || "Conversation"} <span className="text-sm font-normal text-slate-500">· {new Date(c.created_at).toLocaleString()}</span></summary>
      {c.summary && <p className="mt-3 text-sm bg-mist p-3 rounded-xl">{c.summary}</p>}
      <div className="mt-3 space-y-2 text-sm">{(c.transcript as { role: string; text: string }[]).map((m, i) => <p key={i}><b>{m.role === "user" ? "Visitor" : "Gia"}:</b> {m.text}</p>)}</div>
      <form action={deleteRow} className="mt-3"><input type="hidden" name="id" value={c.id} /><input type="hidden" name="table" value="conversations" /><button className="text-red-600 text-sm">Delete</button></form></details>))}
    {(data ?? []).length === 0 && <p className="text-slate-500">No saved conversations. Try the Assistant and save one.</p>}</div>);
}
