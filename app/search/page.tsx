import { SearchResults } from "@/components/SearchResults";
import { PageHeader } from "@/components/Ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Search", "Search AI tools, software, articles, tutorials and troubleshooting guides on Gavixoo.", "/search/", { noindex: true });

export default function Page() {
  return (
    <>
      <PageHeader title="Search" crumbs={[{ name: "Search", href: "/search/" }]} />
      <SearchResults />
      <noscript><p className="wrap mt-6 notice">Search needs JavaScript. You can browse the AI Tools, Software and Guides pages without it.</p></noscript>
    </>
  );
}
