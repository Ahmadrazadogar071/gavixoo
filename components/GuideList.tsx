import { type Guide, guideUrl } from "@/lib/content";
import { ArticleCard } from "./Cards";

export function GuideList({ guides }: { guides: Guide[] }) {
  if (!guides.length) return <p className="card p-8 text-center text-muted">No guides here yet.</p>;
  return <ul className="grid-cards">{guides.map((g) => <li key={g.slug}><ArticleCard item={g} href={guideUrl(g)} level={g.level} heading="h3" /></li>)}</ul>;
}
