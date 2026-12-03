import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightsShell } from "@/components/insights-shell";
import { BreadcrumbData, StructuredData } from "@/components/structured-data";
import { getPublishedSolutions } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo-metadata";
import { siteUrl } from "@/lib/site-config";
import styles from "@/components/service-page.module.css";

export const dynamicParams = false;
export function generateStaticParams() { return getPublishedSolutions().map(({ slug }) => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
async function getSolution({ params }: Props) {
  // Resolve async route params once; only approved, validated records are routable.
  const { slug } = await params;
  const solution = getPublishedSolutions().find(item => item.slug === slug);
  if (!solution) notFound();
  return solution;
}
export async function generateMetadata(props: Props) {
  const entry = await getSolution(props);
  return pageMetadata({ title: entry.title, description: entry.description, path: `/solutions/${entry.slug}` });
}
export default async function SolutionPage(props: Props) {
  const entry = await getSolution(props);
  const path = `/solutions/${entry.slug}`;
  return <InsightsShell>
    <BreadcrumbData name={entry.name} path={path} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": new URL(`${path}#service`, siteUrl).href, name: entry.name, description: entry.description, url: new URL(path, siteUrl).href, provider: { "@id": new URL("/#organization", siteUrl).href }, serviceType: entry.name }} />
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">DelighTech</Link><span aria-hidden="true">/</span><span aria-current="page">{entry.name}</span></nav>
    <section className={styles.hero}>
      <span className={styles.eyebrow}>{entry.name.toUpperCase()}</span><h1>{entry.heading}</h1><p>{entry.introduction}</p>
      <div className={styles.actions}><a className={styles.primary} href="https://calendly.com/hello-delightech/30min" target="_blank" rel="noopener noreferrer">{entry.cta} ↗</a><a href="#solution-examples">Explore the work ↓</a></div>
    </section>
    <section className={styles.split}><h2>Built around your goals.</h2><p>{entry.audience}</p></section>
    <section className={styles.section} id="solution-examples"><h2>Explore the work behind the offer.</h2><div className={styles.proof}>{entry.proof.map(item => <article key={item.href}>
      <Image src={item.image} alt={item.alt} width={1200} height={833} sizes="(max-width: 700px) 82vw, 42vw" loading="lazy" className={styles.proofImage} />
      <h3><Link href={item.href}>{item.title} ↗</Link></h3><p>{item.body}</p>
    </article>)}</div></section>
    {entry.sections.map(section => <section className={styles.split} key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
    <section className={styles.section}><h2>Questions before we begin.</h2>{entry.questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
    <section className={styles.close}><h2>{entry.closingTitle}</h2><p>{entry.closingBody}</p><div className={styles.actions}><a className={styles.primary} href="https://calendly.com/hello-delightech/30min" target="_blank" rel="noopener noreferrer">Book a discovery call ↗</a><a href="mailto:hello@delightech.net">Email DelighTech ↗</a></div></section>
    <nav className={styles.related} aria-label="Related services and guidance">{entry.related.map(item => <Link key={item.href} href={item.href}>{item.title} →</Link>)}</nav>
  </InsightsShell>;
}
