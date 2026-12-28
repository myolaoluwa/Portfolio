import { getPublishedSolutions } from "@/lib/solutions";
import { ProductFilms, ProductUGC } from "@/components/product-films";
import { catalogue } from "@/lib/catalogue";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServiceOffer } from "@/lib/services";
import { BreadcrumbData, StructuredData } from "./structured-data";
import { siteUrl } from "@/lib/site-config";
import { InsightsLinks } from "./insights-links";
import styles from "./service-page.module.css";
import { ServicePreview } from "./service-preview";

export function ServicePage({ service }: { service: ServiceOffer }) {
  const entry = catalogue[service.slug];
  const start = "/start?type=" + encodeURIComponent(entry.type);
  const scope = (
    <section id="service-scope" className={styles.scope} aria-labelledby="scope-title">
      <h2 id="scope-title">What we deliver</h2>
      <ul>
        {service.scope.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
  const showScopeInIntro = service.slug === "business-websites" || service.slug === "saas-products";
  return (
    <div className={styles.page}>
      <BreadcrumbData name={service.title} path={`/services/${service.slug}`} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: new URL(`/services/${service.slug}`, siteUrl).href,
          provider: { "@id": new URL("/#organization", siteUrl).href },
        }}
      />
      <a className={styles.skip} href="#service-main">
        Skip to service details
      </a>

      <main id="service-main" className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">DelighTech</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>
        <section
          className={styles.serviceIntro}
          aria-labelledby="service-title"
        >
          <div className={styles.hero}>
            <h1 id="service-title">{service.heading}</h1>
            <p>{service.benefit}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={start}>
                Discuss your project{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          {showScopeInIntro ? scope : service.slug === "ugc-video" ? (
            <ProductUGC compact />
          ) : (
            <ServicePreview kind={service.slug} />
          )}
        </section>
        {!showScopeInIntro && scope}
        {service.slug === "saas-products" && <ProductFilms />}
        <section className={styles.section} aria-labelledby="proof-title">
          <h2 id="proof-title">Related work</h2>
          <div className={styles.workList}>
            {service.proof.map((item) => (
              <article key={item.href}>
                <h3>
                  <Link href={item.href}>
                    {item.title} <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.section} aria-labelledby="questions-title" data-faq="">
          <h2 id="questions-title">Common questions</h2>
          {service.questions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
          <Link className={styles.inlineLink} href="/#engagement">
            Pricing, timelines and handover{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
        <details className={styles.resources}>
          <summary>Related services and guides</summary>
          <InsightsLinks relatedTo={`/services/${service.slug}`} />
          <nav className={styles.related} aria-label="Other services">
            {getPublishedSolutions()
              .filter(solution => solution.related.some(link => link.href === "/services/" + service.slug))
              .map(solution => (
                <Link key={solution.slug} href={"/solutions/" + solution.slug}>
                  {solution.name} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            <Link href="/#services">All services <ArrowRight size={16} aria-hidden="true" /></Link>
          </nav>
        </details>
      </main>
    </div>
  );
}
