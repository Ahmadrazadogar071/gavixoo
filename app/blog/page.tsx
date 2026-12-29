import { BlogList } from "@/components/BlogList";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Blog", "Articles from Gavixoo on AI, Windows, security and productivity.", "/blog/");
export default function Page() { return <BlogList />; }
