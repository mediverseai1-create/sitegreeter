import { supabaseServer } from "@/lib/supabase";
import { saveProfile } from "@/lib/actions";
import ChangePassword from "@/components/ChangePassword";
export default async function S() {
  const sb = await supabaseServer(); const user = (await sb.auth.getSession()).data.session?.user; // already verified by the dashboard layout
  const { data: p } = await sb.from("profiles").select("full_name,company").eq("id", user!.id).single();
  return (<div className="max-w-lg space-y-4"><h1 className="text-3xl font-bold">Settings</h1>
    <form action={saveProfile} className="card p-6 grid gap-3"><label className="text-sm">Email<input disabled value={user!.email ?? ""} /></label><label className="text-sm">Full name<input name="full_name" defaultValue={p?.full_name ?? ""} /></label><label className="text-sm">Company<input name="company" defaultValue={p?.company ?? ""} /></label><button className="btn btn-dark w-fit">Save</button></form><ChangePassword /></div>);
}
