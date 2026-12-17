import { Portrait } from "./Art";
const Frame = ({ children }: { children: React.ReactNode }) => (
  <div className="grad rounded-2xl p-6 md:p-8 w-full"><div className="card p-5 text-sm text-ink">{children}</div></div>
);
function Chat() {
  return (<Frame><div className="flex items-center gap-3 pb-3 border-b border-line"><div className="w-10 h-10 rounded-full grad overflow-hidden"><Portrait /></div><div><b>Gia</b><div className="text-xs text-body">Active on pricing page</div></div></div>
    <div className="space-y-2 pt-3"><p className="bg-mist rounded-xl p-3 mr-12">Returning visit detected. Are you evaluating plans for a sales team?</p><p className="bg-brand text-white rounded-xl p-3 ml-12">Yes, eight reps. We need CRM-ready lead summaries.</p><p className="bg-mist rounded-xl p-3 mr-12">Growth fits that volume. Proposed time with an owner: Thursday, 10:00.</p></div></Frame>);
}
function Lead() {
  return (<Frame><div className="flex justify-between"><b>Decision record</b><span className="badge !py-1">Score 86</span></div>
    <div className="mt-3 grid grid-cols-2 gap-3 text-body"><div><div className="text-xs">Segment</div><b className="text-ink">Mid-market</b></div><div><div className="text-xs">Intent</div><b className="text-ink">High</b></div><div><div className="text-xs">Visits this week</div><b className="text-ink">4</b></div><div><div className="text-xs">Next action</div><b className="text-ink">Route to owner</b></div></div>
    <div className="mt-4 h-2 bg-mist rounded-full"><div className="h-2 w-[86%] rounded-full bg-brand" /></div><p className="mt-3 text-body">Rationale: repeated pricing views and a team size that matches your ideal customer profile.</p></Frame>);
}
function Email() {
  return (<Frame><div className="text-xs text-body border-b border-line pb-2">Draft follow-up, generated from the transcript</div><p className="mt-3 font-semibold">Re: the routing question you asked</p>
    <p className="mt-2 text-body">Meetings are routed to the account owner first, then to a shared pool. Based on your eight-person team, Thursday at 10:00 is available.</p><p className="mt-3 text-xs text-body">Stops automatically if the contact replies.</p></Frame>);
}
function Calendar() {
  const slots = ["09:30", "10:00", "11:30", "14:00", "15:30", "16:00"];
  return (<Frame><b>Proposed times</b><div className="grid grid-cols-5 gap-2 mt-3 text-center text-xs text-body">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => <div key={d} className={`rounded-lg p-2 ${i === 3 ? "bg-brand text-white" : "bg-mist"}`}>{d}<br /><b>{16 + i}</b></div>)}</div>
    <div className="grid grid-cols-3 gap-2 mt-3">{slots.map((t, i) => <span key={t} className={`text-center rounded-lg border py-2 ${i === 1 ? "border-brand text-brand font-semibold" : "border-line"}`}>{t}</span>)}</div></Frame>);
}
function Chart() {
  const bars = [30, 44, 38, 62, 55, 78, 90];
  return (<Frame><b>Qualified conversations by week</b><div className="flex items-end gap-2 h-32 mt-4">{bars.map((h, i) => <div key={i} className="flex-1 rounded-t bg-brand/80" style={{ height: `${h}%` }} />)}</div><p className="mt-3 text-body text-xs">Illustrative trend.</p></Frame>);
}
function Playbook() {
  return (<Frame><b>Playbook: pricing page visitors</b><ul className="mt-3 space-y-2 text-body"><li className="rounded-lg bg-mist p-3">Goal: qualify team size and timeline</li><li className="rounded-lg bg-mist p-3">Approved facts: plan limits and pricing only</li><li className="rounded-lg bg-mist p-3">Escalate: security and legal questions</li></ul></Frame>);
}
export const mocks = [Chat, Lead, Email, Calendar, Chart, Playbook];
export function Mock({ i }: { i: number }) { const C = mocks[i % mocks.length]; return <C />; }
