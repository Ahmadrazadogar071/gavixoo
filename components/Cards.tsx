import Link from "next/link";
import { type AiTool, type Article, type Software, readingTime } from "@/lib/content";
import { formatDate } from "@/lib/util";
import { Icon } from "./Icon";

/** Text thumbnail. We do not copy third-party logos. */
export function Monogram({ name, size = 48 }: { name: string; size?: number }) {
  const hue = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 3;
  const bg = ["from-[#2563eb] to-[#1e3a8a]", "from-[#0e7490] to-[#155e75]", "from-[#334155] to-[#101828]"][hue];
  return (
    <span aria-hidden="true" style={{ width: size, height: size }} className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${bg} font-display text-lg font-extrabold text-white`}>
      {name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
    </span>
  );
}

export function ToolCard({ tool, heading: H = "h3" }: { tool: AiTool; heading?: "h2" | "h3" }) {
  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-center gap-3">
        <Monogram name={tool.name} />
        <div>
          <H className="text-lg font-bold"><Link href={`/ai-tools/${tool.slug}/`} className="hover:text-link">{tool.name}</Link></H>
          <p className="text-xs text-muted">{tool.category}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{tool.description}</p>
      <p className="mt-3 flex flex-wrap gap-2">
        {tool.pricing ? <span className="chip">{tool.pricing}</span> : <span className="chip-plain">Pricing not verified</span>}
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        <a href={tool.website} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Visit Tool <Icon name="external" size={16} /><span className="sr-only">: {tool.name} (opens in new tab)</span>
        </a>
        <Link href={`/ai-tools/${tool.slug}/`} className="btn btn-ghost">Details<span className="sr-only"> about {tool.name}</span></Link>
      </div>
    </article>
  );
}

export function SoftwareCard({ item, heading: H = "h3" }: { item: Software; heading?: "h2" | "h3" }) {
  return (
    <article className="card card-link flex h-full flex-col p-5">
      <div className="flex items-center gap-3">
        <Monogram name={item.name} />
        <div>
          <H className="text-lg font-bold"><Link href={`/software/${item.slug}/`} className="stretch">{item.name}</Link></H>
          <p className="text-xs text-muted">{item.category}</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
      <p className="mt-auto flex flex-wrap gap-2 pt-4">
        {item.os.map((o) => <span key={o} className="chip-plain">{o}</span>)}
      </p>
    </article>
  );
}

export function ArticleCard({ item, href, heading: H = "h3", level }: { item: Article; href: string; heading?: "h2" | "h3"; level?: string }) {
  return (
    <article className="card card-link flex h-full flex-col overflow-hidden">
      <img src={item.image} alt={item.imageAlt} width={640} height={320} loading="lazy" decoding="async" className="aspect-[2/1] w-full object-cover" />
      <div className="flex grow flex-col p-5">
        <p className="flex flex-wrap gap-2">
          <span className="chip">{item.category}</span>
          {level && <span className="chip-plain">{level}</span>}
          {item.demo && <span className="chip-plain">Demo content</span>}
        </p>
        <H className="mt-3 text-lg font-bold"><Link href={href} className="stretch">{item.title}</Link></H>
        <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-muted"><time dateTime={item.date}>{formatDate(item.date)}</time> · {readingTime(item.body)} min read</p>
      </div>
    </article>
  );
}
