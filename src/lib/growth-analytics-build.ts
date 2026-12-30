// Public Umami website configuration, approved for DelighTech's checklist only.
// Vercel supplies VERCEL_ENV at build time; unknown environments are off.
export function growthAnalyticsBuildEnv(env: Record<string, string | undefined>) {
  const enabled = env.VERCEL_ENV === "production" && env.GROWTH_ANALYTICS_ENABLED !== "false";
  return {
    NEXT_PUBLIC_GROWTH_ANALYTICS_ENABLED: enabled ? "true" : "false",
    NEXT_PUBLIC_GROWTH_ANALYTICS_COLLECT_URL: enabled ? "https://gateway.umami.is/api/send" : "",
    NEXT_PUBLIC_GROWTH_ANALYTICS_WEBSITE_ID: enabled ? "fa1e6bcc-7093-414f-aba2-1f2c30d88160" : "",
  };
}
