"use client";
import { useState } from "react";

export function ContactForm({ endpoint }: { endpoint: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={submit} action={endpoint} method="post" className="card space-y-4 p-5">
      <div><label htmlFor="cn" className="mb-1 block font-medium">Name</label><input id="cn" name="name" required autoComplete="name" className="field" /></div>
      <div><label htmlFor="ce" className="mb-1 block font-medium">Email</label><input id="ce" name="email" type="email" required autoComplete="email" className="field" /></div>
      <div><label htmlFor="cm" className="mb-1 block font-medium">Message</label><textarea id="cm" name="message" required rows={6} className="field py-3" /></div>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">{state === "sent" ? "Thank you. Your message was sent." : state === "error" ? "The message could not be sent. Please try again later." : ""}</p>
    </form>
  );
}
