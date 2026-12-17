"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" }) {
  const router = useRouter(); const q = useSearchParams();
  const [email, setEmail] = useState(q.get("email") ?? ""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const plan = q.get("plan");
  const next = plan && plan !== "free" ? `/dashboard/billing?plan=${plan}` : "/dashboard";

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) throw new Error("Sign in is temporarily unavailable. Please try again shortly.");
      const sb = supabaseBrowser();
      const guard = <T,>(p: PromiseLike<T>) => Promise.race([p, new Promise<never>((_, rej) => setTimeout(() => rej(new Error("The request timed out. Check your connection and try again.")), 20000))]);
      if (mode === "login") {
        const { error } = await guard(sb.auth.signInWithPassword({ email, password })); if (error) throw error;
        router.push(next); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await guard(sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } }));
        if (error) throw error;
        if (data.session) { router.push(next); router.refresh(); } else setMsg("Check your inbox to confirm your email, then sign in.");
      } else {
        const { error } = await guard(sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/dashboard/settings` })); if (error) throw error;
        setMsg("If that email exists, a reset link is on its way.");
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong"); } finally { setBusy(false); }
  }
  const title = mode === "login" ? "Sign in" : mode === "signup" ? "Create your workspace" : "Reset your password";
  const label = mode === "login" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link";
  return (
    <form onSubmit={submit} className="card p-8 w-full max-w-md grid gap-4 text-ink">
      <h1 className="text-2xl font-bold">{title}</h1>
      {mode === "signup" && <input required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />}
      <input required type="email" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {mode !== "forgot" && <input required type="password" minLength={8} placeholder="Password (8+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} />}
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}{msg && <p className="text-sm text-green-700">{msg}</p>}
      <button disabled={busy} className="btn btn-primary">{busy ? "Please wait" : label}</button>
      <div className="text-sm text-slate-600 flex justify-between">
        {mode === "login" && <><Link className="text-brand" href="/forgot-password">Forgot password?</Link><Link className="text-brand" href="/signup">Create account</Link></>}
        {mode === "signup" && <span>Have an account? <Link className="text-brand" href="/login">Sign in</Link></span>}
        {mode === "forgot" && <Link className="text-brand" href="/login">Back to sign in</Link>}
      </div>
    </form>
  );
}
