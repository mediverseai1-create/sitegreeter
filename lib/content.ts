export type Block = { title: string; body: string; bullets?: string[] };
export type Page = { slug: string; group: string; nav: string; eyebrow: string; title: string; sub: string; blocks: Block[]; faq?: [string, string][] };

export const pages: Page[] = [
  { slug: "gia-for-marketing", group: "Agent", nav: "Gia for Marketing", eyebrow: "AI agent for inbound revenue",
    title: "Gia converts inbound demand into pipeline before it goes cold.",
    sub: "Gia analyzes each visitor, predicts buying intent, decides the next best action and automates the conversation, so revenue teams spend time only on accounts ready to buy.",
    blocks: [
      { title: "Intent is scored on the first visit", body: "Gia reads the page, the account and the visit pattern, then ranks every visitor against your ideal customer profile. Low-fit traffic is handled automatically. High-intent buyers are surfaced immediately.", bullets: ["Fit and intent scoring on every session", "Decisions recorded with the reason behind them", "Priority queue for high-value accounts"] },
      { title: "Qualification without forms", body: "Gia replaces long forms with two or three targeted questions and scores the answers against rules you set. Your reps receive qualified conversations, not unfiltered contact requests.", bullets: ["Qualification rules owned by your team", "Structured summaries for every lead", "Instant routing of qualified buyers"] },
      { title: "Meetings proposed at the moment of intent", body: "When a buyer is ready, Gia proposes times and hands the conversation to the right owner with full context, which shortens speed to lead from hours to seconds.", bullets: ["Territory and owner routing rules", "Full transcript attached to every handoff", "No repeated discovery questions"] },
      { title: "Follow-up that continues the same thread", body: "If a visitor leaves, Gia drafts the next message from what the buyer actually asked, so pipeline does not reset between channels.", bullets: ["Context carried across channels", "Stops automatically on human reply", "Approved claims and tone only"] },
    ],
    faq: [["What is an AI agent for inbound revenue?", "An AI system that analyzes website demand, decides how to respond to each buyer and automates the conversation through to a qualified handoff."], ["How are decisions governed?", "You write the playbooks and approved sources. Every conversation is stored with a transcript and an AI summary that you can review."], ["How is usage metered?", "Plans include a monthly allowance of AI decisions. Usage is visible in your dashboard at all times."], ["Who is the platform built for?", "B2B marketing, sales and revenue operations teams with meaningful inbound traffic."]] },
  { slug: "conversations", group: "Capabilities", nav: "Conversations", eyebrow: "AI conversations",
    title: "Respond to every buyer in seconds, with decisions you can audit.",
    sub: "Gia holds contextual conversations grounded in your approved content and playbooks, and records the reasoning behind every answer.",
    blocks: [{ title: "Answers grounded in your approved facts", body: "Gia responds only from guidance and sources you provide. When information is missing, she says so and escalates, which reduces compliance and brand risk.", bullets: ["Playbooks per segment and page", "Escalation rules for sensitive topics", "Searchable conversation history"] }, { title: "Handoff with full context", body: "Your team picks up each qualified conversation with a transcript, a score and a summary, so no buyer repeats themselves.", bullets: ["AI summaries with next steps", "Lead score and rationale", "Status tracking from new to won"] }] },
  { slug: "email", group: "Capabilities", nav: "Email", eyebrow: "AI follow-up",
    title: "Follow-up that is written from the conversation, not from a template.",
    sub: "The engine drafts the next message from what the buyer asked, increasing reply rates while keeping every claim inside your approved language.",
    blocks: [{ title: "Context-driven outreach", body: "Each message references the buyer's stated priorities and the stage of the opportunity, so follow-up earns attention instead of adding noise.", bullets: ["Drafted from the transcript", "Brand tone and claim controls", "Stops when a person replies"] }, { title: "Pipeline kept warm at low cost", body: "Long-tail leads receive timely, relevant touches without adding headcount to your outbound team.", bullets: ["Segment-specific objectives", "Frequency and suppression rules", "Outcome tracking per lead"] }] },
  { slug: "meetings", group: "Capabilities", nav: "Meetings", eyebrow: "AI scheduling",
    title: "Compress the path from intent to a qualified meeting.",
    sub: "The engine decides when a buyer is ready and routes the meeting to the correct owner, removing the delay that costs deals.",
    blocks: [{ title: "Routing driven by your rules", body: "Meetings follow territory, segment and ownership logic you define, so high-value accounts reach the right seller first.", bullets: ["Owner and territory routing", "Capacity limits per rep", "Context attached to every meeting"] }] },
  { slug: "offers", group: "Capabilities", nav: "Offers", eyebrow: "AI offer targeting",
    title: "Match the right offer to each buyer's stage and fit.",
    sub: "Gia predicts which offer a visitor is most likely to act on and presents it, raising conversion without discounting.",
    blocks: [{ title: "Offers selected by prediction", body: "Researchers receive education, evaluators receive trials and buyers receive a meeting. The engine learns which offer converts for each segment.", bullets: ["Segment and stage rules", "Frequency controls", "Conversion reporting by offer"] }] },
  { slug: "agentic-nurture", group: "Solutions", nav: "Agentic Nurture", eyebrow: "Solution",
    title: "Recover pipeline you already paid to acquire.",
    sub: "The engine identifies returning accounts and re-engages them at the moment their behavior signals intent, lowering cost per qualified meeting.",
    blocks: [{ title: "Return-visit intelligence", body: "Gia recognizes accounts that come back and resumes the conversation where it stopped, using stage-aware messaging.", bullets: ["Return-visit triggers", "Stage-aware messaging", "Automatic handoff on intent"] }] },
  { slug: "agentic-plg", group: "Solutions", nav: "Agentic Product-Led Growth", eyebrow: "Solution",
    title: "Turn product usage into expansion revenue.",
    sub: "The engine reads usage signals, predicts which teams are ready to upgrade and starts the conversation at the right time.",
    blocks: [{ title: "Usage-driven decisions", body: "Signups, invites and limits reached become signals that trigger the next best action for each account.", bullets: ["Upgrade-intent scoring", "Sales-assist routing", "Account-level history"] }] },
  { slug: "about", group: "Company", nav: "About us", eyebrow: "Company",
    title: "We build the AI revenue engine for inbound.",
    sub: "SiteGreeter exists so that no qualified buyer visits a company website and goes unanswered.",
    blocks: [{ title: "Our position", body: "Inbound demand is expensive to create and difficult to retain. We apply AI to the decision that determines whether a visit becomes revenue: who to engage, with what, and when.", bullets: ["Decisions explained, not hidden", "Governed by the customer's own playbooks", "Measured by pipeline, not chat volume"] }] },
  { slug: "trust", group: "Resources", nav: "Trust and security", eyebrow: "Trust",
    title: "Governed AI with isolated customer data.",
    sub: "Row-level isolation separates every workspace. AI and payment credentials stay on the server and never reach the browser.",
    blocks: [{ title: "Controls built into the platform", body: "Each workspace's records are protected by database policy. Plan changes can only be made by verified payment events, never by the user.", bullets: ["Per-workspace data isolation", "Server-side secrets", "Reviewable conversation history"] }] },
  { slug: "privacy", group: "Legal", nav: "Privacy policy", eyebrow: "Legal", title: "Privacy policy.", sub: "How SiteGreeter collects and uses information.", blocks: [{ title: "Information we collect", body: "We collect account details, the conversation and lead data you process through the platform, and usage analytics. We use this information to operate, secure and improve the service. We do not sell the data you process." }, { title: "Your choices", body: "You can edit or delete your leads, playbooks and conversations from the dashboard at any time." }] },
  { slug: "terms", group: "Legal", nav: "Terms of service", eyebrow: "Legal", title: "Terms of service.", sub: "The agreement that governs use of SiteGreeter.", blocks: [{ title: "Use of the service", body: "You are responsible for your account and for the content processed through it. Paid plans renew until cancelled. You may not use the service to process data you have no right to use." }] },
];
export const getPage = (s: string) => pages.find((p) => p.slug === s);

export type Plan = { id: string; name: string; price: string; per: string; blurb: string; limits: { ai: number }; features: string[]; link: string; popular?: boolean };
export const plans: Plan[] = [
  { id: "free", name: "Free", price: "$0", per: "/mo", blurb: "Validate the engine on your own inbound scenarios.", limits: { ai: 20 }, features: ["20 AI decisions per month", "Lead inbox with search and export", "Playbook studio", "Saved conversations with AI summaries"], link: "" },
  { id: "starter", name: "Starter", price: "$47", per: "/mo", blurb: "For lean teams that need qualified pipeline.", limits: { ai: 300 }, features: ["300 AI decisions per month", "Lead inbox with search and export", "Unlimited playbooks", "AI summaries and next steps"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "growth", name: "Growth", price: "$57", per: "/mo", blurb: "For teams scaling inbound volume.", limits: { ai: 1500 }, features: ["1,500 AI decisions per month", "Everything in Starter", "Higher throughput for active teams", "Usage tracking against plan"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", popular: true },
  { id: "scale", name: "Scale", price: "$97", per: "/mo", blurb: "For revenue organizations with heavy traffic.", limits: { ai: 6000 }, features: ["6,000 AI decisions per month", "Everything in Growth", "Capacity for multi-team operations", "Usage tracking against plan"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
];
export const planById = (id?: string | null) => plans.find((p) => p.id === id) ?? plans[0];
