import Link from "next/link";
import { EmailCapture, Consent, CTABand, ChatMock } from "@/components/Bits";
import HeroMedia from "@/components/HeroMedia";
import { Funnel, Portrait } from "@/components/Art";
import { logos } from "@/lib/content";

const stories = [
  ["Boltwave", "“After-hours traffic now turns into meetings.”", "Daniel Reyes", "CRO", "#c68f6d", "#1d1414"],
  ["Driftline", "“Reps only get people who asked for time.”", "Maya Ortiz", "VP Marketing", "#f1c4a4", "#5b3420"],
  ["Helio", "“Live in one afternoon.”", "Priya Nair", "Head of Growth", "#b87b56", "#120c0c"],
];
const wall = [...logos, "Meridian", "Northpeak", "Orbit", "Pinecrest", "Quanta", "Riverbed"];

export default function Home() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">Say hello to the age of agent-led inbound.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">Welcome and convert website buyers at scale with Gia, the AI greeter agent from SiteGreeter.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
        <div className="mx-auto max-w-6xl mt-14 text-left"><HeroMedia /></div>
      </section>

      <section className="py-16 overflow-hidden">
        <p className="eyebrow text-center mb-10">Made for ambitious revenue teams</p>
        {[logos.slice(0, 6), logos.slice(6)].map((row, r) => (
          <div key={r} className="flex w-max marquee mb-8" style={{ animationDirection: r ? "reverse" : "normal" }}>
            {[...row, ...row, ...row, ...row].map((l, i) => <span key={i} className="px-10 font-display text-3xl font-bold text-slate-400">◆ {l}</span>)}
          </div>))}
        <p className="text-xs text-center text-slate-400">Company names are illustrative samples.</p>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl relative">
          <span className="badge absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">New in SiteGreeter</span>
          <div className="grad-deep on-dark rounded-2xl p-8 md:p-14 text-white grid md:grid-cols-2 gap-8 items-center border border-brand">
            <div><p className="eyebrow !text-mint">Introducing</p><h2 className="text-5xl md:text-7xl font-bold">Gia for Email</h2><p className="mt-4 text-white/80">The follow-up that remembers what your visitor asked.</p>
              <div className="mt-8 flex flex-col gap-3 w-52"><Link className="btn btn-mint" href="/email">See how it works</Link><Link className="btn btn-ghost" href="/signup">Try it free</Link></div></div>
            <div className="flex justify-center items-end gap-2">{[["#f1c4a4", "#d9a441"], ["#b87b56", "#2a1a12"], ["#f3cdb3", "#7a3b22"]].map(([s, h], i) => <Portrait key={h} skin={s} hair={h} shirt={i === 1 ? "#a6fcf6" : "#fff"} className="w-1/3" />)}</div>
          </div>
        </div>
      </section>

      <section className="text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold max-w-2xl mx-auto">Marketers, meet an agent that works for you.</h2>
        <p className="mt-6 text-lg max-w-3xl mx-auto">Traffic is expensive, and most of it leaves quietly while your team is busy or asleep. Agent-led inbound changes that. Gia engages each buyer from first question to booked meeting.</p>
        <div className="mt-12 rounded-2xl hero-bg p-8 max-w-5xl mx-auto"><Funnel /></div>
      </section>

      <section className="px-6 py-20 bg-mist text-center">
        <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">The greeter agent whose whole job is creating pipeline.</h2>
        <p className="mt-6 text-lg max-w-3xl mx-auto">Gia understands the page a visitor is on, answers from your playbooks, scores fit and offers a time to talk.</p>
        <Link href="/gia-for-marketing" className="btn btn-primary mt-8">See product</Link>
        <div className="mt-12 mx-auto max-w-6xl grid md:grid-cols-3 gap-5 text-left">
          <div className="grad rounded-2xl p-6 flex items-end justify-center"><Portrait className="w-4/5" /></div>
          <div className="card p-6 space-y-3 text-sm"><b className="text-ink">Talk to Gia…</b><p className="bg-mist rounded-xl p-3">What brings you in today?</p><p className="bg-brand text-white rounded-xl p-3 ml-8">Looking to reply to leads faster.</p><span className="btn btn-mint w-full">Book a meeting</span></div>
          <div className="card p-6 text-sm"><div className="flex gap-4 border-b border-line pb-2 mb-3 font-semibold text-ink"><span className="text-brand">Website</span><span>Email</span></div><p><b>Subject:</b> The routing question you asked</p><p className="mt-3">Hi Jordan, here is how Gia assigns meetings by territory. Would Thursday work for a short walkthrough?</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-14">
        <div className="md:sticky md:top-28 self-start"><ChatMock /></div>
        <div>{[["Welcome your best buyers in person.", "Gia greets website visitors, captures new leads and turns qualified buyers into meetings around the clock through live chat.", "/conversations"], ["Follow up while interest is fresh.", "Gia reaches buyers in their inbox at the right moments with messages built from what they actually asked.", "/email"], ["Make converting feel effortless.", "Website and inbox share one memory, so buyers never start over on the way to your calendar.", "/meetings"]].map(([t, d, h]) => (
          <div key={t} className="border-l-4 border-brand pl-8 py-12 md:min-h-72"><h3 className="text-3xl font-bold">{t}</h3><p className="mt-4 text-lg">{d}</p><Link href={h} className="inline-block mt-4 text-brand font-semibold">Learn more →</Link></div>))}</div>
      </section>

      <section className="py-20 bg-mist text-center">
        <p className="eyebrow">Customer success</p><h2 className="text-4xl md:text-5xl font-bold mt-3">Let the outcomes do the talking.</h2>
        <p className="mt-4">The kind of results SiteGreeter is designed for.</p><Link href="/customers" className="btn btn-primary mt-6">See customers</Link>
        <div className="mx-auto max-w-6xl px-6 mt-12 card !p-0 overflow-hidden grid md:grid-cols-2 text-left">
          <div className="grad flex justify-center items-end"><Portrait className="w-2/3" skin="#d9a07a" hair="#2d1b14" /></div>
          <div className="p-10 self-center"><b className="text-ink">Juniper</b><p className="font-display text-3xl text-ink mt-4">“It feels like we hired someone who never clocks out.”</p><p className="mt-5">Tom Becker, Demand Generation</p></div>
        </div>
        <div className="mx-auto max-w-6xl px-6 mt-6 flex gap-5 overflow-x-auto snap-x text-left">
          {stories.map(([c, q, n, r, s, h]) => (<figure key={c} className="grad relative rounded-xl min-w-[300px] flex-1 h-[440px] snap-start overflow-hidden text-white"><b className="absolute top-5 left-5 text-xl">{c}</b><Portrait skin={s} hair={h} className="absolute inset-x-0 bottom-16 mx-auto w-4/5" /><figcaption className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-brand via-brand/90 to-transparent pt-16"><p className="font-display text-xl">{q}</p><p className="text-sm mt-2">{n}, {r}</p></figcaption></figure>))}
        </div>
        <p className="text-xs text-slate-400 mt-6">Fictional examples for a pre-launch product.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-3 md:grid-cols-6 gap-8 text-center">{wall.map((l) => <span key={l} className="font-display text-xl font-bold text-slate-400">{l}</span>)}</section>

      <section className="bg-mist px-6 py-20">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-10 items-center">
          <div><h2 className="text-4xl md:text-5xl font-bold">Built to earn trust from teams and buyers.</h2><p className="mt-5 text-lg">You control what Gia says and can read every word of it.</p></div>
          <div className="text-center"><div className="font-display text-8xl md:text-9xl font-bold text-ink">24/7</div><p>coverage for your website</p></div>
        </div>
        <div className="mx-auto max-w-6xl mt-12 grid md:grid-cols-3 gap-5">{["Workspace data isolation", "AI keys stay server-side", "Reviewable conversation history"].map((t) => <Link href="/trust" key={t} className="card p-8 text-center font-display text-xl text-ink">{t}</Link>)}</div>
      </section>
      <CTABand />
    </main>
  );
}
