export type Block = { title: string; body: string; bullets?: string[] };
export type Page = { slug: string; group: string; nav: string; eyebrow: string; title: string; sub: string; blocks: Block[]; faq?: [string, string][] };

export const pages: Page[] = [
  { slug: "gia-for-marketing", group: "Greeter agent", nav: "Gia for Marketing", eyebrow: "AI greeter agent", title: "Meet Gia, the greeter that never lets a visitor leave unanswered.",
    sub: "Gia welcomes every visitor on your site, answers questions, qualifies interest and hands warm buyers to your team around the clock.",
    blocks: [
      { title: "Every inbound visitor gets a real welcome", body: "Gia reads the page, the visitor's company and their past activity, then opens a conversation that fits the moment instead of a generic pop-up.", bullets: ["Greets by account, segment or campaign", "Answers product and pricing questions from your own content", "Escalates to a human when a buyer asks"] },
      { title: "Qualify without forms", body: "Rather than a long questionnaire, Gia asks two or three natural questions and scores the answers against your ideal customer profile.", bullets: ["Custom qualification rules", "Instant lead scoring", "CRM-ready summaries"] },
      { title: "Book the meeting in the chat", body: "When intent is high, Gia checks rep calendars and books time right inside the conversation, with routing by territory, segment or owner.", bullets: ["Round-robin and account-owner routing", "Time-zone aware", "Automatic reminders"] },
      { title: "Follow up where the buyer is next", body: "If a visitor leaves, Gia sends a short, relevant email that continues the same thread, so nothing resets between channels.", bullets: ["Context carried from chat to inbox", "Sequences that stop on reply", "Quiet hours and frequency caps"] },
    ],
    faq: [["What is an AI greeter agent?", "An AI agent that talks to website visitors, qualifies them and routes the best ones to your sales team, without waiting for a form fill."], ["Does it work with my CRM?", "Yes. Leads, conversations and meetings are written to your CRM through the integrations listed on the integrations page."], ["Can I control what Gia says?", "Yes. You set guidance, approved sources and escalation rules, and you can review every conversation."], ["How is it priced?", "Plans are based on monthly sessions and contacts. See the pricing page for details."]] },
  { slug: "conversations", group: "Capabilities", nav: "Conversations", eyebrow: "Website conversations", title: "Meet buyers the moment they show up.",
    sub: "Live chat, voice and video conversations powered by an agent that knows your product and your buyers.",
    blocks: [{ title: "Chat that understands context", body: "Conversations begin from what the visitor is looking at and who they are.", bullets: ["Segments and live streams", "Routing and alerts", "Mobile app for reps"] }, { title: "Hand off without friction", body: "Reps join a thread with full history, so buyers never repeat themselves.", bullets: ["One-click takeover", "Internal notes", "Transcripts saved to the lead"] }] },
  { slug: "email", group: "Capabilities", nav: "Email", eyebrow: "Agent email", title: "Follow-ups that read like a thoughtful teammate wrote them.",
    sub: "Gia writes and sends timely emails grounded in the conversation, then stops the moment a human should step in.",
    blocks: [{ title: "Personal at scale", body: "Each email references what the contact asked, viewed or clicked.", bullets: ["Approved tone and claims", "Reply detection", "Deliverability safeguards"] }, { title: "Nurture on autopilot", body: "Long-tail leads receive spaced, useful touches until they are ready.", bullets: ["Dynamic cadence", "Suppression lists", "Per-segment goals"] }] },
  { slug: "meetings", group: "Capabilities", nav: "Meetings", eyebrow: "Meeting scheduling", title: "Turn interest into calendar time.",
    sub: "Book qualified meetings from chat or email with smart routing and automatic confirmations.",
    blocks: [{ title: "Routing that follows your rules", body: "Send meetings to account owners, territory teams or a round-robin pool.", bullets: ["Calendar sync", "Buffer and capacity limits", "No-show reminders"] }] },
  { slug: "offers", group: "Capabilities", nav: "Offers", eyebrow: "Targeted offers", title: "Put the right offer in front of the right visitor.",
    sub: "Promote content, trials and events to the segments most likely to act.",
    blocks: [{ title: "Segment-aware offers", body: "Show webinars to researchers, trials to evaluators and demos to buyers.", bullets: ["Rules by industry and size", "Frequency controls", "Offer performance reports"] }] },
  { slug: "slack", group: "Capabilities", nav: "Greeter for Slack", eyebrow: "Slack integration", title: "Hot conversations, delivered to your team channel.",
    sub: "Get alerts, join conversations and see summaries without leaving Slack.",
    blocks: [{ title: "Alerts that matter", body: "Only high-intent moments notify your team.", bullets: ["Per-channel routing", "Reply from Slack", "Daily digests"] }] },
  { slug: "agentic-nurture", group: "Solutions", nav: "Agentic Nurture", eyebrow: "Solution", title: "Keep every lead warm without adding headcount.",
    sub: "Gia re-engages dormant contacts with relevant outreach based on behavior.",
    blocks: [{ title: "Re-engage the pipeline you already paid for", body: "Identify returning accounts and resume the conversation where it ended.", bullets: ["Return-visit triggers", "Stage-aware messaging", "Handoff on intent"] }] },
  { slug: "agentic-plg", group: "Solutions", nav: "Agentic Product-Led Growth", eyebrow: "Solution", title: "Convert free users into paying teams.",
    sub: "Spot expansion signals inside your product and reach out at the right time.",
    blocks: [{ title: "Usage-driven conversations", body: "Gia reacts to signups, invites and limits reached.", bullets: ["Product signals", "Upgrade prompts", "Sales-assist routing"] }] },
  { slug: "integrations", group: "Platform", nav: "Integrations & API", eyebrow: "Integrations", title: "Connect SiteGreeter to the systems you already run.",
    sub: "CRM, marketing automation, sales engagement, intent data and messaging tools, plus an open API.",
    blocks: [{ title: "Works with your stack", body: "Native connectors for CRMs, email platforms, ad networks and chat tools.", bullets: ["Salesforce, HubSpot", "Marketo, Outreach, Salesloft", "Slack, Teams, Gmail", "REST API and webhooks"] }] },
  { slug: "about", group: "Company", nav: "About us", eyebrow: "Company", title: "We build agents that make websites feel human.",
    sub: "SiteGreeter exists to make sure no buyer visits a company site and is ignored.",
    blocks: [{ title: "Our mission", body: "Buyers want answers in minutes, not days. We help revenue teams respond instantly, accurately and with care.", bullets: ["Buyer-first design", "Transparent AI", "Measurable pipeline"] }] },
  { slug: "careers", group: "Company", nav: "Careers", eyebrow: "Careers", title: "Help us build the future of inbound.",
    sub: "We are a small, remote-friendly team shipping fast.", blocks: [{ title: "How we work", body: "Small teams, clear ownership and customer contact every week. Write to careers@sitegreeter.com with your background." }] },
  { slug: "contact", group: "Company", nav: "Contact", eyebrow: "Contact", title: "Talk to the SiteGreeter team.",
    sub: "Questions about plans, security or integrations? Email support@sitegreeter.com or sign in to open a ticket from your dashboard.", blocks: [{ title: "Support", body: "Signed-in customers can reach us from the Settings page. Response time is within one business day." }] },
  { slug: "blog", group: "Resources", nav: "Blog", eyebrow: "Resources", title: "The Pipeline Notes blog.",
    sub: "Practical writing on inbound, AI agents and revenue operations.",
    blocks: [{ title: "How to brief an AI greeter", body: "A short guide to guidance, tone and escalation rules that keep conversations on brand." }, { title: "Measuring conversations that matter", body: "Move beyond chat volume to qualified meetings, influenced pipeline and speed to lead." }, { title: "Inbound playbook: first 30 days", body: "A week-by-week plan for launching an agent on your site." }] },
  { slug: "trust", group: "Resources", nav: "Trust & security", eyebrow: "Trust", title: "Security and privacy are built in.",
    sub: "Row-level data isolation, encryption in transit and at rest, and server-side handling of all AI keys.", blocks: [{ title: "Our commitments", body: "Each workspace's data is isolated by database policy. Credentials never reach the browser.", bullets: ["Per-tenant isolation", "Least-privilege access", "Audit-friendly history"] }] },
  { slug: "privacy", group: "Legal", nav: "Privacy policy", eyebrow: "Legal", title: "Privacy policy.", sub: "How we collect and use information.", blocks: [{ title: "Information we collect", body: "Account details, conversation data you route through SiteGreeter, and usage analytics. We use it to operate and improve the service and do not sell personal data." }, { title: "Your choices", body: "You may access, export or delete your data by contacting support@sitegreeter.com." }] },
  { slug: "terms", group: "Legal", nav: "Terms of service", eyebrow: "Legal", title: "Terms of service.", sub: "The agreement for using SiteGreeter.", blocks: [{ title: "Use of the service", body: "You are responsible for your account and for content processed through the service. Paid plans renew until cancelled." }] },
];
export const getPage = (s: string) => pages.find((p) => p.slug === s);

export const plans = [
  { id: "free", name: "Free", price: "$0", per: "/mo", blurb: "Try Gia on a single site.", limits: { conversations: 50, ai: 20 }, features: ["1 greeter profile", "50 conversations / mo", "20 AI replies / mo", "Email capture & lead inbox"], link: "" },
  { id: "starter", name: "Starter", price: "$47", per: "/mo", blurb: "For small teams starting inbound.", limits: { conversations: 500, ai: 300 }, features: ["1 greeter profile", "500 conversations / mo", "300 AI replies / mo", "Playbooks & meeting routing", "Slack alerts"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  { id: "growth", name: "Growth", price: "$57", per: "/mo", blurb: "More volume and automation.", limits: { conversations: 2500, ai: 1500 }, features: ["Everything in Starter", "2,500 conversations / mo", "1,500 AI replies / mo", "Email nurture sequences", "CRM integrations"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", popular: true },
  { id: "scale", name: "Scale", price: "$97", per: "/mo", blurb: "For high-traffic revenue teams.", limits: { conversations: 10000, ai: 6000 }, features: ["Everything in Growth", "10,000 conversations / mo", "6,000 AI replies / mo", "Multiple greeter profiles", "API access & priority support"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
] as { id: string; name: string; price: string; per: string; blurb: string; limits: { conversations: number; ai: number }; features: string[]; link: string; popular?: boolean }[];
export const planById = (id?: string | null) => plans.find((p) => p.id === id) ?? plans[0];

export const logos = ["Asteria", "Boltwave", "Cobalt&Co", "Driftline", "Evergreen", "Fathom", "Gridwork", "Helio", "Ironleaf", "Juniper", "Kinetic", "Lumen"];
