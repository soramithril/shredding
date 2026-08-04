import Link from "next/link";
import type { Metadata } from "next";

import { PageHead, Section, Heading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";

import { site, telHref } from "@/config/site";
import { services, compliance } from "@/config/content";

export const metadata: Metadata = {
  title: "Services",
  description: `Residential and commercial document shredding, scheduled collections, one-time purges, hard drive destruction and specialty product destruction across ${site.serviceRegion}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />

      <PageHead
        label="Services"
        title="Everything we destroy, and who it's for."
        lede="Six services, one standard: locked from collection to destruction, certified in writing, recycled afterwards."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn btn-primary btn-lg">
            Get a free quote
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <a href={telHref} className="btn btn-outline-light btn-lg">
            <Icon name="phone" className="size-4" />
            {site.phone}
          </a>
        </div>
      </PageHead>

      {/* Quick jump navigation */}
      <div className="border-b border-line bg-surface-2">
        <div className="wrap">
          <nav
            className="flex gap-2 overflow-x-auto py-4 lg:flex-wrap lg:overflow-visible"
            aria-label="Jump to a service"
          >
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="shrink-0 rounded-full border border-line-2 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Alternating detail blocks */}
      {services.map((service, index) => {
        const flipped = index % 2 === 1;
        return (
          <Section
            key={service.slug}
            id={service.slug}
            tone={flipped ? "soft" : "white"}
            size="md"
          >
            <div className="wrap">
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                  flipped ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div>
                    <span className="inline-flex size-12 items-center justify-center rounded-md bg-ink text-accent-light">
                      <Icon name={service.icon} className="size-6" />
                    </span>
                  </div>
                  <p className="label mt-6">
                    Service {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-[clamp(1.75rem,1.2rem+1.9vw,2.5rem)] leading-[1.08]">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <p className="mt-7 text-sm">
                    <span className="font-semibold text-ink">Best for: </span>
                    <span className="text-muted">{service.bestFor}</span>
                  </p>

                  <Link
                    href={`/quote?service=${service.slug}`}
                    className="btn btn-accent mt-8"
                  >
                    Quote this service
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                </Reveal>

                <Reveal delay={120}>
                  <div
                    className={`rounded-lg p-8 md:p-9 ${
                      flipped
                        ? "border border-line bg-white"
                        : "bg-surface-2"
                    }`}
                  >
                    <h3 className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-muted uppercase">
                      What&apos;s included
                    </h3>
                    <ul className="mt-6 space-y-4">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3.5">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                            <Icon
                              name="check"
                              className="size-3"
                              strokeWidth={3}
                            />
                          </span>
                          <span className="text-[0.9375rem] leading-relaxed text-ink">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </Section>
        );
      })}

      {/* Not on the list */}
      {/* ── Compliance ──────────────────────────────────────────────────
          Business customers are usually here because someone told them they
          have a legal duty, not because they want a nicer bin. Naming the
          actual statutes is what makes the service feel like the answer. */}
      <Section tone="soft" size="md">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Heading
                label="Compliance"
                title="The paperwork a regulator will actually ask for."
                lede={`If your business holds personal, health or financial records, a dumpster is not disposal. Every job we do in ${site.serviceRegion} ends with a dated Certificate of Destruction built to sit in your compliance file.`}
              />
              <Reveal delay={100}>
                <Link href="/quote" className="btn btn-primary mt-7">
                  Talk to us about compliance
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {compliance.map((item, i) => (
                <Reveal key={item.label} delay={i * 60}>
                  <div className="card h-full p-6">
                    <h3 className="font-display text-[1.0625rem] font-semibold text-accent">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={160}>
            <p className="mt-10 max-w-3xl text-[0.8125rem] leading-relaxed text-muted-2">
              General information about why secure destruction matters, not
              legal advice. Your obligations depend on your sector and where you
              operate — check with your own advisor.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink" size="sm">
        <div className="wrap relative">
          <Heading
            label="Something else?"
            title="If you're not sure we take it, ask."
            lede="Odd formats, awkward access, an unusual deadline — we'd rather have the conversation than have you assume the answer is no."
            align="center"
            maxWidth="max-w-xl"
          />
          <Reveal delay={140}>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Ask a question
              </Link>
              <a href={telHref} className="btn btn-outline-light">
                <Icon name="phone" className="size-4" />
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
