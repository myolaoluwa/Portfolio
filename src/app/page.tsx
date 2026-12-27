import { ProductFilms, ProductUGC } from "@/components/product-films";
import { Labs } from "@/components/labs";
import { Spotlights } from "@/components/spotlights";
import { QuickEnquiry } from "@/components/enquiry";
import { projects, storeUrl } from "@/lib/projects";
import { Hero, Gallery, Visual, Pine } from "@/components/showroom";
import { catalogue, offerKeys } from "@/lib/catalogue";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  return (
    <main className="agency">
      <Hero />
      <section className="wrap block" id="work">
        <div className="workHeading">
          <h2>Selected work</h2>
          <div id="pip-work" />
        </div>
        <Gallery />
        <ProductUGC featured />
        {projects.slice(3).map((p, i) => (
          <Link key={p.slug} className="indexLink" href={"/work/" + p.slug}>
            <small>0{i + 5}</small>
            <strong>{p.name}</strong>
            <span className="projectSummary">
              <span>{p.type}</span>
              <b>{p.title}</b>
            </span>
            <div aria-hidden="true" className={"peek art " + p.slug}>
              <Visual p={p} />
            </div>
            <ArrowUpRight />
          </Link>
        ))}
        <div><a className="textlink" href="#spotlight">Try 8 more projects <ArrowUpRight /></a></div>
      </section>
      <section className="grove" aria-labelledby="grove-title">
        <Pine />
        <div className="wrap">
          <h2 id="grove-title">
            Still shaping
            <br />
            <em>your idea?</em>
          </h2>
          <p>
            Tell us one thing you wish your customers could do more easily.
            We’ll help you work out what to build first.
          </p>
          <Link className="pill" href="/start">
            Share my idea <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section id="services" className="wrap block ruled">
        <div className="row">
          <h2>What we do</h2>
          <Link className="textlink" href="/start">
            Tell us about your project <ArrowUpRight />
          </Link>
        </div>
        <div className="offerList">
          {offerKeys.map((key, index) => (
            <Link key={key} className="offer" href={"/services/" + key}>
              <h3>
                {catalogue[key].label}
                <ArrowUpRight />
              </h3>
              <p>{catalogue[key].summary}</p>
              <span className="tryService">{[
                "Explore four website concepts", "Try the cashbook", "Walk through Portlix",
                "Explore a subscription plan", "Route an enquiry", "Watch the skincare campaign",
                "Compare two checkouts",
              ][index]} →</span>
            </Link>
          ))}
          <Link className="consult" href="/start">
            <h3>
              Not sure where to start? <ArrowUpRight />
            </h3>
            <p>
              Describe the problem in your own words. We’ll help you choose a
              starting point.
            </p>
          </Link>
        </div>
      </section>
      <div className="wrap">
        <Spotlights />
        <ProductFilms />
      </div>
      <Labs />
      <section className="wrap split block evidence" aria-labelledby="evidence-title">
        <h2 id="evidence-title">We build products for clients and run our own.</h2>
        <div>
          <p>Businesses use Cashflow to track sales and expenses on the web and Android. We use Portlix to manage enquiries like yours. Its Android app is in closed testing on Google Play.</p>
          <a href={storeUrl}>Read Cashflow reviews on Google Play <ArrowUpRight /></a>
          <a href="https://www.cashflowapp.biz">Open Cashflow on the web <ArrowUpRight /></a>
          <a href="https://portlix.site">Explore Portlix, the tool behind our enquiries <ArrowUpRight /></a>
        </div>
      </section>
      <section className="wrap block process" id="process">
        <div className="row">
          <h2>From idea to launch</h2>
          <a className="textlink" href="/DelighTech.pdf" download>
            Agency deck · PDF ↓
          </a>
        </div>
        <div className="journey">
          {[
            [
              "01",
              "Find the friction",
              "We start with a task people struggle to finish. For freelancers, that might mean piecing together what they promised a client.",
              "See the Portlix walkthrough",
              "portlix",
            ],
            [
              "02",
              "Test the journey",
              "We design a route through the choices. Try picking a manuscript stage and see how it changes an author’s next step.",
              "Find a publishing service",
              "story",
            ],
            [
              "03",
              "Build for daily use",
              "We check the details people depend on after launch. In our own bookkeeping app, every payment has to explain a change in balance.",
              "Try a day in Cashflow",
              "cashflow",
            ],
          ].map(([n, title, text, cta, slug]) => (
            <div key={n}>
              <div className="meta">{n} /</div>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link
                href={
                  "/work/" +
                  slug +
                  (slug === "portlix" ? "#preview" : "#experience")
                }
                className="textlink"
              >
                {cta} <ArrowUpRight />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="studio studioHome">
        <Image src="/media/myolaoluwa-studio.webp" alt="Studio portrait of Olaoluwa Moshood" fill unoptimized />
        <div className="wrap block">
          <h2>
            Meet <em>Olaoluwa.</em>
          </h2>
          <p>
            Olaoluwa Moshood leads design and development at DelighTech.
            Bring us a customer problem and we’ll sketch the first journey
            together, wherever your team is based.
          </p>
          <Link className="pill" href="/about">
            Meet the studio <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section id="engagement" className="wrap split block">
        <div className="questionLead">
          <h2>Working together</h2>
          <p>A sentence about your idea is enough to start. We’ll reply by email as soon as we can.</p>
          <QuickEnquiry />
        </div>
        <div>
          {[
            [
              "How do we start?",
              "Tell us who you’re building for and what they need to do. Your first consultation is free, and we can start by email.",
            ],
            [
              "What will it cost?",
              "We quote for your project after discussing the features, content and integrations you need. We separate the build cost from recurring expenses such as hosting, domains and subscriptions.",
            ],
            [
              "How do international payments and deposits work?",
              "We accept USD, GBP and EUR. We require a deposit before work begins. Your proposal sets out the deposit amount, payment schedule and currency.",
            ],
            [
              "How long will my project take?",
              "We estimate the timeline after reviewing your scope, integrations and available content. We’ll agree on milestones and review dates with you before we start.",
            ],
            [
              "Will I receive the complete source code?",
              "Yes. We hand over the complete source code for your project. Your proposal also identifies the design files, accounts and access you’ll receive, along with any third-party licences.",
            ],
            [
              "Can you work under our agency’s brand?",
              "Yes. We offer white-label design and development. We’ll agree on how we present the work, who speaks to your client and how we hand over the files.",
            ],
            [
              "Can you create a launch video for my product?",
              "Yes. Send us a product link and tell us who you want to reach. We can script a short demo, show the product in use and cut versions for your website, Reels, TikTok and Shorts.",
            ],
            [
              "How will we review progress?",
              "We map the journey, design the key screens and build in milestones. You review working versions and share feedback asynchronously. Changes to scope are agreed before work continues.",
            ],
            [
              "Can you manage hosting, domains and maintenance?",
              "Yes. We can set up and manage your hosting and domain, handle updates and maintain your product after launch. We agree on coverage, responsibilities and fees with you.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <Link className="textlink" href="/insights">
            Read our planning guides <ArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
