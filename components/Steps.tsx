import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { steps } from "@/config/content";

/**
 * The four-step process. Numbered, connected by a hairline on desktop, so the
 * whole job reads as one short, obvious sequence.
 */
export function Steps() {
  return (
    <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {/* The connecting line behind the numbers (desktop only). */}
      <span
        className="pointer-events-none absolute top-6 right-0 left-0 hidden h-px bg-current opacity-15 lg:block"
        aria-hidden="true"
      />

      {steps.map((step, i) => (
        <Reveal as="li" key={step.number} delay={i * 90} className="relative">
          <div className="flex items-center gap-4">
            <span className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[0.9375rem] font-bold text-ink">
              {step.number}
            </span>
            <span className="opacity-45">
              <Icon name={step.icon} className="size-6" />
            </span>
          </div>

          <h3 className="mt-6 text-xl leading-snug">{step.title}</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed opacity-70">
            {step.body}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}
