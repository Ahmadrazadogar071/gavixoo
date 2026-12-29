import { ToolCard } from "@/components/Cards";
import { Directory } from "@/components/Directory";
import { PageHeader } from "@/components/Ui";
import { getTools } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import categories from "@/data/categories.json";

export const metadata = pageMeta("AI Tools Directory", "Search and filter AI tools for writing, images, video, coding, research and more, with links to official websites.", "/ai-tools/");

export default function Page() {
  const tools = getTools();
  return (
    <>
      <PageHeader title="AI Tools Directory" intro="Search, filter and compare. Every link goes to the tool's official website. Pricing appears only where we have checked it." crumbs={[{ name: "AI Tools", href: "/ai-tools/" }]} />
      <Directory noun="tools" categories={categories.aiTools} facetLabel="Pricing" facets={["Free", "Freemium", "Paid", "Not verified"].filter((f) => tools.some((t) => (t.pricing ?? "Not verified") === f))}
        entries={tools.map((t) => ({
          slug: t.slug, name: t.name, category: t.category, facet: t.pricing ?? "Not verified", featured: t.featured,
          text: `${t.name} ${t.description} ${t.category} ${t.useCases.join(" ")}`.toLowerCase(),
          card: <ToolCard tool={t} heading="h2" />,
        }))} />
    </>
  );
}
