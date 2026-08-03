import Link from "next/link";
import type { Metadata } from "next";

import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CTABand } from "@/components/CTABand";

import { site, telHref } from "@/config/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${site.name} is a local, independent document shredding service covering ${site.serviceRegion}. Locked chain of custody, certified destruction, ${site.promises.recycledPercent}% recycled.`,
  alternates: { canonical: "/about" },
};

/* ---------------------------------------------------------------------------
   EDIT ME: this is the page most worth writing in your own voice. Everything
   below is honest, generic scaffolding for a brand-new company — swap in your
   real story, your reason for starting, and your name at the bottom.
   --------------------------------------------------------------------------- */

const values = [
  {
    title: "Say the number first",
    body: "You get a fixed price before we book. If a job turns out to be bigger than described, we tell you on the spot and you decide — we don't invoice a surprise.",
    icon: "shield" as const,
  },
  {
    title: "Never break the chain",
    body: "Your material goes from your hands into a locked container and stays there until it's destroyed. No sorting, no reading, no third parties, no overnight stops.",
    icon: "lock" as const,
  },
  {
    title: "Show the evidence",
    body: "Every job ends with a Certificate of Destruction. Watch the shredding if you want to — we think you should.",
    icon: "certificate" as const,
  },
  {
    title: "Turn up when we said",
    body: "A pickup window we actually keep, and a call if anything changes. It's a low bar that this industry trips over constantly.",
    icon: "clock" as const,
  },
];

const newCompanyReasons = [
  {
    title: "You get the owner, not a call centre",
    body: "When you call, you speak to someone who knows exactly where your job is and can change it there and then.",
  },
  {
    title: "Every job matters more to us",
    body: "We can't afford a single bad one. A national operator can lose a customer without noticing; we can't, and that shows up in how carefully we work.",
  },
  {
    title: "No legacy pricing games",
    body: "No fuel levies, no annual increases buried in a renewal clause, no contracts designed to be hard to leave.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A local shredding service, built the way we'd want one."
        lede={`${site.name} is an independent, locally run collection and destruction service covering ${site.serviceRegion}. We started it because getting confidential paperwork destroyed properly was harder, slower and vaguer than it had any right to be.`}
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

      {/* Story */}
      <Section tone="white">
        <div className="container-page">
          <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Why we exist"
                title="Most people know they should shred it. Then it sits in the garage for six years."
              />
              <Reveal delay={100}>
                <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
                  <p>
                    Old bank statements, closed accounts, medical letters, tax
                    records you were told to keep for seven years and then
                    weren&apos;t sure what to do with. Everyone has a box.
                    Nobody wants to feed it through a desktop shredder one page
                    at a time, and driving it somewhere means loading a car with
                    the exact documents you&apos;re trying to keep private.
                  </p>
                  <p>
                    Businesses have the same problem with a legal edge to it. A
                    records room fills up, someone eventually calls a shredding
                    company, and the quote arrives with a fuel surcharge, a
                    minimum term and a per-minute rate that nobody can verify
                    afterwards.
                  </p>
                  <p>
                    So we built the version we wanted: you say roughly what you
                    have, we give you a fixed price, we come and take it, and
                    you get a certificate the same day proving it&apos;s gone.
                    That&apos;s the whole product.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Founder note — replace with your own words and a photo */}
            <Reveal delay={160}>
              <div className="rounded-lg bg-paper-2 p-8 md:p-9">
                <Icon name="quote" className="size-7 text-lime-3" />
                <blockquote className="mt-5 text-[1.0625rem] leading-relaxed text-ink">
                  We&apos;re new, and we&apos;re not going to pretend otherwise.
                  What we can promise is that every job gets the attention of
                  someone whose name is on the business — and that you&apos;ll
                  always be able to prove your documents were destroyed
                  properly.
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-line-2 pt-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-forest font-display font-bold text-lime">
                    {site.monogram}
                  </span>
                  <span className="text-sm">
                    {/* TODO: replace with the owner's name and title */}
                    <span className="block font-semibold text-ink">
                      The team at {site.name}
                    </span>
                    <span className="block text-muted">
                      {site.address.city}, est. {site.stats.yearFounded}
                    </span>
                  </span>
                </figcaption>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="paper">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we hold to"
            title="Four rules we don't bend."
            align="center"
            maxWidth="max-w-xl"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 70}>
                <div className="card h-full p-8">
                  <span className="inline-flex size-11 items-center justify-center rounded-md bg-forest text-lime">
                    <Icon name={value.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl">{value.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Being new */}
      <Section tone="ink">
        <div
          className="shred-strips pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionHeading
              eyebrow="Being new"
              title="No track record yet. Here's what we offer instead."
              lede="We'd rather be upfront about it than pad this page with stock photos and invented review counts."
            />

            <Reveal delay={120}>
              <ol className="grid gap-5">
                {newCompanyReasons.map((reason, i) => (
                  <li
                    key={reason.title}
                    className="flex gap-5 border-b border-paper/10 pb-5 last:border-0 last:pb-0"
                  >
                    <span className="font-display text-2xl font-bold text-lime/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug">{reason.title}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-paper/65">
                        {reason.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Certifications appear here automatically once you add them */}
          {site.certifications.length > 0 && (
            <Reveal delay={200}>
              <div className="mt-16 border-t border-paper/12 pt-10">
                <h3 className="font-display text-[0.75rem] font-bold tracking-[0.14em] text-lime uppercase">
                  Accreditations
                </h3>
                <ul className="mt-6 flex flex-wrap gap-4">
                  {site.certifications.map((cert) => (
                    <li
                      key={cert.label}
                      className="rounded-md border border-paper/15 px-5 py-4"
                    >
                      <span className="block font-semibold">{cert.label}</span>
                      <span className="mt-1 block text-sm text-paper/60">
                        {cert.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Sustainability */}
      <Section tone="white">
        <div className="container-page">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-xl bg-forest p-10 text-paper md:p-14">
                <div
                  className="shred-strips-light pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <span className="relative inline-flex size-12 items-center justify-center rounded-full bg-lime text-ink">
                  <Icon name="leaf" className="size-6" />
                </span>
                <p className="relative mt-8 font-display text-[4rem] leading-none font-bold tracking-tight text-lime">
                  {site.promises.recycledPercent}%
                </p>
                <p className="relative mt-3 text-lg text-paper/80">
                  of the paper we shred is recycled into new paper products.
                </p>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="Sustainability"
                title="Destroyed doesn't have to mean wasted."
                lede="Shredded paper is a raw material. Ours is baled and sold on to mills that pulp it back into usable stock — so the secure option is also the greener one."
              />
              <Reveal delay={140}>
                <ul className="mt-8 space-y-4">
                  {[
                    "Shredded paper baled and sent to paper mills, never to landfill",
                    "Hard drives and electronics routed to certified e-waste recyclers",
                    "Routes planned to keep mileage — and emissions — down",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                        <Icon name="check" className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      <CTABand title="Give us your first job. We'll earn the second." />
    </>
  );
}
