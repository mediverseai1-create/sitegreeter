import Link from "next/link";
export function EmailCapture({ dark = true }: { dark?: boolean }) {
  return (
    <form action="/signup" className="flex flex-col sm:flex-row gap-3 max-w-xl">
      <input name="email" type="email" required placeholder="Work email" className={dark ? "!bg-white/10 !border-white/25 text-white placeholder-white/50 !rounded-full" : "!rounded-full"} />
      <button className="btn btn-primary whitespace-nowrap">Get started free</button>
    </form>
  );
}
export function Consent({ dark = true }: { dark?: boolean }) {
  return <p className={`text-xs mt-3 ${dark ? "text-white/60" : "text-slate-500"}`}>By continuing you agree to our <Link className="underline" href="/privacy">privacy policy</Link>.</p>;
}
export function CTABand() {
  return (
    <section className="hero-bg text-white">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Ready to put Gia on your front door?</h2>
        <p className="mt-4 text-white/70 text-lg">Create a free workspace in minutes. No sales call needed.</p>
        <div className="mt-8 flex justify-center"><div className="w-full max-w-xl"><EmailCapture /><Consent /></div></div>
        <p className="mt-6 text-sm text-white/70">Already have an account? <Link href="/login" className="underline text-cyan">Sign in</Link></p>
      </div>
    </section>
  );
}
export function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="text-3xl font-bold mb-8 text-center">Frequently asked questions</h2>
      {items.map(([q, a]) => (
        <details key={q} className="border-b border-line py-4 group"><summary className="cursor-pointer font-semibold flex justify-between">{q}<span className="group-open:rotate-45 transition">+</span></summary><p className="mt-3 text-slate-600">{a}</p></details>
      ))}
    </section>
  );
}
export function ChatMock() {
  return (
    <div className="card p-5 w-full max-w-md text-ink text-sm">
      <div className="flex items-center gap-3 pb-3 border-b border-line"><span className="w-9 h-9 rounded-full bg-cyan grid place-items-center font-bold">G</span><div><div className="font-semibold">Gia</div><div className="text-xs text-slate-500">Greeter agent · online</div></div></div>
      <div className="space-y-3 pt-4">
        <div className="bg-mist rounded-2xl rounded-tl-sm p-3 max-w-[85%]">Hi! Looks like you&apos;re comparing plans. Want help picking one?</div>
        <div className="bg-brand text-white rounded-2xl rounded-tr-sm p-3 max-w-[85%] ml-auto">We have about 8 reps and lots of web traffic.</div>
        <div className="bg-mist rounded-2xl rounded-tl-sm p-3 max-w-[85%]">Growth fits well. I can book 20 minutes with a specialist tomorrow at 10:00.</div>
        <div className="flex gap-2"><span className="btn btn-dark !py-1.5 !text-xs">Book 10:00</span><span className="btn btn-outline !py-1.5 !text-xs">More times</span></div>
      </div>
    </div>
  );
}
