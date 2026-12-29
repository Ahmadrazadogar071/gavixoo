import { notFound } from "next/navigation";
import { BlogList, pageCount } from "@/components/BlogList";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
// Page 1 is /blog/. Keep at least one param so the static export has a route.
export const generateStaticParams = () => Array.from({ length: Math.max(1, pageCount() - 1) }, (_, i) => ({ page: String(i + 2) }));
type P = { params: Promise<{ page: string }> };
export async function generateMetadata({ params }: P) {
  const { page } = await params;
  return pageMeta(`Blog, page ${page}`, `Gavixoo blog articles, page ${page}.`, `/blog/page/${page}/`);
}
export default async function Page({ params }: P) {
  const n = Number((await params).page);
  if (n > pageCount()) notFound();
  return <BlogList page={n} />;
}
