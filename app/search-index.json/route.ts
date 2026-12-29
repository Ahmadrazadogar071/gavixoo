import { getGuides, getPosts, getSoftware, getTools, guideUrl } from "@/lib/content";
import type { SearchDoc } from "@/lib/search-types";

export const dynamic = "force-static";
const plain = (md: string) => md.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#>*_`|-]+/g, " ").replace(/\s+/g, " ");

export function GET() {
  const docs: SearchDoc[] = [
    ...getTools().map((t) => ({ type: "AI Tools" as const, title: t.name, text: t.description, keywords: [t.category, ...t.features, ...t.useCases].join(" "), url: `/ai-tools/${t.slug}/` })),
    ...getSoftware().map((s) => ({ type: "Software" as const, title: s.name, text: s.description, keywords: [s.category, s.licence, ...s.os, ...s.features].join(" "), url: `/software/${s.slug}/` })),
    ...getGuides().map((g) => ({ type: g.type === "troubleshooting" ? "Troubleshooting" as const : g.type === "tutorial" ? "Tutorials" as const : "Articles" as const, title: g.title, text: g.excerpt, keywords: `${g.category} ${plain(g.body)}`, url: guideUrl(g) })),
    ...getPosts().map((p) => ({ type: "Articles" as const, title: p.title, text: p.excerpt, keywords: `${p.category} ${plain(p.body)}`, url: `/blog/${p.slug}/` })),
  ];
  return Response.json(docs);
}
