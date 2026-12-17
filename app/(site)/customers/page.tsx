import { CTABand, Faq, EmailCapture, Consent } from "@/components/Bits";
import { Portrait } from "@/components/Art";
export const metadata = { title: "Customers" };
const stats: [string, string, string, string, string, string][] = [
  ["Driftline", "3.1x", "more qualified conversations", "Maya Ortiz, VP Marketing", "#f1c4a4", "#5b3420"],
  ["Boltwave", "42%", "faster speed-to-lead", "Daniel Reyes, CRO", "#c68f6d", "#1d1414"],
  ["Helio", "2.4x", "more meetings booked", "Priya Nair, Head of Growth", "#b87b56", "#120c0c"],
  ["Juniper", "28%", "lift in influenced pipeline", "Tom Becker, Demand Gen", "#f3cdb3", "#7a3b22"],
  ["Kinetic", "5 hrs", "saved per rep each week", "Ana Costa, Sales Ops", "#d9a07a", "#2d1b14"],
  ["Lumen", "24/7", "coverage across time zones", "Eli Park, Marketing Ops", "#f1c4a4", "#d9a441"],
];
const cases: [string, string, string][] = [["Asteria", "150-500", "Cut response time from hours to seconds."], ["Evergreen", "501-2,500", "Routed enterprise visitors straight to account owners."], ["Fathom", "2,501+", "Rolled out regional playbooks in one week."], ["Gridwork", "150-500", "Revived dormant leads with follow-up emails."], ["Ironleaf", "501-2,500", "Doubled after-hours meetings booked."], ["Kinetic", "2,501+", "Standardized qualification across teams."]];
export default function Customers() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">Revenue teams grow pipeline with Gia, the AI greeter.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">Illustrative stories showing the outcomes SiteGreeter is built to deliver.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-10">Marketing leaders love Gia</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map(([c, n, d, p, s, h]) => (
            <div key={c} className="grad rounded-2xl p-6 text-white relative overflow-hidden h-80">
              <b className="text-xl">{c}</b><div className="font-display text-6xl font-bold mt-3">{n}</div><p className="max-w-[55%]">{d}</p>
              <Portrait skin={s} hair={h} className="absolute -right-4 bottom-0 w-1/2" />
              <p className="absolute bottom-4 left-6 text-sm">{p}</p>
            </div>))}
        </div>
      </section>
      <section className="grad-deep on-dark text-white py-20 text-center px-6"><h2 className="text-4xl md:text-5xl font-bold">The proof is in the pipeline.</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">{[["2-3x", "more conversations"], ["40%", "more meetings booked"], ["1.8x", "more pipeline generated"]].map(([a, b]) => <div key={b}><div className="font-display text-7xl font-bold text-mint">{a}</div><div className="text-white/80">{b}</div></div>)}</div>
        <p className="text-xs text-white/50 mt-8">Sample figures for illustration.</p></section>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-bold text-center">Case studies</h2><p className="text-center mt-2">By company size (employees). Illustrative.</p>
        <div className="mt-10 grid md:grid-cols-3 gap-5">{cases.map(([c, s, d]) => <div key={c} className="card p-7"><div className="flex justify-between"><b className="text-ink text-xl">{c}</b><span className="badge !py-1">{s}</span></div><p className="mt-4">{d}</p></div>)}</div>
      </section>
      <Faq items={[["Who uses SiteGreeter?", "B2B marketing and sales teams with meaningful inbound website traffic."], ["How fast can we launch?", "Most teams publish their first playbook the same day."], ["Are these real customers?", "No. SiteGreeter is pre-launch and these stories are illustrative examples."]]} />
      <CTABand />
    </main>
  );
}
