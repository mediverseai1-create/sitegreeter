import Link from "next/link";
import Logo from "./Logo";
import { pages } from "@/lib/content";

const cols: [string, [string, string][]][] = [
  ["Product", [["Gia for Marketing", "/gia-for-marketing"], ["Conversations", "/conversations"], ["Email", "/email"], ["Meetings", "/meetings"], ["Offers", "/offers"], ["Pricing", "/pricing"]]],
  ["Platform", [["Platform overview", "/platform"], ["Integrations & API", "/integrations"], ["Slack", "/slack"]]],
  ["Solutions", [["Agentic Nurture", "/agentic-nurture"], ["Product-Led Growth", "/agentic-plg"]]],
  ["Company", [["About us", "/about"], ["Customers", "/customers"], ["Careers", "/careers"], ["Contact", "/contact"]]],
  ["Resources", [["Blog", "/blog"], ["ROI calculator", "/roi-calculator"], ["Trust & security", "/trust"], ["Sign in", "/login"], ["Create account", "/signup"]]],
  ["Legal", pages.filter((p) => p.group === "Legal").map((p) => [p.nav, "/" + p.slug] as [string, string])],
];
export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <div className="grad-deep rounded-xl p-8 flex flex-wrap items-center justify-between gap-6 text-white"><span className="font-display text-3xl font-bold">Gia is ready to greet your next visitor.</span><Link href="/signup" className="btn btn-mint">Start free</Link></div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-6">
        {cols.map(([h, items]) => (
          <div key={h}><div className="text-xs uppercase tracking-widest text-white font-bold mb-4">{h}</div>
            <ul className="space-y-2 text-sm">{items.map(([l, href]) => <li key={href}><Link className="hover:text-white" href={href}>{l}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap justify-between gap-4 text-sm">
          <Logo /><span>© {new Date().getFullYear()} SiteGreeter. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
