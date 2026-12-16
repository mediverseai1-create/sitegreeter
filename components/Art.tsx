// Original SVG illustrations (no third-party assets).
export function Portrait({ skin = "#f1c4a4", hair = "#3b2a2a", shirt = "#f4f1ff", className = "" }: { skin?: string; hair?: string; shirt?: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <path d="M52 100C45 40 80 20 102 22c38 0 60 28 50 90l8 44H40z" fill={hair} />
      <path d="M22 220c4-48 36-62 78-62s74 14 78 62z" fill={shirt} />
      <path d="M84 130h32v34c-8 14-24 14-32 0z" fill={skin} />
      <ellipse cx="100" cy="96" rx="38" ry="47" fill={skin} />
      <path d="M60 86c2-34 22-46 46-44 20 2 34 18 34 42-28-2-46-14-54-28-4 14-12 24-26 30z" fill={hair} />
      <circle cx="84" cy="98" r="3.5" fill="#2b1d1d" /><circle cx="116" cy="98" r="3.5" fill="#2b1d1d" />
      <path d="M85 118q15 13 30 0" stroke="#8a3b3b" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function Funnel() {
  const layers = [["Marketing campaigns", 0, 520, "#6558ff"], ["Engaged visitors", 78, 420, "#8b4dff"], ["Qualified by Gia", 156, 320, "#b23cf0"], ["Sales pipeline", 234, 200, "#1f7a86"]] as const;
  return (
    <svg viewBox="0 0 560 330" className="w-full max-w-3xl mx-auto" role="img" aria-label="Funnel from campaigns to pipeline">
      {layers.map(([t, y, w, c], i) => { const x = 280 - w / 2; const nw = w - (i === 3 ? 20 : 90); const nx = 280 - nw / 2;
        return <g key={t}><path d={`M${x} ${y + 8}H${x + w}L${nx + nw} ${y + 72}H${nx}Z`} fill={c} /><text x="280" y={y + 46} textAnchor="middle" fill="#fff" fontSize="17" fontWeight="600">{t}</text></g>; })}
    </svg>
  );
}
