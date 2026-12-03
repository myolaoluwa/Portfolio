import { indexingEnabled } from "@/lib/site-config";

export const dynamic = "force-static";
export function GET() {
  const key = process.env.INDEXNOW_KEY || "";
  if (!indexingEnabled || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    return new Response("Not configured", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }
  return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=3600" } });
}
