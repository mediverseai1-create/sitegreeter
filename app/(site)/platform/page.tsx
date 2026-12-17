import Link from "next/link";
import { Check } from "@/components/Icons";
import { CTABand, EmailCapture, Consent } from "@/components/Bits";
import { Mock } from "@/components/Mocks";
export const metadata = { title: "Platform" };
const steps: [string, string, string[]][] = [
  ["Context", "Give Gia the facts, offers and qualification criteria that define your business, so every answer starts from approved ground truth.", ["Approved facts and sources", "Ideal customer profile rules", "Segment definitions"]],
  ["Onboarding", "Set tone and goals, then test Gia against realistic buyer scenarios before she handles live demand.", ["Guided setup", "Brand voice controls", "Scenario testing in the Assistant"]],
  ["Guidance", "Playbooks decide what Gia says, what she never says and when she hands off to a person.", ["Per-segment playbooks", "Approved facts only", "Escalation rules"]],
  ["Actions", "Converse, draft follow-up, select offers and propose meetings, each governed by routing rules you control.", ["Owner and territory routing", "Frequency controls", "Handoff with full context"]],
  ["Optimization", "Review decisions, scores and outcomes, then refine guidance based on what converted.", ["Searchable history", "AI summaries and next steps", "Usage against plan"]],
];
export default function Platform() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-16 text-center">
        <p className="eyebrow">Platform</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-4xl mx-auto">The AI architecture behind every decision Gia makes.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">Real-time context, governed models and deterministic business rules work together across your website and follow-up channels.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
        <div className="mt-14 mx-auto max-w-5xl grid md:grid-cols-2 gap-6 text-left"><div><p className="eyebrow mb-2">Works the website</p><Mock i={0} /></div><div><p className="eyebrow mb-2">Works the inbox</p><Mock i={2} /></div></div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grad-deep on-dark rounded-2xl p-8 md:p-12 text-white grid md:grid-cols-3 gap-8">
          {[["Agent actions", ["Website", "Conversation", "Offers", "Meetings", "Nurture"]], ["Modalities", ["Text conversation", "Written follow-up"]], ["Platform", ["Decision records", "Playbook studio", "Usage controls"]]].map(([h, l]) => (
            <div key={h as string}><div className="eyebrow !text-mint">{h as string}</div><ul className="mt-4 space-y-2 text-lg">{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul></div>))}
        </div>
      </section>

      <section className="px-6 pb-8 text-center"><h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">A revenue platform with AI as the core engine.</h2>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">{steps.map(([t], i) => <a key={t} href={`#s${i}`} className="px-3 py-1 text-brand underline underline-offset-4">{t}</a>)}</div></section>

      {steps.map(([t, d, b], i) => (
        <section id={`s${i}`} key={t} className={i % 2 ? "bg-mist" : ""}>
          <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div className={i % 2 ? "md:order-2" : ""}><div className="font-display text-6xl font-bold text-brand/30">0{i + 1}</div><h2 className="text-3xl md:text-4xl font-bold">Agent {t}</h2><p className="mt-4 text-lg">{d}</p>
              <ul className="mt-6 space-y-3">{b.map((x) => <li key={x} className="flex gap-3"><span className="w-5 h-5 shrink-0 rounded-full bg-mint grid place-items-center text-ink"><Check /></span>{x}</li>)}</ul></div>
            <div className={i % 2 ? "md:order-1" : ""}><Mock i={i + 1} /></div>
          </div>
        </section>))}

      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div><p className="eyebrow">Governance</p><h2 className="text-3xl md:text-4xl font-bold mt-2">Rules, not guesswork, decide what the AI may do.</h2><p className="mt-4 text-lg">Playbooks define goals, approved facts and escalation. Scoring thresholds and plan limits are applied as deterministic logic, and the AI explains the result.</p><Link href="/signup" className="btn btn-primary mt-6">Sign up</Link></div>
        <Mock i={5} />
      </section>

      <section className="bg-mist px-6 py-20 text-center">
        <p className="eyebrow">Security and trust</p><h2 className="text-4xl font-bold mt-2">Controls your risk team can verify.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">{[["Data isolation", "Row-level policies keep each workspace separate."], ["Server-side secrets", "AI and payment keys never reach the browser."], ["Decision history", "Every conversation is stored and reviewable."]].map(([t, d]) => <div key={t} className="card p-8"><div className="w-12 h-12 rounded-full bg-mint mx-auto mb-4 grid place-items-center text-ink"><Check className="w-5 h-5" /></div><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-sm">{d}</p></div>)}</div>
        
      </section>
      <CTABand />
    </main>
  );
}
