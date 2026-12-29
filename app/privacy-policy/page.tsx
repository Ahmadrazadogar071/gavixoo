import Link from "next/link";
import { ProsePage } from "@/components/Prose";
import { pageMeta } from "@/lib/site";
import settings from "@/data/settings.json";
export const metadata = pageMeta("Privacy Policy", "How Gavixoo handles information when you use the website.", "/privacy-policy/");
export default function Page() {
  return (
    <ProsePage title="Privacy Policy" path="/privacy-policy/" intro="Last updated 29 December 2026.">
      <h2>Summary</h2>
      <p>You can browse Gavixoo without an account. {settings.gaMeasurementId || settings.cloudflareAnalyticsToken ? "We use analytics, described below." : "We do not currently run analytics or advertising trackers."}</p>
      <h2>Information stored on your device</h2>
      <p>Your light or dark mode choice is saved in your browser's local storage. It is not sent to us.</p>
      <h2>Search</h2>
      <p>Search runs in your browser. Your search words appear in the page address, so the hosting provider may record them in request logs.</p>
      <h2>Hosting logs</h2>
      <p>The company hosting this site may process technical data such as IP address, browser type and pages requested to deliver and protect the service.</p>
      {settings.gaMeasurementId && (<><h2>Google Analytics</h2><p>We use Google Analytics to measure visits. It sets cookies and sends usage data to Google. You can block it with your browser settings or a content blocker.</p></>)}
      {settings.cloudflareAnalyticsToken && (<><h2>Cloudflare Web Analytics</h2><p>We use Cloudflare Web Analytics to count visits and measure page speed.</p></>)}
      <h2>Contact form and newsletter</h2>
      <p>{settings.contactFormEndpoint ? "Messages you send are processed by our form provider so we can reply." : "No contact form is currently connected."} {settings.newsletterFormAction ? "Newsletter addresses are processed by our email provider, and you can unsubscribe at any time." : "No newsletter service is currently connected."}</p>
      <h2>Links to other sites</h2>
      <p>Other websites have their own privacy practices.</p>
      <h2>Your questions</h2>
      <p>Use the <Link href="/contact/">contact page</Link> to ask about your information or request deletion of a message you sent.</p>
    </ProsePage>
  );
}
