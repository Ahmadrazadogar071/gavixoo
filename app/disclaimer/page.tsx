import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Disclaimer", "Limits of the information published on Gavixoo.", "/disclaimer/");
export default function Page() {
  return (
    <ProsePage title="Disclaimer" path="/disclaimer/">
      <h2>General information</h2><p>Gavixoo gives general technology information, not professional advice for your particular system.</p>
      <h2>Make changes with care</h2><p>Back up important data before changing settings or running commands. On work or school equipment, ask your IT team first.</p>
      <h2>Accuracy</h2><p>Software, prices and menus change. Confirm important details with the official provider.</p>
      <h2>Independence</h2><p>Listing a product is not an endorsement by its maker, and Gavixoo does not claim partnership with the companies listed.</p>
    </ProsePage>
  );
}
