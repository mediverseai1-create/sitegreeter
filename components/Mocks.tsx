import { Portrait } from "./Art";
const Frame = ({ children, tilt = false }: { children: React.ReactNode; tilt?: boolean }) => (
  <div className={`grad rounded-2xl p-6 md:p-8 w-full ${tilt ? "md:-rotate-1" : ""}`}><div className="card p-5 text-sm text-ink">{children}</div></div>
);
function Chat() {
  return (<Frame><div className="flex items-center gap-3 pb-3 border-b border-line"><div className="w-10 h-10 rounded-full grad overflow-hidden"><Portrait /></div><div><b>Gia</b><div className="text-xs text-body">Online now</div></div></div>
    <div className="space-y-2 pt-3"><p className="bg-mist rounded-xl p-3 mr-12">Welcome back! Still weighing the Growth plan?</p><p className="bg-brand text-white rounded-xl p-3 ml-12">Yes, does it include CRM sync?</p><p className="bg-mist rounded-xl p-3 mr-12">It does. Want a quick walkthrough this week?</p></div></Frame>);
}
function Lead() {
  return (<Frame><div className="flex justify-between"><b>Lead spotlight</b><span className="badge !py-1">Score 86</span></div>
    <div className="mt-3 grid grid-cols-2 gap-3 text-body"><div><div className="text-xs">Company</div><b className="text-ink">Northpeak</b></div><div><div className="text-xs">Segment</div><b className="text-ink">Mid-market</b></div><div><div className="text-xs">Visits</div><b className="text-ink">4 this week</b></div><div><div className="text-xs">Intent</div><b className="text-ink">High</b></div></div>
    <div className="mt-4 h-2 bg-mist rounded-full"><div className="h-2 w-[86%] rounded-full bg-brand" /></div><p className="mt-3 text-body">Why: asked about pricing twice and matched your ICP rules.</p></Frame>);
}
function Email() {
  return (<Frame><div className="text-xs text-body border-b border-line pb-2">To: jordan@northpeak.example · From: Gia</div><p className="mt-3 font-semibold">Re: the routing question you asked</p>
    <p className="mt-2 text-body">Hi Jordan, great question about territory routing. Meetings go to the account owner first, then a shared pool. Would Thursday at 10:00 work?</p><div className="mt-4 flex gap-2"><span className="btn btn-primary !py-2 !px-4">Pick a time</span><span className="btn btn-outline !py-2 !px-4">Not now</span></div></Frame>);
}
function Calendar() {
  const slots = ["09:30", "10:00", "11:30", "14:00", "15:30", "16:00"];
  return (<Frame><b>Book a meeting</b><div className="grid grid-cols-5 gap-2 mt-3 text-center text-xs text-body">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => <div key={d} className={`rounded-lg p-2 ${i === 3 ? "bg-brand text-white" : "bg-mist"}`}>{d}<br /><b>{16 + i}</b></div>)}</div>
    <div className="grid grid-cols-3 gap-2 mt-3">{slots.map((t, i) => <span key={t} className={`text-center rounded-lg border py-2 ${i === 1 ? "border-brand text-brand font-semibold" : "border-line"}`}>{t}</span>)}</div></Frame>);
}
function Chart() {
  const bars = [30, 44, 38, 62, 55, 78, 90];
  return (<Frame><b>Qualified conversations</b><div className="flex items-end gap-2 h-32 mt-4">{bars.map((h, i) => <div key={i} className="flex-1 rounded-t bg-brand/80" style={{ height: `${h}%` }} />)}</div><p className="mt-3 text-body">Sample data shown for illustration.</p></Frame>);
}
function Integrations() {
  return (<Frame><b>Connected apps</b><div className="grid grid-cols-3 gap-2 mt-3">{["CRM", "Email", "Slack", "Calendar", "Ads", "Webhooks"].map((n) => <div key={n} className="rounded-lg bg-mist p-3 text-center"><div className="mx-auto w-8 h-8 rounded-lg grad mb-1" />{n}<div className="text-xs text-green-700">● Connected</div></div>)}</div></Frame>);
}
export const mocks = [Chat, Lead, Email, Calendar, Chart, Integrations];
export function Mock({ i }: { i: number }) { const C = mocks[i % mocks.length]; return <C />; }
