import { supabaseServer } from "@/lib/supabase";
import Assistant from "@/components/Assistant";
export default async function A() {
  const sb = await supabaseServer(); const { data } = await sb.from("playbooks").select("id,name,guidance,tone");
  return <div><h1 className="text-3xl font-bold mb-2">Assistant</h1><p className="text-slate-600 mb-6">Role-play a visitor to test Gia with a playbook. Replies are generated live by the AI model; each reply counts toward your monthly limit.</p><Assistant playbooks={data ?? []} /></div>;
}
