export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-bold text-xl tracking-tight">
      <svg width="28" height="28" viewBox="0 0 28 28"><rect width="28" height="28" rx="8" fill="#19d3e6" /><path d="M8 15c2 4 10 4 12 0" stroke="#0a1230" strokeWidth="2.4" strokeLinecap="round" fill="none" /><circle cx="10" cy="10.5" r="1.8" fill="#0a1230" /><circle cx="18" cy="10.5" r="1.8" fill="#0a1230" /></svg>
      <span className={dark ? "text-ink" : "text-white"}>SiteGreeter</span>
    </span>
  );
}
