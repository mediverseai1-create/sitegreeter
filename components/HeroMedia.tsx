import { Portrait } from "./Art";
export default function HeroMedia() {
  return (
    <div className="grad on-dark rounded-2xl p-6 md:p-12 grid md:grid-cols-2 gap-8 items-center overflow-hidden text-white">
      <div>
        <h3 className="text-4xl md:text-6xl font-bold">Greet every buyer, and a game plan to convert them.</h3>
        <p className="mt-4 text-white/80">A live look at how Gia reads a visit and decides what to do next.</p>
      </div>
      <div className="card p-6 text-sm text-ink space-y-4">
        <div className="flex gap-3 items-center"><div className="w-14 h-14 rounded-full grad overflow-hidden"><Portrait /></div><div><b>Visitor spotlight</b><div className="text-body">Jordan · Operations lead</div></div></div>
        <div><b>Overview</b><ul className="list-disc ml-5 text-body"><li>Matches your ideal customer profile</li><li>Third visit this week</li><li>Read the pricing page twice</li></ul></div>
        <div><b>Goal</b><p className="text-body">Book a meeting with the account owner.</p></div>
        <div><b>Action plan</b><ol className="list-decimal ml-5 text-body"><li>Open with the plan comparison</li><li>Offer two time slots</li></ol></div>
      </div>
    </div>
  );
}
