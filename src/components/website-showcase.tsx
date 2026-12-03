import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./website-showcase.module.css";

const websites = [
  {
    id: "edmund-katso",
    name: "Edmund Spencer Katso",
    title: "A home for the author. A route to the books.",
    category: "AUTHOR WEBSITE · BOOK COLLECTION",
    url: "https://www.edmundspencerkatso.com/",
    domain: "edmundspencerkatso.com",
    description: "An editorial author website bringing history, memoir and fiction into one considered collection. Readers can discover the author, explore individual books and find their preferred edition.",
    features: ["Author story & book catalogue", "Direct ebook ordering", "Amazon paperback links"],
    journey: "Discover the author → explore a book → choose an edition",
    theme: "archive",
  },
  {
    id: "pj-ray",
    name: "P.J. Ray",
    title: "One personal story. A clear invitation to read.",
    category: "AUTHOR WEBSITE · MEMOIR LAUNCH",
    url: "https://comonline.vercel.app/",
    domain: "P.J. Ray / Living with Bipolar",
    description: "A focused website for Living with Bipolar, balancing the author’s story with the book itself. Clear reading paths introduce the memoir and take interested readers to the paperback on Amazon.",
    features: ["Author & memoir presentation", "Book discovery pages", "Amazon ordering links"],
    journey: "Meet the author → discover the memoir → continue to Amazon",
    theme: "memoir",
  },
] as const;

export function WebsiteShowcase() {
  return (
    <section id="websites" className={styles.section} aria-labelledby="websites-title">
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>WEBSITE DESIGN & DEVELOPMENT</span>
          <h3 id="websites-title">Not just applications.<br /><em>Websites with a purpose.</em></h3>
        </div>
        <p>From an author’s first impression to a reader’s next book. Two completed websites built by DelighTech, shown on desktop and mobile.</p>
      </div>
      <div className={styles.grid}>
        {websites.map((site) => (
          <article key={site.id} id={`website-${site.id}`} className={styles.card} data-website-project={site.id}>
            <a className={`${styles.visual} ${styles[site.theme]}`} href={site.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${site.name} website — opens in a new tab`}>
              <div className={styles.browser}>
                <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{site.domain}</span><ArrowUpRight size={12} aria-hidden="true" /></div>
                <Image src={`/media/websites/${site.id}-desktop.webp`} alt={`${site.name} author website on desktop`} width={1200} height={833} sizes="(max-width: 760px) 85vw, 43vw" quality={75} loading="lazy" />
              </div>
              <div className={styles.phone}>
                <Image src={`/media/websites/${site.id}-mobile.webp`} alt={`${site.name} author website on mobile`} width={390} height={844} sizes="(max-width: 760px) 24vw, 12vw" quality={75} loading="lazy" />
              </div>
              <span className={styles.previewLabel}>ACTUAL WEBSITE CAPTURES <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
            <div className={styles.content}>
              <span className={styles.eyebrow}>{site.category}</span>
              <h4>{site.name}</h4>
              <p className={styles.title}>{site.title}</p>
              <p className={styles.description}>{site.description}</p>
              <ul className={styles.features} aria-label={`${site.name} website features`}>{site.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <p className={styles.journey}>{site.journey}</p>
              <a className={styles.visit} href={site.url} target="_blank" rel="noopener noreferrer">Visit website <span className={styles.srOnly}>— {site.name} (opens in a new tab)</span><ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.nextStep}>
        <p><strong>Your website should make the next step clear.</strong> We build websites for authors, businesses and the people they want to reach.</p>
        <Link href="/services/business-websites">Explore website development <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/solutions/author-websites">Website design for authors <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <p className={styles.note}>Screenshots show the sites as reviewed; live content may change. Ordering links demonstrate the reader journey, not verified sales results. Amazon handles orders placed on Amazon.</p>
    </section>
  );
}
