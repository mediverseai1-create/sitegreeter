import Link from "next/link";
import { CTABand, EmailCapture, Consent } from "@/components/Bits";
import { Mock } from "@/components/Mocks";
export const metadata = { title: "Platform" };
const steps: [string, string, string[]][] = [
  ["Context", "Connect your site, documents and CRM so Gia knows your business, products and buyers before the first message.", ["Website and docs as sources", "CRM account and contact data", "Visitor identification by company"]],
  ["Onboarding", "Give Gia a name, a tone and goals in Agent Studio. Preview the experience before a single visitor sees it.", ["Guided setup", "Brand voice controls", "Test in the Assistant"]],
  ["Guidance", "Playbooks decide what Gia says, what she never says and when she hands off to a person.", ["Per-segment playbooks", "Approved facts only", "Escalation rules"]],
  ["Actions", "Chat, send email, show offers and book meetings, each with routing you control.", ["Round-robin and owner routing", "Quiet hours", "Slack alerts"]],
  ["Optimization", "Read conversations, see scores and refine guidance from what actually happened.", ["Searchable history", "AI summaries", "Usage and limits"]],
];
export default function Platform() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-16 text-center">
        <p className="eyebrow">Platform</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-4xl mx-auto">The technology that powers Gia, your AI greeter.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">Real-time context, guided models and dependable actions, working across your website and your inbox.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
        <div className="mt-14 mx-auto max-w-5xl grid md:grid-cols-2 gap-6 text-left"><div><p className="eyebrow mb-2">Works the website</p><Mock i={0} /></div><div><p className="eyebrow mb-2">Works the inbox</p><Mock i={2} /></div></div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grad-deep on-dark rounded-2xl p-8 md:p-12 text-white grid md:grid-cols-3 gap-8">
          {[["Agent actions", ["Website", "Conversation", "Offers", "Meetings", "Nurture"]], ["Modalities", ["Text", "Voice (roadmap)", "Video (roadmap)"]], ["Platform", ["Agent Spotlight", "Agent Studio", "Data & tools"]]].map(([h, l]) => (
            <div key={h as string}><div className="eyebrow !text-mint">{h as string}</div><ul className="mt-4 space-y-2 text-lg">{(l as string[]).map((x) => <li key={x}>{x}</li>)}</ul></div>))}
        </div>
      </section>

      <section className="px-6 pb-8 text-center"><h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">A modern marketing platform with an AI agent at its core.</h2>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">{steps.map(([t], i) => <a key={t} href={`#s${i}`} className="btn btn-outline">0{i + 1} · {t}</a>)}</div></section>

      {steps.map(([t, d, b], i) => (
        <section id={`s${i}`} key={t} className={i % 2 ? "bg-mist" : ""}>
          <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div className={i % 2 ? "md:order-2" : ""}><div className="font-display text-6xl font-bold text-brand/30">0{i + 1}</div><h2 className="text-3xl md:text-4xl font-bold">Agent {t}</h2><p className="mt-4 text-lg">{d}</p>
              <ul className="mt-6 space-y-3">{b.map((x) => <li key={x} className="flex gap-3"><span className="w-5 h-5 rounded-full bg-mint grid place-items-center text-xs text-ink">✓</span>{x}</li>)}</ul></div>
            <div className={i % 2 ? "md:order-1" : ""}><Mock i={i + 1} /></div>
          </div>
        </section>))}

      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div><p className="eyebrow">Integrations & API</p><h2 className="text-3xl md:text-4xl font-bold mt-2">Plug into the systems your team already uses.</h2><p className="mt-4 text-lg">Sync leads to your CRM, alert Slack, and extend with webhooks and an open API.</p><Link href="/integrations" className="btn btn-primary mt-6">Explore integrations</Link></div>
        <Mock i={5} />
      </section>

      <section className="bg-mist px-6 py-20 text-center">
        <p className="eyebrow">Compliance & trust</p><h2 className="text-4xl font-bold mt-2">Trust is our first value.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">{[["Data isolation", "Row-level policies keep each workspace separate."], ["Server-side secrets", "AI and payment keys never reach the browser."], ["Full audit trail", "Every conversation is stored and reviewable."]].map(([t, d]) => <div key={t} className="card p-8"><div className="w-12 h-12 rounded-full bg-mint mx-auto mb-4 grid place-items-center">✓</div><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-sm">{d}</p></div>)}</div>
        <Link href="/trust" className="btn btn-outline mt-8">Explore trust</Link>
      </section>
      <CTABand />
    </main>
  );
}
