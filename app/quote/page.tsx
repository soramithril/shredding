import type { Metadata } from "next";

import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqList } from "@/components/FaqList";
import { Section, SectionHeading } from "@/components/Section";

import { site, telHref, mailHref } from "@/config/site";
import { faqs } from "@/config/content";

export const metadata: Metadata = {
  title: "Get a free quote",
  description: `Tell us roughly what you have and we'll send a fixed price within ${site.promises.responseTime}. No obligation, no contracts, no surprise charges.`,
  alternates: { canonical: "/quote" },
};

const assurances = [
  {
    title: "A fixed price, in writing",
    body: "Not a range, not a call-out fee plus extras. One number, confirmed before we book.",
    icon: "certificate" as const,
  },
  {
    title: `A reply within ${site.promises.responseTime}`,
    body: "During business hours. If it's urgent, call and we'll answer.",
    icon: "clock" as const,
  },
  {
    title: "No obligation at all",
    body: "Quotes are free and there's nothing to cancel if you decide against it.",
    icon: "shield" as const,
  },
];

export default function QuotePage() {
  return (
    <>
      {/* Hero + form side by side */}
      <section className="on-dark relative overflow-hidden bg-ink text-paper">
        <div
          className="shred-strips pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-40 -right-24 size-[30rem] rounded-full bg-forest-2/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Left: the pitch */}
            <div>
              <Reveal>
                <p className="eyebrow">
                  <span
                    className="inline-block h-px w-6 bg-current opacity-60"
                    aria-hidden="true"
                  />
                  Free quote
                </p>
                <h1 className="mt-5 text-[clamp(2.25rem,1.3rem+3.2vw,3.5rem)] leading-[1.02]">
                  Tell us what you&apos;ve got.
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-paper/70">
                  A rough idea is plenty — &ldquo;about five boxes&rdquo; is a
                  perfectly good answer. We&apos;ll come back with a fixed price
                  and the earliest slot we can offer.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <ul className="mt-10 space-y-6">
                  {assurances.map((item) => (
                    <li key={item.title} className="flex gap-4">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-paper/8 text-lime">
                        <Icon name={item.icon} className="size-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-[0.9375rem] font-semibold">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-paper/60">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-10 border-t border-paper/12 pt-8">
                  <p className="text-sm text-paper/50">
                    Prefer to talk it through?
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a href={telHref} className="btn btn-ghost-dark">
                      <Icon name="phone" className="size-4" />
                      {site.phone}
                    </a>
                    <a href={mailHref} className="btn btn-ghost-dark">
                      <Icon name="mail" className="size-4" />
                      Email us
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: the form */}
            <Reveal delay={100}>
              <QuoteForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reassurance strip */}
      <Section tone="white" size="sm">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "lock" as const,
                title: "Your details stay here",
                body: "We use them to quote your job and nothing else. Never sold, never shared.",
              },
              {
                icon: "eye" as const,
                title: "Not sure how much you have?",
                body: "Send a photo of the pile with your request and we'll size it for you.",
              },
              {
                icon: "truck" as const,
                title: "In a hurry?",
                body: `We hold slots back for urgent jobs — call ${site.phone} and ask.`,
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-paper-2 text-forest">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-[0.9375rem] font-semibold">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Quick FAQ */}
      <Section tone="paper" size="sm">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              eyebrow="Before you send"
              title="The things people ask first."
              lede="If yours isn't here, put it in the message box above — or call and we'll answer it in thirty seconds."
            />
            <FaqList items={faqs.slice(0, 5)} />
          </div>
        </div>
      </Section>
    </>
  );
}
