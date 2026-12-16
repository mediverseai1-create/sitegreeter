import Link from "next/link";
import { Portrait } from "./Art";
export function EmailCapture() {
  return (
    <form action="/signup" className="flex flex-col gap-2 w-full max-w-[380px] mx-auto">
      <input name="email" type="email" required placeholder="Your work email" />
      <button className="btn btn-primary !py-4">Get started free</button>
    </form>
  );
}
export function Consent() {
  return <p className="text-xs mt-3 max-w-md mx-auto">By entering your email you accept our <Link className="underline" href="/privacy">privacy policy</Link>. Already a customer? <Link className="underline text-brand" href="/login">Sign in</Link>.</p>;
}
export function CTABand() {
  return (
    <section className="hero-bg px-6 py-24 text-center">
      <h2 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto">Ready to add Gia, the AI greeter, to your team?</h2>
      <div className="mt-8"><EmailCapture /><Consent /></div>
    </section>
  );
}
export function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h2 className="text-4xl font-bold mb-8 text-center">Frequently asked questions</h2>
      {items.map(([q, a]) => (<details key={q} className="border-b border-line py-5 group"><summary className="cursor-pointer font-semibold text-ink flex justify-between">{q}<span className="group-open:rotate-45 transition">+</span></summary><p className="mt-3">{a}</p></details>))}
    </section>
  );
}
export function ChatMock() {
  return (
    <div className="grad rounded-2xl p-6 w-full max-w-lg">
      <div className="card overflow-hidden text-sm">
        <div className="bg-mist h-44 flex justify-center items-end"><Portrait className="h-44" shirt="#6558ff" /></div>
        <div className="p-4 space-y-3"><p className="bg-mist rounded-xl p-3 mr-10">Hi! Comparing plans? I can help you pick one.</p><p className="bg-brand text-white rounded-xl p-3 ml-10">We have eight reps and a lot of web traffic.</p><span className="btn btn-mint !py-2">Book a meeting</span></div>
      </div>
    </div>
  );
}
