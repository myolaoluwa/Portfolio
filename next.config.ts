import type { NextConfig } from "next";
import { growthAnalyticsBuildEnv } from "./src/lib/growth-analytics-build";
import { cards } from "./src/lib/share-cards";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: growthAnalyticsBuildEnv(process.env),
  async redirects() {
    return [
      { source: "/work/elara", destination: "/work", permanent: true },
      { source: "/work/nomi", destination: "/work#nomi-film", permanent: true },
    ];
  },
  images: { qualities: [60, 65, 75] },
  async rewrites() {
    return [{ source: "/opengraph-image", destination: "/share/" + cards["/"][0] + ".jpg" }];
  },
  headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        // Scope this policy to framing and unsafe embedded content. A full
        // script policy needs separate nonce/static-rendering verification.
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(["preview", "development"].includes(process.env.VERCEL_ENV || "") || process.env.SITE_INDEXING_ENABLED === "false"
          ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }, {
      source: "/share/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
};

export default nextConfig;
