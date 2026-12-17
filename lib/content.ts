export type Block = { title: string; body: string; bullets?: string[] };
export type Page = { slug: string; group: string; nav: string; eyebrow: string; title: string; sub: string; blocks: Block[]; faq?: [string, string][] };

export const pages: Page[] = [
  { slug: "gia-for-marketing", group: "Agent", nav: "Gia for Marketing", eyebrow: "AI agent for inbound revenue",
    title: "Gia converts inbound demand into pipeline before it goes cold.",
    sub: "Gia analyzes each visitor, predicts buying intent, decides the next best action and automates the conversation, so revenue teams spend time only on accounts ready to buy.",
    blocks: [
      { title: "Intent is scored from the first conversation", body: "Gia reads the page a visitor is on and the conversation so far, then scores the lead from 0 to 100 and records why. Your team starts with the highest-scoring buyers.", bullets: ["Lead scoring from 0 to 100 on every captured lead", "Score rationale saved with the lead", "Leads ranked by score in your dashboard"] },
      { title: "Qualification without forms", body: "Gia replaces long forms with two or three targeted questions and scores the answers against rules you set. Your reps receive qualified conversations, not unfiltered contact requests.", bullets: ["Qualification guidance written by your team", "AI summaries with next steps for every conversation", "Lead capture inside the chat"] },
      { title: "Meetings proposed at the moment of intent", body: "When a buyer is ready, Gia points them to your booking page, where they choose from your open times. Speed to lead drops from hours to seconds.", bullets: ["Booking page with your availability", "Double-booking prevention", "Full transcript saved with the lead"] },
      { title: "Follow-up that continues the same thread", body: "After a conversation, Gia drafts the next email from what the buyer actually asked. You review and send it, so follow-up reflects the conversation.", bullets: ["Drafts written from the saved transcript", "Edit before anything is sent", "Playbook guidance applied to tone and claims"] },
    ],
    faq: [["What is an AI agent for inbound revenue?", "An AI system that analyzes website demand, decides how to respond to each buyer and automates the conversation through to a qualified handoff."], ["How are decisions governed?", "You write the playbooks and approved sources. Every conversation is stored with a transcript and an AI summary that you can review."], ["How is usage metered?", "Plans include a monthly allowance of AI decisions. Usage is visible in your dashboard at all times."], ["Who is the platform built for?", "B2B marketing, sales and revenue operations teams with meaningful inbound traffic."]] },
  { slug: "conversations", group: "Capabilities", nav: "Conversations", eyebrow: "AI conversations",
    title: "Respond to every buyer in seconds, with decisions you can audit.",
    sub: "Gia holds contextual conversations grounded in your approved content and playbooks, and records the reasoning behind every answer.",
    blocks: [{ title: "Answers grounded in your approved facts", body: "Gia responds from the guidance you write. When information is missing, she does not invent it and offers a meeting with your team, which reduces compliance and brand risk.", bullets: ["Playbook guidance and tone you control", "Embeddable chat widget for your website", "Searchable conversation history"] }, { title: "Handoff with full context", body: "Your team picks up each qualified conversation with a transcript, a score and a summary, so no buyer repeats themselves.", bullets: ["AI summaries with next steps", "Lead score and rationale", "Status tracking from new to won"] }] },
  { slug: "email", group: "Capabilities", nav: "Email", eyebrow: "AI follow-up",
    title: "Follow-up that is written from the conversation, not from a template.",
    sub: "The engine drafts the next message from what the buyer asked, increasing reply rates while keeping every claim inside your approved language.",
    blocks: [{ title: "Context-driven outreach", body: "Each message references the buyer's stated priorities and the stage of the opportunity, so follow-up earns attention instead of adding noise.", bullets: ["Drafted from the transcript", "Playbook tone and claim guidance", "Review and edit before sending"] }, { title: "Pipeline kept warm at low cost", body: "A follow-up queue lists every open lead without a draft, and Gia writes each one in seconds, so no lead waits on a rep's calendar.", bullets: ["Follow-up queue of leads without a draft", "Draft status tracking", "Lead status updated when you send"] }] },
  { slug: "meetings", group: "Capabilities", nav: "Meetings", eyebrow: "AI scheduling",
    title: "Compress the path from intent to a qualified meeting.",
    sub: "Gia points ready buyers to a booking page built on your real availability, removing the delay that costs deals.",
    blocks: [{ title: "A booking page that reflects your availability", body: "You set days, hours and slot length. Buyers choose an open time, and a time that is taken can never be booked twice.", bullets: ["Days, hours and slot length you control", "Double-booking prevention", "Every meeting linked to its lead"] }] },
  { slug: "offers", group: "Capabilities", nav: "Offers", eyebrow: "AI offer targeting",
    title: "Put the right offer in front of the right visitor.",
    sub: "Show the right offer on the right page and measure which ones earn clicks, raising conversion without discounting.",
    blocks: [{ title: "Offers matched to the page", body: "Create offers for guides, trials or events and attach each to the pages where it belongs. The widget shows the matching offer and records every impression and click.", bullets: ["Page rules for each offer", "Pause and activate at any time", "Impressions, clicks and click rate"] }] },
  { slug: "agentic-nurture", group: "Solutions", nav: "Agentic Nurture", eyebrow: "Solution",
    title: "Recover pipeline you already paid to acquire.",
    sub: "A follow-up queue surfaces every open lead without outreach, and Gia drafts the message, lowering cost per qualified meeting.",
    blocks: [{ title: "A queue built from your own pipeline", body: "Leads that are new, contacted or qualified and have no draft are listed for follow-up. Gia writes each message from the saved conversation.", bullets: ["Follow-up queue", "Drafts from transcripts", "Lead status updates on send"] }] },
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
