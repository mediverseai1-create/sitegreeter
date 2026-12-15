import Link from "next/link";
import { EmailCapture, Consent, CTABand, ChatMock } from "@/components/Bits";
import { logos } from "@/lib/content";

const quotes = [
  ["Our reps stopped chasing form fills. Gia hands them people who already asked for time.", "Maya Ortiz", "VP Marketing, Driftline"],
  ["After-hours traffic used to vanish. Now it books meetings while we sleep.", "Daniel Reyes", "CRO, Boltwave"],
  ["Setup took an afternoon, and the conversation summaries are better than our own notes.", "Priya Nair", "Head of Growth, Helio"],
];
export default function Home() {
  return (
    <main>
      <section className="hero-bg text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow !text-cyan">The era of agent-led inbound</p>
            <h1 className="mt-4 text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">Every visitor deserves a warm welcome.</h1>
            <p className="mt-6 text-lg text-white/75 max-w-xl">Meet Gia, the AI greeter that talks with your website visitors, qualifies real interest and books meetings for your team, day and night.</p>
            <div className="mt-8"><EmailCapture /><Consent /></div>
            <p className="mt-5 text-sm text-white/70">Have an account? <Link className="underline text-cyan" href="/login">Sign in</Link></p>
          </div>
          <div className="flex justify-center"><ChatMock /></div>
        </div>
      </section>

      <section className="border-b border-line py-12 overflow-hidden">
        <p className="text-center eyebrow mb-8">Trusted by fast-moving revenue teams</p>
        <div className="flex w-[200%] marquee gap-16 text-2xl font-bold text-slate-400 whitespace-nowrap">
          {[...logos, ...logos].map((l, i) => <span key={i}>{l}</span>)}
        </div>
        <p className="text-center text-xs text-slate-400 mt-6">Sample company names shown for illustration.</p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="eyebrow">Why it matters</p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Most of your traffic leaves without saying a word.</h2>
        <p className="mt-6 text-lg text-slate-600">Forms ask visitors to wait. Chat widgets wait for visitors to speak. SiteGreeter flips it: Gia starts the conversation, learns what the buyer needs and moves the right people straight to your calendar.</p>
        <div className="mt-12 grid md:grid-cols-4 gap-4 text-left">
          {[["Visit", "A buyer lands on your pricing page."], ["Greet", "Gia opens with something relevant."], ["Qualify", "Two quick questions score fit."], ["Convert", "A meeting lands on the right rep's calendar."]].map(([t, d], i) => (
            <div key={t} className="card p-6"><div className="text-brand font-bold">0{i + 1}</div><div className="font-semibold text-lg mt-1">{t}</div><p className="text-sm text-slate-600 mt-1">{d}</p></div>))}
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div><p className="eyebrow">Meet Gia</p><h2 className="mt-3 text-4xl font-bold tracking-tight">The greeter who works your whole inbound funnel.</h2>
            <p className="mt-5 text-slate-600 text-lg">Gia is trained on your content and guided by playbooks you control. She speaks with buyers, follows up by email and tells you exactly why she made each decision.</p>
            <Link href="/gia-for-marketing" className="btn btn-dark mt-8">See the agent</Link></div>
          <div className="grid grid-cols-2 gap-4">
            {[["Spotlight", "Review every decision Gia makes."], ["Playbooks", "Set tone, goals and escalation."], ["Lead inbox", "Scores, notes and history."], ["Usage", "Track plan limits live."]].map(([t, d]) => (
              <div key={t} className="card p-6"><div className="w-10 h-10 rounded-xl bg-ink mb-4 grid place-items-center text-cyan">✦</div><div className="font-semibold">{t}</div><p className="text-sm text-slate-600 mt-1">{d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-3 gap-6">
          {[["Meet buyers face to face", "Chat on your site with context from page, company and history.", "/conversations"], ["Follow up on time", "Thoughtful emails that continue the same conversation.", "/email"], ["Convert smoothly", "Meetings booked in the thread, routed by your rules.", "/meetings"]].map(([t, d, h]) => (
            <Link key={t} href={h} className="card p-8 hover:-translate-y-1 transition block"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-3 text-slate-600">{d}</p><span className="mt-5 inline-block text-brand font-semibold">Learn more →</span></Link>))}
        </div>
      </section>

      <section className="bg-ink text-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow !text-cyan">Customer stories</p>
          <h2 className="mt-3 text-4xl font-bold">Results that speak for themselves.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {quotes.map(([q, n, r]) => (<figure key={n} className="bg-ink-2 border border-white/10 rounded-2xl p-7"><blockquote className="text-lg">“{q}”</blockquote><figcaption className="mt-5 text-sm text-white/60"><b className="text-white">{n}</b><br />{r}</figcaption></figure>))}
          </div>
          <p className="text-xs text-white/40 mt-6">Illustrative testimonials for a pre-launch product.</p>
          <Link href="/customers" className="btn btn-ghost mt-8">See customers</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="eyebrow">Built for trust</p><h2 className="mt-3 text-4xl font-bold">Secure by design.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-4">{["Per-workspace data isolation", "AI keys kept on the server", "Full conversation history"].map((t) => <div key={t} className="card p-6 font-semibold">{t}</div>)}</div>
      </section>
      <CTABand />
    </main>
  );
}
