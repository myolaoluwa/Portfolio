export const catalogue = {
  "business-websites": {
    type: "Website",
    label: "Websites",
    title: "Give visitors a clear next step",
    summary:
      "Real estate, booking, trading and e-commerce websites, author portfolios and custom sites.",
    examples: [
      "Real estate listings with search, saved homes and viewing requests",
      "Bookings for hotels, appointments, restaurant tables and events",
      "Trading websites with market information and account onboarding",
      "Online shops, professional services, publishing agencies and portfolios",
    ],
    tip: "What should visitors do first? A property buyer may want to book a viewing, while a reader wants to browse your latest book. We’ll design the path to that action.",
    sample: "story",
  },
  "web-applications": {
    type: "Web application",
    label: "Web apps",
    title: "Bring your workflow into one place",
    summary:
      "Custom dashboards, chat platforms, marketplaces, customer portals and internal tools.",
    examples: [
      "Client portals with conversations, project files and approvals",
      "Operations dashboards with roles, reports and team assignments",
      "Market research and crypto dashboards with watchlists and alerts",
    ],
    tip: "Choose one task that takes too many messages or spreadsheets. We’ll map the people, data and decisions involved and design a working version around it.",
    sample: "portlix",
  },
  "mobile-apps": {
    type: "Mobile app",
    label: "Mobile apps",
    title: "Build around a real moment",
    summary:
      "Chat, dating, restaurant, finance, music, travel and crypto apps, plus custom mobile products.",
    examples: [
      "Chat, dating and community apps with profiles, matching and reporting",
      "Restaurant ordering, table reservations, travel plans and ticketing",
      "Finance, trading and crypto apps with balances, charts and alerts",
      "Music discovery, audio libraries and custom tools for teams on the move",
    ],
    tip: "Think of the moment your app needs to work. That might be ordering lunch, messaging a match or checking a balance. We’ll map the essential screens first.",
    sample: "cashflow",
  },
  "saas-products": {
    type: "SaaS product",
    label: "SaaS products",
    title: "Find your first paying workflow",
    summary:
      "Subscription software, from the first prototype to onboarding, team accounts and billing.",
    examples: [
      "Subscription tools for teams and independent professionals",
      "Branded customer portals with separate workspaces",
      "Trial onboarding, plan changes and billing dashboards",
    ],
    tip: "Who will subscribe, and what will they come back to do? We’ll use that answer to scope a first release, including onboarding and pricing.",
  },
  "ai-automation": {
    type: "AI automation",
    label: "AI automation",
    title: "Automate the repetitive part",
    summary:
      "Connect AI to your existing tools for customer support, lead follow-up, reporting and custom workflows.",
    examples: [
      "Sort incoming leads and draft replies for your team to approve",
      "Extract information from documents and flag missing details",
      "Turn support conversations into follow-up tasks and weekly reports",
    ],
    tip: "Tell us what starts a task, which tools it passes through and who checks the result. We’ll identify what AI can handle and where you need approval.",
  },
  "ugc-video": {
    type: "UGC video",
    label: "UGC video",
    title: "Show the product in use",
    summary:
      "AI-generated and creator-led product demos, launch clips and vertical ads for TikTok, Reels and Shorts.",
    examples: [
      "Product demonstrations built around one customer problem",
      "Creator-led launch videos and screen recordings with voiceover",
      "Short-form ads with alternate openings, captions and calls to action",
    ],
    tip: "Pick a product and the action you want viewers to take. We’ll shape the opening, demonstration and final invitation for the platform you choose.",
  },
  "ongoing-improvements": {
    type: "Product improvements",
    label: "Improve an existing product",
    title: "Make the next version easier to use",
    summary:
      "Redesigns, performance fixes, new features and integrations for existing websites and apps.",
    examples: [
      "Simplify a checkout, booking flow or sign-up screen",
      "Improve accessibility and loading on mobile",
      "Connect a new integration or extend an existing workflow",
    ],
    tip: "Share a link and the step where people get stuck. We’ll review the experience and suggest which changes to make first.",
  },
} as const;
export type OfferKey = keyof typeof catalogue;
export const offerKeys = Object.keys(catalogue) as OfferKey[];
export function briefPath(key: OfferKey) {
  const item = catalogue[key];
  const query = new URLSearchParams({ type: item.type });
  if ("sample" in item) query.set("project", item.sample);
  return "/start?" + query.toString();
}
