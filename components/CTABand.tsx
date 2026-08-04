import Link from "next/link";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { TrustRow } from "./Trust";
import { site, telHref } from "@/config/site";

/**
 * Closing call to action, used at the foot of interior pages.
 * The phone number leads, because calls close roughly ten times better than
 * form fills, and the trust badges sit directly beneath the buttons where
 * they are worth about 13% more conversion than they are further up the page.
 */
export function CTABand({
  title = "Get it off your desk this week.",
  lede,
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="on-navy relative overflow-hidden bg-navy-deep py-14 text-white md:py-20">
      <div className="envelope absolute inset-0" aria-hidden="true" />
      <div className="wrap relative">
        <Reveal>
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-[clamp(1.625rem,1.2rem+1.8vw,2.5rem)]">
                {title}
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-white/75">
                {lede ??
                  `Tell us roughly how much you have and we'll send a fixed price within ${site.promises.responseTime}. Calling is faster.`}
              </p>
              <div className="mt-7">
                <TrustRow tone="dark" />
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
              <a href={telHref} className="btn btn-action btn-lg">
                <Icon name="phone" className="size-5" />
                {site.phone}
              </a>
              <Link href="/quote" className="btn btn-outline-light btn-lg">
                Get my price
                <Icon name="arrow-right" className="size-5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
