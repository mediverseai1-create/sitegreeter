const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const Check = ({ className = "w-3 h-3" }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden {...s}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Close = ({ className = "w-5 h-5" }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden {...s}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const MenuIcon = ({ className = "w-6 h-6" }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden {...s}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const Chevron = ({ className = "w-3 h-3" }: { className?: string }) => (<svg viewBox="0 0 24 24" className={className} aria-hidden {...s}><path d="M6 9l6 6 6-6" /></svg>);
export const Dot = () => <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand" aria-hidden />;
