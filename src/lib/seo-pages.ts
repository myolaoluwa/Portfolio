import { films } from "./films";
import { projects } from "./projects";
import { getPublishedInsights } from "./insights";
import { serviceOffers } from "./services";
import { getPublishedSolutions } from "./solutions";

// One registry for sitemap discovery and future approved submission tooling.
// Dates are included only when recorded against actual editorial changes.
export function getPublicSeoPages() {
  const articles = getPublishedInsights();
  return [
    { path: "/" },
    { path: "/work" },
    { path: "/about" },
    { path: "/start" },
    { path: "/privacy" },
    { path: "/insights/business-growth-checklist" },
    ...Object.values(projects).map(({ slug }) => ({ path: `/work/${slug}` })),
    ...films.map(({ slug }) => ({ path: "/films/" + slug })),
    ...serviceOffers.map(({ slug }) => ({ path: `/services/${slug}` })),
    ...getPublishedSolutions().map(({ slug }) => ({
      path: `/solutions/${slug}`,
    })),
    ...(articles.length
      ? [
          { path: "/insights" },
          ...articles.map((article) => ({
            path: `/insights/${article.slug}`,
            lastModified: article.updatedAt || article.publishedAt!,
          })),
        ]
      : []),
  ] as { path: string; lastModified?: string }[];
}
