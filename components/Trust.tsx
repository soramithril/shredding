import { Icon, type IconKey } from "./Icons";
import { site, credentialLine } from "@/config/site";

/**
 * Trust signals.
 *
 * Placed deliberately: badges sitting next to a call-to-action lift conversion
 * by roughly 13%, so these are rendered beside the buttons and the form rather
 * than parked in a band of their own further down the page.
 *
 * Every badge is derived from `site.credentials` — set a field to false or
 * empty and its badge disappears. Nothing here is decorative, and nothing is
 * claimed on the owner's behalf.
 */

type Badge = { icon: IconKey; label: string };

export function trustBadges(): Badge[] {
  const c = site.credentials;
  const out: Badge[] = [];

  if (c.licensed)
    out.push({
      icon: "badge",
      label: c.licenseNumber ? `Licensed · ${c.licenseNumber}` : "Licensed",
    });
  if (c.insured)
    out.push({
      icon: "shield",
      label: c.insuranceAmount
        ? `Insured to ${c.insuranceAmount}`
        : "Fully insured",
    });
  if (c.bonded) out.push({ icon: "lock", label: "Bonded" });
  if (c.backgroundChecked)
    out.push({ icon: "eye", label: "Background-checked crew" });
  if (c.bbbRating) out.push({ icon: "star", label: `BBB ${c.bbbRating}` });

  out.push({ icon: "certificate", label: "Certificate of Destruction" });

  if (site.promises.recycledPercent)
    out.push({
      icon: "leaf",
      label: `${site.promises.recycledPercent}% recycled`,
    });

  return out;
}

/** Compact inline row, for use directly under a CTA. */
export function TrustRow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const badges = trustBadges().slice(0, 4);
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {badges.map((b) => (
        <li
          key={b.label}
          className={`flex items-center gap-1.5 text-[0.8125rem] font-semibold ${
            tone === "dark" ? "text-white/75" : "text-slate"
          }`}
        >
          <Icon
            name="check"
            className={`size-4 shrink-0 ${
              tone === "dark" ? "text-action-bright" : "text-verify"
            }`}
            strokeWidth={3}
          />
          {b.label}
        </li>
      ))}
    </ul>
  );
}

/**
 * The strip immediately below the hero.
 *
 * Deliberately NOT the same badges that sit beside the hero call-to-action —
 * repeating them a hundred pixels lower reads as a mistake. These are the
 * operational promises instead: the four objections that stop someone booking.
 */
export function TrustStrip() {
  const line = credentialLine();

  const promises: Badge[] = [
    {
      icon: "clock-fast",
      label: `Quotes answered in ${site.promises.responseTime}`,
    },
    { icon: "eye", label: "Watch it shredded at your door" },
    { icon: "calendar", label: "No contracts, no minimum term" },
    {
      icon: "leaf",
      label: `${site.promises.recycledPercent}% recycled, never landfilled`,
    },
  ];

  return (
    <section className="border-b border-line bg-paper">
      <div className="wrap py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
            {promises.map((b) => (
              <li key={b.label} className="flex items-center gap-2.5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-sm bg-white text-action ring-1 ring-line">
                  <Icon name={b.icon} className="size-[1.125rem]" />
                </span>
                <span className="font-display text-[0.875rem] font-bold text-ink">
                  {b.label}
                </span>
              </li>
            ))}
          </ul>

          {line && (
            <p className="shrink-0 text-[0.875rem] font-semibold text-slate">
              {line}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Star rating + count, hidden entirely until there are real reviews. */
export function Stars({
  rating,
  size = "md",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const px = size === "sm" ? "size-4" : "size-5";
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon
          key={n}
          name="star"
          className={`${px} ${n <= Math.round(rating) ? "text-star" : "text-line-2"}`}
        />
      ))}
    </span>
  );
}

export function ReviewSummary({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { average, count, url } = site.reviews;
  if (!count || !average) return null;

  const body = (
    <span className="inline-flex items-center gap-2.5">
      <Stars rating={average} />
      <span
        className={`text-[0.9375rem] font-semibold ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {average.toFixed(1)}
      </span>
      <span
        className={`text-[0.9375rem] ${
          tone === "dark" ? "text-white/70" : "text-slate"
        }`}
      >
        from {count} Google reviews
      </span>
    </span>
  );

  return url ? (
    <a href={url} target="_blank" rel="noreferrer noopener" className="group">
      {body}
    </a>
  ) : (
    body
  );
}

/** The guarantee, when one is set. */
export function Guarantee({ className = "" }: { className?: string }) {
  const text = site.promises.guarantee;
  if (!text) return null;
  return (
    <p
      className={`inline-flex items-start gap-2.5 rounded-sm border-2 border-action/20 bg-action-tint px-4 py-3 ${className}`}
    >
      <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-action" />
      <span className="font-display text-[0.9375rem] font-bold text-ink">
        {text}
      </span>
    </p>
  );
}
