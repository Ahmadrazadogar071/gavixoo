import Link from "next/link";
import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Terms and Conditions", "The terms for using the Gavixoo website.", "/terms/");
export default function Page() {
  return (
    <ProsePage title="Terms and Conditions" path="/terms/" intro="Last updated 29 December 2026.">
      <h2>Using the site</h2><p>You may read and share links to Gavixoo for lawful purposes. Do not attempt to disrupt the site or copy it wholesale.</p>
      <h2>Content</h2><p>Gavixoo's original text and graphics may not be republished in full without permission. Product names and trademarks belong to their owners.</p>
      <h2>Third-party tools and software</h2><p>We link to other websites but do not control them. Their own terms and licences apply to what you download or sign up for.</p>
      <h2>No warranty</h2><p>Content is provided as is, without promises that it is complete, current or suitable for your situation. See the <Link href="/disclaimer/">Disclaimer</Link>.</p>
      <h2>Liability</h2><p>To the extent the law allows, Gavixoo is not responsible for loss arising from use of the site or third-party products.</p>
      <h2>Changes</h2><p>These terms may be updated. The date above shows the latest version.</p>
    </ProsePage>
  );
}
