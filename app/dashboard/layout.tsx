import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { configured, supabaseServer } from "@/lib/supabase";
import { signOut } from "@/lib/actions";

const nav = [["Overview", "/dashboard"], ["Leads", "/dashboard/leads"], ["Conversations", "/dashboard/conversations"], ["Assistant", "/dashboard/assistant"], ["Playbooks", "/dashboard/playbooks"], ["Offers", "/dashboard/offers"], ["Meetings", "/dashboard/meetings"], ["Follow-up", "/dashboard/emails"], ["Install", "/dashboard/install"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export const dynamic = "force-dynamic";
export default async function D({ children }: { children: React.ReactNode }) {
  if (!configured()) return <main className="p-10 max-w-xl mx-auto"><h1 className="text-2xl font-bold">Workspace unavailable</h1><p className="mt-2">The workspace is temporarily unavailable. Please try again shortly.</p></main>;
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  return (
    <div className="min-h-screen md:flex bg-mist">
      <aside className="md:w-60 bg-ink text-white p-5 md:min-h-screen flex md:flex-col gap-1 overflow-x-auto">
        <Link href="/" className="mb-4 hidden md:block"><Logo /></Link>
        {nav.map(([l, h]) => <Link key={h} href={h} className="px-3 py-2 rounded-lg hover:bg-white/10 whitespace-nowrap">{l}</Link>)}
        <form action={signOut} className="md:mt-auto"><button className="px-3 py-2 rounded-lg hover:bg-white/10 text-left w-full">Sign out</button></form>
      </aside>
      <div className="flex-1 min-w-0"><div className="bg-white border-b border-line px-6 py-3 text-sm text-slate-600 flex justify-between"><span>Workspace</span><span>{user.email}</span></div><div className="p-6 md:p-8">{children}</div></div>
    </div>
  );
}
