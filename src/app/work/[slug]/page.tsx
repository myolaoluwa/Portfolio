import { ProductFilms } from "@/components/product-films";
import { Reader } from "@/components/case-explorer";
import { Courier } from "@/components/courier";
import { BreadcrumbData } from "@/components/structured-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, projectMetadata, storeUrl } from "@/lib/projects";
import { Tour, WebsitePreview, CashflowScreens } from "@/components/showroom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
async function getProject(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/work/[slug]">) {
  const p = await getProject(props);
  return projectMetadata(p);
}
export default async function Work(props: PageProps<"/work/[slug]">) {
  const p = await getProject(props),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main className="agency wrap block detail">
      <BreadcrumbData name={p.name} path={"/work/" + p.slug} />
      <div className="projectHome">
        <Courier project={p} />
        <Link className="textlink" href="/work">
          <ArrowLeft /> All work
        </Link>
      </div>
      <div className="row">
        <h1>{p.name}</h1>
        <div className="meta">{p.type}</div>
      </div>
      <div className="caseIntro">
        <div>
          <p className="lead">{p.title}</p>
          {p.slug === "portlix" && (
            <p>We built Portlix and use it to manage DelighTech enquiries. Its Android app is in closed testing on Google Play.</p>
          )}
          {p.slug === "cashflow" && (
            <a className="textlink" href={storeUrl}>Read user reviews on Google Play <ArrowUpRight /></a>
          )}
        </div>
        <Link className="pill dark" href={"/start?project=" + p.slug}>
          {p.image ? "Plan a similar website" : "Plan a similar app"}{" "}
          <ArrowUpRight />
        </Link>
      </div>
      <nav className="chapters" aria-label="Case study">
        <a href="#preview">
          01 {p.image || p.slug === "cashflow" ? "Preview" : "Try it"}
        </a>
        <a href="#challenge">02 Challenge</a>
        {(p.image || p.slug === "cashflow") && (
          <a href="#experience">03 Try it</a>
        )}
        <a href="#benefit">
          {p.image || p.slug === "cashflow" ? "04" : "03"} Benefit
        </a>
      </nav>
      <div id="preview">
        {p.slug === "cashflow" ? (
          <CashflowScreens />
        ) : p.image ? (
          <WebsitePreview p={p} />
        ) : (
          <Tour p={p} />
        )}
      </div>
      {p.slug === "cashflow" && <ProductFilms cashOnly />}
      <div className="split block" id="challenge">
        <h2>The challenge</h2>
        <div>
          <p>{p.problem}</p>
          <h3>Our approach</h3>
          <p>{p.decision}</p>
          {p.slug === "cashflow" && (
            <>
              <h3>Who can change the books?</h3>
              <p>
                Each cashbook has its own permissions. The server checks access,
                closed dates and duplicate submissions before accepting an
                entry. A team can share a workspace while limiting who can
                change a particular record.
              </p>
              <h3>From web to Android</h3>
              <p>
                We built Cashflow as our own product with Next.js, TypeScript,
                Prisma and PostgreSQL. Capacitor lets us share the transaction
                flow with Android while adapting navigation for one-handed use.
              </p>
            </>
          )}
        </div>
      </div>
      <div id="experience">
        {p.slug === "cashflow" && <Tour p={p} />}
        {p.image && <Reader p={p} />}
        {!p.image && p.slug !== "cashflow" && (
          <a className="textlink" href="#preview">
            Return to the interactive walkthrough <ArrowUpRight />
          </a>
        )}
      </div>
      {p.image && (
        <section className="journey">
          {p.steps.map(([step, desc]) => (
            <div key={step}>
              <h3>{step}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </section>
      )}
      <div className="split block ruled" id="benefit">
        <h2>Why it matters</h2>
        <div>
          <p>{p.benefit}</p>
          <div className="actions">
            {p.url && (
              <a className="pill dark" href={p.url}>
                {p.slug === "oracle" ? "View source" : "Visit " + p.name}
                <ArrowUpRight />
              </a>
            )}
            {p.slug === "cashflow" && (
              <a className="textlink" href={storeUrl}>
                Get it on Google Play <ArrowUpRight />
              </a>
            )}
            <Link
              className="textlink"
              href={
                "/services/" +
                (p.image
                  ? "business-websites"
                  : p.slug === "cashflow"
                    ? "mobile-apps"
                    : "web-applications")
              }
            >
              Explore this service <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
      <div className="row">
        <Link href={"/start?project=" + p.slug} className="pill dark">
          Use {p.name} as a reference <ArrowUpRight />
        </Link>
        <Link href={"/work/" + next.slug} className="textlink">
          Next project · {next.name} <ArrowUpRight />
        </Link>
      </div>
    </main>
  );
}
