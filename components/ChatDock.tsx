"use client";
import { useState } from "react";
import Link from "next/link";
import { Portrait } from "./Art";
const qa: [string, string][] = [
  ["How do you help marketers build pipeline?", "I greet visitors, ask a couple of qualifying questions and route ready buyers to a meeting with your team."],
  ["What makes Gia different?", "You write the playbooks, you can read every conversation, and plan limits are visible in your dashboard."],
  ["What does it cost?", "There is a free plan. Paid plans are $47, $57 and $97 a month."],
];
export default function ChatDock() {
  const [open, setOpen] = useState(false); const [log, setLog] = useState<[string, string][]>([]);
  if (!open) return <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-50 btn btn-primary !rounded-full shadow-xl">Ask Gia</button>;
  return (
    <aside className="fixed z-[60] right-0 bottom-0 top-0 w-full sm:w-[380px] bg-white border-l border-line shadow-2xl flex flex-col">
      <div className="p-5 flex justify-between"><div><b className="text-ink">Gia</b><div className="text-xs">AI greeter agent</div></div><button aria-label="Close" onClick={() => setOpen(false)}>✕</button></div>
      <div className="mx-5 h-40 rounded-xl grad grid place-items-end justify-center overflow-hidden"><Portrait className="h-40" /></div>
      <div className="flex-1 overflow-auto p-5 space-y-3 text-sm">
        <p>Hi, I&apos;m Gia. Pick a question below. These are prepared answers.</p>
        {log.map(([q, a], i) => <div key={i} className="space-y-2"><p className="bg-brand text-white rounded-xl p-3 ml-8">{q}</p><p className="bg-mist rounded-xl p-3 mr-8">{a}</p></div>)}
      </div>
      <div className="p-5 border-t border-line space-y-2 text-sm">
        {qa.map(([q, a]) => <button key={q} onClick={() => setLog([...log, [q, a]])} className="block text-left hover:text-brand">{q}</button>)}
        <div className="flex gap-2 pt-2"><Link href="/signup" className="btn btn-primary !px-4 !py-2">Get started</Link><Link href="/login" className="btn btn-outline !px-4 !py-2">Sign in</Link></div>
      </div>
    </aside>
  );
}
