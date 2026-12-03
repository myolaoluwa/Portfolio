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
    { title: "Edmund Spencer Katso", href: "/#website-edmund-katso", body: "A completed author website with a book collection, individual book discovery, direct ebook-ordering paths and paperback links to Amazon. The portfolio shows actual desktop and mobile captures; no sales figures are claimed.", image: "/media/websites/edmund-katso-desktop.webp", alt: "Edmund Spencer Katso author website showing the author and book collection" },
    { title: "P.J. Ray — Living with Bipolar", href: "/#website-pj-ray", body: "A focused author and memoir website with an introduction to the story, book discovery and Amazon ordering links. This demonstrates a retailer-led reader journey, not a verified direct ebook checkout.", image: "/media/websites/pj-ray-desktop.webp", alt: "P.J. Ray author website introducing the memoir Living with Bipolar" },
  ],
  questions: [
    { question: "Can readers buy paperback books through Amazon?", answer: "Yes. We can connect the appropriate book and edition to its Amazon listing. Amazon handles those purchases under its own terms; a link from your website does not replace the listing or control retailer availability." },
    { question: "Can I sell ebooks directly?", answer: "Direct ebook ordering can be scoped. We first clarify payment processing, file delivery, licences, customer support and any relevant platform restrictions. The exact implementation and responsibilities should be agreed before launch." },
    { question: "What should I prepare?", answer: "Your approved biography, book covers and descriptions, edition details, ordering URLs, portraits you can use, and the main action you want readers to take. Include your current website if this is an improvement project." },
    { question: "Can the website grow when I publish another book?", answer: "We can plan the content structure for additional titles. Discuss who will update it and whether a CMS belongs in your scope. An ongoing publishing or maintenance service is not assumed." },
  ],
  related: [{ title: "Business website design and development", href: "/services/business-websites" }, { title: "Improving an existing website", href: "/services/ongoing-improvements" }, { title: "Prepare for a discovery call", href: "/insights/prepare-for-software-discovery-call" }],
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
