import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, Renderer } from "marked";
import categories from "@/data/categories.json";
import { slugify } from "./util";

type Base = { slug: string; body: string; demo: boolean; featured: boolean; draft: boolean };
export type AiTool = Base & {
  name: string; description: string; category: string; website: string;
  pricing?: "Free" | "Freemium" | "Paid"; pricingNote?: string; pricingSource?: string; pricingChecked?: string;
  features: string[]; useCases: string[]; pros: string[]; limitations: string[]; alternatives: string[];
};
export type Software = Base & {
  name: string; description: string; category: string; download: string; licence: string;
  os: string[]; features: string[]; install: string[]; safety: string[]; alternatives: string[];
};
export type Article = Base & {
  title: string; excerpt: string; category: string; date: string; updated: string; author: string; image: string; imageAlt: string;
  related: string[]; faq: { q: string; a: string }[];
};
export type Guide = Article & { type: "guide" | "tutorial" | "troubleshooting"; topic: string; level: "Beginner" | "Advanced" };

const root = path.join(process.cwd(), "content");

function fail(file: string, msg: string): never {
  throw new Error(`Content error in content/${file}: ${msg}`);
}

const toDate = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));

/** Read a folder of Markdown files. The build stops with a clear message if a required field is missing. */
function load<T extends Base>(dir: string, required: string[], lists: string[]): T[] {
  return fs
    .readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(root, dir, f), "utf8"));
      for (const key of required) if (!data[key]) fail(`${dir}/${f}`, `"${key}" is required`);
      for (const key of lists) data[key] = data[key] ?? [];
      for (const key of ["date", "updated", "pricingChecked"]) if (data[key]) data[key] = toDate(data[key]);
      for (const key of ["website", "download", "pricingSource"])
        if (data[key] && !String(data[key]).startsWith("https://")) fail(`${dir}/${f}`, `"${key}" must start with https://`);
      return {
        ...data, slug: f.slice(0, -3), body: content,
        demo: !!data.demo, featured: !!data.featured, draft: !!data.draft,
      } as unknown as T;
    })
    .filter((x) => !x.draft);
}

function checkCategory(kind: string, items: { slug: string; category: string }[], allowed: string[]) {
  for (const i of items) if (!allowed.includes(i.category)) fail(`${kind}/${i.slug}.md`, `unknown category "${i.category}". Add it to data/categories.json or pick: ${allowed.join(", ")}`);
}

export function getTools(): AiTool[] {
  const list = load<AiTool>("ai-tools", ["name", "description", "category", "website"], ["features", "useCases", "pros", "limitations", "alternatives"]);
  checkCategory("ai-tools", list, categories.aiTools);
  for (const t of list) if (t.pricing && (!t.pricingSource || !t.pricingChecked)) fail(`ai-tools/${t.slug}.md`, "pricing needs pricingSource and pricingChecked, or remove it");
  return list.sort((a, b) => a.name.localeCompare(b.name));
}

export function getSoftware(): Software[] {
  const list = load<Software>("software", ["name", "description", "category", "download", "licence"], ["os", "features", "install", "safety", "alternatives"]);
  checkCategory("software", list, categories.software);
  return list.sort((a, b) => a.name.localeCompare(b.name));
}

const byDate = (a: Article, b: Article) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
const ARTICLE = ["title", "excerpt", "date", "author", "image", "imageAlt"];

export function getGuides(): Guide[] {
  const list = load<Guide>("guides", [...ARTICLE, "type", "topic", "level"], ["related", "faq"]);
  for (const g of list) {
    const topic = categories.guideTopics.find((t) => t.slug === g.topic);
    if (!topic) fail(`guides/${g.slug}.md`, `unknown topic "${g.topic}"`);
    g.category = topic.name;
    g.updated = g.updated || g.date;
  }
  return list.sort(byDate);
}

export function getPosts(): Article[] {
  const list = load<Article>("blog", [...ARTICLE, "category"], ["related", "faq"]);
  checkCategory("blog", list, categories.blog);
  return list.map((p) => ({ ...p, updated: p.updated || p.date })).sort(byDate);
}

export const guideUrl = (g: Guide) => `/${g.type === "troubleshooting" ? "troubleshooting" : "guides"}/${g.slug}/`;
export const readingTime = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

/** Markdown to HTML with heading anchors, plus the table of contents. */
export function renderMarkdown(md: string) {
  const toc: { id: string; text: string }[] = [];
  const renderer = new Renderer();
  renderer.heading = function ({ tokens, depth, text }) {
    const id = slugify(text);
    if (depth === 2) toc.push({ id, text: text.replace(/[`*]/g, "") });
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
  };
  renderer.table = function (token) {
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="Table">${Renderer.prototype.table.call(this, token)}</div>`;
  };
  renderer.image = ({ href, text }) => `<img src="${href}" alt="${text}" loading="lazy" decoding="async" width="800" height="300">`;
  return { html: marked.parse(md, { renderer, async: false }) as string, toc };
}
