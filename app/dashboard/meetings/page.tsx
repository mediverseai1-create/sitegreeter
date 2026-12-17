import { supabaseServer } from "@/lib/supabase";
import { saveAvailability, deleteRow } from "@/lib/actions";
import { defaultAvailability } from "@/lib/slots";
const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export default async function Meetings({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  const sb = await supabaseServer();
  const { data: av } = await sb.from("availability").select("*").maybeSingle(); const a = av ?? defaultAvailability;
  const { data: ms } = await sb.from("meetings").select("*").order("starts_at", { ascending: true });
  return (<div className="space-y-6"><h1 className="text-3xl font-bold">Meetings</h1>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    <form action={saveAvailability} className="card p-6 grid gap-4"><h2 className="font-bold text-ink">Availability</h2>
      <div className="flex flex-wrap gap-4">{names.map((n, i) => <label key={n} className="flex items-center gap-2 text-sm"><input type="checkbox" name="days" value={i} defaultChecked={a.days.includes(i)} className="!w-auto" />{n}</label>)}</div>
      <div className="grid sm:grid-cols-4 gap-3 text-sm"><label>Start hour<input type="number" name="start_hour" min={0} max={23} defaultValue={a.start_hour} /></label><label>End hour<input type="number" name="end_hour" min={1} max={24} defaultValue={a.end_hour} /></label><label>Slot length<select name="slot_minutes" defaultValue={a.slot_minutes}>{[15, 30, 45, 60].map((m) => <option key={m} value={m}>{m} minutes</option>)}</select></label><label>UTC offset (hours)<input type="number" step="0.5" name="utc_offset_hours" min={-12} max={14} defaultValue={a.utc_offset_hours} /></label></div>
      <button className="btn btn-dark w-fit">Save availability</button></form>
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead className="text-left"><tr><th className="p-3">When (UTC)</th><th>Name</th><th>Email</th><th>Status</th><th></th></tr></thead><tbody>
      {(ms ?? []).map((m) => (<tr key={m.id} className="border-t border-line"><td className="p-3">{new Date(m.starts_at).toUTCString().slice(0, 22)}</td><td>{m.name}</td><td>{m.email}</td><td>{m.status}</td><td><form action={deleteRow}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="table" value="meetings" /><button className="text-red-600">Cancel</button></form></td></tr>))}
      {(ms ?? []).length === 0 && <tr><td colSpan={5} className="p-6 text-center">No meetings booked yet.</td></tr>}</tbody></table></div></div>);
}
