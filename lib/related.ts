import { type Article, type Guide, getGuides, getPosts, guideUrl } from "./content";

export function related(article: Article, kind: "guide" | "post") {
  const pool = kind === "guide" ? getGuides().map((g: Guide) => ({ item: g as Article, href: guideUrl(g) })) : getPosts().map((p) => ({ item: p, href: `/blog/${p.slug}/` }));
  const others = pool.filter((x) => x.item.slug !== article.slug);
  const picked = article.related.map((s) => others.find((x) => x.item.slug === s)).filter((x) => !!x);
  const extra = others.filter((x) => x.item.category === article.category && !picked.includes(x));
  return [...picked, ...extra].slice(0, 3);
}
