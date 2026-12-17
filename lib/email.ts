export async function sendEmail(to: string, subject: string, text: string): Promise<{ ok: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY; const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, error: "Email delivery is not connected for this workspace." };
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to, subject, text }) });
    if (!r.ok) return { ok: false, error: "The email provider rejected the message." };
    return { ok: true };
  } catch { return { ok: false, error: "Could not reach the email provider." }; }
}
