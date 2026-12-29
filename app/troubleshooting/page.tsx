import { GuideList } from "@/components/GuideList";
import { SearchBox } from "@/components/SearchBox";
import { PageHeader, Section } from "@/components/Ui";
import { getGuides } from "@/lib/content";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Troubleshooting", "Fix Wi-Fi, internet, Windows errors, slow computers and software installation problems with step-by-step checks.", "/troubleshooting/");

export default function Page() {
  return (
    <>
      <PageHeader title="Troubleshooting" intro="Start with the simplest check and work down. Back up important files before making bigger changes." crumbs={[{ name: "Troubleshooting", href: "/troubleshooting/" }]}>
        <div className="mt-5"><SearchBox id="ts-q" /></div>
      </PageHeader>
      <Section title="Common problems"><GuideList guides={getGuides().filter((g) => g.type === "troubleshooting")} /></Section>
    </>
  );
}
