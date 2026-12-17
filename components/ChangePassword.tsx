"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
export default function ChangePassword() {
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw });
    setBusy(false); if (error) setErr(error.message); else { setMsg("Password updated."); setPw(""); }
  }
  return (
    <form onSubmit={submit} className="card p-6 grid gap-3">
      <h2 className="font-bold text-ink">Password</h2>
      <input type="password" required minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password (8+ characters)" aria-label="New password" />
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}{msg && <p className="text-sm text-green-700">{msg}</p>}
      <button disabled={busy} className="btn btn-dark w-fit">{busy ? "Saving" : "Update password"}</button>
    </form>
  );
}
