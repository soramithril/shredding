import Link from "next/link";
import type { Metadata } from "next";

import { PageHead, Section, Heading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { CTABand } from "@/components/CTABand";

import { site } from "@/config/site";
import { differentiators, steps } from "@/config/content";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Book, collect, destroy, certify. See exactly what happens to your documents from the moment you book to the Certificate of Destruction in your inbox.",
  alternates: { canonical: "/how-it-works" },
};

const custody = [
  {
    time: "Before we arrive",
    title: "You get a fixed price",
    body: "We size the job from your description or a photo and confirm the cost in writing. Nothing changes on the day unless you add to the pile.",
  },
  {
    time: "At the door",
    title: "ID first, always",
    body: "Our crew arrives uniformed and carrying company ID. Ask to see it. Anyone who won't show it doesn't work for us.",
  },
  {
    time: "During collection",
    title: "Straight into a locked container",
    body: "Your material is transferred into a sealed, lockable container. It is never opened, sorted, read or stored — and it never leaves our sight.",
  },
  {
    time: "At destruction",
    title: "Shredded, and witnessed if you want",
    body: `Documents are ${site.promises.shredStandard}. On-site jobs are shredded at your curb; you're welcome to stand and watch the whole thing.`,
  },
  {
    time: "Same day",
    title: "Your certificate arrives",
    body: "A Certificate of Destruction listing the date, volume, method and operator is emailed to you — the record you keep for auditors and insurers.",
  },
  {
    time: "Afterwards",
    title: "Baled and recycled",
    body: `${site.promises.recycledPercent}% of the shredded paper goes to a mill to be pulped into new paper. Hard drives and media go to certified electronics recycling.`,
  },
];

const onsiteVsOffsite = [
  {
    label: "On-site shredding",
    body: "We shred at your address, in our truck, while you watch. Nothing leaves in a readable state.",
    points: [
      "You can witness the destruction",
      "Ideal for high-sensitivity material",
      "Immediate certificate",
    ],
    icon: "eye" as const,
    featured: true,
  },
  {
    label: "Off-site shredding",
    body: "Material is sealed into a locked container and destroyed at our facility, usually the same day.",
    points: [
      "Better for very large volumes",
      "Same locked chain of custody",
      "Certificate issued on destruction",
    ],
    icon: "truck" as const,
    featured: false,
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHead
        label="How it works"
        title="From your desk to a certificate, in a day."
        lede="Secure destruction shouldn't be mysterious. Here's every step, in order, including the parts most companies don't talk about."
      >
        <Link href="/quote" className="btn btn-primary btn-lg">
          Get a free quote
          <Icon name="arrow-right" className="size-4" />
        </Link>
      </PageHead>

      {/* The four steps */}
      <Section tone="white">
        <div className="wrap">
          <Heading
            label="The short version"
            title="Four steps. You do one of them."
            maxWidth="max-w-xl"
          />
          <div className="mt-14">
            <ol className="grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.number} delay={i * 70}>
                  <div className="card h-full p-6">
                    <span className="inline-flex size-11 items-center justify-center rounded-sm bg-ink font-display text-xl font-semibold text-white">
                      {step.number}
                    </span>
                    <h3 className="mt-4 text-xl">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Chain of custody timeline */}
      <Section tone="soft">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <Heading
                    label="Chain of custody"
                    title="The long version, stage by stage."
                    lede="This is the sequence we follow on every single job, whether it's one bag from a spare room or forty boxes from a records store."
                    maxWidth="max-w-md"
                  />
                  <Link href="/quote" className="btn btn-accent mt-8">
                    Book a collection
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <ol>
            {custody.map((stage, i) => (
              <Reveal as="li" key={stage.title} delay={Math.min(i, 6) * 60}>
                <div className="relative pb-11 pl-9 last:pb-0">
                  {/* Dot, and the line joining it to the next stage */}
                  <span
                    className="absolute top-1.5 left-0 size-3 rounded-full bg-accent ring-4 ring-surface-2"
                    aria-hidden="true"
                  />
                  {i < custody.length - 1 && (
                    <span
                      className="absolute top-5 bottom-0 left-[0.3125rem] w-px bg-line"
                      aria-hidden="true"
                    />
                  )}

                  <p className="text-[0.75rem] font-semibold tracking-[0.12em] text-muted-2 uppercase">
                    {stage.time}
                  </p>
                  <h3 className="mt-2 text-lg leading-snug">{stage.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {stage.body}
                  </p>
                </div>
              </Reveal>
            ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* On-site vs off-site */}
      <Section tone="white">
        <div className="wrap">
          <Heading
            label="Two ways to do it"
            title="Shred at your curb, or at our facility."
            lede="Both are secure. One lets you watch; the other handles bigger volumes. We'll tell you honestly which suits your job."
            align="center"
            maxWidth="max-w-2xl"
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {onsiteVsOffsite.map((option, i) => (
              <Reveal key={option.label} delay={i * 90}>
                <div
                  className={`flex h-full flex-col rounded-lg p-8 md:p-9 ${
                    option.featured ? "on-dark bg-ink text-white" : "card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex size-11 items-center justify-center rounded-md ${
                        option.featured
                          ? "bg-accent text-ink"
                          : "bg-surface-2 text-ink"
                      }`}
                    >
                      <Icon name={option.icon} className="size-5" />
                    </span>
                    {option.featured && (
                      <span className="rounded-full bg-accent px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.1em] text-ink uppercase">
                        Most popular
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 text-xl">{option.label}</h3>
                  <p
                    className={`mt-3 text-[0.9375rem] leading-relaxed ${
                      option.featured ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {option.body}
                  </p>

                  <ul className="mt-7 space-y-3 border-t pt-6 text-[0.9375rem]">
                    {option.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <Icon
                          name="check"
                          className={`mt-0.5 size-4 shrink-0 ${option.featured ? "text-accent-light" : "text-accent"}`}
                          strokeWidth={2.5}
                        />
                        <span
                          className={
                            option.featured ? "text-white/85" : "text-ink"
                          }
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Standards */}
      <Section tone="soft" size="sm">
        <div className="wrap">
          <Heading
            label="Our standards"
            title="What we hold ourselves to."
            maxWidth="max-w-xl"
          />
          <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 5) * 60}>
                <div className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-white text-ink ring-1 ring-line">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[0.9375rem] font-semibold">
                      {item.title}
                    </h3>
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

      <CTABand title="Book it once and stop thinking about it." />
    </>
  );
}
