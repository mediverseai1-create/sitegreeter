"use client";
import { useState } from "react";
import Link from "next/link";
export default function Roi() {
  const [v, setV] = useState(20000); const [r, setR] = useState(2); const [m, setM] = useState(25); const [d, setD] = useState(25000);
  const base = v * (r / 100) * (m / 100);
  const lift = base * 1.4 - base;
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold">ROI calculator</h1>
      <p className="text-slate-600 mt-2">Model the effect of a 40% lift in meeting conversion using your own inputs. The result is a planning estimate, not a guarantee.</p>
      <div className="card p-7 mt-8 grid gap-4">
        {[["Monthly visitors", v, setV], ["Visitor to lead rate (%)", r, setR], ["Lead to meeting rate (%)", m, setM], ["Average deal value ($)", d, setD]].map(([l, val, set]) => (
          <label key={l as string} className="text-sm font-medium">{l as string}<input type="number" min={0} value={val as number} onChange={(e) => (set as (n: number) => void)(Math.max(0, +e.target.value))} /></label>))}
      </div>
      <div className="card p-7 mt-6 grid grid-cols-2 gap-4 text-center">
        <div><div className="text-3xl font-bold">{base.toFixed(1)}</div><div className="text-sm text-slate-500">meetings / month today</div></div>
        <div><div className="text-3xl font-bold text-brand">+{lift.toFixed(1)}</div><div className="text-sm text-slate-500">extra meetings / month</div></div>
      </div>
      <p className="mt-4 text-sm text-slate-500">Extra meetings multiplied by deal value gives potential pipeline of {(lift * d).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} per month before your close rate.</p>
      <Link href="/signup" className="btn btn-dark mt-6">Sign up</Link>
    </main>
  );
}
