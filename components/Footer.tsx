import Link from "next/link";
import Logo from "./Logo";

const cols: [string, [string, string][]][] = [
  ["Product", [["Gia for Marketing", "/gia-for-marketing"], ["Conversations", "/conversations"], ["Email", "/email"], ["Meetings", "/meetings"], ["Offers", "/offers"], ["Pricing", "/pricing"]]],
  ["Solutions", [["Agentic Nurture", "/agentic-nurture"], ["Agentic Product-Led Growth", "/agentic-plg"], ["Platform", "/platform"], ["Outcomes", "/outcomes"]]],
  ["Company", [["About us", "/about"], ["Trust and security", "/trust"], ["ROI calculator", "/roi-calculator"]]],
  ["Account", [["Sign in", "/login"], ["Sign up", "/signup"]]],
  ["Legal", [["Privacy policy", "/privacy"], ["Terms of service", "/terms"]]],
];
export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <div className="grad-deep rounded-xl p-8 flex flex-wrap items-center justify-between gap-6 text-white"><span className="font-display text-2xl md:text-3xl font-bold">Put AI on your inbound revenue.</span><Link href="/signup" className="btn btn-mint">Sign up</Link></div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 grid-cols-2 md:grid-cols-5">
        {cols.map(([h, items]) => (
          <div key={h}><div className="text-xs uppercase tracking-widest text-white font-bold mb-4">{h}</div>
            <ul className="space-y-2 text-sm">{items.map(([l, href]) => <li key={href}><Link className="hover:text-white" href={href}>{l}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-sm"><Logo /><span>&copy; {new Date().getFullYear()} SiteGreeter. All rights reserved.</span></div>
      </div>
    </footer>
  );
}
