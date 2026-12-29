import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { getGuides } from "@/lib/content";
import { related } from "@/lib/related";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
const list = () => getGuides().filter((g) => g.type === "troubleshooting");
export const generateStaticParams = () => list().map((g) => ({ slug: g.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const g = list().find((x) => x.slug === slug);
  return g ? pageMeta(g.title, g.excerpt, `/troubleshooting/${slug}/`, { type: "article" }) : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const g = list().find((x) => x.slug === slug);
  if (!g) notFound();
  return <ArticleView article={g} level={g.level} path={`/troubleshooting/${slug}/`} crumbs={[{ name: "Troubleshooting", href: "/troubleshooting/" }]} related={related(g, "guide")} />;
}
