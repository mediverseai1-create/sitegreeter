import { supabaseServer } from "@/lib/supabase";
import { addOffer, toggleOffer, deleteRow } from "@/lib/actions";
export default async function Offers({ searchParams }: { searchParams: Promise<{ err?: string }> }) {
  const { err } = await searchParams;
  const sb = await supabaseServer(); const { data } = await sb.from("offers").select("*").order("created_at", { ascending: false });
  return (<div className="space-y-6"><h1 className="text-3xl font-bold">Offers</h1><p>Gia shows the first active offer whose page rule matches the visitor's page. Use * for every page, or a path prefix such as /pricing.</p>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    <form action={addOffer} className="card p-5 grid md:grid-cols-2 gap-3"><input name="name" required placeholder="Internal name" /><input name="match_path" required defaultValue="*" placeholder="Page rule (* or /pricing)" /><input name="headline" required placeholder="Headline shown to visitors" /><input name="url" required type="url" placeholder="Link, for example https://example.com/guide" /><input name="body" placeholder="Supporting line (optional)" className="md:col-span-2" /><button className="btn btn-dark w-fit">Add offer</button></form>
    <div className="card overflow-x-auto"><table className="w-full text-sm"><thead className="text-left"><tr><th className="p-3">Offer</th><th>Rule</th><th>Impressions</th><th>Clicks</th><th>Click rate</th><th></th></tr></thead><tbody>
      {(data ?? []).map((o) => (<tr key={o.id} className="border-t border-line"><td className="p-3"><b className="text-ink">{o.name}</b><div className="text-xs">{o.headline}</div></td><td>{o.match_path}</td><td>{o.impressions}</td><td>{o.clicks}</td><td>{o.impressions ? Math.round((o.clicks / o.impressions) * 100) : 0}%</td>
        <td className="space-x-3 whitespace-nowrap"><form action={toggleOffer} className="inline"><input type="hidden" name="id" value={o.id} /><input type="hidden" name="active" value={String(!o.active)} /><button>{o.active ? "Pause" : "Activate"}</button></form><form action={deleteRow} className="inline"><input type="hidden" name="id" value={o.id} /><input type="hidden" name="table" value="offers" /><button className="text-red-600">Delete</button></form></td></tr>))}
      {(data ?? []).length === 0 && <tr><td colSpan={6} className="p-6 text-center">No offers yet.</td></tr>}</tbody></table></div></div>);
}
