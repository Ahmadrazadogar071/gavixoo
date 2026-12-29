import { PageHeader } from "./Ui";

export function ProsePage({ title, path, intro, children }: { title: string; path: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} intro={intro} crumbs={[{ name: title, href: path }]} />
      <div className="wrap mt-8"><div className="prose max-w-3xl [&>h2:first-child]:mt-0">{children}</div></div>
    </>
  );
}
