import Link from "next/link";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i < all.length - 1
                ? <><Link href={c.href} className="py-1 hover:text-link">{c.name}</Link><span aria-hidden="true">/</span></>
                : <span aria-current="page" className="text-ink">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: site.url + c.href })) }} />
    </>
  );
}

export function PageHeader({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs: { name: string; href: string }[]; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-surface">
      <div className="wrap py-8 sm:py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">{intro}</p>}
        {children}
      </div>
    </div>
  );
}

export function Section({ title, intro, href, linkLabel, children }: { title: string; intro?: string; href?: string; linkLabel?: string; children: React.ReactNode }) {
  return (
    <section className="wrap mt-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
          {intro && <p className="mt-2 text-muted">{intro}</p>}
        </div>
        {href && <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link">{linkLabel} <Icon name="arrow" size={16} /></Link>}
      </div>
      {children}
    </section>
  );
}
