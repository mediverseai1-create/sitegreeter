import { supabaseServer } from "@/lib/supabase";
import { draftFollowUp, updateDraft, sendDraft, deleteRow } from "@/lib/actions";
export default async function Emails({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  const sb = await supabaseServer();
  const [{ data: leads }, { data: mails }] = await Promise.all([
    sb.from("leads").select("id,name,email,status").in("status", ["new", "contacted", "qualified"]).order("created_at", { ascending: false }).limit(100),
    sb.from("emails").select("*").order("created_at", { ascending: false }).limit(50),
  ]);
  const queued = new Set((mails ?? []).map((m) => m.lead_id));
  const queue = (leads ?? []).filter((l) => !queued.has(l.id));
  return (<div className="space-y-6"><h1 className="text-3xl font-bold">Follow-up</h1><p>Gia drafts each message from the lead's conversation. Review, edit and send.</p>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    <form action={draftFollowUp} className="card p-5 flex flex-col sm:flex-row gap-3"><select name="lead_id" required defaultValue=""><option value="" disabled>Follow-up queue: leads without a draft ({queue.length})</option>{queue.map((l) => <option key={l.id} value={l.id}>{l.name} ({l.email}), {l.status}</option>)}</select><button className="btn btn-dark whitespace-nowrap">Draft with AI</button></form>
    <div className="space-y-4">{(mails ?? []).map((m) => (<div key={m.id} className="card p-5">
      <div className="flex justify-between text-sm"><span>To: {m.to_email}</span><span className="badge !py-1">{m.status}</span></div>
      {m.status === "sent" ? (<><p className="font-semibold text-ink mt-3">{m.subject}</p><p className="mt-2 whitespace-pre-wrap">{m.body}</p></>) : (
        <><form action={updateDraft} className="grid gap-2 mt-3"><input type="hidden" name="id" value={m.id} /><input name="subject" defaultValue={m.subject} /><textarea name="body" rows={6} defaultValue={m.body} className="border border-line rounded-md p-3" /><button className="btn btn-outline w-fit !py-2">Save changes</button></form>
          {m.error && <p role="alert" className="text-sm text-red-600 mt-2">{m.error}</p>}
          <div className="flex gap-4 mt-3"><form action={sendDraft}><input type="hidden" name="id" value={m.id} /><button className="btn btn-primary !py-2">Send</button></form><form action={deleteRow}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="table" value="emails" /><button className="text-red-600">Discard</button></form></div></>)}
    </div>))}{(mails ?? []).length === 0 && <p>No drafts yet.</p>}</div></div>);
}
