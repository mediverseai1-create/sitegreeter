import { notFound } from "next/navigation";
import Link from "next/link";
import { pages, getPage } from "@/lib/content";
import { CTABand, Faq, ChatMock } from "@/components/Bits";

export const dynamicParams = false;
export function generateStaticParams() { return pages.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const p = getPage((await params).slug); return { title: p?.nav }; }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPage((await params).slug);
  if (!p) notFound();
  const legal = p.group === "Legal";
  return (
    <main>
      <section className="hero-bg text-white">
        <div className={`mx-auto max-w-7xl px-6 py-20 grid gap-12 items-center ${legal ? "" : "lg:grid-cols-2"}`}>
          <div><p className="eyebrow !text-cyan">{p.eyebrow}</p><h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{p.title}</h1><p className="mt-5 text-lg text-white/75 max-w-xl">{p.sub}</p>
            {!legal && <div className="mt-8 flex gap-3"><Link href="/signup" className="btn btn-primary">Get started free</Link><Link href="/login" className="btn btn-ghost">Sign in</Link></div>}</div>
          {!legal && <div className="flex justify-center"><ChatMock /></div>}
        </div>
      </section>
      {p.blocks.map((b, i) => (
        <section key={b.title} className={i % 2 ? "bg-mist" : ""}>
          <div className={`mx-auto max-w-6xl px-6 py-16 grid gap-10 items-center ${legal ? "" : "md:grid-cols-2"}`}>
            <div className={i % 2 ? "md:order-2" : ""}><h2 className="text-3xl font-bold tracking-tight">{b.title}</h2><p className="mt-4 text-slate-600 text-lg">{b.body}</p>
              {b.bullets && <ul className="mt-5 space-y-2">{b.bullets.map((x) => <li key={x} className="flex gap-2"><span className="text-cyan">●</span>{x}</li>)}</ul>}</div>
            {!legal && <div className="card h-56 grid place-items-center bg-gradient-to-br from-ink to-brand text-white text-5xl">✦</div>}
          </div>
        </section>
      ))}
      {p.faq && <Faq items={p.faq} />}
      {!legal && <CTABand />}
    </main>
  );
}
