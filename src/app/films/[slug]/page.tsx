import Link from "next/link";
import { notFound } from "next/navigation";
import { films, filmRelease } from "@/lib/films";
import { pageMetadata } from "@/lib/seo-metadata";
import { siteUrl } from "@/lib/site-config";
import { BreadcrumbData, StructuredData } from "@/components/structured-data";
import styles from "./watch.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => films.map(({ slug }) => ({ slug }));

async function getFilm({ params }: PageProps<"/films/[slug]">) {
  const { slug } = await params;
  return films.find(f => f.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/films/[slug]">) {
  const film = await getFilm(props);
  return pageMetadata({ path: "/films/" + film.slug, title: film.heading + " | DelighTech", description: film.description });
}

export default async function Watch(props: PageProps<"/films/[slug]">) {
  const film = await getFilm(props);
  const path = "/films/" + film.slug;
  const poster = "/media/" + film.slug + "-film.webp";
  const source = "/media/" + film.slug + "-product.mp4";
  const url = new URL(path, siteUrl).href;
  return (
    <main className={"agency wrap block " + styles.watch}>
      <BreadcrumbData name={film.heading} path={path} />
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "VideoObject", "@id": url + "#film",
        name: film.heading, description: film.description, mainEntityOfPage: url,
        thumbnailUrl: new URL(poster, siteUrl).href, contentUrl: new URL(source, siteUrl).href,
        duration: "PT" + film.seconds + "S", uploadDate: filmRelease,
        publisher: { "@id": new URL("/#organization", siteUrl).href },
      }} />
      <Link className="textlink" href="/work">← Our work</Link>
      <h1>{film.heading}</h1>
      <video controls playsInline preload="none" poster={poster} src={source} aria-label={film.heading}>
        <track kind="captions" srcLang="en" label="English" src={"/media/" + film.slug + "-en.vtt"} />
      </video>
      <p>{film.description}</p>
      <div className={styles.links}>
        <Link className="pill dark" href={film.href}>{film.action} ↗</Link>
        <Link className="textlink" href="/start">Plan a product film ↗</Link>
      </div>
    </main>
  );
}
