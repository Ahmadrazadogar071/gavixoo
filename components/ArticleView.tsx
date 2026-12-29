import Link from "next/link";
import { type Article, readingTime, renderMarkdown } from "@/lib/content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/util";
import { ArticleCard } from "./Cards";
import { Share } from "./Share";
import { Breadcrumbs, JsonLd } from "./Ui";

export function ArticleView({ article, path, crumbs, level, related }: {
  article: Article; path: string; crumbs: { name: string; href: string }[]; level?: string; related: { item: Article; href: string }[];
}) {
  const { html, toc } = renderMarkdown(article.body);
  if (article.faq.length) toc.push({ id: "faq", text: "Frequently asked questions" });
  const url = site.url + path;
  return (
    <>
      <article>
        <header className="border-b border-line bg-surface">
          <div className="wrap py-8">
            <Breadcrumbs items={[...crumbs, { name: article.title, href: path }]} />
            <p className="mt-5 flex flex-wrap gap-2">
              <span className="chip">{article.category}</span>
              {level && <span className="chip-plain">{level} guide</span>}
              {article.demo && <span className="chip-plain">Demo content</span>}
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl">{article.title}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">{article.excerpt}</p>
            <p className="mt-4 text-sm text-muted">
              By <Link className="text-link underline" href="/authors/gavixoo-editorial/">{article.author}</Link> · Published <time dateTime={article.date}>{formatDate(article.date)}</time>
              {" "}· Last updated <time dateTime={article.updated}>{formatDate(article.updated)}</time> · {readingTime(article.body)} min read
            </p>
          </div>
        </header>
        <div className="wrap mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
          {toc.length > 1 && (
            <nav aria-label="Table of contents" className="card h-fit p-5 lg:sticky lg:top-24 lg:order-2">
              <h2 className="text-sm font-bold uppercase tracking-wider">On this page</h2>
              <ol className="mt-2 text-sm">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="block py-1.5 text-muted hover:text-link">{t.text}</a></li>)}</ol>
            </nav>
          )}
          <div className="min-w-0 max-w-3xl">
            <img src={article.image} alt={article.imageAlt} width={640} height={320} className="h-auto w-full rounded-2xl" />
            <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: html }} />
            {article.faq.length > 0 && (
              <section className="mt-10" aria-labelledby="faq">
                <h2 id="faq" className="text-2xl font-bold">Frequently asked questions</h2>
                {article.faq.map((f) => (
                  <details key={f.q} className="card mt-3 px-4 py-1">
                    <summary className="cursor-pointer py-3 font-semibold">{f.q}</summary>
                    <p className="pb-3 text-muted">{f.a}</p>
                  </details>
                ))}
              </section>
            )}
            <Share url={url} title={article.title} />
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="wrap mt-14" aria-labelledby="related">
          <h2 id="related" className="mb-5 text-2xl font-extrabold">Related articles</h2>
          <ul className="grid-cards">{related.map((r) => <li key={r.href}><ArticleCard item={r.item} href={r.href} /></li>)}</ul>
        </section>
      )}
      {/* Article schema is emitted only for real (non-demo) articles. */}
      {!article.demo && (
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.excerpt,
          datePublished: article.date, dateModified: article.updated, mainEntityOfPage: url,
          author: { "@type": "Organization", name: article.author, url: `${site.url}/authors/gavixoo-editorial/` },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } } }} />
      )}
    </>
  );
}
