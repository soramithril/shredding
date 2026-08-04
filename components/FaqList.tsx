import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import type { Faq } from "@/config/content";

/**
 * FAQ accordion on native <details>/<summary>.
 *
 * No JavaScript and no state, so screen readers, keyboard users and browser
 * find-in-page all work correctly for free — and it costs nothing against the
 * interaction-latency budget that now feeds both rankings and conversion.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq, i) => (
        <Reveal key={faq.question} delay={Math.min(i, 6) * 35}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-[1.0625rem] leading-snug font-bold text-ink group-hover:text-navy-light">
                {faq.question}
              </h3>
              <span
                className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-xs border-2 border-line-2 text-slate transition-transform duration-200 group-open:rotate-180 group-hover:border-navy group-hover:text-navy"
                aria-hidden="true"
              >
                <Icon name="chevron-down" className="size-3.5" strokeWidth={2.5} />
              </span>
            </summary>
            <p className="max-w-2xl pr-10 pb-6 leading-relaxed text-slate">
              {faq.answer}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
