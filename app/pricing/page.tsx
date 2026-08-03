import Link from "next/link";
import type { Metadata } from "next";

import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";

import { site, telHref, price } from "@/config/site";
import { faqs } from "@/config/content";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Transparent, fixed-price document shredding across ${site.serviceRegion}. No fuel surcharges, no per-minute billing, no contracts required.`,
  alternates: { canonical: "/pricing" },
};

const tiers = [
  {
    key: "residential",
    label: "Home pickup",
    icon: "home" as const,
    blurb: "For households, home offices and clear-outs.",
    featured: false,
    points: [
      "We do the carrying",
      "Staples and clips fine",
      "Certificate emailed same day",
      "No minimum volume",
    ],
  },
  {
    key: "business",
    label: "Business purge",
    icon: "building" as const,
    blurb: "For offices clearing a backlog in one visit.",
    featured: true,
    points: [
      "Fixed price agreed up front",
      "Out-of-hours slots available",
      "Basements and upper floors included",
      "Compliance documentation every visit",
    ],
  },
  {
    key: "scheduled",
    label: "Scheduled service",
    icon: "calendar" as const,
    blurb: "For businesses producing paper every week.",
    featured: false,
    points: [
      "Locked consoles supplied free",
      "Weekly, fortnightly or monthly",
      "Pause or cancel any time",
      "One invoice, one contact",
    ],
  },
  {
    key: "media",
    label: "Media destruction",
    icon: "drive" as const,
    blurb: "For drives, tapes, phones and badges.",
    featured: false,
    points: [
      "Serial numbers logged",
      "Physical destruction, not a wipe",
      "Certified electronics recycling",
      "Can be added to any other job",
    ],
  },
] as const;

const included = [
  "Collection from wherever the paper actually is — not the kerb",
  "All lifting, carrying and stairs",
  "Locked containers and sealed transport",
  "Certificate of Destruction, emailed the same day",
  `Recycling of ${site.promises.recycledPercent}% of shredded paper`,
  "Removal of staples, clips, folders and elastic bands",
];

const factors = [
  {
    title: "Volume",
    body: "The single biggest factor. A bag is not a box, and a box is not a filing cabinet — we price by what's actually there.",
    icon: "boxes" as const,
  },
  {
    title: "Access",
    body: "Third-floor walk-up with no lift and no parking? That takes longer, and we'd rather say so up front than surprise you.",
    icon: "building" as const,
  },
  {
    title: "On-site or off-site",
    body: "Shredding at your kerb while you watch costs a little more than sealed collection. Both are secure.",
    icon: "eye" as const,
  },
  {
    title: "Frequency",
    body: "Scheduled service is cheaper per visit than one-offs, because we're already routed past you.",
    icon: "calendar" as const,
  },
];

const pricingFaqs = faqs.filter((f) =>
  /minimum charge|standard box|contract|areas/i.test(f.question),
);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="You'll know the price before we know your address."
        lede="Fixed quotes, confirmed in writing. No fuel levies, no per-minute charges, no invoice that grew on the drive back."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="btn btn-accent btn-lg">
            Get my exact price
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <a href={telHref} className="btn btn-ghost-dark btn-lg">
            <Icon name="phone" className="size-4" />
            {site.phone}
          </a>
        </div>
      </PageHero>

      {/* Tiers */}
      <Section tone="paper">
        <div className="container-page">
          {site.showPrices ? (
            <>
              <SectionHeading
                eyebrow="Starting prices"
                title="Where each service starts."
                lede="These are honest starting points, not teaser rates. Your quote is confirmed before we book anything in."
                align="center"
                maxWidth="max-w-2xl"
              />

              <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {tiers.map((tier, i) => {
                  const plan = site.pricing[tier.key];
                  return (
                    <Reveal key={tier.key} delay={Math.min(i, 4) * 70}>
                      <div
                        className={`flex h-full flex-col rounded-lg p-8 ${
                          tier.featured
                            ? "on-dark bg-ink text-paper"
                            : "card"
                        }`}
                      >
                        {/* Rendered (invisible) on every card so the titles,
                            prices and feature lists line up across the row. */}
                        <span
                          className={`mb-5 inline-flex w-fit rounded-full bg-lime px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.1em] text-ink uppercase ${
                            tier.featured ? "" : "invisible"
                          }`}
                          aria-hidden={!tier.featured}
                        >
                          Most booked
                        </span>

                        <span
                          className={`inline-flex size-10 items-center justify-center rounded-md ${
                            tier.featured
                              ? "bg-lime text-ink"
                              : "bg-paper-2 text-forest"
                          }`}
                        >
                          <Icon name={tier.icon} className="size-5" />
                        </span>

                        <h3 className="mt-5 text-lg">{tier.label}</h3>
                        <p
                          className={`mt-2 min-h-10 text-sm leading-relaxed ${tier.featured ? "text-paper/60" : "text-muted"}`}
                        >
                          {tier.blurb}
                        </p>

                        <p className="mt-6 font-display text-[2.5rem] leading-none font-bold tracking-tight">
                          <span
                            className={`align-middle text-sm font-semibold ${tier.featured ? "text-paper/50" : "text-muted"}`}
                          >
                            from{" "}
                          </span>
                          {price(plan.from)}
                        </p>
                        {/* Fixed height keeps the divider below it on the same
                            line across all four cards. */}
                        <div className="mt-2 min-h-20">
                          <p
                            className={`text-sm ${tier.featured ? "text-paper/50" : "text-muted"}`}
                          >
                            {plan.unit} · {plan.includes}
                          </p>
                          {plan.extra !== null && (
                            <p
                              className={`mt-1 text-sm ${tier.featured ? "text-paper/50" : "text-muted"}`}
                            >
                              Then {price(plan.extra)} per extra box.
                            </p>
                          )}
                        </div>

                        <ul
                          className={`mt-5 flex-1 space-y-3 border-t pt-6 text-[0.9375rem] ${tier.featured ? "border-paper/12" : "border-line"}`}
                        >
                          {tier.points.map((point) => (
                            <li key={point} className="flex items-start gap-3">
                              <Icon
                                name="check"
                                className={`mt-0.5 size-4 shrink-0 ${tier.featured ? "text-lime" : "text-lime-3"}`}
                                strokeWidth={2.5}
                              />
                              <span
                                className={
                                  tier.featured ? "text-paper/85" : "text-ink"
                                }
                              >
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href="/quote"
                          className={`btn mt-8 w-full ${tier.featured ? "btn-accent" : "btn-ghost"}`}
                        >
                          Get a quote
                        </Link>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={200}>
                <p className="mt-10 text-center text-sm text-muted-2">
                  Prices exclude tax.{" "}
                  {site.freePickupOver !== null
                    ? `Pickup is free on orders over ${price(site.freePickupOver)}.`
                    : "Every quote is fixed and confirmed in writing before we book."}
                </p>
              </Reveal>
            </>
          ) : (
            <>
              <SectionHeading
                eyebrow="Our approach"
                title="Every job priced individually — and fixed in writing."
                lede="We don't publish a rate card, because a rate card can't see your stairs, your parking or your deadline. What we do promise is that the number we send you is the number you pay."
                align="center"
                maxWidth="max-w-2xl"
              />
              <Reveal delay={140}>
                <div className="mt-10 flex justify-center">
                  <Link href="/quote" className="btn btn-primary btn-lg">
                    Get my exact price
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </>
          )}
        </div>
      </Section>

      {/* Always included */}
      <Section tone="ink">
        <div
          className="shred-strips pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <SectionHeading
              eyebrow="Always included"
              title="No line items you didn't expect."
              lede="Every one of these is part of the price. If a competitor charges extra for any of them, that's worth knowing before you compare quotes."
            />

            <Reveal delay={120}>
              <ul className="grid gap-4">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 border-b border-paper/10 pb-4 last:border-0"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                      <Icon name="check" className="size-3" strokeWidth={3} />
                    </span>
                    <span className="text-[0.9375rem] leading-relaxed text-paper/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* What moves the price */}
      <Section tone="white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Transparency"
            title="What actually moves the number."
            lede="So you can see how we get there, and check that anyone else quoting you is being straight with you too."
            align="center"
            maxWidth="max-w-2xl"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {factors.map((factor, i) => (
              <Reveal key={factor.title} delay={i * 70}>
                <div className="card h-full p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-md bg-paper-2 text-forest">
                    <Icon name={factor.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg">{factor.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                    {factor.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Pricing FAQ */}
      {pricingFaqs.length > 0 && (
        <Section tone="paper" size="sm">
          <div className="container-page">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <SectionHeading
                eyebrow="Questions"
                title="Before you book."
                lede="The rest are answered on our FAQ page."
              />
              <FaqList items={pricingFaqs} />
            </div>
          </div>
        </Section>
      )}

      <CTABand
        title="Get a real number, not a range."
        lede={`Send us a rough idea — or just a photo — and we'll come back with a fixed price within ${site.promises.responseTime}.`}
      />
    </>
  );
}
