import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export const dynamic = "force-static";
// Crawling stays allowed so search engines can read the noindex tag while allowIndexing is false.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
