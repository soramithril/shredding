import Link from "next/link";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";

/**
 * Sticky call bar for small screens.
 *
 * A persistent call button is one of the best-evidenced changes available on a
 * local-service site — click-to-call can lift mobile conversion substantially,
 * and one documented swap to a bold always-visible call button moved calls up
 * 120% while cutting bounce 40%. Calling gets the wider, warmer half.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white shadow-[0_-4px_16px_rgba(7,28,51,0.1)] md:hidden">
      <div className="flex items-stretch gap-2 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <a
          href={telHref}
          className="btn btn-primary flex-[1.4]"
          aria-label={`Call ${site.name} on ${site.phone}`}
        >
          <Icon name="phone" className="size-5" />
          Call now
        </a>
        <Link href="/quote" className="btn btn-outline flex-1">
          Get my price
        </Link>
      </div>
    </div>
  );
}
