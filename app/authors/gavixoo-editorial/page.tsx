import Link from "next/link";
import { ArticleCard } from "@/components/Cards";
import { PageHeader, Section } from "@/components/Ui";
import { getGuides, getPosts, guideUrl } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Gavixoo Editorial", "The editorial byline used for Gavixoo guides and articles.", "/authors/gavixoo-editorial/");

export default function Page() {
  const all = [...getGuides().map((g) => ({ item: g, href: guideUrl(g) })), ...getPosts().map((p) => ({ item: p, href: `/blog/${p.slug}/` }))]
    .sort((a, b) => b.item.date.localeCompare(a.item.date));
  return (
    <>
      <PageHeader title="Gavixoo Editorial" intro="The shared byline for Gavixoo content. It is not an individual person, and no personal credentials are claimed." crumbs={[{ name: "Gavixoo Editorial", href: "/authors/gavixoo-editorial/" }]}>
        <p className="mt-3"><Link className="text-link underline" href="/editorial-policy/">Read our editorial policy</Link></p>
      </PageHeader>
      <Section title="Articles"><ul className="grid-cards">{all.map((a) => <li key={a.href}><ArticleCard item={a.item} href={a.href} /></li>)}</ul></Section>
    </>
  );
}
