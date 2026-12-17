import { notFound } from "next/navigation";
import Link from "next/link";
import { pages, getPage } from "@/lib/content";
import { Check } from "@/components/Icons";
import { CTABand, Faq, EmailCapture, Consent } from "@/components/Bits";
import { Mock } from "@/components/Mocks";

export const dynamicParams = false;
export function generateStaticParams() { return pages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const p = getPage((await params).slug); return { title: p?.nav }; }
const defaultFaq: [string, string][] = [["How do I begin?", "Create a workspace, write a playbook and test Gia in the Assistant against your own scenarios."], ["Can I review what Gia says?", "Yes. Every saved conversation includes a transcript, an AI summary and next steps."], ["Which plan do I need?", "Start on Free. Paid plans raise the monthly allowance of AI decisions."]];
const start: Record<string, number> = { "gia-for-marketing": 0, conversations: 0, email: 2, meetings: 3, offers: 1 };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPage((await params).slug);
  if (!p) notFound();
  const legal = p.group === "Legal";
  const doc = p.group === "Legal";
  const related = pages.filter((x) => x.group === p.group && x.slug !== p.slug).slice(0, 3);
  const base = start[p.slug] ?? p.slug.length % 6;
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-16 text-center">
        <p className="eyebrow">{p.eyebrow}</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-4xl mx-auto">{p.title}</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">{p.sub}</p>
        {!doc && <div className="mt-8"><EmailCapture /><Consent /></div>}
        {!legal && <div className="mt-14 max-w-xl mx-auto text-left"><Mock i={base} /></div>}
      </section>

      {p.blocks.map((b, i) => (
        <section key={b.title} className={i % 2 ? "bg-mist" : ""}>
          <div className={`mx-auto max-w-6xl px-6 py-20 grid gap-12 items-center ${doc ? "max-w-3xl" : "md:grid-cols-2"}`}>
            <div className={i % 2 ? "md:order-2" : ""}>
              {!doc && <p className="eyebrow !text-brand mb-3">0{i + 1}</p>}
              <h2 className={doc ? "text-3xl font-bold" : "text-3xl md:text-4xl font-bold"}>{b.title}</h2><p className="mt-4 text-lg">{b.body}</p>
              {b.bullets && <ul className="mt-6 space-y-3">{b.bullets.map((x) => <li key={x} className="flex gap-3 items-start"><span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-mint grid place-items-center text-ink"><Check /></span>{x}</li>)}</ul>}
              {!doc && <Link href="/signup" className="btn btn-primary mt-8">Sign up</Link>}
            </div>
            {!doc && !legal && <div className={i % 2 ? "md:order-1" : ""}><Mock i={base + i + 1} /></div>}
          </div>
        </section>
      ))}

      {!legal && (
        <section className="grad-deep on-dark text-white px-6 py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold">Governed AI with a record of every decision.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">{[["24/7", "analysis of inbound demand"], ["100%", "of saved conversations reviewable"], ["0", "forms between a buyer and a conversation"]].map(([a, b]) => <div key={b}><div className="font-display text-6xl font-bold text-mint">{a}</div><p className="text-white/80">{b}</p></div>)}</div>
        </section>)}

      {related.length > 0 && !doc && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-8">Keep exploring</h2>
          <div className="grid md:grid-cols-3 gap-5">{related.map((r) => <Link key={r.slug} href={"/" + r.slug} className="card p-7 hover:-translate-y-1 transition block"><p className="eyebrow">{r.eyebrow}</p><h3 className="text-xl font-bold mt-2">{r.nav}</h3><p className="mt-2 text-sm">{r.sub}</p></Link>)}</div>
        </section>)}

      {!doc && !legal && <Faq items={p.faq ?? defaultFaq} />}
      {!doc && <CTABand />}
    </main>
  );
}
