import Link from "next/link";
import { SearchBox } from "@/components/SearchBox";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">That address does not exist. Search, or go back to the homepage.</p>
      <div className="mt-6 flex justify-center"><SearchBox id="nf-q" /></div>
      <Link href="/" className="btn btn-ghost mt-5">Go to homepage</Link>
    </div>
  );
}
