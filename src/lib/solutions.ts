export type Solution = {
  slug: string; name: string; title: string; description: string; heading: string;
  closingTitle: string; closingBody: string; cta: string;
  publication: "draft" | "approved"; reviewed: boolean;
  audience: string; introduction: string; intent: string;
  sections: { heading: string; body: string }[];
  proof: { title: string; href: string; body: string; image: string; alt: string }[];
  questions: { question: string; answer: string }[];
  related: { title: string; href: string }[];
};

export const solutions: Solution[] = [{
  slug: "author-websites",
  name: "Author websites",
  cta: "Discuss your author website",
  closingTitle: "Let’s give your books a considered home.",
  closingBody: "Tell us about your books, the readers you want to reach and where they should go next. We’ll discuss the right website scope with you.",
  title: "Author Website Design & Development — DelighTech",
  description: "Author websites with clear book pages, ebook-ordering journeys and Amazon paperback links. Explore two real websites built by DelighTech and discuss your own.",
  heading: "Author websites that bring your story and books together.",
  publication: "approved", reviewed: true, intent: "commission-author-website",
  audience: "Authors with a first book, a growing catalogue or an existing website that no longer reflects their work.",
  introduction: "Give readers a home for your work beyond a marketplace listing. DelighTech designs and builds responsive author websites that introduce you, help readers explore your books and make the next step to ordering clear.",
  sections: [
    { heading: "A book catalogue readers can navigate", body: "Plan the site around your actual books: covers, descriptions, available editions and a clear route to each title. A single memoir may need a focused presentation; a collection needs a structure that makes different books easy to discover. We shape the navigation around the work rather than making every author fit the same template." },
    { heading: "Direct ebook ordering or retailer links?", body: "These are different journeys. A retailer link takes readers to Amazon or another seller to finish their order. Direct ordering keeps more of the journey on your website and needs a defined payment, delivery and support arrangement. We agree which approach fits your books before including checkout or ebook fulfilment in the scope. An ordering button alone is not proof that every payment or delivery step has been tested." },
    { heading: "Your author identity, not just a book cover", body: "An author introduction, a considered visual hierarchy and space for your writing help connect the books to the person behind them. Bring your approved biography, portraits and cover artwork. We can plan room for future titles, contact details and other content without publishing empty sections or invented reader reviews." },
    { heading: "A useful experience on a reader’s phone", body: "Readers may follow a link from a social post or a book recommendation. Book information and ordering links should remain readable and easy to use on that small screen. Responsive layouts, image delivery, page metadata and agreed browser checks belong in the build—not a desktop-only presentation scaled down at the end." },
    { heading: "Plan launch and updates before the handover", body: "We agree who provides book details, controls the domain and hosting, updates retailer links and manages any connected service. Editing tools, newsletters, analytics, payment providers and ongoing maintenance are separate scope decisions. A well-prepared website helps readers understand your offer; it does not guarantee book sales or search rankings." },
  ],
  proof: [
    { title: "Edmund Spencer Katso", href: "/work/edmund-katso", body: "A completed author website with a book collection, individual book discovery, direct ebook-ordering paths and paperback links to Amazon. The portfolio shows actual desktop and mobile captures; no sales figures are claimed.", image: "/media/websites/edmund-katso-desktop.webp", alt: "Edmund Spencer Katso author website showing the author and book collection" },
    { title: "P.J. Ray — Living with Bipolar", href: "/work/pj-ray", body: "A focused author and memoir website with an introduction to the story, book discovery and Amazon ordering links. This demonstrates a retailer-led reader journey, not a verified direct ebook checkout.", image: "/media/websites/pj-ray-desktop.webp", alt: "P.J. Ray author website introducing the memoir Living with Bipolar" },
  ],
  questions: [
    { question: "Can readers buy paperback books through Amazon?", answer: "Yes. We can connect the appropriate book and edition to its Amazon listing. Amazon handles those purchases under its own terms; a link from your website does not replace the listing or control retailer availability." },
    { question: "Can I sell ebooks directly?", answer: "Direct ebook ordering can be scoped. We first clarify payment processing, file delivery, licences, customer support and any relevant platform restrictions. The exact implementation and responsibilities should be agreed before launch." },
    { question: "What should I prepare?", answer: "Your approved biography, book covers and descriptions, edition details, ordering URLs, portraits you can use, and the main action you want readers to take. Include your current website if this is an improvement project." },
    { question: "Can the website grow when I publish another book?", answer: "We can plan the content structure for additional titles. Discuss who will update it and whether a CMS belongs in your scope. An ongoing publishing or maintenance service is not assumed." },
  ],
  related: [{ title: "Business website design and development", href: "/services/business-websites" }, { title: "Improving an existing website", href: "/services/ongoing-improvements" }, { title: "Prepare for a discovery call", href: "/insights/prepare-for-software-discovery-call" }],
}, {
  slug: "publishing-agency-websites",
  name: "Publishing agency websites",
  title: "Publishing Agency Website Design — DelighTech",
  description: "Guide authors from a first draft to a clear quote request. See how The Story House and BookForge present publishing services, samples and next steps.",
  heading: "Help authors choose the right publishing service.",
  audience: "Publishing studios, editors and book production teams who spend time untangling incomplete quote requests.",
  introduction: "An author arrives with a manuscript and a deadline. They may have no idea whether to ask for a developmental edit or a proofread. We design your website around the questions your team asks on that first exchange.",
  publication: "approved",
  reviewed: true,
  intent: "commission-publishing-agency-websites",
  sections: [
    {
      heading: "Start with the manuscript",
      body: "Offer a few recognisable starting points. A writer with a rough draft can explore editorial support. Someone with a final text can see cover design, typesetting and distribution options. Give returning clients a direct path to a specific service."
    },
    {
      heading: "Put the sample beside the decision",
      body: "A finished cover tells an author little about interior layout. Pair each service with an approved example, a short explanation of what your team contributed and a link to request that service. Show a spread at a readable size on a phone."
    },
    {
      heading: "Ask only what changes the estimate",
      body: "For editing, ask about word count and manuscript stage. For production, ask which formats are needed. Let authors revise answers before submitting. If your team needs a confidential file, agree on access and retention before adding an upload."
    }
  ],
  proof: [
    {
      title: "The Story House",
      href: "/work/story",
      body: "Follow the route from manuscript stage to service examples and a quotation.",
      image: "/media/story.webp",
      alt: "Illustrated landing page for The Story House"
    },
    {
      title: "BookForge",
      href: "/work/bookforge",
      body: "Explore a guided enquiry where authors can revise their publishing choices.",
      image: "/media/bookforge.webp",
      alt: "BookForge publishing services website"
    }
  ],
  questions: [
    {
      question: "Do we need to list prices?",
      answer: "You can show fixed packages where the scope is predictable. For variable work, explain the details you need to prepare a quote and what the author will receive."
    },
    {
      question: "Can we keep our existing catalogue?",
      answer: "Yes. We can inventory your titles, identify pages that already attract readers and map changed URLs to the relevant new pages."
    }
  ],
  closingTitle: "Bring a typical author enquiry.",
  closingBody: "Share the services you offer and the details you usually have to chase. We can plan the shortest route to a useful brief.",
  cta: "Plan my agency website",
  related: [
    {
      href: "/services/business-websites",
      title: "Business websites"
    },
    {
      href: "/solutions/author-websites",
      title: "Author websites"
    }
  ]
}, {
  slug: "bookkeeping-app-development",
  name: "Bookkeeping apps",
  title: "Custom Bookkeeping App Development — DelighTech",
  description: "Plan a cashbook app for web and Android. Try a sale and an expense in Cashflow, then explore how permissions, corrections and daily reconciliation can work.",
  heading: "Give every balance a transaction trail.",
  audience: "Retail teams, operators and founders planning a cashbook for several users, shops or business units.",
  introduction: "If a till closes short, a total alone cannot tell you why. We design bookkeeping apps around the people who enter transactions and the person responsible for checking them.",
  publication: "approved",
  reviewed: true,
  intent: "commission-bookkeeping-app-development",
  sections: [
    {
      heading: "Test the arithmetic with a real shift",
      body: "Start with 420 in the drawer. Add an 85 sale and record 32 for supplies. The expected balance is 473. In the Cashflow demo below, try both entries and trace the total back to its source. For your app, we repeat the exercise with a typical day from your business."
    },
    {
      heading: "Decide who can correct an entry",
      body: "A cashier may need to record a sale without seeing another branch. A supervisor may need to correct a mistake after closing. Define which records each role can see and whether a correction should keep a reason, a timestamp and the original amount."
    },
    {
      heading: "Plan for the awkward cases",
      body: "What happens if a phone loses signal after a payment? Walk through a retry, a refund and a transfer between cashbooks before choosing sync rules. A transfer should move the balance without inflating sales."
    }
  ],
  proof: [
    {
      title: "Cashflow",
      href: "/work/cashflow",
      body: "Try the interactive cashbook from our own web and Android product.",
      image: "/media/cash-current-dashboard.webp",
      alt: "Cashflow dashboard with cashbook balances and activity"
    }
  ],
  questions: [
    {
      question: "Do we need both web and mobile?",
      answer: "A phone can be enough for a sole trader. A separate web view becomes useful when someone reviews entries across locations or prepares exports at a desk."
    },
    {
      question: "Can it replace our accounting system?",
      answer: "A cashbook tracks money in and out. Confirm your reporting and tax requirements with your accountant. We can then scope exports or integration with the accounting tools you retain."
    }
  ],
  closingTitle: "Walk us through a day at the till.",
  closingBody: "Describe one transaction and who checks it. Use sample figures and leave out customer or bank details.",
  cta: "Plan my cashbook app",
  related: [
    {
      href: "/services/mobile-apps",
      title: "Mobile app development"
    },
    {
      href: "/insights/how-to-scope-a-web-application",
      title: "How to scope a web application"
    }
  ]
}, {
  slug: "custom-crm-development",
  name: "Custom CRM development",
  title: "Custom CRM Development for Service Teams — DelighTech",
  description: "Design a CRM around client enquiries, projects and follow-ups. Explore Portlix and learn how to plan handovers, reminders and a migration from spreadsheets.",
  heading: "Keep the next promise to each client in view.",
  audience: "Studios, consultants and service teams juggling repeat clients across inboxes, calendars and spreadsheets.",
  introduction: "A client returns after six months. The person taking the call needs to see the last agreement, the work delivered and the next action. We design custom CRM software around that conversation.",
  publication: "approved",
  reviewed: true,
  intent: "commission-custom-crm-development",
  sections: [
    {
      heading: "Separate the client from the project",
      body: "One client may commission a website, then return for a launch video. Keep contact details on one record and give each job its own brief, status and dates. A handover should begin with a client search, even when someone forgets the project name."
    },
    {
      heading: "Make follow-ups actionable",
      body: "A reminder to follow up is easy to ignore. A task to send the revised proposal on Thursday has an owner, a due date and an outcome. Decide what moves a task out of the queue and who takes over when a colleague is away."
    },
    {
      heading: "Rehearse the migration",
      body: "Start with a small anonymised spreadsheet. Agree how to match duplicate contacts, which notes belong to a project and how to handle missing dates. Compare record counts and inspect a few histories together before scheduling a full import."
    }
  ],
  proof: [
    {
      title: "Portlix",
      href: "/work/portlix",
      body: "Follow a freelancer from a client record to the next project reminder in our interactive example.",
      image: "/media/02-clients.webp",
      alt: "Portlix mobile client list"
    }
  ],
  questions: [
    {
      question: "When is a custom CRM worth building?",
      answer: "Start by checking whether your current tool can handle the process with a simpler setup. Custom development makes sense when recurring handovers, access rules or integrations still require manual work."
    },
    {
      question: "Can website enquiries enter the CRM?",
      answer: "Yes. We can map form fields to contacts, check for an existing record and agree who receives each new enquiry. Integration depends on the systems and permissions available."
    }
  ],
  closingTitle: "Where do client details get lost?",
  closingBody: "Tell us about one handover that is harder than it should be and the tools your team uses today.",
  cta: "Discuss my CRM",
  related: [
    {
      href: "/services/web-applications",
      title: "Web applications"
    },
    {
      href: "/insights/how-to-scope-a-web-application",
      title: "How to scope a web application"
    }
  ]
}];

export function solutionIssues(entry: Solution, entries: Solution[] = solutions): string[] {
  const issues: string[] = [];
  if (entry.publication !== "approved" || !entry.reviewed) issues.push("Editorial approval required");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug)) issues.push("Invalid slug");
  for (const key of ["name", "title", "description", "heading", "audience", "introduction", "intent", "closingTitle", "closingBody", "cta"] as const) {
    if (!entry[key].trim()) issues.push(`Missing ${key}`);
    if (["title", "description", "heading", "intent"].includes(key) && entries.some(other => other !== entry && other[key].trim().toLowerCase() === entry[key].trim().toLowerCase())) issues.push(`Duplicate ${key}`);
  }
  if (entries.some(other => other !== entry && other.slug === entry.slug)) issues.push("Duplicate slug");
  if (!entry.sections.length || entry.sections.some(s => !s.heading.trim() || !s.body.trim())) issues.push("Useful sections required");
  if (new Set(entry.sections.map(s => s.body.trim().toLowerCase())).size !== entry.sections.length) issues.push("Repeated section content");
  if (!entry.proof.length || entry.proof.some(p => !p.title.trim() || !p.body.trim() || !p.alt.trim() || !p.image.startsWith("/media/") || !/^\/(?!\/)/.test(p.href))) issues.push("Real, linked project evidence required");
  if (!entry.questions.length || entry.questions.some(q => !q.question.trim() || !q.answer.trim())) issues.push("Buyer questions required");
  if (!entry.related.length || entry.related.some(p => !p.title.trim() || !/^\/(?!\/)/.test(p.href))) issues.push("Relevant internal links required");
  return issues;
}

export function getPublishedSolutions(entries: Solution[] = solutions) {
  return entries.filter(entry => solutionIssues(entry, entries).length === 0);
}
