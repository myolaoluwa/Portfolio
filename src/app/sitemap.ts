import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/site-config";
import { getPublicSeoPages } from "@/lib/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  return getPublicSeoPages().map(({ path, lastModified }) => ({ url: new URL(path, siteUrl).href, ...(lastModified ? { lastModified } : {}) }));
}
