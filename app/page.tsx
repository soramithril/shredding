import Link from "next/link";
import type { Metadata } from "next";

import { Section, Heading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { QuoteForm } from "@/components/QuoteForm";
import { Reviews } from "@/components/Reviews";
import { AreaCheck } from "@/components/AreaCheck";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Photo, hasPhoto } from "@/components/Photo";
import { TrustStrip, TrustRow, ReviewSummary } from "@/components/Trust";

import { site, telHref, price } from "@/config/site";
import {
  services,
  steps,
  differentiators,
  localAdvantage,
  faqs,
} from "@/config/content";
import { faqSchema, serviceSchema } from "@/lib/schema";

/**
 * Homepage.
 *
 * Section order follows what the conversion research says about where people
 * make and lose confidence: the offer and the price tool first, credentials
 * immediately under them, then cost, then process — and proof placed mid-page,
 * because that is where doubt turns up, not at the bottom where most sites
 * park their testimonials.
 */

export const metadata: Metadata = {
  title: `Document Shredding in ${site.serviceCity} | Free Pickup | ${site.name}`,
  description: `Paper shredding with free pickup across ${site.serviceRegion}. From ${site.currency}${site.pricing.residential.from}. Watch it shredded at your door, Certificate of Destruction the same day. Call ${site.phone}.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const p = site.pricing;

  return (
    <>
      <JsonLd data={serviceSchema()} />
      <JsonLd data={faqSchema()} />

      {/* ══════════════════ HERO ══════════════════
          Left: the offer, with the price and the phone number in it.
          Right: the three-step estimator — the form IS the hero image. */}
      <section className="on-navy relative overflow-hidden bg-navy text-white">
        {hasPhoto("hero") ? (
          <>
            <Photo
              name="hero"
              alt={`${site.name} collecting documents for shredding in ${site.serviceCity}`}
              className="absolute inset-0 size-full object-cover"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-navy/88"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="envelope absolute inset-0" aria-hidden="true" />
        )}

        <div className="wrap relative">
          <div className="grid items-start gap-10 py-10 md:py-14 lg:grid-cols-[1fr_27rem] lg:gap-14 lg:py-16">
            <div>
              <ReviewSummary tone="dark" />

              <h1 className="mt-4 text-[clamp(1.875rem,1.3rem+2.4vw,3.125rem)]">
                Document shredding in {site.serviceCity}, picked up from your
                door.
              </h1>

              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/80 md:text-lg">
                {site.showPrices ? (
                  <>
                    From{" "}
                    <strong className="font-display text-white">
                      {price(p.residential.from)}
                    </strong>{" "}
                    for {p.residential.includes}. We collect it, shred it at
                    your kerb while you watch, and email your Certificate of
                    Destruction the same day.
                  </>
                ) : (
                  <>
                    We collect it, shred it at your kerb while you watch, and
                    email your Certificate of Destruction the same day. Fixed
                    price, agreed before we set off.
                  </>
                )}
              </p>

              {/* Calling converts 10–12x better than a form, so it gets equal
                  billing with the estimator rather than being a footnote. */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={telHref} className="btn btn-action btn-lg">
                  <Icon name="phone" className="size-5" />
                  Call {site.phone}
                </a>
                <span className="text-[0.9375rem] text-white/60">
                  or get an instant price →
                </span>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <TrustRow tone="dark" />
              </div>

              {site.promises.guarantee && (
                <p className="mt-6 flex items-start gap-2.5 text-[0.9375rem] font-semibold text-white/85">
                  <Icon
                    name="shield"
                    className="mt-0.5 size-5 shrink-0 text-action-bright"
                  />
                  {site.promises.guarantee}
                </p>
              )}
            </div>

            <div className="lg:sticky lg:top-28">
              <QuoteForm variant="card" />
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* ══════════════════ PRICE ══════════════════
          Straight after the hero, because "how much?" is the question that
          sends people back to Google. The local operators who win this
          category are the ones who answer it in public. */}
      {site.showPrices && (
        <Section tone="white" size="md" id="pricing">
          <div className="wrap">
            <Heading
              label="What it costs"
              title="Our prices, in public."
              lede="No fuel surcharges, no per-minute billing, no call-out fee bolted on afterwards. This is where each service starts."
              maxWidth="max-w-2xl"
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(
                [
                  ["Home pickup", p.residential, "home"],
                  ["Business purge", p.business, "building"],
                  ["Scheduled service", p.scheduled, "calendar"],
                  ["Hard drives & media", p.media, "drive"],
                ] as const
              ).map(([label, plan, icon], i) => (
                <Reveal key={label} delay={i * 50}>
                  <div className="card card-raise flex h-full flex-col p-6">
                    <span className="inline-flex size-9 items-center justify-center rounded-sm bg-paper text-navy">
                      <Icon name={icon} className="size-5" />
                    </span>
                    <h3 className="mt-4 font-display text-[1.0625rem] font-bold">
                      {label}
                    </h3>
                    <p className="tnum mt-3 font-display text-4xl font-extrabold text-ink">
                      <span className="align-middle text-sm font-bold text-slate">
                        from{" "}
                      </span>
                      {price(plan.from)}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                      {plan.unit} · {plan.includes}
                      {plan.extra !== null && (
                        <>
                          <br />
                          Then {price(plan.extra)} per extra box.
                        </>
                      )}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-8 flex flex-col items-start gap-4 rounded-md border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.9375rem] text-slate">
                  Prices exclude tax. Every quote is fixed in writing before we
                  book — and we will tell you on the spot if a job turns out
                  bigger than described.
                </p>
                <Link href="/pricing" className="btn btn-outline btn-sm shrink-0">
                  Full pricing
                  <Icon name="arrow-right" className="size-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      {/* ══════════════════ HOW IT WORKS ══════════════════ */}
      <Section tone="paper" size="md" id="how-it-works">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <Heading
                label="How it works"
                title="Three steps, and you only do the first one."
                lede={`Book it and we handle the rest — usually with ${site.promises.bookingLeadTime}.`}
                maxWidth="max-w-md"
              />
              <Reveal delay={100}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={telHref} className="btn btn-action">
                    <Icon name="phone" className="size-5" />
                    {site.phone}
                  </a>
                  <Link href="/quote" className="btn btn-outline">
                    Get my price
                  </Link>
                </div>
              </Reveal>

              {hasPhoto("collection") && (
                <Reveal delay={160}>
                  <Photo
                    name="collection"
                    alt="Boxes of documents being collected for shredding"
                    className="mt-8 w-full rounded-md object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </Reveal>
              )}
            </div>

            <ol className="grid gap-4">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.number} delay={i * 70}>
                  <div className="card flex gap-5 p-6">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy font-display text-xl font-extrabold text-white">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl">{step.title}</h3>
                      <p className="mt-2 leading-relaxed text-slate">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* ══════════════════ PROOF ══════════════════
          Reviews sit here on purpose — roughly halfway down is where doubt
          appears, and proof has to be waiting for it. Renders nothing until
          there are real reviews in the config. */}
      <Reviews />

      {/* ══════════════════ SERVICES ══════════════════ */}
      <Section tone="white" size="md" id="services">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading
              label="What we take"
              title="If you can't just put it in the bin, we'll take it."
              lede="One bag of old statements or a forty-box records room — it's the same phone call."
              maxWidth="max-w-2xl"
            />
            <Reveal delay={100}>
              <Link href="/services" className="btn btn-outline shrink-0">
                All services
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={Math.min(i, 5) * 50}>
                <Link
                  href={`/services#${service.slug}`}
                  className="card card-raise group flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-sm bg-paper text-navy">
                      <Icon name={service.icon} className="size-5" />
                    </span>
                    {service.priceFrom && (
                      <span className="rounded-xs bg-action-tint px-2 py-1 font-display text-[0.8125rem] font-bold text-action">
                        from {service.priceFrom}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg">{service.title}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-slate">
                    {service.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-display text-[0.9375rem] font-bold text-navy-light">
                    What&apos;s included
                    <Icon
                      name="arrow-right"
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ══════════════════ LOCAL VS CHAIN ══════════════════
          The strongest positioning available to an independent operator, and
          the one the best-reviewed local shredders lead with. */}
      <Section tone="navy" size="md">
        <div className="envelope absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Heading
              label="Local, not a franchise"
              title={`We're based in ${site.serviceCity}. That changes what you get.`}
              lede="The national operators are perfectly competent. They are also priced by the minute, staffed by subcontractors, and answered by a call centre three states away."
              maxWidth="max-w-md"
            />

            <Reveal delay={100}>
              <ul className="grid gap-px overflow-hidden rounded-md bg-white/15">
                {localAdvantage.map((row) => (
                  <li
                    key={row.us}
                    className="grid gap-3 bg-navy p-5 sm:grid-cols-2 sm:gap-6"
                  >
                    <p className="flex items-start gap-2.5 text-[0.9375rem] text-white/45 line-through decoration-white/30">
                      <Icon
                        name="close"
                        className="mt-0.5 size-4 shrink-0 no-underline"
                      />
                      <span>{row.them}</span>
                    </p>
                    <p className="flex items-start gap-2.5 text-[0.9375rem] font-semibold text-white">
                      <Icon
                        name="check"
                        className="mt-0.5 size-4 shrink-0 text-action-bright"
                        strokeWidth={3}
                      />
                      <span>{row.us}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ══════════════════ WHY US ══════════════════ */}
      <Section tone="white" size="md">
        <div className="wrap">
          <Heading
            label="What you get every time"
            title="Six things we do on every single job."
            maxWidth="max-w-xl"
          />

          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 5) * 50}>
                <div className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy text-white">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.0625rem] font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </Section>

      {/* ══════════════════ AREA CHECK ══════════════════ */}
      <Section tone="paper" size="sm">
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <Heading
                label="Coverage"
                title={`We collect right across ${site.serviceRegion}.`}
                lede={`Regular routes through the towns below, and up to ${site.serviceRadius} beyond them for bigger jobs.`}
                maxWidth="max-w-lg"
              />
              <Reveal delay={90}>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {site.serviceAreas.map((a) => (
                    <li
                      key={a.town}
                      className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-ink"
                    >
                      <Icon name="map-pin" className="size-4 text-action" />
                      {a.town}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <AreaCheck />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ══════════════════ FAQ ══════════════════ */}
      <Section tone="white" size="md">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <Heading
                label="Questions"
                title="Answers, before you ask."
                lede="The things people want to know before handing over a box of their own paperwork."
              />
              <Reveal delay={100}>
                <div className="mt-6 flex flex-col gap-3">
                  <a href={telHref} className="btn btn-action">
                    <Icon name="phone" className="size-5" />
                    {site.phone}
                  </a>
                  <Link href="/faq" className="btn btn-outline">
                    Read all questions
                  </Link>
                </div>
              </Reveal>
            </div>
            <FaqList items={faqs.slice(0, 7)} />
          </div>
        </div>
      </Section>

      {/* ══════════════════ CLOSE ══════════════════ */}
      <Section tone="navy-deep" size="md">
        <div className="envelope absolute inset-0" aria-hidden="true" />
        <div className="wrap relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_26rem] lg:gap-16">
            <div>
              <h2 className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]">
                Get it off your desk this week.
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
                Tell us roughly how much you have and we&apos;ll send a fixed
                price within {site.promises.responseTime}. Or just call —
                it&apos;s faster, and you&apos;ll get a straight answer.
              </p>
              <a href={telHref} className="btn btn-action btn-lg mt-7">
                <Icon name="phone" className="size-5" />
                Call {site.phone}
              </a>
              <div className="mt-8 border-t border-white/15 pt-6">
                <TrustRow tone="dark" />
              </div>
            </div>
            <QuoteForm variant="card" />
          </div>
        </div>
      </Section>
    </>
  );
}
