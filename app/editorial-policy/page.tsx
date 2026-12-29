import Link from "next/link";
import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Editorial Policy", "How Gavixoo writes, checks and corrects its content.", "/editorial-policy/");
export default function Page() {
  return (
    <ProsePage title="Editorial Policy" path="/editorial-policy/">
      <h2>Sources</h2><p>Facts about products, prices and support dates are checked against the maker's own pages where possible.</p>
      <h2>Safety</h2><p>Guides are labelled Beginner or Advanced. Steps that could lose data or cut connectivity carry a warning.</p>
      <h2>Demo content</h2><p>Items labelled demo content are samples for this preview. They should be reviewed and tested before being presented as finished editorial work.</p>
      <h2>AI assistance</h2><p>The initial demo content was drafted with AI assistance and needs human review.</p>
      <h2>Independence</h2><p>If paid placements or affiliate links are introduced, they will be clearly marked.</p>
      <h2>Corrections</h2><p>Report mistakes through the <Link href="/contact/">contact page</Link>. Corrected articles get a new updated date.</p>
    </ProsePage>
  );
}
