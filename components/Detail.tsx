import Link from "next/link";

export function List({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) {
  if (!items.length) return null;
  const L = ordered ? "ol" : "ul";
  return (<><h2>{title}</h2><L>{items.map((i) => <li key={i}>{i}</li>)}</L></>);
}
export function Alternatives({ items }: { items: { href: string; name: string; description: string }[] }) {
  if (!items.length) return null;
  return (
    <><h2>Alternatives</h2>
      <ul>{items.map((i) => <li key={i.href}><Link href={i.href}>{i.name}</Link>: {i.description}</li>)}</ul></>
  );
}
