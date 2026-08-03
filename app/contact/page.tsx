import Link from "next/link";
import type { Metadata } from "next";

import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";

import { site, telHref, mailHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call ${site.phone} or email ${site.email}. We reply to every enquiry within ${site.promises.responseTime} during business hours.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to an actual person."
        lede={`No call centre and no ticket queue. Ring us, email us, or send the form below — every enquiry gets a reply within ${site.promises.responseTime} in business hours.`}
      />

      <Section tone="white">
        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Details */}
            <div>
              <Reveal>
                <div className="space-y-8">
                  <div>
                    <h2 className="eyebrow">Phone</h2>
                    <a
                      href={telHref}
                      className="mt-3 flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ink transition-colors hover:text-forest"
                    >
                      <Icon name="phone" className="size-5 text-lime-3" />
                      {site.phone}
                    </a>
                    <p className="mt-2 text-sm text-muted">
                      Fastest way to get a same-week slot.
                    </p>
                  </div>

                  <div>
                    <h2 className="eyebrow">Email</h2>
                    <a
                      href={mailHref}
                      className="mt-3 flex items-center gap-3 text-lg font-semibold break-all text-ink transition-colors hover:text-forest"
                    >
                      <Icon name="mail" className="size-5 shrink-0 text-lime-3" />
                      {site.email}
                    </a>
                    <p className="mt-2 text-sm text-muted">
                      Attach a photo of the pile and we&apos;ll quote from it.
                    </p>
                  </div>

                  <div>
                    <h2 className="eyebrow">Opening hours</h2>
                    <dl className="mt-4 space-y-2.5">
                      {site.hours.map((h) => (
                        <div
                          key={h.days}
                          className="flex items-baseline justify-between gap-6 border-b border-line pb-2.5 text-[0.9375rem] last:border-0"
                        >
                          <dt className="text-muted">{h.days}</dt>
                          <dd className="font-medium text-ink">{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <h2 className="eyebrow">Where we work</h2>
                    <p className="mt-3 flex items-start gap-3 text-[0.9375rem] leading-relaxed text-muted">
                      <Icon
                        name="map-pin"
                        className="mt-0.5 size-5 shrink-0 text-lime-3"
                      />
                      <span>
                        Collections across {site.serviceRegion}, and up to{" "}
                        {site.serviceRadius} beyond for larger jobs.{" "}
                        <Link
                          href="/service-areas"
                          className="link-underline font-medium text-ink"
                        >
                          See the full list
                        </Link>
                        .
                      </span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <div>
              <SectionHeading
                eyebrow="Send a message"
                title="Or just fill this in."
                lede="Same form as the quote page — it reaches the same inbox."
                maxWidth="max-w-lg"
              />
              <Reveal delay={100} className="mt-10">
                <QuoteForm />
              </Reveal>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
