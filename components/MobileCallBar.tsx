import Link from "next/link";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";

/**
 * A fixed bar at the bottom of small screens with the only two actions that
 * matter on a phone: call, or book. Most local-service traffic is mobile, and
 * this removes every scroll between "interested" and "in touch".
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur-lg md:hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <a href={telHref} className="btn btn-ghost flex-1">
          <Icon name="phone" className="size-4" />
          Call us
        </a>
        <Link href="/quote" className="btn btn-accent flex-1">
          Free quote
        </Link>
      </div>
      <span className="sr-only">
        Call {site.name} on {site.phone} or request a free quote
      </span>
    </div>
  );
}
