import settings from "@/data/settings.json";

export function Newsletter() {
  const action = settings.newsletterFormAction;
  return (
    <section className="wrap mt-16" aria-labelledby="newsletter-title">
      <div className="rounded-3xl bg-linear-to-br from-[#101828] via-[#14265a] to-[#0e4f66] px-6 py-10 text-white sm:px-12">
        <h2 id="newsletter-title" className="text-2xl font-extrabold sm:text-3xl">Tech tips by email</h2>
        <p className="mt-2 max-w-xl text-slate-200">Occasional guides and fixes in plain language.</p>
        <form action={action || undefined} method="post" target={action ? "_blank" : undefined} className="mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input id="nl-email" type="email" name={settings.newsletterEmailField} required disabled={!action} autoComplete="email" placeholder="you@example.com" className="field" />
          <button className="btn btn-primary" disabled={!action}>{action ? "Subscribe" : "Not open yet"}</button>
        </form>
        <p className="mt-3 text-sm text-slate-300">
          {action ? "Your address is sent to our email provider. See the Privacy Policy." : "Signups are not connected to an email service yet, so no addresses are collected."}
        </p>
      </div>
    </section>
  );
}
