import Link from "next/link";
import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("About Gavixoo", "What Gavixoo is, who it is for and how its content is written.", "/about/");
export default function Page() {
  return (
    <ProsePage title="About Gavixoo" path="/about/" intro="Smart Technology. Simple Solutions.">
      <h2>What we do</h2>
      <p>Gavixoo is a technology platform that brings together an AI tools directory, a software directory, how-to guides and troubleshooting help.</p>
      <h2>Who it is for</h2>
      <ul><li>Students and beginners who want plain explanations.</li><li>Windows and computer users with a problem to fix.</li><li>IT professionals looking for a quick reference.</li><li>Anyone comparing AI tools and software.</li></ul>
      <h2>How we work</h2>
      <ul><li>Links go to official sources.</li><li>Pricing is shown only when checked, with the date.</li><li>Sample content is labelled as demo content.</li></ul>
      <p>Read the <Link href="/editorial-policy/">Editorial Policy</Link> or <Link href="/contact/">get in touch</Link>.</p>
    </ProsePage>
  );
}
