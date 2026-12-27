import type { Metadata } from "next";
import { siteUrl } from "./site-config";
import { cards } from "./share-cards";

// Shared defaults prevent Next's shallow metadata merging from dropping images
// or leaking the homepage's Twitter description into a child page.
export function pageMetadata({ title, description, path, article }: {
  title: string; description: string; path: string;
  article?: { publishedTime: string; modifiedTime: string };
}): Metadata {
  if (!path.startsWith("/") || path.startsWith("//") || /[?#]/.test(path)) {
    throw new Error("Metadata requires a canonical internal path without parameters.");
  }
  const url = new URL(path, siteUrl).href;
  const [id, alt] = cards[path] ?? cards["/"];
  const image = new URL("/share/" + id + ".jpg", siteUrl).href;
  const images = [{ url: image, type: "image/jpeg", width: 1200, height: 630, alt }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "DelighTech", images, ...(article ? { type: "article", ...article } : { type: "website" }) },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}
