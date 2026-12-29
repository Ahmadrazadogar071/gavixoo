import type { MetadataRoute } from "next";
import { pageCount } from "@/components/BlogList";
import { getGuides, getPosts, getSoftware, getTools, guideUrl } from "@/lib/content";
import { site } from "@/lib/site";
import { slugify } from "@/lib/util";
import categories from "@/data/categories.json";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const guides = getGuides(), posts = getPosts();
  const paths: [string, string?][] = [
    ...["/", "/ai-tools/", "/software/", "/guides/", "/troubleshooting/", "/blog/", "/about/", "/contact/", "/privacy-policy/", "/terms/", "/disclaimer/", "/editorial-policy/", "/authors/gavixoo-editorial/"].map((p) => [p] as [string]),
    ...getTools().map((t) => [`/ai-tools/${t.slug}/`] as [string]),
    ...getSoftware().map((s) => [`/software/${s.slug}/`] as [string]),
    ...guides.map((g) => [guideUrl(g), g.updated] as [string, string]),
    ...posts.map((p) => [`/blog/${p.slug}/`, p.updated] as [string, string]),
    ...categories.guideTopics.filter((t) => guides.some((g) => g.topic === t.slug)).map((t) => [`/guides/topic/${t.slug}/`] as [string]),
    ...categories.blog.filter((c) => posts.some((p) => p.category === c)).map((c) => [`/blog/category/${slugify(c)}/`] as [string]),
    ...Array.from({ length: pageCount() - 1 }, (_, i) => [`/blog/page/${i + 2}/`] as [string]),
  ];
  return paths.map(([p, updated]) => ({ url: site.url + p, ...(updated ? { lastModified: updated } : {}) }));
}
