import Link from "next/link";
import settings from "@/data/settings.json";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

const categories = [
  ["/ai-tools/", "AI Tools"], ["/guides/topic/windows/", "Windows Tips"], ["/software/", "Free Software"],
  ["/guides/topic/networking-basics/", "Networking"], ["/troubleshooting/", "Troubleshooting"], ["/guides/", "Technology Guides"],
];
const legal = [
  ["/privacy-policy/", "Privacy Policy"], ["/terms/", "Terms and Conditions"],
  ["/disclaimer/", "Disclaimer"], ["/editorial-policy/", "Editorial Policy"],
];

function Column({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h2>
      <ul className="mt-3">
        {links.map(([href, label]) => (
          <li key={href}><Link href={href} className="inline-block py-1.5 text-sm hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const social = settings.social as { label: string; url: string }[];
  return (
    <footer className="mt-20 bg-navy text-slate-300">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link href="/" className="text-white" aria-label="Gavixoo home"><Logo /></Link>
          <h2 className="sr-only">About Gavixoo</h2>
          <p className="mt-4 max-w-sm text-sm leading-6">{site.tagline} Plain-language help with AI tools, software, Windows and networks.</p>
          <h2 className="mt-6 text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
          <p className="mt-2 text-sm">
            {settings.contactEmail
              ? <a className="underline" href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              : <Link className="underline" href="/contact/">Contact page</Link>}
          </p>
          {social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {social.map((s) => <li key={s.url}><a className="underline" href={s.url} rel="me noopener" target="_blank">{s.label}</a></li>)}
            </ul>
          )}
        </div>
        <Column title="Quick links" links={nav.map((n) => [n.href, n.label])} />
        <Column title="Categories" links={categories} />
        <Column title="Legal" links={legal} />
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-5 text-xs">© {new Date().getFullYear()} Gavixoo. Product names and trademarks belong to their owners.</p>
      </div>
    </footer>
  );
}
