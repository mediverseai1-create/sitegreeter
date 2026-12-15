import { CTABand, Faq } from "@/components/Bits";
export const metadata = { title: "Customers" };
const stories = [["Driftline", "3.1x", "more qualified conversations", "Maya Ortiz, VP Marketing"], ["Boltwave", "42%", "faster speed-to-lead", "Daniel Reyes, CRO"], ["Helio", "2.4x", "more meetings booked", "Priya Nair, Head of Growth"], ["Juniper", "28%", "lift in influenced pipeline", "Tom Becker, Demand Gen"], ["Kinetic", "5 hrs", "saved per rep each week", "Ana Costa, Sales Ops"], ["Lumen", "24/7", "coverage across time zones", "Eli Park, Marketing Ops"]];
export default function Customers() {
  return (
    <main>
      <section className="hero-bg text-white py-20 px-6 text-center"><h1 className="text-5xl font-bold max-w-3xl mx-auto">Teams that grow pipeline with Gia.</h1><p className="mt-4 text-white/75 text-lg">Illustrative examples of the outcomes SiteGreeter is built to deliver.</p></section>
      <section className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-3 gap-6">
        {stories.map(([c, n, d, p]) => <div key={c} className="card p-7"><div className="text-slate-400 font-bold">{c}</div><div className="text-5xl font-bold text-brand mt-3">{n}</div><p className="mt-1 text-slate-600">{d}</p><p className="text-sm mt-4 text-slate-500">{p}</p></div>)}
      </section>
      <section className="bg-ink text-white py-20 text-center"><h2 className="text-4xl font-bold">The proof is in the pipeline.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto px-6">{[["2-3x", "more conversations"], ["40%", "more meetings"], ["1.8x", "more pipeline"]].map(([a, b]) => <div key={b}><div className="text-6xl font-bold text-cyan">{a}</div><div className="text-white/70">{b}</div></div>)}</div>
        <p className="text-xs text-white/40 mt-8">Sample figures for illustration.</p></section>
      <Faq items={[["Who uses SiteGreeter?", "B2B marketing and sales teams with meaningful inbound website traffic."], ["How fast can we launch?", "Most teams publish their first playbook the same day."]]} />
      <CTABand />
    </main>
  );
}
