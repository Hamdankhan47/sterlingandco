"use client";

import { FormEvent, useState } from "react";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const telephone = String(form.get("telephone") ?? "");
    if (!email.includes("@")) {
      setError("Please enter a valid business email address.");
      return;
    }
    if (telephone && !/^[+\d\s().-]{7,20}$/.test(telephone)) {
      setError("Please enter a valid telephone number.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: String(form.get("name") ?? ""),
          businessName: String(form.get("business") ?? ""),
          businessEmail: email,
          telephone,
          businessType: String(form.get("businessType") ?? ""),
          service: String(form.get("service") ?? ""),
          requirements: String(form.get("description") ?? ""),
          preferredContactMethod: String(form.get("contactMethod") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setError(payload?.error ?? "The enquiry could not be submitted.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("The enquiry could not be submitted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border-l-2 border-accent bg-secondary/50 px-6 py-7">
        <h2 className="text-xl font-semibold">Thank you for your enquiry</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Your enquiry was submitted successfully and is ready to be reviewed by an authorised team member.
        </p>
      </div>
    );
  }

  const fieldClass = "mt-2 h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Full name *<input className={fieldClass} name="name" required autoComplete="name" /></label>
        <label className="text-sm font-medium">Business name *<input className={fieldClass} name="business" required autoComplete="organization" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Business email *<input className={fieldClass} name="email" type="email" required autoComplete="email" /></label>
        <label className="text-sm font-medium">Telephone number<input className={fieldClass} name="telephone" type="tel" autoComplete="tel" /></label>
      </div>
      <label className="text-sm font-medium">Type of business *<input className={fieldClass} name="businessType" required /></label>
      <label className="text-sm font-medium">Service interested in *
        <select className={fieldClass} name="service" required defaultValue="">
          <option value="" disabled>Select a service</option>
          <option>Accounting</option><option>Advisory</option><option>Assurance</option><option>Bookkeeping</option>
          <option>Company Secretarial</option><option>Consulting &amp; IT</option><option>Other Services</option>
          <option>Payroll</option><option>Tax &amp; Compliance</option>
        </select>
      </label>
      <label className="text-sm font-medium">Brief description of requirements *
        <textarea className="mt-2 min-h-32 w-full rounded-md border border-input bg-background px-3 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" name="description" required />
      </label>
      <label className="text-sm font-medium">Preferred contact method *
        <select className={fieldClass} name="contactMethod" required defaultValue="">
          <option value="" disabled>Select a method</option>
          <option>Email</option><option>Telephone</option>
        </select>
      </label>
      <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
        <input type="checkbox" required className="mt-1 accent-[var(--accent)]" />
        I agree that Sterling & CO may use these details to respond to this enquiry, subject to the privacy notice.
      </label>
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">{error}</p>}
      <button type="submit" disabled={submitting} className="h-12 rounded-md bg-accent px-5 text-sm font-semibold text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60">
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
