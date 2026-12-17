"use client";
import { useState } from "react";
import Link from "next/link";
import { Close } from "./Icons";
export default function Banner() {
  const [show, setShow] = useState(true); if (!show) return null;
  return (
    <div className="grad-deep text-white text-sm relative">
      <div className="mx-auto max-w-7xl pl-4 pr-12 py-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center"><b className="text-base">Gia for Email</b><span>Follow-up written from the conversation, governed by your playbooks.</span><Link href="/signup" className="btn btn-mint !py-2 !px-5">Sign up</Link></div>
      <button aria-label="Dismiss" onClick={() => setShow(false)} className="absolute right-3 top-3"><Close className="w-4 h-4" /></button>
    </div>
  );
}
