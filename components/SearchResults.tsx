"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { search } from "@/lib/search";
import type { SearchDoc } from "@/lib/search-types";

const types = ["All", "AI Tools", "Software", "Articles", "Tutorials", "Troubleshooting"];
const suggestions = ["wifi no internet", "slow computer", "windows 10", "password", "video", "router", "cctv"];

export function SearchResults() {
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    const read = () => setQ(new URLSearchParams(window.location.search).get("q") ?? "");
    read();
    window.addEventListener("popstate", read);
    fetch("/search-index.json").then((r) => (r.ok ? r.json() : Promise.reject())).then(setDocs).catch(() => setFailed(true));
    return () => window.removeEventListener("popstate", read);
  }, []);

  function update(value: string) {
    setQ(value);
    window.history.replaceState(window.history.state, "", value ? `?q=${encodeURIComponent(value)}` : window.location.pathname);
  }

  const results = docs ? search(docs, q) : [];
  const shown = type === "All" ? results : results.filter((r) => r.type === type);
  const chips = (
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {suggestions.map((s) => <button key={s} type="button" className="btn btn-ghost" onClick={() => { setType("All"); update(s); }}>{s}</button>)}
    </div>
  );

  return (
    <div className="wrap mt-8 max-w-3xl">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="sq" className="mb-1 block text-sm font-medium">Search all of Gavixoo</label>
        <input id="sq" type="search" className="field" value={q} onChange={(e) => update(e.target.value)} placeholder="Type to search…" />
      </form>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter results by type">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`btn ${type === t ? "btn-primary" : "btn-ghost"}`}>
            {t}{q && docs ? ` (${t === "All" ? results.length : results.filter((r) => r.type === t).length})` : ""}
          </button>
        ))}
      </div>
      <p role="status" className="mt-5 text-sm text-muted">
        {failed ? "Search could not load. Check your connection and reload the page." : !docs ? "Loading search…" : q ? `${shown.length} result${shown.length === 1 ? "" : "s"} for “${q}”` : ""}
      </p>
      {docs && !q && <div className="card mt-2 p-8 text-center"><h2 className="text-lg font-bold">Try one of these</h2>{chips}</div>}
      {docs && q && !shown.length && (
        <div className="card mt-2 p-8 text-center">
          <h2 className="text-lg font-bold">Nothing found</h2>
          <p className="mt-2 text-muted">{results.length ? "There are matches in other types. Choose All." : "Check the spelling, use fewer words or try a suggestion."}</p>
          {chips}
        </div>
      )}
      <ul className="mt-3 space-y-3">
        {shown.map((r) => (
          <li key={r.url} className="card card-link p-4">
            <span className="chip">{r.type}</span>
            <h2 className="mt-2 text-lg font-bold"><Link href={r.url} className="stretch">{r.title}</Link></h2>
            <p className="mt-1 text-sm text-muted">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
