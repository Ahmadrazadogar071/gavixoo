import { notFound } from "next/navigation";
import { Monogram } from "@/components/Cards";
import { Alternatives, List } from "@/components/Detail";
import { Icon } from "@/components/Icon";
import { JsonLd, PageHeader } from "@/components/Ui";
import { getSoftware } from "@/lib/content";
import { pageMeta, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => getSoftware().map((s) => ({ slug: s.slug }));
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const s = getSoftware().find((x) => x.slug === slug);
  return s ? pageMeta(`${s.name}: official download and setup`, s.description, `/software/${slug}/`) : {};
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const all = getSoftware();
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHeader title={s.name} intro={s.description} crumbs={[{ name: "Software", href: "/software/" }, { name: s.name, href: `/software/${slug}/` }]} />
      <div className="wrap mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose [&>h2:first-child]:mt-0">
          <List title="Main features" items={s.features} />
          <List title="Installation guide" items={s.install} ordered />
          <List title="Safety notes" items={s.safety} />
          <Alternatives items={s.alternatives.map((a) => all.find((x) => x.slug === a)).filter((x) => !!x).map((x) => ({ href: `/software/${x.slug}/`, name: x.name, description: x.description }))} />
        </div>
        <aside className="card h-fit p-5 lg:sticky lg:top-24">
          <Monogram name={s.name} size={56} />
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-muted">Category</dt><dd className="font-semibold">{s.category}</dd></div>
            <div><dt className="text-muted">Operating systems</dt><dd className="font-semibold">{s.os.join(", ")}</dd></div>
            <div><dt className="text-muted">Licence or cost</dt><dd className="font-semibold">{s.licence}</dd></div>
          </dl>
          <a href={s.download} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">Official download page <Icon name="external" size={16} /></a>
          <p className="mt-3 text-xs text-muted">Opens the developer's site or official release page.</p>
        </aside>
      </div>
      {/* No ratings or offers are claimed, so only basic facts are described. */}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: s.name, description: s.description,
        operatingSystem: s.os.join(", "), applicationCategory: s.category, url: `${site.url}/software/${slug}/`, downloadUrl: s.download }} />
    </>
  );
}
