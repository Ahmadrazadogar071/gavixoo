"use client";
import { useState } from "react";

export function Share({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState("");
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [
    ["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
  ];
  async function copy() {
    try { await navigator.clipboard.writeText(window.location.href); setStatus("Link copied"); }
    catch { setStatus("Copy the address from your browser bar"); }
  }
  return (
    <div className="mt-10 border-t border-line pt-5">
      <h2 className="text-sm font-bold uppercase tracking-wider">Share this article</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {links.map(([n, href]) => <a key={n} className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer">{n}<span className="sr-only"> (opens in new tab)</span></a>)}
        <button type="button" className="btn btn-ghost" onClick={copy}>Copy link</button>
      </div>
      <p role="status" className="mt-2 text-sm text-muted">{status}</p>
    </div>
  );
}
