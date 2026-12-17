import { CTABand, Faq, EmailCapture, Consent } from "@/components/Bits";
export const metadata = { title: "Outcomes" };
const outcomes: [string, string, string][] = [
  ["Marketing leaders", "Convert paid and organic traffic at a higher rate.", "Gia qualifies visitors in the conversation and passes only buyers who match your profile to sales."],
  ["Sales leaders", "Meet buyers while intent is highest.", "Qualified conversations arrive with a transcript, a score and next steps, so reps start at the second conversation."],
  ["Revenue operations", "Replace manual triage with governed automation.", "Playbooks, routing rules and a decision record make first response consistent and auditable."],
  ["Product-led teams", "Find the accounts ready to expand.", "Usage signals feed the same scoring engine, which triggers the next best action for each account."],
  ["Compliance and risk", "Keep every answer inside approved language.", "Gia answers from approved facts, escalates sensitive topics and stores each conversation for review."],
  ["Executive teams", "See what inbound demand is worth.", "Lead status, scoring and AI usage are visible in one workspace, tied to qualified pipeline."],
];
export default function Outcomes() {
  return (
    <main>
      <section className="hero-bg px-6 pt-20 pb-16 text-center">
        <p className="eyebrow">Outcomes</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold max-w-4xl mx-auto">What revenue teams measure, and how the AI engine moves it.</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto">Each outcome below maps a business objective to the mechanism that delivers it.</p>
        <div className="mt-8"><EmailCapture /><Consent /></div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {outcomes.map(([who, goal, how]) => (<div key={who} className="card p-8"><p className="eyebrow !text-brand">{who}</p><h3 className="text-2xl font-bold mt-3">{goal}</h3><p className="mt-3">{how}</p></div>))}
      </section>
      <Faq items={[["Which teams use SiteGreeter?", "B2B marketing, sales and revenue operations teams with meaningful inbound website traffic."], ["How quickly can a team start?", "Create a workspace, write a playbook and test Gia in the Assistant the same day."], ["How is performance tracked?", "Your dashboard shows lead status, scoring, saved conversations and AI usage against plan."]]} />
      <CTABand />
    </main>
  );
}
