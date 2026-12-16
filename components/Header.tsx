"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { pages } from "@/lib/content";

const grp = (g: string) => pages.filter((p) => p.group === g);
const menus: { label: string; cols: { h: string; items: [string, string][] }[] }[] = [
  { label: "Product", cols: [
    { h: "Greeter agent", items: [["Gia for Marketing", "/gia-for-marketing"]] },
    { h: "Capabilities", items: grp("Capabilities").map((p) => [p.nav, "/" + p.slug] as [string, string]) },
    { h: "Solutions", items: grp("Solutions").map((p) => [p.nav, "/" + p.slug] as [string, string]) },
    { h: "Platform", items: [["Platform overview", "/platform"], ["Integrations & API", "/integrations"]] },
  ] },
  { label: "Resources", cols: [{ h: "Learn", items: [["Blog", "/blog"], ["ROI calculator", "/roi-calculator"], ["Trust & security", "/trust"]] }] },
  { label: "About", cols: [{ h: "Company", items: [["About us", "/about"], ["Careers", "/careers"], ["Contact", "/contact"]] }] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-line text-ink">
      <div className="mx-auto max-w-7xl h-[72px] px-6 flex items-center justify-between">
        <Link href="/"><Logo dark /></Link>
        <nav className="hidden lg:flex items-center gap-1 text-[15px]">
          {menus.map((m) => (
            <div key={m.label} className="group relative">
              <button className="px-4 py-2 rounded-full hover:text-brand">{m.label} <span className="text-xs opacity-60">▾</span></button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition absolute left-0 top-full pt-2">
                <div className="bg-white text-ink rounded-2xl shadow-2xl border border-line p-6 grid gap-8 min-w-[240px]" style={{ gridTemplateColumns: `repeat(${m.cols.length}, minmax(190px,1fr))` }}>
                  {m.cols.map((c) => (
                    <div key={c.h}><div className="eyebrow mb-3">{c.h}</div>
                      <ul className="space-y-2">{c.items.map(([l, h]) => <li key={h}><Link className="hover:text-brand" href={h}>{l}</Link></li>)}</ul></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link className="px-4 py-2 rounded-full hover:text-brand" href="/customers">Customers</Link>
          <Link className="px-4 py-2 rounded-full hover:text-brand" href="/pricing">Pricing</Link>
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/login" className="btn btn-primary">Sign in</Link>
        </div>
        <button aria-label="Menu" className="lg:hidden text-2xl" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <div className="lg:hidden bg-white border-t border-line px-6 pb-6 max-h-[80vh] overflow-auto space-y-4">
          {menus.map((m) => m.cols.map((c) => (
            <div key={m.label + c.h}><div className="text-xs uppercase tracking-widest text-brand mt-4 mb-2">{c.h}</div>
              {c.items.map(([l, h]) => <Link key={h} onClick={() => setOpen(false)} className="block py-1.5" href={h}>{l}</Link>)}</div>)))}
          <Link onClick={() => setOpen(false)} className="block py-1.5" href="/customers">Customers</Link>
          <Link onClick={() => setOpen(false)} className="block py-1.5" href="/pricing">Pricing</Link>
          <Link href="/login" className="btn btn-primary w-full">Sign in</Link>
        </div>
      )}
    </header>
  );
}
