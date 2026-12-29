import { notFound } from "next/navigation";
import { BlogList } from "@/components/BlogList";
import { getPosts } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import { slugify } from "@/lib/util";
import categories from "@/data/categories.json";

export const dynamicParams = false;
export const generateStaticParams = () => categories.blog.map((c) => ({ category: slugify(c) }));
type P = { params: Promise<{ category: string }> };
const find = (s: string) => categories.blog.find((c) => slugify(c) === s);
export async function generateMetadata({ params }: P) {
  const { category } = await params;
  const c = find(category);
  return c ? pageMeta(`${c} articles`, `Gavixoo articles about ${c}.`, `/blog/category/${category}/`, { noindex: !getPosts().some((p) => p.category === c) }) : {};
}
export default async function Page({ params }: P) {
  const c = find((await params).category);
  if (!c) notFound();
  return <BlogList category={c} />;
}
