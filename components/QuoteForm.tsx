"use client";

import { useId, useState } from "react";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";
import {
  volumeTiers,
  estimateFor,
  formatEstimate,
  checkArea,
  type CustomerType,
} from "@/lib/estimate";

/**
 * Three-step quote request.
 *
 * The ordering here is the whole point, and it follows the form research
 * closely:
 *
 *   • Multi-step forms convert 86–206% better than the same questions shown
 *     on one screen, because the first step looks like almost no work.
 *   • Conversion falls off a cliff past five visible fields (23% at three
 *     fields, 11% at seven). No step here shows more than three.
 *   • The phone-number field is the single most damaging field on any form —
 *     roughly −19% on its own — so it is asked LAST, on the step after the
 *     visitor has already been given a price.
 *
 * Step 1 asks one question, requires no typing, and answers it with a real
 * number. Step 2 confirms where and when. Only then does step 3 ask who they
 * are. Nothing personal is requested before something useful is given.
 */

type Step = 1 | 2 | 3;
type Status = "idle" | "sending" | "sent" | "error";

const timings = [
  "As soon as you can",
  "This week",
  "This month",
  "Just pricing it up",
];

export function QuoteForm({
  variant = "card",
  defaultType = "home",
}: {
  /** "card" floats on a dark hero; "plain" sits on a light page. */
  variant?: "card" | "plain";
  defaultType?: CustomerType;
}) {
  // This form is rendered more than once per page (hero and closing CTA), so
  // ids must be unique per instance or the <label for> links break.
  const uid = useId();
  const fid = (n: string) => `${uid}-${n}`;

  const [step, setStep] = useState<Step>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [type, setType] = useState<CustomerType>(defaultType);
  const [tier, setTier] = useState<string>("");
  const [location, setLocation] = useState("");
  const [timing, setTiming] = useState(timings[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [honey, setHoney] = useState("");

  const estimate = tier ? estimateFor(tier, type) : null;
  const area = checkArea(location);
  const tierLabel = volumeTiers.find((t) => t.id === tier)?.label ?? "";

  async function submit() {
    if (honey) return; // bot
    setStatus("sending");
    setErrorMessage("");

    const payload = {
      name,
      phone,
      email,
      customer_type: type === "home" ? "Home" : "Business",
      volume: tierLabel,
      estimate: estimate ? formatEstimate(estimate) : "n/a",
      location,
      timing,
      notes,
    };

    try {
      const { provider, key } = site.form;

      if (provider === "web3forms" && key) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: key,
            subject: `Quote request — ${name} (${tierLabel})`,
            from_name: site.name,
            ...payload,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.success)
          throw new Error(json.message ?? `Request failed (${res.status})`);
      } else if (provider === "formspree" && key) {
        const res = await fetch(key, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      } else {
        // Nothing configured yet — hand the whole thing to the email client.
        const body = Object.entries(payload)
          .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v || "—"}`)
          .join("\n");
        const href = `mailto:${site.email}?subject=${encodeURIComponent(
          `Quote request — ${name}`,
        )}&body=${encodeURIComponent(body)}`;
        // A synthesised link rather than assigning window.location: it opens
        // the mail client identically but leaves the page intact behind it,
        // so the confirmation state below still renders.
        const link = document.createElement("a");
        link.href = href;
        link.rel = "noopener";
        link.click();
      }

      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  // `text-ink` is not optional: this card is rendered inside a navy section
  // that sets `text-white`, and anything without an explicit colour would
  // inherit it and disappear against the white card.
  const shell =
    variant === "card"
      ? "bg-white text-ink rounded-lg shadow-form border border-line"
      : "bg-white text-ink rounded-lg border border-line";

  /* ---------------------------------------------------------------- done -- */
  if (status === "sent") {
    return (
      <div className={`${shell} p-7 md:p-8`}>
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-verify-tint text-verify">
          <Icon name="check" className="size-7" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 text-2xl">Got it — we&apos;re on it.</h3>
        <p className="mt-3 leading-relaxed text-slate">
          Your request is in. We reply within{" "}
          <strong className="text-ink">{site.promises.responseTime}</strong>{" "}
          during business hours with a fixed price and the earliest slot we can
          offer.
        </p>
        <div className="mt-6 rounded-sm border border-line bg-paper p-4">
          <p className="text-sm text-slate">
            In a hurry? Calling is always faster.
          </p>
          <a href={telHref} className="btn btn-action btn-block mt-3">
            <Icon name="phone" className="size-5" />
            {site.phone}
          </a>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <div className={`${shell} overflow-hidden`}>
      {/* Progress */}
      <div className="border-b border-line bg-paper px-6 pt-5 pb-4 md:px-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-lg font-bold">
            {step === 1 && "Get an instant price"}
            {step === 2 && "Where and when?"}
            {step === 3 && "Where do we send it?"}
          </h3>
          <span className="shrink-0 text-sm font-semibold text-slate">
            Step {step} of 3
          </span>
        </div>
        <div
          className="mt-3 flex gap-1.5"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={3}
          aria-label="Quote progress"
        >
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-1.5 flex-1 rounded-full ${
                n <= step ? "bg-action" : "bg-line-2"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-5 md:p-6">
        {/* honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honey}
          onChange={(e) => setHoney(e.target.value)}
          className="absolute size-0 overflow-hidden opacity-0"
        />

        {/* ------------------------------------------------------- step 1 -- */}
        {step === 1 && (
          <>
            <div className="mb-5 inline-flex rounded-sm border-2 border-line p-0.5">
              {(
                [
                  ["home", "For my home"],
                  ["business", "For my business"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setType(value)}
                  aria-pressed={type === value}
                  className={`rounded-xs px-3.5 py-2 text-sm font-semibold transition-colors ${
                    type === value
                      ? "bg-navy text-white"
                      : "text-slate hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="field-label">How much do you have?</p>
            <div className="grid gap-1.5">
              {volumeTiers.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTier(t.id)}
                  aria-pressed={tier === t.id}
                  className="choice"
                >
                  <span
                    className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      tier === t.id
                        ? "border-navy bg-navy text-white"
                        : "border-line-2"
                    }`}
                  >
                    {tier === t.id && (
                      <Icon name="check" className="size-3" strokeWidth={3.5} />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.9375rem] leading-tight font-bold text-ink">
                      {t.label}
                    </span>
                    <span className="mt-0.5 block text-[0.8125rem] leading-tight text-slate">
                      {t.hint}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            {/* The payoff, delivered before anything is asked for. */}
            {estimate && (
              <div className="mt-5 rounded-sm border-2 border-verify/25 bg-verify-tint p-4">
                <p className="text-sm font-semibold text-verify">
                  Your estimate
                </p>
                <p className="tnum mt-1 font-display text-3xl font-extrabold text-ink">
                  {formatEstimate(estimate)}
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-slate">
                  {estimate.note}
                </p>
              </div>
            )}

            <button
              type="button"
              className="btn btn-action btn-lg btn-block mt-5"
              disabled={!tier}
              onClick={() => setStep(2)}
            >
              {tier ? "Continue" : "Pick a size to see your price"}
              {tier && <Icon name="arrow-right" className="size-5" />}
            </button>
            <p className="mt-3 text-center text-[0.8125rem] text-slate">
              No obligation. We don&apos;t ask for your details until step 3.
            </p>
          </>
        )}

        {/* ------------------------------------------------------- step 2 -- */}
        {step === 2 && (
          <>
            <div className="mb-5">
              <label className="field-label" htmlFor={fid("location")}>
                Your ZIP code or town
              </label>
              <input
                id={fid("location")}
                className="field"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={site.serviceAreas[0].zips[0]}
                autoComplete="postal-code"
                inputMode="text"
              />
              {area.status === "covered" && (
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-verify">
                  <Icon name="check" className="size-4" strokeWidth={3} />
                  Yes — we cover {area.town}.
                </p>
              )}
              {area.status === "unknown" && location.trim().length > 2 && (
                <p className="mt-2 text-sm text-slate">
                  That&apos;s outside our usual routes — send it anyway and
                  we&apos;ll tell you honestly if we can get to you.
                </p>
              )}
            </div>

            <div className="mb-5">
              <p className="field-label">When suits you?</p>
              <div className="grid grid-cols-2 gap-2">
                {timings.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTiming(t)}
                    aria-pressed={timing === t}
                    className="choice justify-center text-center text-[0.875rem] font-semibold"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {estimate && (
              <p className="mb-5 rounded-sm bg-paper px-4 py-3 text-sm text-slate">
                <span className="font-semibold text-ink">
                  {tierLabel} · {formatEstimate(estimate)}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="ml-2 font-semibold text-navy-light underline underline-offset-2"
                >
                  change
                </button>
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStep(1)}
              >
                Back
              </button>
              <button
                type="button"
                className="btn btn-action flex-1"
                disabled={!location.trim()}
                onClick={() => setStep(3)}
              >
                Continue
                <Icon name="arrow-right" className="size-5" />
              </button>
            </div>
          </>
        )}

        {/* ------------------------------------------------------- step 3 -- */}
        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <div className="grid gap-4">
              <div>
                <label className="field-label" htmlFor={fid("name")}>
                  Your name
                </label>
                <input
                  id={fid("name")}
                  className="field"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Alex Morgan"
                />
              </div>
              <div>
                <label className="field-label" htmlFor={fid("phone")}>
                  Phone
                </label>
                <input
                  id={fid("phone")}
                  className="field"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  placeholder="(555) 555-0123"
                />
              </div>
              <div>
                <label className="field-label" htmlFor={fid("email")}>
                  Email
                </label>
                <input
                  id={fid("email")}
                  className="field"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer font-semibold text-navy-light">
                  Add a note (stairs, parking, a deadline…)
                </summary>
                <textarea
                  className="field mt-2 min-h-24 resize-y"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  aria-label="Extra notes"
                />
              </details>
            </div>

            {status === "error" && (
              <p
                role="alert"
                className="mt-4 rounded-sm border-2 border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                That didn&apos;t send — {errorMessage}. Please call {site.phone}{" "}
                and we&apos;ll take the details over the phone.
              </p>
            )}

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStep(2)}
                disabled={sending}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn btn-action flex-1"
                disabled={sending}
                aria-busy={sending}
              >
                {sending ? "Sending…" : "Send my request"}
              </button>
            </div>

            <p className="mt-4 text-[0.75rem] leading-relaxed text-slate-2">
              We use your details to quote this job and nothing else — never
              sold, never shared. See our{" "}
              <a href="/privacy" className="underline underline-offset-2">
                privacy policy
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
