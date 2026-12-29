import { ContactForm } from "@/components/ContactForm";
import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
import settings from "@/data/settings.json";
export const metadata = pageMeta("Contact Us", "Contact Gavixoo with questions, corrections and suggestions.", "/contact/");
export default function Page() {
  const { contactEmail, contactFormEndpoint } = settings;
  return (
    <ProsePage title="Contact Us" path="/contact/" intro="Questions, corrections and suggestions for tools or guides are welcome.">
      {contactEmail && <p>Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}
      {contactFormEndpoint && <ContactForm endpoint={contactFormEndpoint} />}
      {!contactEmail && !contactFormEndpoint && (
        <p className="notice">Contact details have not been set up for this preview yet. No form is shown because there is nowhere to deliver a message.</p>
      )}
      <h2>When reporting an error</h2>
      <p>Please include the page address, what is wrong and, if you can, a link to an official source.</p>
    </ProsePage>
  );
}
