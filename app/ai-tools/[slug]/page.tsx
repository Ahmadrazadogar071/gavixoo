import { notFound } from "next/navigation";
import { Monogram } from "@/components/Cards";
import { Alternatives, List } from "@/components/Detail";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/Ui";
import { getTools, renderMarkdown } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import { formatDate } from "@/lib/util";

export const dynamicParams = false;
export const generateStaticParams = () => getTools().map((t) => ({ slug: t.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const tool = getTools().find((x) => x.slug === slug);
  return tool ? pageMeta(`${tool.name}: features, uses and limits`, tool.description, `/ai-tools/${slug}/`) : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const all = getTools();
  const t = all.find((x) => x.slug === slug);
  if (!t) notFound();
  return (
    <>
      <PageHeader title={t.name} intro={t.description} crumbs={[{ name: "AI Tools", href: "/ai-tools/" }, { name: t.name, href: `/ai-tools/${slug}/` }]} />
      <div className="wrap mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose [&>h2:first-child]:mt-0">
          <List title="Main features" items={t.features} />
          <List title="Supported use cases" items={t.useCases} />
          <List title="Pros" items={t.pros} />
          <List title="Limitations" items={t.limitations} />
          {t.body.trim() && (<><h2>A tip for getting started</h2><div dangerouslySetInnerHTML={{ __html: renderMarkdown(t.body).html }} /></>)}
          <Alternatives items={t.alternatives.map((a) => all.find((x) => x.slug === a)).filter((x) => !!x).map((x) => ({ href: `/ai-tools/${x.slug}/`, name: x.name, description: x.description }))} />
        </div>
        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <Monogram name={t.name} size={56} />
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-muted">Category</dt><dd className="font-semibold">{t.category}</dd></div>
            <div>
              <dt className="text-muted">Pricing</dt>
              {t.pricing ? (
                <dd><span className="font-semibold">{t.pricing}.</span> {t.pricingNote}
                  <span className="mt-1 block text-xs text-muted">Checked {formatDate(t.pricingChecked!)} against the <a className="text-link underline" href={t.pricingSource} target="_blank" rel="noopener noreferrer">official source</a>. Prices change.</span>
                </dd>
              ) : <dd>Not verified. See the official website.</dd>}
            </div>
          </dl>
          <a href={t.website} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">Visit official website <Icon name="external" size={16} /></a>
        </aside>
      </div>
    </>
  );
}
