"use client";
import { useState } from "react";
import Link from "next/link";
export default function Banner() {
  const [show, setShow] = useState(true); if (!show) return null;
  return (
    <div className="grad-deep text-white text-sm relative">
      <div className="mx-auto max-w-7xl px-10 py-3 flex flex-wrap items-center justify-center gap-4"><b className="text-lg">Gia for Email</b><span>Follow-ups that carry the conversation from your site to the inbox.</span><Link href="/email" className="btn btn-mint !py-2 !px-5">See how</Link></div>
      <button aria-label="Dismiss" onClick={() => setShow(false)} className="absolute right-3 top-3">✕</button>
    </div>
  );
}
