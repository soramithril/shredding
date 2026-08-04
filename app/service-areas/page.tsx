import Link from "next/link";
import type { Metadata } from "next";

import { PageHead, Section, Heading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CTABand } from "@/components/CTABand";

import { site, telHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Service areas",
  description: `Document shredding pickup across ${site.serviceRegion}, including ${site.serviceAreas.slice(0, 4).map((a) => a.town).join(", ")} and surrounding towns.`,
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHead
        label="Coverage"
        title={`We collect across ${site.serviceRegion}.`}
        lede={`Regular routes through the towns below, and up to ${site.serviceRadius} beyond them for larger jobs. If you're on the edge of the map, ask — we'll give you a straight yes or no.`}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn btn-primary btn-lg">
            Check my address
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <a href={telHref} className="btn btn-outline-light btn-lg">
            <Icon name="phone" className="size-4" />
            {site.phone}
          </a>
        </div>
      </PageHead>

      {/* Area list */}
      <Section tone="white">
        <div className="wrap">
          <Heading
            label="Towns we cover"
            title="Where our trucks already go."
            lede="Booking from one of these means we're likely passing you this week."
            maxWidth="max-w-2xl"
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.serviceAreas.map((area, i) => (
              <Reveal key={area.town} delay={Math.min(i, 8) * 45}>
                <Link
                  href="/quote"
                  className="card card-raise group flex items-center justify-between gap-4 p-5"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-2 text-ink transition-colors group-hover:bg-accent group-hover:text-ink">
                      <Icon name="map-pin" className="size-[1.125rem]" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-ink">
                        {area.town}
                      </span>
                      <span className="mt-0.5 block text-[0.8125rem] text-muted">
                        {area.zips.join(" · ")}
                      </span>
                    </span>
                  </span>
                  <Icon
                    name="arrow-right"
                    className="size-4 shrink-0 text-muted-2 transition-transform group-hover:translate-x-1 group-hover:text-ink"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Outside the area */}
      <Section tone="ink" size="sm">
        <div
          className=" pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Heading
              label="Just outside?"
              title="Ask anyway. The worst answer is no."
              lede={`We travel up to ${site.serviceRadius} for jobs that justify the trip — office clearances, multi-site businesses, anything over a few hundred pounds of paper. Tell us what you have and where, and we'll tell you honestly whether we can help.`}
            />

            <Reveal delay={120}>
              <div className="rounded-lg border border-paper/12 bg-surface-2/[0.04] p-8">
                <h3 className="text-lg">Two ways to find out in a minute</h3>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/quote" className="btn btn-primary">
                    Send us your address
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                  <a href={telHref} className="btn btn-outline-light">
                    <Icon name="phone" className="size-4" />
                    Call {site.phone}
                  </a>
                </div>
                <p className="mt-6 text-[0.8125rem] leading-relaxed text-paper/50">
                  We reply to every enquiry within{" "}
                  {site.promises.responseTime} during business hours — including
                  the ones we have to turn down.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
