import Link from "next/link";
import { pageMetadata } from "@/lib/seo-metadata";
import { ArrowUpRight } from "lucide-react";
export const metadata = pageMetadata({
  path: "/about",
  title: "The studio — DelighTech",
  description:
    "Meet the independent design and engineering agency led by Olaoluwa Moshood.",
});
export default function About() {
  return (
    <main className="agency">
      <div className="studio founder">
        <div className="wrap block">
          <h1>Inside DelighTech</h1>
          <p>
            We’re an independent design and engineering agency led by Olaoluwa
            Moshood, CEO. Based in Lagos, Nigeria, we work with founders,
            creative agencies and established teams worldwide.
          </p>
          <a className="pill" href="https://github.com/myolaoluwa">
            Olaoluwa on GitHub <ArrowUpRight />
          </a>
          <a href="/DelighTech.pdf" className="textlink" download>
            Download our capabilities deck ↓
          </a>
        </div>
      </div>
      <section className="wrap split block">
        <h2>We build and run products, too.</h2>
        <div>
          <p>
            We built Cashflow for businesses that need to track money between
            customers. It’s available on the web and Google Play. Our other
            product, Portlix, connects client enquiries, projects and follow-ups.
            Its Android app is in closed testing on Google Play.
          </p>
          <Link href="/work/cashflow" className="textlink">
            Try the Cashflow example <ArrowUpRight />
          </Link>
          <Link href="/work/portlix" className="textlink">
            See how Portlix works <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section className="wrap split block ruled">
        <h2>Across time zones</h2>
        <div>
          <p>
            We agree on the people responsible for decisions, the review
            schedule and the handover before development. Written updates and
            working previews let your team give feedback on your own schedule.
          </p>
          <Link href="/#engagement" className="textlink">
            How we work <ArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
