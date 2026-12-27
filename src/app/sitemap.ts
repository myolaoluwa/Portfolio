import type { MetadataRoute } from "next";
import { indexingEnabled, siteUrl } from "@/lib/site-config";
import { getPublicSeoPages } from "@/lib/seo-pages";
import { films, filmRelease } from "@/lib/films";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  return getPublicSeoPages().map(({ path, lastModified }) => {
    const film = films.find(f => path === "/films/" + f.slug);
    return {
      url: new URL(path, siteUrl).href,
      ...(lastModified ? { lastModified } : {}),
      ...(film ? { videos: [{
        title: film.heading, description: film.description,
        thumbnail_loc: new URL("/media/" + film.slug + "-film.webp", siteUrl).href,
        content_loc: new URL("/media/" + film.slug + "-product.mp4", siteUrl).href,
        duration: film.seconds, publication_date: filmRelease,
      }] } : {}),
    };
  });
}
