import { supabaseServer } from "@/lib/supabase";
import { addLead, setLeadStatus, deleteRow } from "@/lib/actions";

export default async function Leads({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q = "", status = "" } = await searchParams;
  const sb = await supabaseServer();
  let query = sb.from("leads").select("*").order("created_at", { ascending: false }).limit(200);
  if (status) query = query.eq("status", status);
  if (q) query = query.or(`name.ilike.%${q.replace(/[%,()]/g, "")}%,email.ilike.%${q.replace(/[%,()]/g, "")}%,company.ilike.%${q.replace(/[%,()]/g, "")}%`);
  const { data } = await query;
  const csv = "data:text/csv;charset=utf-8," + encodeURIComponent(["name,email,company,status,score", ...(data ?? []).map((l) => [l.name, l.email, l.company ?? "", l.status, l.score].map((x) => `"${String(x ?? "").replace(/"/g, '""')}"`).join(","))].join("\n"));
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Leads</h1>
      <form action={addLead} className="card p-5 grid md:grid-cols-5 gap-3"><input name="name" required placeholder="Name" /><input name="email" type="email" required placeholder="Email" /><input name="company" placeholder="Company" /><input name="notes" placeholder="Notes" /><button className="btn btn-dark">Add lead</button></form>
      <form className="flex gap-3"><input name="q" defaultValue={q} placeholder="Search name, email, company" /><select name="status" defaultValue={status} className="max-w-40"><option value="">All</option>{["new", "contacted", "qualified", "won", "lost"].map((s) => <option key={s}>{s}</option>)}</select><button className="btn btn-outline">Filter</button><a className="btn btn-outline" download="leads.csv" href={csv}>Export CSV</a></form>
      <div className="card overflow-x-auto"><table className="w-full text-sm"><thead className="text-left text-slate-500"><tr><th className="p-3">Name</th><th>Email</th><th>Company</th><th>Status</th><th></th></tr></thead><tbody>
        {(data ?? []).map((l) => (<tr key={l.id} className="border-t border-line"><td className="p-3">{l.name}</td><td>{l.email}</td><td>{l.company}</td>
          <td><form action={setLeadStatus} className="flex gap-1"><input type="hidden" name="id" value={l.id} /><select name="status" defaultValue={l.status} className="!py-1">{["new", "contacted", "qualified", "won", "lost"].map((s) => <option key={s}>{s}</option>)}</select><button className="btn btn-outline !py-1 !px-3">Save</button></form></td>
          <td><form action={deleteRow}><input type="hidden" name="id" value={l.id} /><input type="hidden" name="table" value="leads" /><button className="text-red-600">Delete</button></form></td></tr>))}
        {(data ?? []).length === 0 && <tr><td colSpan={5} className="p-6 text-center text-slate-500">No leads match.</td></tr>}</tbody></table></div>
    </div>
  );
}
