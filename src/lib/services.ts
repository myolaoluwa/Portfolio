import type { Metadata } from "next";
import { pageMetadata } from "./seo-metadata";

export const serviceOffers = [
  {
    slug: "business-websites",
    number: "01",
    title: "Website design & development",
    benefit:
      "Give potential customers a clear picture of your business and a straightforward way to take the next step.",
    deliverable:
      "A responsive website with a considered page structure, clear messaging, and enquiry, booking or book-ordering paths suited to your business. Author websites can include book catalogues, direct ebook ordering and links to paperback editions on Amazon.",
    heading: "Custom websites for the way your business works.",
    description:
      "Business website design and development from DelighTech: clear service messaging, responsive interfaces, enquiry paths and a considered launch plan.",
    fit: "From property search and appointment booking to trading platforms and online stores, we design around the task your visitors come to finish. A brochure site, portfolio or service website should help visitors make a decision—not ask them to decode a technology stack.",
    decisions: [
      "Start with the visitor’s questions: what you do, who it’s for, and how to begin.",
      "Choose a page structure around real services and useful evidence, rather than creating duplicate pages for every country.",
      "Balance visual character with readable content, usable navigation and performance on mobile connections.",
    ],
    scope: [
      "Page planning and responsive interface design",
      "Service content structure and clear enquiry or booking links",
      "Implementation, page metadata and search-discovery configuration",
      "Agreed browser, accessibility and launch checks",
    ],
    inputs:
      "Bring your offer, audience, brand assets, current website and examples of work you can publish. We’ll identify which pages need content, who supplies it, and whether editing tools or third-party integrations belong in scope.",
    boundary:
      "A website launch does not guarantee Google rankings or enquiries. Copywriting, CMS setup, integrations, ongoing hosting and content updates need an agreed scope. Search performance depends on content, competition, reputation and continued work after launch.",
    proof: [
      {
        href: "/work/story",
        title: "The Story House",
        body: "A guided path from manuscript stage to an agency quote.",
      },
      {
        href: "/work/bookforge",
        title: "BookForge",
        body: "A publishing brief built around the author's choices.",
      },
      {
        href: "/work/edmund-katso",
        title: "Edmund Spencer Katso: author & book collection",
        body: "An editorial author website with individual book pages, direct ebook-ordering paths and links to paperback editions on Amazon. Compare desktop and mobile previews.",
      },
      {
        href: "/work/pj-ray",
        title: "P.J. Ray: a focused memoir website",
        body: "An author and memoir website introducing Living with Bipolar, with book discovery pages and clear ordering links to Amazon. Explore the responsive presentation and visit the current website.",
      },
    ],
    questions: [
      {
        question: "Can you improve an existing website?",
        answer:
          "Yes. Start with what already works, then identify the content, navigation or implementation changes worth making. An improvement project may be more appropriate than a replacement.",
      },
      {
        question: "Will I be able to update the site?",
        answer:
          "Discuss who will edit the content during discovery. A CMS or editing workflow can be included when it fits the scope; it is not assumed to be part of every build.",
      },
    ],
  },
  {
    slug: "web-applications",
    number: "02",
    title: "Web applications",
    benefit:
      "Turn a product idea or a repetitive business workflow into software people can actually use.",
    deliverable:
      "A working web application with the screens, accounts, data, dashboards, and integrations your agreed scope needs—not just a visual prototype.",
    heading: "Custom web applications built around your business.",
    description:
      "DelighTech builds web applications around real workflows: dashboards, accounts, connected data and scoped integrations, from product decisions to launch.",
    fit: "For teams building a new product or replacing a workflow spread across spreadsheets, messages and separate tools. We start with what a user needs to accomplish, then connect the interface to the data and permissions that make the task possible.",
    decisions: [
      "Define a useful first version around a complete workflow, rather than a long feature list.",
      "Separate what users can see from what they are allowed to change; access rules belong in the implementation, not just the interface.",
      "Make loading, empty states, failures and third-party dependencies part of the product design.",
    ],
    scope: [
      "Workflow definition and responsive product interfaces",
      "Application screens, data models and authenticated access where needed",
      "Dashboards, operational features and agreed integrations",
      "Reviewable implementation milestones and release checks",
    ],
    inputs:
      "Bring an example of the workflow, the people involved, the data it uses and the decisions it should support. Explain any existing systems or provider accounts. Share anonymised examples rather than passwords or private customer records.",
    boundary:
      "Integrations depend on provider access, pricing and API limitations. AI-assisted features need a defined context, review path and boundaries; they should not be treated as a guarantee of correct answers. Security and regulatory requirements must be scoped for your particular product.",
    proof: [
      {
        href: "/work/portlix",
        title: "Portlix client workspace",
        body: "See how a freelancer connects client records with past work and upcoming follow-ups.",
      },
      {
        href: "/work/cashflow",
        title: "Cashflow: records and access controls",
        body: "A DelighTech-owned product organised around business workspaces, cashbooks and permission-aware financial entries. Follow a sale and an expense through the same ledger.",
      },
    ],
    questions: [
      {
        question: "Can we begin with an MVP?",
        answer:
          "Yes. Define the smallest complete workflow that tests a useful product decision. The proposal should state what is included, what is deferred and how the first version will be reviewed.",
      },
      {
        question: "Can you connect our existing tools?",
        answer:
          "We assess the tools, API access and data requirements first. Feasibility, recurring provider costs and failure handling should be understood before an integration is committed to the scope.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    number: "03",
    title: "Mobile apps",
    benefit:
      "Make your product’s key tasks convenient to complete on a phone, wherever your users are.",
    deliverable:
      "Mobile-first interfaces and connected app workflows, including Android app delivery where appropriate. Target platforms and release requirements are agreed up front.",
    heading: "Mobile app development for everyday workflows.",
    description:
      "Mobile app development from DelighTech: mobile-first workflows, connected interfaces and Android delivery where appropriate, with platform requirements scoped up front.",
    fit: "For businesses whose users need to record, review or act on information away from a desk. A mobile app should make the key task convenient; it should not simply squeeze a desktop dashboard into a smaller screen.",
    decisions: [
      "Choose the target platform and delivery approach around the product’s needs, including any device capabilities.",
      "Prioritise touch targets, readable hierarchy and the sequence of actions on a small screen.",
      "Define connectivity assumptions, permissions and release requirements before promising device-specific behaviour.",
    ],
    scope: [
      "Mobile-first screen design and key user journeys",
      "Connected application workflows and agreed data access",
      "Android app delivery where suitable for the product",
      "Platform-specific testing, release preparation and handover as agreed",
    ],
    inputs:
      "Bring your target users, required platforms, existing web app or backend, and any device features you need. Tell us where people use the product and whether intermittent connectivity matters. Store accounts and publication responsibilities should be discussed early.",
    boundary:
      "Native iOS delivery, offline sync, background tasks and push notifications are not assumed. Each requires its own feasibility and scope decisions. Store approval is controlled by the platform, not guaranteed by DelighTech. The Cashflow implementation uses Capacitor; it is not evidence of a React Native build.",
    proof: [
      {
        href: "/work/cashflow",
        title: "Cashflow: web-to-Android adaptation",
        body: "The DelighTech-owned cashbook product uses Capacitor for its mobile adaptation. Its case study shows the mobile layout alongside the underlying web workflow, with links to the official website and Android app on Google Play.",
      },
    ],
    questions: [
      {
        question: "Do we need an app or a mobile-friendly website?",
        answer:
          "It depends on the task, device capabilities and distribution needs. A responsive website can be the right starting point; choose an app when the product has a clear reason for that delivery format.",
      },
      {
        question: "Will you publish the app for us?",
        answer:
          "Agree on store accounts, assets, submission tasks and responsibilities in the proposal. Release preparation can be scoped, but store review decisions and timelines remain outside our control.",
      },
    ],
  },
  {
    slug: "ongoing-improvements",
    number: "04",
    title: "Ongoing improvements",
    benefit:
      "Keep a useful product moving forward without starting again from scratch.",
    deliverable:
      "A review of your existing website or app, followed by scoped fixes, interface refinements, performance improvements, or new features, with checks before handover.",
    heading: "Website and app improvements, without starting over.",
    description:
      "Website and app improvements from DelighTech: scoped interface fixes, performance investigation, feature work and regression checks without an unnecessary rebuild.",
    fit: "For teams with an existing product that needs clearer interfaces, fewer frustrating interactions or a better next version. We inspect the current implementation before deciding what to change, preserving useful functionality and separating urgent fixes from longer-term improvements.",
    decisions: [
      "Reproduce the problem and establish a baseline before proposing a fix.",
      "Prioritise changes by user impact, implementation risk and dependency—not by how dramatic a redesign looks.",
      "Verify important existing journeys after changes, and record remaining limits rather than calling a product perfect.",
    ],
    scope: [
      "Review of agreed screens, workflows and implementation areas",
      "Prioritised fixes or refinements with explicit acceptance criteria",
      "Scoped performance investigations and feature additions",
      "Regression checks and a clear summary of the work delivered",
    ],
    inputs:
      "Bring the current product URL, reproducible issues, the relevant codebase and your priorities. Arrange access through an appropriate secure channel. Useful evidence includes user feedback, error reports and performance measurements—not only screenshots of a preferred redesign.",
    boundary:
      "A review covers the agreed scope, not an unrestricted security audit. Lab performance scores are diagnostic, not proof of every visitor’s experience. Maintenance coverage, response times, hosting management and ongoing fees must be agreed rather than assumed.",
    proof: [
      {
        href: "/work/cashflow",
        title: "Taking Cashflow to Android",
        body: "See how a web cashbook was adapted for recording transactions on a phone.",
      },
    ],
    questions: [
      {
        question: "Will you need to rebuild everything?",
        answer:
          "Not necessarily. We first assess whether the problem can be addressed within the existing architecture. A larger migration should be justified by constraints and agreed separately.",
      },
      {
        question: "Is ongoing support included?",
        answer:
          "Only when explicitly agreed. Define the supported tasks, coverage, communication and commercial terms before treating an improvement project as an ongoing maintenance arrangement.",
      },
    ],
  },
  {
    slug: "saas-products",
    number: "05",
    title: "SaaS product development",
    heading: "From a product idea to a subscription people can use.",
    description:
      "Design and build a SaaS product with DelighTech. Scope the MVP, prototype onboarding, set up workspaces and connect recurring billing.",
    benefit:
      "Give your first customers a clear way to sign up, do useful work and choose a plan.",
    fit: "For founders validating an idea or businesses turning a manual service into software that customers can use themselves.",
    deliverable:
      "We can prototype the core workflow, build the first release and plan how the product will support more customers.",
    scope: [
      "Product discovery and interactive prototype",
      "Account setup, team roles and workspace permissions",
      "Trial, subscription and payment provider integration",
      "Admin tools, onboarding and deployment",
    ],
    decisions: [
      "Define the first outcome a new customer should reach before asking them to upgrade.",
      "Map what each role can see and edit across workspaces.",
      "Test changes to subscriptions, including failed payments and cancellations.",
    ],
    inputs:
      "Tell us who pays, who uses the product and what they need to finish on their first visit.",
    boundary:
      "Payment provider availability, third-party fees, support and hosting depend on your market and the agreed launch plan.",
    proof: [
      {
        href: "/work/portlix",
        title: "A client workspace in Portlix",
        body: "Follow the repeat task that brings a freelancer back to the product, from locating a client to completing a follow-up.",
      },
    ],
    questions: [
      {
        question: "Can we test an idea before building it?",
        answer:
          "Yes. We can start with a clickable prototype, put it in front of prospective customers and revise the first release around what they learn.",
      },
      {
        question: "Can you extend a SaaS product we already have?",
        answer:
          "Yes. We can review the current product, agree on a change and deliver it in milestones.",
      },
    ],
  },
  {
    slug: "ai-automation",
    number: "06",
    title: "AI workflow automation",
    heading: "Put repeat tasks on autopilot, with your team in control.",
    description:
      "Connect AI to your business tools for intake, support, document processing and follow-ups. Design a workflow with human approvals and clear handoffs.",
    benefit:
      "Start with a task your team repeats every day. We map it, connect the tools and test what happens when the input is incomplete.",
    fit: "For businesses moving information between inboxes, spreadsheets, CRMs and internal systems, or teams exploring a custom AI workflow.",
    deliverable:
      "A workflow built around your current tools, with agreed review points and a documented way to handle exceptions.",
    scope: [
      "Workflow mapping and feasibility review",
      "API and webhook integrations",
      "Classification, extraction, summaries and drafting",
      "Approval steps, error reporting and handover",
    ],
    decisions: [
      "Use rules for predictable steps and reserve AI for tasks that need interpretation.",
      "Define which records the workflow can access and who approves actions.",
      "Test realistic edge cases, including missing information and unavailable integrations.",
    ],
    inputs:
      "Walk us through one task using an anonymised example. List your tools and tell us when a person needs to make a decision.",
    boundary:
      "Feasibility depends on the tools, permissions and quality of available data. We agree on provider costs and review requirements before rollout.",
    proof: [
      {
        href: "/work/portlix",
        title: "Where a follow-up starts",
        body: "See how Portlix connects projects and client reminders. This is an example of the context a team can use when planning a drafting assistant.",
      },
    ],
    questions: [
      {
        question: "Can you work with our current software?",
        answer:
          "We check the available integrations and permissions first. Where a direct connection is unavailable, we can assess a file-based handoff or a manual step.",
      },
      {
        question: "Can someone review a message before it goes out?",
        answer:
          "Yes. A workflow can prepare a draft and wait for a named reviewer to approve or edit it.",
      },
    ],
  },
  {
    slug: "ugc-video",
    number: "07",
    title: "UGC video creation",
    heading: "Let people see how your product fits their day.",
    description:
      "Plan and produce UGC-style product demonstrations and short-form video ads for TikTok, Instagram Reels and YouTube Shorts with DelighTech.",
    benefit:
      "Give viewers a reason to stop scrolling, show one useful feature in context and invite them to try it.",
    fit: "For brands introducing a product, demonstrating an app or testing different creative ideas across social channels.",
    deliverable:
      "An agreed set of short-form videos, from concept and script through recording, editing, captions and platform exports.",
    scope: [
      "Creative direction, script and shot list",
      "AI-generated scenes, creator-led footage or product screen recordings",
      "Vertical edits, captions and audio treatment",
      "Alternate hooks and calls to action for testing",
    ],
    decisions: [
      "Open with a recognisable problem or question from the intended viewer.",
      "Show the action and its result clearly, even with the sound off.",
      "Choose one next step and leave space for each platform's interface.",
    ],
    inputs:
      "Send a product link, intended audience, target platform and the message you want the viewer to remember.",
    boundary:
      "We agree on creator sourcing, usage rights, paid placements, music clearance, revisions and delivery formats before production. Media buying is separate.",
    proof: [
      {
        href: "/work/cashflow",
        title: "A product demo idea for Cashflow",
        body: "A possible storyboard starts with a shop owner counting receipts, shows a sale being logged and ends on the updated balance. Explore the actual interface behind the idea.",
      },
    ],
    questions: [
      {
        question: "Can you create a video for a digital product?",
        answer:
          "Yes. We can pair screen recordings with a spoken walkthrough or creator-led introduction.",
      },
      {
        question: "Can one concept work across multiple platforms?",
        answer:
          "We can adapt the pacing, captions, opening and framing for each placement. Tell us the channels and formats you need.",
      },
    ],
  },
] as const;

export type ServiceOffer = (typeof serviceOffers)[number];

export function serviceMetadata(service: ServiceOffer): Metadata {
  const titles = {
    "ai-automation": "AI Workflow Automation",
    "saas-products": "SaaS Product Development",
    "ugc-video": "UGC Video Creation",
    "business-websites": "Business Website Design & Development",
    "web-applications": "Custom Web Application Development",
    "mobile-apps": "Mobile App Development Services",
    "ongoing-improvements": "Website & App Improvements",
  };
  const title = `${titles[service.slug]} — DelighTech`;
  const url = `/services/${service.slug}`;
  return pageMetadata({ title, description: service.description, path: url });
}
