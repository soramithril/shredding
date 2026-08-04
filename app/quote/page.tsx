import type { Metadata } from "next";

import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { FaqList } from "@/components/FaqList";
import { Section, Heading } from "@/components/Section";
import { TrustStrip, TrustRow, ReviewSummary } from "@/components/Trust";

import { site, telHref, mailHref, price } from "@/config/site";
import { faqs } from "@/config/content";

export const metadata: Metadata = {
  title: "Get an instant price",
  description: `Get a shredding price in about 30 seconds — no personal details needed to see it. Free pickup across ${site.serviceRegion}. Or call ${site.phone}.`,
  alternates: { canonical: "/quote" },
};

const reassurance = [
  {
    icon: "clock-fast" as const,
    title: `A reply within ${site.promises.responseTime}`,
    body: "During business hours. If it's urgent, call — someone picks up.",
  },
  {
    icon: "certificate" as const,
    title: "A fixed price, in writing",
    body: "Not a range, not a call-out fee plus extras. One number, before we book.",
  },
  {
    icon: "lock" as const,
    title: "Your details stay here",
    body: "Used to quote this job and nothing else. Never sold, never shared.",
  },
];

export default function QuotePage() {
  return (
    <>
      <section className="on-navy relative overflow-hidden bg-navy text-white">
        <div className="envelope absolute inset-0" aria-hidden="true" />

        <div className="wrap relative py-10 md:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_27rem] lg:gap-14">
            <div>
              <ReviewSummary tone="dark" />
              <h1 className="mt-4 text-[clamp(2rem,1.3rem+2.6vw,3.25rem)]">
                See your price in about 30 seconds.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Pick how much you have and the estimate appears straight away —
                we don&apos;t ask who you are until after you&apos;ve seen it.
                {site.showPrices && (
                  <>
                    {" "}
                    Home pickups start at{" "}
                    <strong className="font-display text-white">
                      {price(site.pricing.residential.from)}
                    </strong>
                    .
                  </>
                )}
              </p>

              <div className="mt-7">
                <a href={telHref} className="btn btn-action btn-lg">
                  <Icon name="phone" className="size-5" />
                  Or just call {site.phone}
                </a>
              </div>

              <ul className="mt-9 grid gap-5 sm:grid-cols-3 lg:max-w-2xl">
                {reassurance.map((item) => (
                  <li key={item.title}>
                    <span className="inline-flex size-9 items-center justify-center rounded-sm bg-white/10 text-action-bright">
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    <h2 className="mt-3 font-display text-[0.9375rem] font-bold">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[0.875rem] leading-relaxed text-white/65">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-9 border-t border-white/15 pt-6">
                <TrustRow tone="dark" />
              </div>

              <p className="mt-6 text-[0.9375rem] text-white/60">
                Prefer email?{" "}
                <a href={mailHref} className="underline underline-offset-4">
                  {site.email}
                </a>{" "}
                — attach a photo of the pile and we&apos;ll quote from it.
              </p>
            </div>

            <div>
              <QuoteForm variant="card" />
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      <Section tone="white" size="md">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Heading
              label="Before you send"
              title="The things people ask first."
              lede="If yours isn't here, add it to the note on step 3 — or call and we'll answer it in thirty seconds."
            />
            <Reveal delay={80}>
              <FaqList items={faqs.slice(0, 6)} />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
