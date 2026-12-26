import { pageMetadata } from "./seo-metadata";
export type Project = {
  slug: string;
  name: string;
  category: "Apps" | "Agency websites" | "Author websites";
  type: string;
  title: string;
  problem: string;
  decision: string;
  benefit: string;
  image?: string;
  url?: string;
  steps: [string, string][];
};
export const projects: Project[] = [
  {
    slug: "portlix",
    name: "Portlix",
    category: "Apps",
    type: "Freelance CRM · Android in closed testing",
    title: "Pick up where a client left off.",
    problem:
      "A past client gets in touch. The original brief is in one inbox, the deadline in a calendar and the last promise in a chat.",
    decision:
      "We put the relationship at the centre of the workspace. A client’s details, past projects and reminders stay connected, even between jobs.",
    benefit:
      "Freelancers can check what they agreed and follow up without searching through old messages.",
    url: "https://portlix.site",
    steps: [
      [
        "Check the day",
        "See which follow-ups need attention before opening your inbox.",
      ],
      [
        "Find a client",
        "Search by name and check the relationship before reaching out.",
      ],
      [
        "Look up the work",
        "Review past projects and completion dates to put the next request in context.",
      ],
      [
        "Close the loop",
        "Check the promised task, send the update and mark the reminder complete.",
      ],
    ],
  },
  {
    slug: "story",
    name: "The Story House",
    category: "Agency websites",
    type: "Client website · Book services agency",
    image: "story",
    title: "Find the right help for a manuscript.",
    problem:
      "An author with a rough draft may not know whether to ask for editing, design or publishing support.",
    decision:
      "We designed the agency website around the stage of the book. An illustrated story draws readers in, then a guided route leads from services to work samples and a quotation.",
    benefit:
      "Authors can explain what they need in their own terms and give the agency a clearer starting point.",
    steps: [
      ["Choose a stage", "Start with the state of the manuscript."],
      ["Review the work", "Use examples to understand the available services."],
      ["Request a quote", "Share the relevant book details with the agency."],
    ],
  },
  {
    slug: "cashflow",
    name: "Cashflow",
    category: "Apps",
    type: "Web & Android bookkeeping · DelighTech product",
    title: "See what’s left after a busy day.",
    problem:
      "When a shop records sales and expenses in different places, the owner has to reconstruct the day before making the next purchase.",
    decision:
      "We built separate cashbooks with permission-aware entries. A compact transaction flow on Android mirrors the web workflow so the team can record money where it changes hands.",
    benefit:
      "Owners can check a running balance and trace each change to a sale or expense.",
    url: "https://www.cashflowapp.biz",
    steps: [
      [
        "Open the shop book",
        "Start with the opening balance of $420. Each book keeps its own record.",
      ],
      [
        "Record a sale",
        "A customer pays $85. Add the income to see the new balance.",
      ],
      [
        "Pay a supplier",
        "Record $32 for supplies. Check what remains against the transaction history.",
      ],
    ],
  },
  {
    slug: "bookforge",
    name: "BookForge",
    category: "Agency websites",
    type: "Client website · Publishing agency",
    image: "bookforge",
    title: "Turn publishing choices into a clear brief.",
    problem:
      "For first-time authors, picking a format, platform and production service can feel like three separate research projects.",
    decision:
      "We designed a publishing website that pairs the studio’s craft with a guided enquiry. Authors can check their choices and go back to change an answer before sharing it.",
    benefit:
      "The author leaves with a brief they can keep, and the agency has the context to discuss the right production path.",
    steps: [
      ["Explore the craft", "Compare examples of book production and design."],
      [
        "Define the edition",
        "Choose formats, publishing platforms and the current manuscript stage.",
      ],
      [
        "Review the brief",
        "Check the answers and download a copy for the next conversation.",
      ],
    ],
  },
  {
    slug: "oracle",
    name: "Oracle",
    category: "Apps",
    type: "Market research · Collaboration",
    title: "Trace a market alert back to its source.",
    problem:
      "A researcher sees unusual activity on a blockchain. A percentage alone doesn’t explain which tokens or wallets were involved, or why the change triggered an alert.",
    decision:
      "We collaborated on a radar feed that connects an alert to the observations behind it. Researchers can investigate related tokens and wallets, then follow the activity they want to revisit. The example above demonstrates the first part of that investigation with sample data.",
    benefit:
      "Researchers can separate an unusual observation from a conclusion and decide what deserves a closer look.",
    url: "https://github.com/myolaoluwa/Oracle",
    steps: [
      [
        "Scan the radar",
        "Review the incoming changes across the sample markets.",
      ],
      [
        "Filter for volume",
        "Isolate unusual trading volume so unrelated alerts leave the feed.",
      ],
      [
        "Inspect the evidence",
        "Check the time and compare the observation with the previous hour. This is sample data, not a recommendation.",
      ],
    ],
  },
  {
    slug: "edmund-katso",
    name: "Edmund Spencer Katso",
    category: "Author websites",
    type: "Book catalogue",
    image: "websites/edmund-katso-desktop",
    url: "https://www.edmundspencerkatso.com/",
    title: "Browse by title and choose an ebook or paperback.",
    problem:
      "Readers approaching a collection of history, memoir and fiction need a way to find the book and edition that suit them.",
    decision:
      "We brought the author’s background, catalogue and edition links together in a responsive site.",
    benefit:
      "Readers can move from discovering a title to the right ordering option.",
    steps: [
      ["Meet the author", "Learn the background to the collection."],
      ["Choose a book", "Browse the titles and open a book page."],
      [
        "Pick an edition",
        "Order an ebook directly or follow the paperback link to Amazon.",
      ],
    ],
  },
  {
    slug: "pj-ray",
    name: "P.J. Ray",
    category: "Author websites",
    type: "Memoir launch",
    image: "websites/pj-ray-desktop",
    url: "https://comonline.vercel.app/",
    title: "Meet the author and find the memoir on Amazon.",
    problem:
      "A memoir website has to introduce a sensitive personal story while making the book easy to find.",
    decision:
      "We gave Living with Bipolar a focused reading path from the author’s story to the paperback, with space for context before the purchase link.",
    benefit:
      "Readers can understand the story and decide whether the book is for them.",
    steps: [
      ["Meet P.J. Ray", "Read the author’s introduction."],
      ["Explore the memoir", "Discover Living with Bipolar."],
      ["Find the paperback", "Follow the link to the book on Amazon."],
    ],
  },
];
export const categories = ["All", "Apps", "Agency websites", "Author websites"];
export const storeUrl =
  "https://play.google.com/store/apps/details?id=biz.cashflowapp.mobile";

export function projectMetadata(p: Project) {
  return pageMetadata({
    path: "/work/" + p.slug,
    title: p.name + " | " + p.type + " | DelighTech",
    description: p.benefit,
  });
}
