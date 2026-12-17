import { Portrait } from "./Art";
export default function HeroMedia() {
  return (
    <div className="grad on-dark rounded-2xl p-6 md:p-12 grid md:grid-cols-2 gap-8 items-center overflow-hidden text-white">
      <div>
        <h3 className="text-4xl md:text-6xl font-bold">Every visit scored. Every decision explained.</h3>
        <p className="mt-4 text-white/85">The engine ranks fit and intent in real time, then chooses the next action and records why.</p>
      </div>
      <div className="card p-6 text-sm text-ink space-y-4">
        <div className="flex gap-3 items-center"><div className="w-14 h-14 rounded-full grad overflow-hidden"><Portrait /></div><div><b>Visitor analysis</b><div className="text-body">Operations lead, mid-market account</div></div></div>
        <div><b>Signals</b><ul className="list-disc ml-5 text-body"><li>Matches your ideal customer profile</li><li>Third visit this week</li><li>Read pricing twice</li></ul></div>
        <div><b>Prediction</b><p className="text-body">High likelihood of a qualified meeting within seven days.</p></div>
        <div><b>Decision</b><p className="text-body">Open with plan comparison, then propose two time slots.</p></div>
      </div>
    </div>
  );
}
