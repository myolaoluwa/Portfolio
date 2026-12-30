import { growthAnalyticsConfiguration } from "@/lib/growth-analytics";
import { pageMetadata } from "@/lib/seo-metadata";
import styles from "./privacy.module.css";

export const metadata = pageMetadata({
  title: "Privacy notice — DelighTech",
  description:
    "How DelighTech handles website delivery, enquiries, external services and privacy questions. Optional portfolio analytics is disabled.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = "hello@delightech.net";
  const growthAnalytics = Boolean(growthAnalyticsConfiguration());
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#privacy-content">
        Skip to privacy notice
      </a>

      <main id="privacy-content" className={styles.main}>
        <div className={styles.hero}>
          <span className={styles.eyebrow}>DELIGHTECH / YOUR PRIVACY</span>
          <h1>Privacy notice</h1>
          <p>
            What this portfolio processes, how enquiries work, and how to
            contact us about your privacy.
          </p>
          <span className={styles.updated}>
            Last updated: December 30, 2026
          </span>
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
            The enquiry page and the form you can open on our homepage use Portlix. Your browser connects
            to Portlix to display it. When you submit the form, Portlix receives
            your contact details and message for our team to follow up.
            You can also email hello@delightech.net directly.
            Please leave out sensitive information.
          </p>
        </section>
        <section>
          <h2>Growth Notes email newsletter</h2>
          <p>
            The Business Growth Checklist is free and does not collect your self-assessment answers.
            If you choose to subscribe to Growth Notes, the link opens our separate Brevo-hosted
            subscription form. Brevo processes your email address, opt-in and confirmation records, and
            email delivery and unsubscribe records so we can send practical website and automation guidance,
            project examples and occasional service updates. Cloudflare Turnstile helps protect the form
            from automated submissions; your browser connects to the provider when you open it.
          </p>
          <p>
            You can unsubscribe using the link in our emails or contact us at hello@delightech.net.
            Newsletter and consent records are retained as needed to provide and administer subscriptions,
            maintain opt-out records and meet applicable obligations; provider retention depends on the
            account settings and operational requirements.
          </p>
        </section>
        <section>
          <h2>3. Optional analytics</h2>
          <p>
            Optional analytics is disabled across the general portfolio. We do not load
            the site-wide Umami integration or send general portfolio page views,
            interaction events or Core Web Vitals measurements to it. We do not enable
            advertising trackers, session replay or cross-device identity tracking.
          </p>
          {growthAnalytics ? <p>
            On the Business Growth Checklist only, you may independently choose optional
            Umami analytics. If allowed, we send the page path, an allowlisted broad
            traffic source and campaign category, and counts of visits and clicks on
            the PDF, signup and project-enquiry links. We do not transmit your checklist
            answers, email, full URLs, raw referrer, screen resolution, form contents
            or client visitor identifiers. The existing analytics provider receives
            ordinary network information, including your IP address and browser
            information, and may derive sessions. We do not match these records to contact
            or payment records. You can decline or withdraw at any time in the
            checklist analytics preferences. The checklist and PDF remain free.
          </p> : <p>
            No checklist analytics are collected and no checklist analytics preference
            is displayed. The checklist and PDF work without analytics.
          </p>}
          <p>
            Newsletter consent and analytics consent are separate; subscribing does not
            enable analytics.
          </p>
        </section>
        <section>
          <h2>4. Your choices and browser storage</h2>
          <p>
            The opening sequence plays once per tab. Pip uses a local browser
            setting, <code>pip-visited</code>, to rotate the messages on the
            envelope and greet returning visitors. Clear site storage to reset
            the messages. You can browse without
            making an analytics choice. A previous version may have stored a
            choice under <code>delightech.analytics-choice</code> in browser
            local storage. The current version does not use that saved
            preference to activate tracking, even if you previously allowed
            analytics. You may remove the old preference by clearing this
            website’s browser storage.
            {growthAnalytics && <> If you choose a checklist analytics setting, it is
            saved separately as <code>delightech.growth-analytics-choice</code>. It
            stores only your preference, not a visitor ID; clearing site storage
            resets it.</>}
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
            For questions about this notice or requests relating to information
            you have shared with DelighTech, email{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p>
            Changes to this website’s collection practices will be reflected in
            this notice and its update date.
          </p>
        </section>
      </main>
    </div>
  );
}
