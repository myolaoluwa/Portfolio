import type { Metadata } from "next";
import { pageMetadata } from "./seo-metadata";

export const serviceOffers = [
  {
    slug: "business-websites",
    title: "Website design & development",
    benefit:
      "We design and build websites for businesses in any industry. Tell us what your customers need to do, and we'll shape the site around them.",
    heading: "A website built around your business.",
    description:
      "DelighTech designs and builds custom websites for businesses in any industry, from landing pages to online stores and integrated platforms.",
    scope: [
      "Custom design for phones, tablets and desktops",
      "Content management so your team can update the site",
      "Payments, customer accounts and connections to your tools",
      "Search setup, speed and accessibility checks before launch",
    ],
    proof: [
      {
        href: "/work/story",
        title: "The Story House",
        body: "Authors find the right publishing service and request a quote.",
      },
      {
        href: "/work/bookforge",
        title: "BookForge",
        body: "Authors choose the services they need and send the agency a project brief.",
      },
      {
        href: "/work/edmund-katso",
        title: "Edmund Spencer Katso",
        body: "Readers browse the catalogue and choose between an ebook and a paperback.",
      },
      {
        href: "/work/pj-ray",
        title: "P.J. Ray",
        body: "Readers discover the memoir and follow a direct link to order it.",
      },
    ],
    questions: [
      {
        question: "Can you improve an existing website?",
        answer:
          "Yes. We can keep the parts that work and improve the design, speed or features that need attention.",
      },
      {
        question: "Will I be able to update the site?",
        answer:
          "Yes. We can set up a content editor so your team can update pages, images and service details.",
      },
    ],
  },
  {
    slug: "web-applications",
    title: "Web applications",
    benefit:
      "Turn a product idea or a repetitive business workflow into software people can actually use.",
    heading: "Custom web applications built around your business.",
    description:
      "DelighTech builds web applications around real workflows: dashboards, accounts, connected data and scoped integrations, from product decisions to launch.",
    scope: [
      "Workflow definition and responsive product interfaces",
      "Application screens, data models and authenticated access where needed",
      "Dashboards, operational features and agreed integrations",
      "Reviewable implementation milestones and release checks",
    ],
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
          "Yes. We can start with one complete task your customers need to finish, test it with them and build from there.",
      },
      {
        question: "Can you connect our existing tools?",
        answer:
          "Tell us which tools you use and what needs to move between them. We'll check how they connect and explain the options and costs.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    benefit:
      "Make your product’s key tasks convenient to complete on a phone, wherever your users are.",
    heading: "Mobile app development for everyday workflows.",
    description:
      "Mobile app development from DelighTech: mobile-first workflows, connected interfaces and Android delivery where appropriate, with platform requirements scoped up front.",
    scope: [
      "Mobile-first screen design and key user journeys",
      "Connected application workflows and agreed data access",
      "Android app delivery where suitable for the product",
      "Platform-specific testing, release preparation and handover as agreed",
    ],
    proof: [
      {
        href: "/work/cashflow",
        title: "Cashflow: web-to-Android adaptation",
        body: "See how a shop owner records a sale and checks the balance on an Android phone.",
      },
    ],
    questions: [
      {
        question: "Do we need an app or a mobile-friendly website?",
        answer:
          "A mobile website works well when people visit occasionally. An app makes sense for frequent tasks or features like offline access and push notifications.",
      },
      {
        question: "Will you publish the app for us?",
        answer:
          "We can prepare the store listing, test the release and help submit the app through your developer account.",
      },
    ],
  },
  {
    slug: "ongoing-improvements",
    title: "Ongoing improvements",
    benefit:
      "Keep a useful product moving forward without starting again from scratch.",
    heading: "Website and app improvements, without starting over.",
    description:
      "Website and app improvements from DelighTech: scoped interface fixes, performance investigation, feature work and regression checks without an unnecessary rebuild.",
    scope: [
      "Review of agreed screens, workflows and implementation areas",
      "Prioritised fixes or refinements with explicit acceptance criteria",
      "Scoped performance investigations and feature additions",
      "Regression checks and a clear summary of the work delivered",
    ],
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
          "We start by reviewing what works and fixing the parts that slow people down. If a rebuild makes sense, we'll explain why.",
      },
      {
        question: "Is ongoing support included?",
        answer:
          "We offer ongoing support. You can choose a one-time improvement or regular updates and maintenance.",
      },
    ],
  },
  {
    slug: "saas-products",
    title: "SaaS product development",
    heading: "From a product idea to a subscription people can use.",
    description:
      "Design and build a SaaS product with DelighTech. Scope the MVP, prototype onboarding, set up workspaces and connect recurring billing.",
    benefit:
      "Give your first customers a clear way to sign up, do useful work and choose a plan.",
    scope: [
      "Product discovery and interactive prototype",
      "Account setup, team roles and workspace permissions",
      "Trial, subscription and payment provider integration",
      "Admin tools, onboarding and deployment",
    ],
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
    title: "AI workflow automation",
    heading: "Put repeat tasks on autopilot, with your team in control.",
    description:
      "Connect AI to your business tools for intake, support, document processing and follow-ups. Design a workflow with human approvals and clear handoffs.",
    benefit:
      "Start with a task your team repeats every day. We map it, connect the tools and test what happens when the input is incomplete.",
    scope: [
      "Workflow mapping and feasibility review",
      "API and webhook integrations",
      "Classification, extraction, summaries and drafting",
      "Approval steps, error reporting and handover",
    ],
    proof: [
      {
        href: "/work/portlix",
        title: "Where a follow-up starts",
        body: "See how Portlix keeps a client's projects and follow-up reminders together.",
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
    title: "UGC video creation",
    heading: "Let people see how your product fits their day.",
    description:
      "Plan and produce UGC-style product demonstrations and short-form video ads for TikTok, Instagram Reels and YouTube Shorts with DelighTech.",
    benefit:
      "Give viewers a reason to stop scrolling, show one useful feature in context and invite them to try it.",
    scope: [
      "Creative direction, script and shot list",
      "Product close-ups, creator-led footage or screen recordings",
      "Vertical edits, captions and audio treatment",
      "Alternate hooks and calls to action for testing",
    ],
    proof: [
      {
        href: "/work/cashflow",
        title: "Cashflow in action",
        body: "Follow a shop owner from a sale to a daily report, then try the same steps in the interactive cashbook.",
      },
      {
        href: "/films/vellune",
        title: "Vellune Dew Veil",
        body: "See how close-ups of texture and application tell a skincare story in 40 seconds.",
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
