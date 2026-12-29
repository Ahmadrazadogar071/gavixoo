"use client";
import { useEffect, useState } from "react";

export type Entry = { slug: string; name: string; text: string; category: string; facet: string; featured: boolean; card: React.ReactNode };

/** Cards are rendered on the server; this only shows, hides and reorders them. */
export function Directory({ entries, categories, facetLabel, facets, noun }: { entries: Entry[]; categories: string[]; facetLabel: string; facets: string[]; noun: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [facet, setFacet] = useState("");
  const [sort, setSort] = useState("az");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setCat(p.get("category") ?? "");
  }, []);

  const shown = entries
    .filter((e) => (!cat || e.category === cat) && (!facet || e.facet.split("|").includes(facet)) && e.text.includes(q.trim().toLowerCase()))
    .sort((a, b) =>
      sort === "za" ? b.name.localeCompare(a.name)
      : sort === "featured" ? Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name)
      : a.name.localeCompare(b.name));
  const reset = () => { setQ(""); setCat(""); setFacet(""); setSort("az"); };
  const select = (id: string, label: string, value: string, set: (v: string) => void, all: string, options: string[]) => (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => set(e.target.value)}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div className="wrap mt-8">
      <div className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="dq" className="mb-1 block text-sm font-medium">Search {noun}</label>
          <input id="dq" type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or keyword" />
        </div>
        {select("dc", "Category", cat, setCat, "All categories", categories)}
        {select("df", facetLabel, facet, setFacet, "Any", facets)}
        <div>
          <label htmlFor="ds" className="mb-1 block text-sm font-medium">Sort</label>
          <select id="ds" className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="az">Name A to Z</option>
            <option value="za">Name Z to A</option>
            <option value="featured">Featured first</option>
          </select>
        </div>
      </div>
      <p className="my-4 text-sm text-muted" role="status">{shown.length} of {entries.length} {noun}</p>
      {shown.length ? (
        <ul className="grid-cards">{shown.map((e) => <li key={e.slug}>{e.card}</li>)}</ul>
      ) : (
        <div className="card p-10 text-center">
          <h2 className="text-xl font-bold">No {noun} match</h2>
          <p className="mt-2 text-muted">Try a different word or clear the filters.</p>
          <button type="button" className="btn btn-primary mt-4" onClick={reset}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
