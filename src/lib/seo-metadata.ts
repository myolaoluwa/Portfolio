import type { Metadata } from "next";
import { siteUrl } from "./site-config";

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
  const images = [{ url: new URL("/opengraph-image", siteUrl).href, width: 1200, height: 630, alt: "DelighTech — website, web application and mobile app development" }];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "DelighTech", images, ...(article ? { type: "article", ...article } : { type: "website" }) },
    twitter: { card: "summary_large_image", title, description, images: images.map(image => image.url) },
  };
}
