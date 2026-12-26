import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/showroom";
import { Footer } from "@/components/footer";
import { indexingEnabled, siteUrl } from "@/lib/site-config";
import { OrganizationData } from "@/components/structured-data";

const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-serif",
});

// Upright serif is used below the fold and on case studies, not the opening.
const serifNormal = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-serif-normal",
});

export const metadata: Metadata = {
  title: "DelighTech — Web Design & Software Development Agency",
  description:
    "DelighTech creates websites, web and mobile apps, SaaS products, AI workflow automations and UGC videos. Explore our work and request a proposal.",
  metadataBase: siteUrl,
  robots: { index: indexingEnabled, follow: indexingEnabled },
  authors: [{ name: "Olaoluwa Moshood", url: "https://github.com/myolaoluwa" }],
  creator: "DelighTech",
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  icons: {
    icon: "/delightech-mark.svg",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "DelighTech",
    title: "DelighTech — Web & Mobile Software Studio",
    description:
      "Custom websites, apps, SaaS, AI automation and UGC video production for teams worldwide.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DelighTech — Digital products that take flight.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DelighTech — Web & Mobile Software Studio",
    description:
      "Custom websites, apps, SaaS, AI automation and UGC video production for teams worldwide.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0b1b2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${serifNormal.variable}`}
    >
      <body>
        <OrganizationData />
        <Header />
        <div id="main" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
