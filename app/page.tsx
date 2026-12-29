import Link from "next/link";
import { ArticleCard, ToolCard } from "@/components/Cards";
import { Icon } from "@/components/Icon";
import { Newsletter } from "@/components/Newsletter";
import { SearchBox } from "@/components/SearchBox";
import { Section } from "@/components/Ui";
import { getGuides, getTools, guideUrl, readingTime } from "@/lib/content";
import { pageMeta, site } from "@/lib/site";

export const metadata = { ...pageMeta("Gavixoo: AI Tools, Software and Tech Guides", site.description, "/"), title: { absolute: "Gavixoo: AI Tools, Software and Tech Guides" } };

const categories = [
  { href: "/ai-tools/", icon: "spark", name: "AI Tools", text: "Assistants for writing, images, video, code and research." },
  { href: "/guides/topic/windows/", icon: "windows", name: "Windows Tips", text: "Settings, updates and support dates explained." },
  { href: "/software/", icon: "download", name: "Free Software", text: "Free programs, linked to their official sources." },
  { href: "/guides/topic/networking-basics/", icon: "network", name: "Networking", text: "IP addresses, DNS and DHCP without the jargon." },
  { href: "/troubleshooting/", icon: "wrench", name: "Troubleshooting", text: "Step-by-step fixes for common problems." },
  { href: "/guides/", icon: "book", name: "Technology Guides", text: "Beginner and advanced how-to articles." },
];
const fixes = [
  { slug: "wifi-keeps-dropping", icon: "wifi", name: "WiFi Problems" },
  { slug: "repair-windows-system-files", icon: "alert", name: "Windows Errors" },
  { slug: "wifi-connected-no-internet", icon: "globe", name: "Internet Connectivity" },
  { slug: "slow-computer", icon: "gauge", name: "Computer Performance" },
  { slug: "software-will-not-install", icon: "package", name: "Software Installation" },
];

export default function Home() {
  const tools = getTools().filter((t) => t.featured).slice(0, 6);
  const guides = getGuides();
  const latest = guides.filter((g) => g.type !== "troubleshooting").slice(0, 3);
  const tutorials = guides.filter((g) => g.type === "tutorial" && g.featured).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(6_182_212/.18),transparent)]" />
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
          <div>
            <p className="chip">{site.tagline}</p>
            <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl lg:text-[3.4rem]">
              Discover Smarter Technology with <span className="bg-linear-to-r from-[#2563eb] to-[#0891b2] bg-clip-text text-transparent">Gavixoo</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">Find useful AI tools and software, learn how your technology works and fix everyday computer and network problems.</p>
            <div className="mt-7"><SearchBox id="hero-q" /></div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/ai-tools/" className="btn btn-primary">Explore AI Tools</Link>
              <Link href="/guides/" className="btn btn-ghost">Read Tech Guides</Link>
            </div>
          </div>
          <img src="/images/hero.svg" alt="Illustration of a laptop connected to a router, a shield and an AI chip" width={560} height={440} className="mx-auto h-auto w-full max-w-lg" fetchPriority="high" />
        </div>
      </section>

      <Section title="Browse by category">
        <ul className="grid-cards">
          {categories.map((c) => (
            <li key={c.name} className="card card-link flex gap-4 p-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-chip text-link"><Icon name={c.icon} size={22} /></span>
              <div>
                <h3 className="text-lg font-bold"><Link href={c.href} className="stretch">{c.name}</Link></h3>
                <p className="mt-1 text-sm leading-6 text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Featured AI tools" intro="Official links. Pricing shown only where we checked it." href="/ai-tools/" linkLabel="All AI tools">
        <ul className="grid-cards">{tools.map((t) => <li key={t.slug}><ToolCard tool={t} /></li>)}</ul>
      </Section>

      <Section title="Latest tech guides" href="/guides/" linkLabel="All guides">
        <ul className="grid-cards">{latest.map((g) => <li key={g.slug}><ArticleCard item={g} href={guideUrl(g)} level={g.level} /></li>)}</ul>
      </Section>

      <Section title="Popular tutorials" intro="Good places to start, picked by the editor.">
        <ol className="grid gap-4 md:grid-cols-3">
          {tutorials.map((g, i) => (
            <li key={g.slug} className="card card-link flex gap-4 p-5">
              <span aria-hidden="true" className="font-display text-3xl font-extrabold text-link">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-bold"><Link href={guideUrl(g)} className="stretch">{g.title}</Link></h3>
                <p className="mt-1 text-sm text-muted">{g.level} · {readingTime(g.body)} min read</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Fix a problem" intro="Jump straight to the steps." href="/troubleshooting/" linkLabel="All troubleshooting">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {fixes.map((f) => (
            <li key={f.slug} className="card card-link p-5 text-center last:col-span-2 lg:last:col-span-1">
              <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-chip text-link"><Icon name={f.icon} size={24} /></span>
              <h3 className="mt-3 text-sm font-bold"><Link href={`/troubleshooting/${f.slug}/`} className="stretch">{f.name}</Link></h3>
            </li>
          ))}
        </ul>
      </Section>

      <Newsletter />
    </>
  );
}
