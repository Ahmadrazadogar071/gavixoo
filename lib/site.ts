import type { Metadata } from "next";
import settings from "@/data/settings.json";

export const site = {
  name: "Gavixoo",
  tagline: "Smart Technology. Simple Solutions.",
  description: "Gavixoo helps students, beginners and IT professionals find AI tools and software, follow clear tech guides and fix common computer problems.",
  url: settings.siteUrl.replace(/\/$/, ""),
};
export const nav = [
  { href: "/", label: "Home" },
  { href: "/ai-tools/", label: "AI Tools" },
  { href: "/software/", label: "Software" },
  { href: "/guides/", label: "Tech Guides" },
  { href: "/troubleshooting/", label: "Troubleshooting" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact Us" },
];

export function pageMeta(title: string, description: string, path: string, extra: { type?: "article"; image?: string; noindex?: boolean } = {}): Metadata {
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "Gavixoo: Smart Technology. Simple Solutions." }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: extra.type ?? "website", images, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    ...(extra.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
