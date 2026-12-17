"use client";
import { useEffect, useMemo, useState } from "react";
export default function BookingForm({ k }: { k: string }) {
  const [slots, setSlots] = useState<string[] | null>(null); const [err, setErr] = useState(""); const [day, setDay] = useState(""); const [sel, setSel] = useState("");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [done, setDone] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { fetch(`/api/book/slots?key=${k}`).then((r) => r.json()).then((j) => { if (j.slots) setSlots(j.slots); else setErr(j.error || "This booking page is unavailable."); }).catch(() => setErr("Could not load times. Please refresh.")); }, [k]);
  const days = useMemo(() => { const m = new Map<string, string[]>(); (slots ?? []).forEach((s) => { const d = new Date(s).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }); m.set(d, [...(m.get(d) ?? []), s]); }); return m; }, [slots]);
  const active = day || [...days.keys()][0];
  async function submit(e: React.FormEvent) {
    e.preventDefault(); if (!sel) { setErr("Choose a time first."); return; } setBusy(true); setErr("");
    const r = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: k, name, email, startsAt: sel }) }); const j = await r.json(); setBusy(false);
    if (j.ok) setDone(new Date(j.startsAt).toLocaleString()); else setErr(j.error || "Could not book. Try another time.");
  }
  if (done) return <div className="card p-8 mt-8"><h2 className="text-2xl font-bold">Meeting confirmed</h2><p className="mt-2">You are booked for {done}.</p></div>;
  if (slots === null && !err) return <p className="mt-8">Loading available times</p>;
  return (
    <form onSubmit={submit} className="card p-6 md:p-8 mt-8 grid gap-5">
      {slots && slots.length === 0 && <p>No times are available right now. Please check back soon.</p>}
      {slots && slots.length > 0 && (<>
        <div className="flex gap-2 flex-wrap">{[...days.keys()].map((d) => <button type="button" key={d} onClick={() => { setDay(d); setSel(""); }} className={`rounded-md border px-3 py-2 text-sm ${d === active ? "bg-brand text-white border-brand" : "border-line"}`}>{d}</button>)}</div>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">{(days.get(active) ?? []).map((s) => <button type="button" key={s} onClick={() => setSel(s)} className={`rounded-md border py-2 text-sm ${s === sel ? "bg-ink text-white border-ink" : "border-line"}`}>{new Date(s).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</button>)}</div>
        <input required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} /><input required type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button disabled={busy} className="btn btn-primary w-fit">{busy ? "Booking" : "Confirm meeting"}</button></>)}
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    </form>
  );
}
