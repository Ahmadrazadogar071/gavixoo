import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { getPosts } from "@/lib/content";
import { related } from "@/lib/related";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return p ? pageMeta(p.title, p.excerpt, `/blog/${slug}/`, { type: "article" }) : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  if (!p) notFound();
  return <ArticleView article={p} path={`/blog/${slug}/`} crumbs={[{ name: "Blog", href: "/blog/" }]} related={related(p, "post")} />;
}
