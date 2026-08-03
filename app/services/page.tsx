import Link from "next/link";
import type { Metadata } from "next";

import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";

import { site, telHref } from "@/config/site";
import { services } from "@/config/content";

export const metadata: Metadata = {
  title: "Services",
  description: `Residential and commercial document shredding, scheduled collections, one-time purges, hard drive destruction and specialty product destruction across ${site.serviceRegion}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />

      <PageHero
        eyebrow="Services"
        title="Everything we destroy, and who it's for."
        lede="Six services, one standard: locked from collection to destruction, certified in writing, recycled afterwards."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn btn-accent btn-lg">
            Get a free quote
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <a href={telHref} className="btn btn-ghost-dark btn-lg">
            <Icon name="phone" className="size-4" />
            {site.phone}
          </a>
        </div>
      </PageHero>

      {/* Quick jump navigation */}
      <div className="border-b border-line bg-paper">
        <div className="container-page">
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
            tone={flipped ? "paper" : "white"}
            size="md"
          >
            <div className="container-page">
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                  flipped ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div>
                    <span className="inline-flex size-12 items-center justify-center rounded-md bg-forest text-lime">
                      <Icon name={service.icon} className="size-6" />
                    </span>
                  </div>
                  <p className="eyebrow mt-6">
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
                    className="btn btn-primary mt-8"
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
                        : "bg-paper-2"
                    }`}
                  >
                    <h3 className="font-display text-[0.75rem] font-bold tracking-[0.14em] text-muted uppercase">
                      What&apos;s included
                    </h3>
                    <ul className="mt-6 space-y-4">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3.5">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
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
      <Section tone="ink" size="sm">
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Something else?"
            title="If you're not sure we take it, ask."
            lede="Odd formats, awkward access, an unusual deadline — we'd rather have the conversation than have you assume the answer is no."
            align="center"
            maxWidth="max-w-xl"
          />
          <Reveal delay={140}>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-accent">
                Ask a question
              </Link>
              <a href={telHref} className="btn btn-ghost-dark">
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
