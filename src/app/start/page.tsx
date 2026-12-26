import { EnquiryPrompt } from "@/components/showroom";
import { Enquiry } from "@/components/enquiry";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo-metadata";
export const metadata = pageMetadata({
  path: "/start",
  title: "Start a project — DelighTech",
  description:
    "Send your project enquiry to DelighTech through Portlix or email the studio directly.",
});
export default function Start() {
  return (
    <main className="agency wrap block split letters">
      <div className="address">
        <div className="eyebrow">To the studio / Project enquiry</div>
        <h1>
          Start a <em>project.</em>
        </h1>
        <p>Share your idea and we’ll reply by email as soon as we can. Your first consultation is free.</p>
        <Suspense fallback={null}>
          <EnquiryPrompt />
        </Suspense>
        <a className="textlink" href="mailto:hello@delightech.net">
          hello@delightech.net ↗
        </a>
      </div>
      <Enquiry />
    </main>
  );
}
