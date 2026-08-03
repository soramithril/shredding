import Link from "next/link";
import type { Metadata } from "next";

import { PageHero, Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { FaqList } from "@/components/FaqList";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

import { site, telHref, mailHref } from "@/config/site";
import { faqs } from "@/config/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Straight answers about document shredding: staples, minimum charges, certificates of destruction, what happens to the paper, and how quickly we can come out.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />

      <PageHero
        eyebrow="FAQ"
        title="Straight answers, no small print."
        lede="If your question isn't here, call us. We'd rather spend two minutes on the phone than have you guess."
      />

      <Section tone="white">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            {/* Sticky help card */}
            <div>
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <SectionHeading
                    eyebrow="Still stuck?"
                    title="Ask us directly."
                    lede="No call centre, no ticket queue — you get whoever is running the job that day."
                    maxWidth="max-w-sm"
                  />
                  <div className="mt-8 flex flex-col gap-3">
                    <a href={telHref} className="btn btn-primary">
                      <Icon name="phone" className="size-4" />
                      {site.phone}
                    </a>
                    <a href={mailHref} className="btn btn-ghost">
                      <Icon name="mail" className="size-4" />
                      Email us
                    </a>
                  </div>
                  <p className="mt-6 text-sm leading-relaxed text-muted">
                    We answer every message within{" "}
                    {site.promises.responseTime} in business hours.
                  </p>
                </div>
              </Reveal>
            </div>

            <FaqList items={faqs} />
          </div>
        </div>
      </Section>

      {/* Cross-links */}
      <Section tone="paper" size="sm">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                href: "/how-it-works",
                title: "How it works",
                body: "Every stage from booking to certificate.",
                icon: "shredder" as const,
              },
              {
                href: "/pricing",
                title: "Pricing",
                body: "What each service costs, and what moves the number.",
                icon: "certificate" as const,
              },
              {
                href: "/service-areas",
                title: "Service areas",
                body: "The towns we already drive through each week.",
                icon: "map-pin" as const,
              },
            ].map((card, i) => (
              <Reveal key={card.href} delay={i * 70}>
                <Link href={card.href} className="card card-hover group block p-7">
                  <span className="inline-flex size-10 items-center justify-center rounded-md bg-paper-2 text-forest transition-colors group-hover:bg-lime group-hover:text-ink">
                    <Icon name={card.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg">{card.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {card.body}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
