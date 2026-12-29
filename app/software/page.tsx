import { SoftwareCard } from "@/components/Cards";
import { Directory } from "@/components/Directory";
import { PageHeader } from "@/components/Ui";
import { getSoftware } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import categories from "@/data/categories.json";

export const metadata = pageMeta("Software Directory", "Discover free and useful software for Windows and other systems, with official download links, installation steps and safety notes.", "/software/");

export default function Page() {
  const list = getSoftware();
  return (
    <>
      <PageHeader title="Software Directory" intro="We never host installers. Every download link goes to the developer's own page or release site." crumbs={[{ name: "Software", href: "/software/" }]} />
      <Directory noun="programs" categories={categories.software} facetLabel="Operating system" facets={["Windows", "macOS", "Linux", "Android", "iOS"]}
        entries={list.map((s) => ({
          slug: s.slug, name: s.name, category: s.category, facet: s.os.join("|"), featured: s.featured,
          text: `${s.name} ${s.description} ${s.category} ${s.features.join(" ")}`.toLowerCase(),
          card: <SoftwareCard item={s} heading="h2" />,
        }))} />
    </>
  );
}
