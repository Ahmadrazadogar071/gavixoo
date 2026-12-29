import Link from "next/link";
import { getPosts } from "@/lib/content";
import { slugify } from "@/lib/util";
import categories from "@/data/categories.json";
import { ArticleCard } from "./Cards";
import { SearchBox } from "./SearchBox";
import { PageHeader } from "./Ui";

export const PER_PAGE = 6;
export const pageCount = () => Math.max(1, Math.ceil(getPosts().length / PER_PAGE));

export function BlogList({ page = 1, category }: { page?: number; category?: string }) {
  const all = getPosts().filter((p) => !category || p.category === category);
  const pages = category ? 1 : pageCount();
  const posts = category ? all : all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const href = (n: number) => (n === 1 ? "/blog/" : `/blog/page/${n}/`);
  const crumbs = [{ name: "Blog", href: "/blog/" }];
  if (category) crumbs.push({ name: category, href: `/blog/category/${slugify(category)}/` });
  if (page > 1) crumbs.push({ name: `Page ${page}`, href: href(page) });
  return (
    <>
      <PageHeader title={category ? `${category} articles` : page > 1 ? `Blog: page ${page}` : "Blog"} intro="Practical notes on technology, security and getting more done." crumbs={crumbs}>
        <div className="mt-5"><SearchBox id="blog-q" /></div>
      </PageHeader>
      <div className="wrap mt-8">
        <nav aria-label="Blog categories" className="mb-6 flex flex-wrap gap-2">
          {[["All", "/blog/"], ...categories.blog.map((c) => [c, `/blog/category/${slugify(c)}/`])].map(([n, h]) => (
            <Link key={h} href={h} className={`btn ${(category ?? "All") === n ? "btn-primary" : "btn-ghost"}`}>{n}</Link>
          ))}
        </nav>
        <h2 className="sr-only">Articles</h2>
        {posts.length ? <ul className="grid-cards">{posts.map((p) => <li key={p.slug}><ArticleCard item={p} href={`/blog/${p.slug}/`} /></li>)}</ul> : <p className="card p-8 text-center text-muted">No articles in this category yet.</p>}
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-8 flex flex-wrap justify-center gap-2">
            {page > 1 && <Link className="btn btn-ghost" href={href(page - 1)}>Previous</Link>}
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`} className={`btn ${n === page ? "btn-primary" : "btn-ghost"}`}>{n}</Link>
            ))}
            {page < pages && <Link className="btn btn-ghost" href={href(page + 1)}>Next</Link>}
          </nav>
        )}
      </div>
    </>
  );
}
