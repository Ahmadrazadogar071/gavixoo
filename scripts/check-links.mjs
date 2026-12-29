// Run after `npm run build`: checks internal links, #anchors, images, and basic metadata on every page.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const pages = fs.readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html") && !f.startsWith("_") && !f.startsWith("404"));
const html = new Map(pages.map((f) => ["/" + f.replace(/\\/g, "/").replace(/index\.html$/, ""), fs.readFileSync(path.join(out, f), "utf8")]));
const problems = [], titles = new Map(), descriptions = new Map();

for (const [url, doc] of html) {
  for (const m of doc.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const ref = m[1].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|data:)/.test(ref)) continue;
    const u = new URL(ref, "http://x" + url);
    const target = path.join(out, decodeURIComponent(u.pathname));
    const exists = fs.existsSync(target) && (!fs.statSync(target).isDirectory() || fs.existsSync(path.join(target, "index.html")));
    if (!exists) problems.push(`${url}: missing ${ref}`);
    else if (u.hash && html.has(u.pathname) && !html.get(u.pathname).includes(`id="${u.hash.slice(1)}"`)) problems.push(`${url}: missing anchor ${ref}`);
  }
  const title = doc.match(/<title>(.*?)<\/title>/)?.[1];
  const desc = doc.match(/<meta name="description" content="(.*?)"/)?.[1];
  if (!title) problems.push(`${url}: no title`); else (titles.get(title) ?? titles.set(title, []).get(title)).push(url);
  if (!desc) problems.push(`${url}: no description`); else (descriptions.get(desc) ?? descriptions.set(desc, []).get(desc)).push(url);
  if (!doc.includes('rel="canonical"')) problems.push(`${url}: no canonical`);
  if ((doc.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${url}: needs exactly one h1`);
  for (const img of doc.match(/<img\b[^>]*>/g) || []) if (!/\salt="/.test(img)) problems.push(`${url}: image without alt`);
  for (const j of doc.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { JSON.parse(j[1]); } catch { problems.push(`${url}: bad JSON-LD`); }
}
for (const [t, u] of titles) if (u.length > 1) problems.push(`duplicate title "${t}": ${u.join(", ")}`);
for (const [d, u] of descriptions) if (u.length > 1) problems.push(`duplicate description: ${u.join(", ")}`);

console.log(`${html.size} pages checked, ${problems.length} problems`);
problems.forEach((p) => console.log(" - " + p));
process.exit(problems.length ? 1 : 0);
