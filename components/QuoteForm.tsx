"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./Icons";
import { site } from "@/config/site";
import { services } from "@/config/content";

/**
 * The quote request form.
 *
 * It works in three modes, chosen automatically from `config/site.ts`:
 *
 *   1. Web3Forms  — submissions are posted to your inbox.
 *   2. Formspree  — same, via a Formspree endpoint.
 *   3. No backend — falls back to opening the visitor's email app with every
 *      answer pre-filled and addressed to you.
 *
 * Mode 3 means the form is never broken, even on day one before anything is
 * configured. Set it up properly and nothing else on the page has to change.
 */

const volumes = [
  "1–2 bags or boxes",
  "3–5 boxes",
  "6–15 boxes",
  "16–40 boxes",
  "More than 40 boxes / a full room",
  "Not sure — I'll send a photo",
];

const timings = [
  "As soon as possible",
  "Within the next week",
  "Within the next month",
  "Just getting a price for now",
];

type Status = "idle" | "sending" | "sent" | "error";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;

    // Honeypot — real people never fill this in, bots usually do.
    if (data.company_website) return;

    setStatus("sending");
    setErrorMessage("");

    const { provider, key } = site.form;

    try {
      if (provider === "web3forms" && key) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: key,
            subject: `New quote request — ${data.name}`,
            from_name: site.name,
            ...data,
          }),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        if (!json.success) throw new Error(json.message ?? "Request failed");
      } else if (provider === "formspree" && key) {
        const res = await fetch(key, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      } else {
        // No form service configured yet — hand off to the email client.
        const body = [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Customer type: ${data.customer_type}`,
          `Service: ${data.service}`,
          `Volume: ${data.volume}`,
          `Location: ${data.location}`,
          `Timing: ${data.timing}`,
          "",
          "Details:",
          data.message || "(none)",
        ].join("\n");

        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
          `Quote request — ${data.name}`,
        )}&body=${encodeURIComponent(body)}`;
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="card flex flex-col items-start p-8 md:p-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-lime text-ink">
          <Icon name="check" className="size-6" strokeWidth={2} />
        </span>
        <h3 className="mt-6 text-2xl">Request received</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Thanks — we&apos;ve got your details. Expect a fixed price from us
          within {site.promises.responseTime} during business hours. If it&apos;s
          urgent, call {site.phone} and we&apos;ll pick up.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn btn-ghost btn-sm mt-7"
        >
          Send another request
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      className={compact ? "" : "card p-6 md:p-9"}
      noValidate={false}
    >
      {/* Honeypot: visually hidden, ignored by real users. */}
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">
            Your name <span className="text-muted-2">*</span>
          </label>
          <input
            className="field"
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Alex Morgan"
          />
        </div>

        <div>
          <label className="field-label" htmlFor="phone">
            Phone <span className="text-muted-2">*</span>
          </label>
          <input
            className="field"
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder={site.phone}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="email">
            Email <span className="text-muted-2">*</span>
          </label>
          <input
            className="field"
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="field-label" htmlFor="customer_type">
            This is for
          </label>
          <select
            className="field"
            id="customer_type"
            name="customer_type"
            defaultValue="My home"
          >
            <option>My home</option>
            <option>My business</option>
            <option>An estate or property clearance</option>
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="service">
            Service
          </label>
          <select
            className="field"
            id="service"
            name="service"
            defaultValue={services[0].title}
          >
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="volume">
            Roughly how much?
          </label>
          <select
            className="field"
            id="volume"
            name="volume"
            defaultValue={volumes[1]}
          >
            {volumes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="timing">
            When suits you?
          </label>
          <select
            className="field"
            id="timing"
            name="timing"
            defaultValue={timings[0]}
          >
            {timings.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="location">
            Pickup town or ZIP <span className="text-muted-2">*</span>
          </label>
          <input
            className="field"
            id="location"
            name="location"
            type="text"
            required
            autoComplete="postal-code"
            placeholder={site.serviceAreas[0]}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="message">
            Anything else we should know?
          </label>
          <textarea
            className="field min-h-28 resize-y"
            id="message"
            name="message"
            rows={4}
            placeholder="Stairs, parking, a deadline, hard drives in the pile — anything that helps us quote accurately."
          />
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          We couldn&apos;t send that — {errorMessage}. Please call {site.phone}{" "}
          or email {site.email} and we&apos;ll sort it out right away.
        </p>
      )}

      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="btn btn-primary btn-lg w-full sm:w-auto"
          disabled={sending}
          aria-busy={sending}
        >
          {sending ? "Sending…" : "Request my free quote"}
          {!sending && <Icon name="arrow-right" className="size-4" />}
        </button>
        <p className="text-[0.8125rem] leading-relaxed text-muted">
          No obligation. We reply within {site.promises.responseTime} in
          business hours.
        </p>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted-2">
        By sending this you agree we may contact you about your request. We
        never sell or share your details — see our{" "}
        <a href="/privacy" className="link-underline text-muted">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
