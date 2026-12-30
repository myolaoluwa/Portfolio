import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/seo-metadata";
import { siteUrl } from "@/lib/site-config";
import { Checklist } from "./checklist";
import { GrowthAnalytics } from "./growth-analytics";
import styles from "./growth.module.css";

const path = "/insights/business-growth-checklist";
const title = "Business Growth Checklist — DelighTech";
const description = "Find practical website and workflow improvements in ten minutes with ten checks and a free two-page PDF. No sign-up required.";
const pdf = "/resources/business-growth-checklist.pdf";
// Public Brevo share link, not a private API credential. Direct navigation keeps CAPTCHA
// on the verified hosted form and makes third-party requests optional. No local form copies.
const formUrl = "https://2d939716.sibforms.com/serve/MUIFAF7rIV4yOp2E_04pfNGDB_AHJweU_X_I-Ke8v5hem9IMY_PCm6SiOoFx2hrwUUGqx1Zmf7AvXzmFoDMvcTy0xn5JbemRUIYVui0vIMLbMCWs34TZl-nuHXcglL6kR3wKNoZedjjLMH1o6LGItKFm027loS79AKZ3TOYovTDhGrtLcmSigRfcUbhDH-86aCsQzOIZ8ae4qlVkTA==";

export const metadata: Metadata = pageMetadata({ title, description, path });

export default function GrowthPage() {
  const url = new URL(path, siteUrl).href;
  return <main className={styles.page}>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", name: title, description, url, inLanguage: "en", publisher: { "@id": new URL("/#organization", siteUrl).href } }} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "DelighTech", item: siteUrl.href }, { "@type": "ListItem", position: 2, name: "Insights", item: new URL("/insights", siteUrl).href }, { "@type": "ListItem", position: 3, name: "Business Growth Checklist", item: url }] }} />
    <section className={styles.hero} aria-labelledby="growth-title">
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">DelighTech</Link><span aria-hidden="true">/</span><Link href="/insights">Insights</Link><span aria-hidden="true">/</span><span aria-current="page">Business Growth Checklist</span></nav>
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.eyebrow}>FIELD GUIDE 01 / 10 MINUTES, NO SIGN-UP</div>
            <h1 id="growth-title">Build a business that <em>works better.</em></h1>
            <p className={styles.lead}>Find the small website and workflow gaps that waste time, lose enquiries and slow your next step. Get a clear starting point in just ten minutes.</p>
            <div className={styles.actions}><a className={styles.primary} href="#audit">Start the free check <ArrowDownRight size={18} aria-hidden="true" /></a><a className={styles.secondary} href={pdf} download data-growth-event="growth_pdf_click">Download the PDF <ArrowDown size={18} aria-hidden="true" /></a></div>
            <p className={styles.reassurance}><Check size={18} aria-hidden="true" /> Free to use. No account, no email, no sales call.</p>
          </div>
          <div className={styles.art} aria-label="Two-page Business Growth Checklist">
            <div className={styles.artIndex}><span>DELIGHTECH</span><span>BUSINESS GROWTH / 01</span></div>
            <div className={styles.orbit} aria-hidden="true" />
            <Image className={styles.backSheet} src="/resources/checklist-automation.png" width={743} height={1050} unoptimized alt="Automation checklist: five workflow checks" priority />
            <Image className={styles.frontSheet} src="/resources/checklist-website.png" width={743} height={1050} unoptimized alt="Website checklist: five website readiness checks" priority />
            <div className={styles.sticker}><b>10</b><span>practical checks<br />2 business areas</span></div>
            <div className={styles.artCaption}><span>YOUR NEXT STEP, MADE CLEAR</span><span>01 — 02</span></div>
          </div>
        </div>
        <div className={styles.heroBottom}><span>01 / Website customer journey</span><span>02 / Repetitive workflows</span><span>03 / Your first practical fix</span></div>
      </div>
    </section>
    <section className={styles.trust} aria-label="Our promise">
      <div><span className={styles.trustIcon} aria-hidden="true">01</span><div><b>Your time matters.</b><p>Ten focused checks, not an endless questionnaire.</p></div></div>
      <div><span className={styles.trustIcon} aria-hidden="true">02</span><div><b>Your information stays yours.</b><p>The check runs in this page. We don’t ask for private business details.</p></div></div>
      <div><span className={styles.trustIcon} aria-hidden="true">03</span><div><b>You’re in control.</b><p>Access the resource whether or not you subscribe.</p></div></div>
    </section>
    <GrowthAnalytics />
    <Checklist />
    <section className={styles.notes} id="notes" aria-labelledby="growth-notes-title">
      <div className={styles.notesGrid}>
        <div className={styles.notesCopy}><span className={styles.eyebrow}>DELIGHTECH GROWTH NOTES</span><h2 id="growth-notes-title">Keep learning.<br /><em>One useful idea at a time.</em></h2><p>Practical weekly guidance for founders and business owners building websites, apps and better systems. Real project lessons, useful tips and occasional service updates.</p><ul className={styles.noteItems}><li>01 / Website improvements that make enquiries easier</li><li>02 / Simple automation ideas you can actually try</li><li>03 / Lessons from genuine DelighTech work</li></ul></div>
        <div className={styles.signup}>
          <span className={styles.miniLabel}>COMPLETELY OPTIONAL</span><h3>Get the next Growth Note.</h3><p>A useful weekly email. You choose whether to stay.</p>
          <a className={styles.primary} href={formUrl} referrerPolicy="no-referrer" data-growth-event="growth_signup_click">Join Growth Notes <ArrowUpRight size={18} aria-hidden="true" /></a>
          <p className={styles.signupFine}>Opens the secure Brevo signup form. Enter your email and consent, then confirm your subscription in your inbox. Unsubscribe at any time. <Link href="/privacy">Privacy notice</Link>.</p>
        </div>
      </div>
    </section>
    <section className={styles.about} aria-labelledby="growth-about">
      <div><span className={styles.eyebrow}>MEET THE MAKERS</span><h2 id="growth-about">Ideas to build.<br />People to <em>help.</em></h2></div>
      <div><p>DelighTech is a web, app and AI automation agency. We build practical digital products and workflows with the businesses that use them. You’re welcome to use this guide yourself, share it, or ask us a question.</p><div className={styles.proofLinks}><Link href="/work">Explore our actual projects <ArrowUpRight size={16} aria-hidden="true" /></Link><Link href="/start" data-growth-event="growth_enquiry_click">Discuss a project, if you’re ready <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
    </section>
  </main>;
}
