"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
type M = { role: "user" | "model"; text: string };
export default function Assistant({ playbooks }: { playbooks: { id: string; name: string; guidance: string; tone: string }[] }) {
  const [msgs, setMsgs] = useState<M[]>([]); const [input, setInput] = useState(""); const [pb, setPb] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [note, setNote] = useState("");
  const guidance = playbooks.find((p) => p.id === pb); const g = guidance ? `${guidance.guidance} Tone: ${guidance.tone}.` : undefined;
  async function call(action: string, messages: M[]) {
    const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, messages, guidance: g }) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || "Request failed"); return j;
  }
  async function send(e: React.FormEvent) {
    e.preventDefault(); if (!input.trim() || busy) return; setErr(""); setNote(""); const next = [...msgs, { role: "user" as const, text: input }]; setMsgs(next); setInput(""); setBusy(true);
    try { const j = await call("reply", next); setMsgs([...next, { role: "model", text: j.text }]); } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  }
  async function save() {
    setBusy(true); setErr("");
    try {
      const j = await call("summarize", msgs); const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
      const { error } = await sb.from("conversations").insert({ user_id: user!.id, title: msgs[0].text.slice(0, 60), transcript: msgs, summary: `${j.data.summary} Next: ${(j.data.next_steps || []).join("; ")}` });
      if (error) throw error; setNote("Saved to Conversations with an AI summary.");
    } catch (x) { setErr((x as Error).message); } finally { setBusy(false); }
  }
  return (
    <div className="card p-5 max-w-2xl">
      <select value={pb} onChange={(e) => setPb(e.target.value)} className="mb-4"><option value="">No playbook</option>{playbooks.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
      <div className="space-y-3 min-h-48 mb-4">{msgs.length === 0 && <p className="text-body text-sm">Type as a website visitor, e.g. a question about pricing or onboarding</p>}
        {msgs.map((m, i) => <div key={i} className={`p-3 rounded-2xl max-w-[85%] text-sm ${m.role === "user" ? "bg-brand text-white ml-auto" : "bg-mist"}`}>{m.text}</div>)}{busy && <div className="text-sm text-slate-400">Gia is responding</div>}</div>
      {err && <p role="alert" className="text-sm text-red-600 mb-2">{err}</p>}{note && <p className="text-sm text-green-700 mb-2">{note}</p>}
      <form onSubmit={send} className="flex gap-2"><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Message as a visitor" /><button disabled={busy} className="btn btn-dark">Send</button></form>
      {msgs.length > 1 && <button onClick={save} disabled={busy} className="btn btn-outline mt-3">Summarize & save</button>}
    </div>
  );
}
