import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/Ui";
import { site } from "@/lib/site";
import settings from "@/data/settings.json";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Gavixoo: Smart Technology. Simple Solutions.", template: "%s | Gavixoo" },
  description: site.description,
  applicationName: site.name,
  ...(settings.allowIndexing ? {} : { robots: { index: false, follow: true } }),
  ...(settings.googleSiteVerification ? { verification: { google: settings.googleSiteVerification } } : {}),
};
export const viewport: Viewport = { themeColor: "#101828" };

const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        {!settings.allowIndexing && <aside aria-label="Preview notice" className="bg-navy px-4 py-1.5 text-center text-xs text-white">Preview build with demo content. Search engines are asked not to index it.</aside>}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.png`, slogan: site.tagline }} />
        {settings.gaMeasurementId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${settings.gaMeasurementId}`} strategy="lazyOnload" />
            <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${settings.gaMeasurementId}')`}</Script>
          </>
        )}
        {settings.cloudflareAnalyticsToken && (
          <Script src="https://static.cloudflareinsights.com/beacon.min.js" strategy="lazyOnload" data-cf-beacon={JSON.stringify({ token: settings.cloudflareAnalyticsToken })} />
        )}
      </body>
    </html>
  );
}
