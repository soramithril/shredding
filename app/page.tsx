import Link from "next/link";
import type { Metadata } from "next";

import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Steps } from "@/components/Steps";
import { Testimonials } from "@/components/Testimonials";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { LogoMark } from "@/components/Logo";

import { site, telHref, price } from "@/config/site";
import { compliance, differentiators, faqs } from "@/config/content";
import { faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${site.name} — Document Shredding Pickup in ${site.serviceAreas[0]}`,
  description: site.description,
  alternates: { canonical: "/" },
};

const heroProof = [
  "Certificate every job",
  "Watch it shredded on-site",
  `${site.promises.recycledPercent}% recycled`,
];

const trustPoints = [
  {
    icon: "lock" as const,
    title: "Locked chain of custody",
    body: "Sealed from your hands to the shredder. No stops in between.",
  },
  {
    icon: "certificate" as const,
    title: "Proof in writing",
    body: "A dated Certificate of Destruction lands in your inbox same day.",
  },
  {
    icon: "badge" as const,
    title: "Vetted, uniformed crew",
    body: "Our own background-checked employees — never a subcontractor.",
  },
  {
    icon: "leaf" as const,
    title: "Recycled, not dumped",
    body: `${site.promises.recycledPercent}% of shredded paper is pulped into new stock.`,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema()} />

      {/* ================= HERO ================= */}
      <section className="on-dark relative overflow-hidden bg-ink text-paper">
        <div
          className="shred-strips pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-40 -left-32 size-[34rem] rounded-full bg-forest-2/40 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[-12%] bottom-[-30%] size-[30rem] rounded-full bg-lime/8 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative">
          <div className="grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-24">
            {/* ---- Copy ---- */}
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2.5 rounded-full border border-paper/15 bg-paper/5 py-1.5 pr-4 pl-1.5 text-[0.8125rem] font-medium text-paper/80">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 text-[0.6875rem] font-bold tracking-wide text-ink uppercase">
                    New
                  </span>
                  Now booking across {site.serviceRegion}
                </p>
              </Reveal>

              <Reveal delay={70}>
                <h1 className="mt-7 text-[clamp(2.5rem,1.35rem+3.6vw,4.25rem)] leading-[1]">
                  Your documents,
                  <br />
                  shredded{" "}
                  <span className="relative whitespace-nowrap text-lime">
                    at your door
                    <svg
                      className="absolute -bottom-1 left-0 w-full"
                      height="10"
                      viewBox="0 0 300 10"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 7.5C60 3 120 2.5 180 4.2 220 5.3 260 6.6 298 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.55"
                      />
                    </svg>
                  </span>
                  .
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-paper/70 sm:text-lg">
                  We collect the paperwork you can&apos;t just throw away,
                  destroy it securely, and send you the certificate that proves
                  it. No drop-offs, no contracts, no guesswork.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/quote" className="btn btn-accent btn-lg">
                    Get a free quote
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                  <a href={telHref} className="btn btn-ghost-dark btn-lg">
                    <Icon name="phone" className="size-4" />
                    {site.phone}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <ul className="mt-9 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
                  {heroProof.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-paper/65"
                    >
                      <Icon
                        name="check"
                        className="size-4 shrink-0 text-lime"
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* ---- Certificate visual ---- */}
            <Reveal delay={180} className="relative hidden lg:block">
              <div className="relative mx-auto max-w-md">
                {/* Card sitting behind, rotated */}
                <div
                  className="absolute -top-5 -right-4 h-full w-full rotate-[4deg] rounded-xl border border-paper/12 bg-paper/[0.06]"
                  aria-hidden="true"
                />

                {/* The certificate itself */}
                <div className="relative rounded-xl bg-white p-8 text-ink shadow-pop">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <LogoMark className="size-8" />
                      <span className="font-display text-sm font-bold tracking-tight">
                        {site.name}
                      </span>
                    </div>
                    <span className="rounded-full bg-lime px-2.5 py-1 text-[0.625rem] font-bold tracking-[0.1em] text-ink uppercase">
                      Verified
                    </span>
                  </div>

                  <h2 className="mt-7 text-[1.375rem] leading-tight">
                    Certificate of Destruction
                  </h2>
                  <p className="mt-1.5 text-xs tracking-wide text-muted-2 uppercase">
                    Reference SR-2026-0417
                  </p>

                  <dl className="mt-7 space-y-3.5 text-sm">
                    {[
                      ["Collected", "Tue 14 Apr, 9:42am"],
                      ["Volume", "6 boxes · 184 lbs"],
                      ["Method", "Cross-cut, on-site"],
                      ["Witnessed", "Yes — by customer"],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-baseline justify-between gap-4 border-b border-line pb-3.5 last:border-0 last:pb-0"
                      >
                        <dt className="text-muted">{label}</dt>
                        <dd className="text-right font-medium text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-7 flex items-center gap-3 rounded-md bg-paper-2 p-4">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-forest text-lime">
                      <Icon name="check" className="size-4" strokeWidth={2.5} />
                    </span>
                    <p className="text-[0.8125rem] leading-snug text-muted">
                      Destroyed and baled for recycling. Nothing recoverable,
                      nothing landfilled.
                    </p>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <Section tone="white" size="sm">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 60}>
                <div className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-paper-2 text-forest">
                    <Icon name={point.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[0.9375rem] font-semibold">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {point.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ================= SERVICES ================= */}
      <Section tone="paper" id="services">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we shred"
              title="One truck. Everything you can't just bin."
              lede="Whether it's a single bag of old statements or a storage room you've been avoiding for six years, it's the same phone call."
              maxWidth="max-w-2xl"
            />
            <Reveal delay={120}>
              <Link href="/services" className="btn btn-ghost shrink-0">
                All services
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14">
            <ServiceGrid />
          </div>
        </div>
      </Section>

      {/* ================= HOW IT WORKS ================= */}
      <Section tone="ink" id="how-it-works">
        <div
          className="shred-strips pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="How it works"
            title="Four steps. You do one of them."
            lede={`Book it, and we handle the rest — usually with ${site.promises.bookingLeadTime}.`}
            maxWidth="max-w-2xl"
          />

          <div className="mt-16">
            <Steps />
          </div>

          <Reveal delay={200}>
            <div className="mt-16 flex flex-col gap-4 border-t border-paper/12 pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-[0.9375rem] leading-relaxed text-paper/60">
                Not sure how much you have? Send us a photo of the pile and
                we&apos;ll price it from that.
              </p>
              <Link href="/how-it-works" className="btn btn-ghost-dark shrink-0">
                See the full process
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ================= WHY US ================= */}
      <Section tone="white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why us"
            title="Anyone can shred paper. Proving it's gone is the job."
            lede="We're new, and we know exactly what that means: we have to be better than the incumbent on every single visit. Here's how we intend to be."
            align="center"
            maxWidth="max-w-2xl"
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 5) * 60}>
                <div className="flex h-full flex-col">
                  <span className="inline-flex size-11 items-center justify-center rounded-md bg-forest text-lime">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg leading-snug">{item.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ================= COMPLIANCE ================= */}
      <Section tone="paper">
        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Compliance"
                title="The paperwork regulators actually ask for."
                lede="If your business holds personal, medical or financial records, throwing them in a dumpster isn't just careless — it's a violation. Our certificates are built to be the evidence in your file."
              />
              <Reveal delay={140}>
                <Link href="/quote" className="btn btn-primary mt-9">
                  Talk to us about compliance
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </Reveal>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {compliance.map((item, i) => (
                <Reveal key={item.label} delay={i * 70}>
                  <div className="card h-full p-6">
                    <span className="font-display text-[0.75rem] font-bold tracking-[0.14em] text-lime-3 uppercase">
                      {item.label}
                    </span>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={200}>
            <p className="mt-12 max-w-3xl text-[0.8125rem] leading-relaxed text-muted-2">
              This is general information about why secure destruction matters,
              not legal advice. Your obligations depend on your industry and
              where you operate — check with your own advisor.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ================= PRICING PREVIEW ================= */}
      <Section tone="white" id="pricing">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pricing"
            title="A price before we set off. Not after."
            lede={
              site.showPrices
                ? "Fixed quotes, no fuel surcharges, no per-minute billing. Here's roughly where things start."
                : "Every job is quoted individually and confirmed in writing before we arrive — no fuel surcharges, no per-minute billing."
            }
            align="center"
            maxWidth="max-w-2xl"
          />

          {site.showPrices && (
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {(
                [
                  {
                    key: "residential",
                    label: "Home pickup",
                    icon: "home" as const,
                  },
                  {
                    key: "business",
                    label: "Business purge",
                    icon: "building" as const,
                    featured: true,
                  },
                  {
                    key: "scheduled",
                    label: "Scheduled service",
                    icon: "calendar" as const,
                  },
                ] as const
              ).map((tier, i) => {
                const plan = site.pricing[tier.key];
                const featured = "featured" in tier && tier.featured;
                return (
                  <Reveal key={tier.key} delay={i * 80}>
                    <div
                      className={`flex h-full flex-col rounded-lg p-8 ${
                        featured
                          ? "on-dark bg-ink text-paper"
                          : "card"
                      }`}
                    >
                      <span
                        className={`inline-flex size-10 items-center justify-center rounded-md ${
                          featured
                            ? "bg-lime text-ink"
                            : "bg-paper-2 text-forest"
                        }`}
                      >
                        <Icon name={tier.icon} className="size-5" />
                      </span>
                      <h3 className="mt-5 text-lg">{tier.label}</h3>
                      <p className="mt-4 font-display text-4xl font-bold tracking-tight">
                        <span
                          className={`align-middle text-sm font-semibold ${featured ? "text-paper/50" : "text-muted"}`}
                        >
                          from{" "}
                        </span>
                        {price(plan.from)}
                      </p>
                      <p
                        className={`mt-1 text-sm ${featured ? "text-paper/50" : "text-muted"}`}
                      >
                        {plan.unit}
                      </p>
                      <p
                        className={`mt-5 text-[0.9375rem] leading-relaxed ${featured ? "text-paper/70" : "text-muted"}`}
                      >
                        Includes {plan.includes}.
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}

          <Reveal delay={220}>
            <div className="mt-12 flex justify-center">
              <Link href="/pricing" className="btn btn-ghost">
                See full pricing
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Testimonials />

      {/* ================= SERVICE AREAS ================= */}
      <Section tone="paper" size="sm">
        <div className="container-page">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeading
              eyebrow="Coverage"
              title={`Serving ${site.serviceRegion}`}
              lede={`We travel up to ${site.serviceRadius} for larger jobs. Just outside? Ask anyway — we'll give you a straight answer.`}
              maxWidth="max-w-lg"
            />

            <Reveal delay={120} className="lg:max-w-lg">
              <ul className="flex flex-wrap gap-2">
                {site.serviceAreas.map((area) => (
                  <li
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-2 bg-white px-3.5 py-2 text-sm text-ink"
                  >
                    <Icon name="map-pin" className="size-3.5 text-lime-3" />
                    {area}
                  </li>
                ))}
              </ul>
              <Link
                href="/service-areas"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
              >
                Check your area
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ================= FAQ ================= */}
      <Section tone="white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Questions"
                title="Answers, before you ask."
                lede="The things people want to know before they hand over a box of their own paperwork."
              />
              <Reveal delay={140}>
                <Link href="/faq" className="btn btn-ghost mt-8">
                  All questions
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </Reveal>
            </div>

            <FaqList items={faqs.slice(0, 6)} />
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
