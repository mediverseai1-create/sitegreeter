import Link from "next/link";
import { EmailCapture, Consent, CTABand, ChatMock } from "@/components/Bits";
import HeroMedia from "@/components/HeroMedia";
import { Funnel, Portrait } from "@/components/Art";

const levers: [string, string][] = [
  ["Pipeline velocity", "Speed to lead drops from hours to seconds because the engine responds at the moment of intent."],
  ["Cost per qualified meeting", "Gia qualifies in the conversation, so your reps spend time on leads that are scored and summarized."],
  ["Coverage", "Every conversation is answered, including nights, weekends and regions without a seller on shift."],
  ["Risk", "Answers come from approved sources, and every decision is stored with its reasoning."],
];
export default function Home() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">The AI engine that turns website demand into booked revenue.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">SiteGreeter analyzes every visitor, predicts buying intent, decides the next best action and automates the conversation, so your sales team meets only buyers who are ready.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
        <div className="mx-auto max-w-6xl mt-14 text-left"><HeroMedia /></div>
      </section>

      <section className="px-6 py-20 mx-auto max-w-6xl">
        <p className="eyebrow text-center">What the engine optimizes</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-center max-w-3xl mx-auto">Four business levers, one AI system.</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-6">{levers.map(([t, d]) => (<div key={t} className="card p-8"><h3 className="text-2xl font-bold">{t}</h3><p className="mt-3 text-lg">{d}</p></div>))}</div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl relative">
          <span className="badge absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">New in SiteGreeter</span>
          <div className="grad-deep on-dark rounded-2xl p-8 md:p-14 text-white grid md:grid-cols-2 gap-8 items-center border border-brand">
            <div><p className="eyebrow !text-mint">Introducing</p><h2 className="text-5xl md:text-7xl font-bold">Gia for Email</h2><p className="mt-4 text-white/85 text-lg">AI follow-up written from the conversation. It continues the thread across channels and stops the moment a person should step in.</p>
              <div className="mt-8"><Link className="btn btn-mint" href="/signup">Sign up</Link></div></div>
            <div className="flex justify-center items-end gap-2">{[["#f1c4a4", "#d9a441"], ["#b87b56", "#2a1a12"], ["#f3cdb3", "#7a3b22"]].map(([s, h], i) => <Portrait key={h} skin={s} hair={h} shirt={i === 1 ? "#a6fcf6" : "#fff"} className="w-1/3" />)}</div>
          </div>
        </div>
      </section>

      <section className="text-center px-6 py-20">
        <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">Inbound is a decision problem. Gia solves it at scale.</h2>
        <p className="mt-6 text-lg max-w-3xl mx-auto">Most of the traffic you pay for leaves without a conversation. Gia decides, for each visit, whether to engage, what to say and when a person should take over, and she records every decision.</p>
        <div className="mt-12 rounded-2xl hero-bg p-8 max-w-5xl mx-auto"><Funnel /></div>
      </section>

      <section className="px-6 py-20 bg-mist text-center">
        <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">An AI agent that owns the path from visit to meeting.</h2>
        <p className="mt-6 text-lg max-w-3xl mx-auto">Gia analyzes the page, the account and the behavior. She predicts intent, qualifies against your rules and proposes the meeting.</p>
        <Link href="/signup" className="btn btn-primary mt-8">Sign up</Link>
        <div className="mt-12 mx-auto max-w-6xl grid md:grid-cols-3 gap-5 text-left">
          <div className="grad rounded-2xl p-6 flex items-end justify-center"><Portrait className="w-4/5" /></div>
          <div className="card p-6 space-y-3 text-sm"><b className="text-ink">Live conversation</b><p className="bg-mist rounded-xl p-3">What are you trying to improve this quarter?</p><p className="bg-brand text-white rounded-xl p-3 ml-8">Reply time on inbound leads.</p><p className="bg-mint text-ink font-semibold rounded-xl p-3">Decision: qualify team size, then route to owner.</p></div>
          <div className="card p-6 text-sm"><div className="flex gap-4 border-b border-line pb-2 mb-3 font-semibold text-ink"><span className="text-brand">Website</span><span>Email</span></div><p><b>Draft:</b> The routing question you asked</p><p className="mt-3">Meetings go to the account owner first. Based on your team size, Thursday at 10:00 is available.</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-14">
        <div className="md:sticky md:top-28 self-start"><ChatMock /></div>
        <div>{[["Analyze", "Every captured lead is scored from 0 to 100, with the rationale saved."], ["Decide", "Playbooks you control determine what Gia says, what she avoids and when she escalates."], ["Automate", "Chat, follow-up drafts and meeting booking run with little manual work, and full context travels with every lead."]].map(([t, d], i) => (
          <div key={t} className="border-l-4 border-brand pl-8 py-12 md:min-h-72"><p className="eyebrow !text-brand">0{i + 1}</p><h3 className="text-3xl font-bold mt-2">{t}</h3><p className="mt-4 text-lg">{d}</p></div>))}</div>
      </section>

      <section className="py-20 bg-mist text-center px-6">
        <p className="eyebrow">Outcomes</p><h2 className="text-4xl md:text-5xl font-bold mt-3 max-w-3xl mx-auto">Built for revenue leaders who answer for results.</h2>
        <div className="mx-auto max-w-6xl mt-12 grid md:grid-cols-3 gap-6 text-left">
          {[["Revenue", "Capture the demand you already paid for. Qualified buyers reach a seller while intent is highest."], ["Cost", "Reduce cost per qualified meeting by automating first response and qualification."], ["Control", "Every answer is governed by your playbooks and stored for review."]].map(([t, d]) => (
            <div key={t} className="grad rounded-2xl p-8 text-white min-h-56"><h3 className="text-3xl font-bold !text-white">{t}</h3><p className="mt-3 text-white/90 text-lg">{d}</p></div>))}
        </div>
        <Link href="/signup" className="btn btn-primary mt-10">Sign up</Link>
      </section>

      <section className="bg-mist px-6 pb-20">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-10 items-center">
          <div><h2 className="text-4xl md:text-5xl font-bold">Governed AI that revenue and risk teams can both approve.</h2><p className="mt-5 text-lg">You set the playbooks and approved facts. The platform stores every conversation, isolates every workspace and keeps credentials on the server.</p></div>
          <div className="text-center"><div className="font-display text-8xl md:text-9xl font-bold text-ink">24/7</div><p>analysis of your inbound demand</p></div>
        </div>
        <div className="mx-auto max-w-6xl mt-12 grid md:grid-cols-3 gap-5">{["Workspace data isolation", "Server-side AI credentials", "Reviewable decision history"].map((t) => <Link href="/trust" key={t} className="card p-8 text-center font-display text-xl text-ink">{t}</Link>)}</div>
      </section>
      <CTABand />
    </main>
  );
}
