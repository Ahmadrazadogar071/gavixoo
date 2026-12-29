import { notFound } from "next/navigation";
import { GuideList } from "@/components/GuideList";
import { PageHeader } from "@/components/Ui";
import { getGuides } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import categories from "@/data/categories.json";

export const dynamicParams = false;
export const generateStaticParams = () => categories.guideTopics.map((t) => ({ topic: t.slug }));
type P = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: P) {
  const { topic } = await params;
  const t = categories.guideTopics.find((x) => x.slug === topic);
  if (!t) return {};
  // Empty topics stay out of search results until they have content.
  return pageMeta(`${t.name} guides`, `${t.name}: ${t.description}`, `/guides/topic/${topic}/`, { noindex: !getGuides().some((g) => g.topic === topic) });
}

export default async function Page({ params }: P) {
  const { topic } = await params;
  const t = categories.guideTopics.find((x) => x.slug === topic);
  if (!t) notFound();
  return (
    <>
      <PageHeader title={t.name} intro={t.description} crumbs={[{ name: "Tech Guides", href: "/guides/" }, { name: t.name, href: `/guides/topic/${topic}/` }]} />
      <div className="wrap mt-8"><h2 className="sr-only">Articles</h2><GuideList guides={getGuides().filter((g) => g.topic === topic)} /></div>
    </>
  );
}
