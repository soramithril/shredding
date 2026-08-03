import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading, Section } from "./Section";
import { site } from "@/config/site";

/**
 * Customer reviews.
 *
 * This renders nothing at all while `site.testimonials` is empty — which is
 * deliberate. A brand-new company with invented reviews is one screenshot away
 * from a reputation problem, and an absent section costs nothing. Add real
 * quotes to `config/site.ts` and the section appears on its own.
 */
export function Testimonials() {
  if (site.testimonials.length === 0) return null;

  return (
    <Section tone="white">
      <div className="container-page">
        <SectionHeading
          eyebrow="In their words"
          title="What our customers say"
          align="center"
          maxWidth="max-w-xl"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.testimonials.map((t, i) => (
            <Reveal key={t.author + i} delay={Math.min(i, 5) * 60}>
              <figure className="card flex h-full flex-col p-7">
                <Icon name="quote" className="size-7 text-lime-3" />
                <blockquote className="mt-5 flex-1 text-[1.0625rem] leading-relaxed text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5 text-sm">
                  <span className="font-semibold text-ink">{t.author}</span>
                  {(t.role || t.location) && (
                    <span className="mt-0.5 block text-muted">
                      {[t.role, t.location].filter(Boolean).join(" · ")}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
