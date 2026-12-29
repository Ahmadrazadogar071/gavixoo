import Link from "next/link";
import { GuideList } from "@/components/GuideList";
import { PageHeader, Section } from "@/components/Ui";
import { getGuides } from "@/lib/content";
import { pageMeta } from "@/lib/site";
import categories from "@/data/categories.json";

export const metadata = pageMeta("Tech Guides", "Beginner and advanced guides on Windows, Wi-Fi, hardware, networking, routers, software installation, CCTV and computer errors.", "/guides/");

export default function Page() {
  const guides = getGuides();
  return (
    <>
      <PageHeader title="Tech Guides" intro="Clear, step-by-step articles. Advanced configuration guides are labelled so you know what you are getting into." crumbs={[{ name: "Tech Guides", href: "/guides/" }]} />
      <Section title="Topics">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.guideTopics.map((t) => (
            <li key={t.slug} className="card card-link p-4">
              <h3 className="font-bold"><Link className="stretch" href={`/guides/topic/${t.slug}/`}>{t.name}</Link></h3>
              <p className="mt-1 text-sm text-muted">{t.description}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Beginner guides"><GuideList guides={guides.filter((g) => g.level === "Beginner")} /></Section>
      <Section title="Advanced guides"><GuideList guides={guides.filter((g) => g.level === "Advanced")} /></Section>
    </>
  );
}
