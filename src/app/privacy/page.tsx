import { pageMetadata } from "@/lib/seo-metadata";
import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata = pageMetadata({
  title: "Privacy notice — DelighTech",
  description:
    "How DelighTech handles website delivery, enquiries, external services and privacy questions. Optional portfolio analytics is disabled.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = "hello@delightech.net";
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#privacy-content">
        Skip to privacy notice
      </a>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          DelighTech
        </Link>
        <Link href="/">Back to the portfolio ↗</Link>
      </header>
      <main id="privacy-content" className={styles.main}>
        <div className={styles.hero}>
          <span className={styles.eyebrow}>DELIGHTECH / YOUR PRIVACY</span>
          <h1>Privacy notice</h1>
          <p>
            What this portfolio processes, how enquiries work, and how to
            contact us about your privacy.
          </p>
          <span className={styles.updated}>Last updated: November 15, 2026</span>
        </div>
        <section>
          <h2>1. Who is responsible</h2>
          <p>
            This notice covers the DelighTech portfolio at delightech.net.
            DelighTech is the software studio led by Olaoluwa Moshood, CEO.
            Linked products, demos, and third-party websites may have different
            privacy practices.
          </p>
        </section>
        <section>
          <h2>2. Website delivery and enquiries</h2>
          <p>
            Your browser sends ordinary request information, including an IP
            address and user-agent header, to the services that deliver this
            website and its media. Hosting services may process request logs for
            operation and security; their retention depends on the provider and
            account settings.
          </p>
          <p>
            This portfolio does not currently include an enquiry form or require
            an account. If you choose to email DelighTech, we receive the
            information you include in that message. Please do not send
            sensitive personal information unnecessarily.
          </p>
          <p>
            Our booking link opens Calendly, a separate service. If you book a
            discovery call, Calendly processes the details you submit, such as
            your name, email address, selected meeting time, and answers to
            booking questions. DelighTech receives the booking details to
            arrange and prepare for the call. Read{" "}
            <a
              href="https://calendly.com/legal/privacy-notice"
              target="_blank"
              rel="noreferrer"
            >
              Calendly’s privacy notice
            </a>
            . Optional portfolio analytics is disabled.
          </p>
        </section>
        <section>
          <h2>3. Optional analytics</h2>
          <p>
            Optional analytics is disabled on this portfolio. We do not load
            the Umami integration or send portfolio page views, interaction
            events or Core Web Vitals samples to it. No analytics permission
            prompt or preferences button is displayed. We do not enable
            advertising trackers, session replay or cross-device identity tracking.
          </p>
        </section>
        <section>
          <h2>4. Your choices and browser storage</h2>
          <p>
            You can browse without making an analytics choice. A previous
            version may have stored a choice under{" "}
            <code>delightech.analytics-choice</code> in browser local storage.
            The current version does not use that saved preference to activate
            tracking, even if you previously allowed analytics. You may remove
            the old preference by clearing this website’s browser storage.
          </p>
        </section>
        <section>
          <h2>5. Providers, retention, and other websites</h2>
          <p>
            Previously collected, consented analytics records may remain in
            DelighTech’s Umami Cloud Hobby account in the US hosting region,
            subject to its six-month analytics data-retention period. Disabling
            collection does not automatically delete those historical records.
            The portfolio does not maintain a separate analytics database. See{" "}
            <a
              href="https://docs.umami.is/docs/cloud/faq"
              target="_blank"
              rel="noreferrer"
            >
              Umami’s Cloud information
            </a>
            . This six-month period applies to analytics, not email enquiries,
            booking records, or hosting logs.
          </p>
          <p>
            Links to GitHub, project apps, stores, or other external services
            take you to independently operated websites. Their own policies
            apply. The portfolio does not send form contents or contact details
            to Umami.
          </p>
        </section>
        <section>
          <h2>6. Privacy questions</h2>
          <p>
            For questions about this notice or requests relating to
            information you have shared with DelighTech, email{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p>
            Changes to this website’s collection practices will be reflected in
            this notice and its update date.
          </p>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>© 2026 DelighTech · Olaoluwa Moshood, CEO</span>
        <Link href="/">Return to the portfolio ↗</Link>
      </footer>
    </div>
  );
}
