"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { inquiryCategories, validateContact, type FieldErrors } from "@/lib/validation";
import { track, trackFormLeadConversion } from "@/lib/analytics";
import { site } from "@/lib/config";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-xl border bg-bg px-4 py-3.5 text-base text-ink placeholder:text-muted/70 focus:border-accent";

/**
 * Where submissions are POSTed (JSON). The site is hosted statically, so this must be an
 * external form/CRM endpoint. When unset, the form is replaced by a call prompt rather
 * than accepting messages that could not be delivered.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export default function ContactForm() {
  const startedAt = useRef(Date.now());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      category: String(fd.get("category") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };
    const { errors: errs } = validateContact(payload);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch(ENDPOINT!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message ?? `We couldn't send your inquiry. Please call ${site.phone.display}.`);
        setStatus("error");
        return;
      }
      // A completed form submission is a real lead, unlike a tel: link tap.
      track("contact_form_submit", { form: "contact_us", category: payload.category });
      trackFormLeadConversion();
      setStatus("sent");
    } catch {
      setServerError(`We couldn't reach the server. Please try again or call ${site.phone.display}.`);
      setStatus("error");
    }
  }

  if (!ENDPOINT) {
    return (
      <div className="rounded-3xl border border-line bg-card p-7 sm:p-8">
        <h3 className="text-xl font-extrabold">Online inquiries are not available right now</h3>
        <p className="mt-2 text-muted">
          Please call us and a representative will help directly.
        </p>
        <a href={site.phone.href} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-amber px-6 font-extrabold text-[#1a1200]">
          Call {site.phone.display}
        </a>
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" aria-hidden />
        <h3 className="mt-4 text-2xl font-extrabold">Inquiry sent</h3>
        <p className="mt-2 text-muted">
          Thanks. We received your message and will reply by email. For a faster answer, call{" "}
          <a className="font-bold text-ink underline" href={site.phone.href}>{site.phone.display}</a>.
        </p>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1.5 text-sm font-semibold text-[#ff8a8a]">{errors[k]}</p>
    ) : null;
  const bd = (k: keyof FieldErrors) => (errors[k] ? "border-[#ff6b6b]" : "border-line");
  const aria = (k: keyof FieldErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="font-bold">Name</label>
          <input id="name" name="name" autoComplete="name" maxLength={100} className={`${field} ${bd("name")}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="font-bold">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} className={`${field} ${bd("email")}`} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="category" className="font-bold">Inquiry category</label>
          <select id="category" name="category" defaultValue="" className={`${field} ${bd("category")}`} {...aria("category")}>
            <option value="" disabled>Choose one</option>
            {inquiryCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
          {err("category")}
        </div>
        <div>
          <label htmlFor="message" className="font-bold">Message</label>
          <textarea id="message" name="message" rows={5} maxLength={2000} className={`${field} ${bd("message")}`} {...aria("message")} />
          {err("message")}
        </div>
        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[#8a4dff]" {...aria("consent")} />
            <span className="text-sm text-muted">
              I agree that {site.legalEntity} may contact me about this inquiry, and I have read the{" "}
              <Link href="/privacy-policy" className="font-semibold text-accent underline">Privacy Policy</Link>.
              Please don&apos;t include payment card or account numbers.
            </span>
          </label>
          {err("consent")}
        </div>
      </div>
      {serverError && <p role="alert" className="mt-5 rounded-xl border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-3 text-sm font-semibold text-[#ffb0b0]">{serverError}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 text-lg font-extrabold text-white transition-colors hover:bg-[#a276ff] disabled:opacity-70"
      >
        {status === "sending" ? (<><Loader2 className="animate-spin" aria-hidden /> Sending…</>) : "Send inquiry"}
      </button>
    </form>
  );
}
