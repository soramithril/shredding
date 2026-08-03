import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import type { Faq } from "@/config/content";

/**
 * FAQ accordion built on native <details>/<summary>.
 *
 * No JavaScript, no state, no accessibility guesswork: screen readers, keyboard
 * users and browser find-in-page all behave correctly for free.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq, i) => (
        <Reveal key={faq.question} delay={Math.min(i, 6) * 40}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-[1.0625rem] leading-snug font-semibold text-ink transition-colors group-hover:text-forest md:text-lg">
                {faq.question}
              </h3>
              <span
                className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line-2 text-muted transition-transform duration-300 group-open:rotate-180 group-hover:border-ink group-hover:text-ink"
                aria-hidden="true"
              >
                <Icon name="chevron-down" className="size-4" />
              </span>
            </summary>
            <p className="max-w-2xl pr-12 pb-7 text-[0.9375rem] leading-relaxed text-muted md:text-base">
              {faq.answer}
            </p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
