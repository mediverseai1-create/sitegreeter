import { CTABand } from "@/components/Bits";
export const metadata = { title: "Platform" };
const steps = [["Context", "Connect your site, docs and CRM so Gia knows your business."], ["Onboarding", "Set the agent's name, tone and goals in Agent Studio."], ["Guidance", "Write playbooks that control what Gia says and when to escalate."], ["Actions", "Chat, email, offers and meetings, each with routing rules."], ["Optimization", "Review conversations and improve guidance with real results."]];
export default function Platform() {
  return (
    <main>
      <section className="hero-bg text-white py-24 px-6 text-center"><p className="eyebrow !text-cyan">Platform</p><h1 className="text-5xl font-bold max-w-3xl mx-auto mt-3">The technology behind Gia.</h1><p className="mt-5 text-white/75 text-lg max-w-2xl mx-auto">Real-time context, guided models and reliable actions, working together on your website and in your inbox.</p></section>
      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-3 gap-6">
        {[["Actions", ["Website", "Conversation", "Offers", "Meetings", "Nurture"]], ["Modalities", ["Text", "Voice (roadmap)", "Video (roadmap)"]], ["Platform", ["Spotlight", "Agent Studio", "Data & tools"]]].map(([h, l]) => <div key={h as string} className="card p-7"><div className="eyebrow">{h as string}</div><ul className="mt-4 space-y-2">{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul></div>)}
      </section>
      {steps.map(([t, d], i) => <section key={t} className={i % 2 ? "bg-mist" : ""}><div className="mx-auto max-w-6xl px-6 py-14 grid md:grid-cols-2 gap-10 items-center"><div className={i % 2 ? "md:order-2" : ""}><div className="text-brand font-bold">0{i + 1}</div><h2 className="text-3xl font-bold">Agent {t}</h2><p className="mt-3 text-slate-600 text-lg">{d}</p></div><div className="card h-48 bg-gradient-to-br from-ink to-brand" /></div></section>)}
      <CTABand />
    </main>
  );
}
