import type { SearchDoc } from "./search-types";

const stop = new Set(["a", "an", "the", "to", "of", "my", "is", "how", "do", "i", "on", "in", "for", "and", "but", "not"]);
export const normalise = (s: string) => s.toLowerCase().replace(/wi[\s-]?fi/g, "wifi").replace(/[^a-z0-9+]+/g, " ").trim();

/** Every word must match somewhere (word start). Title matches rank highest. */
export function search(docs: SearchDoc[], query: string) {
  let words = normalise(query).split(" ").filter(Boolean);
  if (words.some((w) => !stop.has(w))) words = words.filter((w) => !stop.has(w));
  if (!words.length) return [];
  return docs
    .map((d) => {
      const fields: [string, number][] = [[normalise(d.title), 10], [normalise(d.text), 4], [normalise(d.keywords), 1]];
      let score = 0;
      for (const w of words) {
        const hit = fields.find(([f]) => ` ${f}`.includes(` ${w}`));
        if (!hit) return { d, score: 0 };
        score += hit[1];
      }
      return { d, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.d.title.localeCompare(b.d.title))
    .map((r) => r.d);
}
