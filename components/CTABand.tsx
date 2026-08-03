import Link from "next/link";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { site, telHref } from "@/config/site";

/**
 * The closing call to action. Appears at the bottom of every page — a visitor
 * should never have to scroll back up to find out how to book.
 */
export function CTABand({
  title = "Ready to get it off your desk?",
  lede,
  className = "",
}: {
  title?: string;
  lede?: string;
  className?: string;
}) {
  return (
    <section className={`bg-paper pb-18 md:pb-26 ${className}`}>
      <div className="container-page">
        <Reveal>
          <div className="on-dark relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-paper md:px-14 md:py-20">
            <div
              className="shred-strips pointer-events-none absolute inset-0"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-20 -bottom-28 size-[24rem] rounded-full bg-lime/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-[clamp(1.75rem,1.1rem+2.2vw,2.75rem)] leading-[1.08]">
                  {title}
                </h2>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-paper/70">
                  {lede ??
                    `Tell us roughly how much you have. We'll send a fixed price within ${site.promises.responseTime} — and there's no obligation to book.`}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
                <Link href="/quote" className="btn btn-accent btn-lg">
                  Get a free quote
                  <Icon name="arrow-right" className="size-4" />
                </Link>
                <a href={telHref} className="btn btn-ghost-dark btn-lg">
                  <Icon name="phone" className="size-4" />
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
