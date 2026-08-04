import { site } from "@/config/site";

/**
 * Instant price estimation.
 *
 * The best-performing shredding operators all publish a price in about thirty
 * seconds without asking for personal details first — the estimate is what
 * earns the contact details on the next step, rather than the other way round.
 * All the numbers come from `site.estimator` so the owner can retune pricing
 * without touching this file.
 */

export type VolumeTier = {
  id: string;
  label: string;
  hint: string;
  /** Box-equivalents this tier spans. `null` max = open ended. */
  boxes: [number, number | null];
};

/** A standard file box is ~30 lbs / 3,500 sheets. Bags count as ~⅔ of a box. */
export const volumeTiers: VolumeTier[] = [
  {
    id: "xs",
    label: "1–2 boxes or bags",
    hint: "A drawer or two of old paperwork",
    boxes: [1, 2],
  },
  {
    id: "sm",
    label: "3–5 boxes",
    hint: "A filing cabinet, or a few years of statements",
    boxes: [3, 5],
  },
  {
    id: "md",
    label: "6–15 boxes",
    hint: "A home office clear-out, or a small business purge",
    boxes: [6, 15],
  },
  {
    id: "lg",
    label: "16–40 boxes",
    hint: "A records room or a storage unit",
    boxes: [16, 40],
  },
  {
    id: "xl",
    label: "More than 40 boxes",
    hint: "An office move, closure or full archive",
    boxes: [41, null],
  },
  {
    id: "unsure",
    label: "I'm not sure",
    hint: "Send a photo and we'll size it for you",
    boxes: [0, 0],
  },
];

export type CustomerType = "home" | "business";

export type Estimate =
  | { kind: "range"; low: number; high: number; note: string }
  | { kind: "custom"; note: string };

/** Price for a given number of box-equivalents. */
function priceFor(boxes: number, type: CustomerType): number {
  const e = site.estimator;
  const floor = type === "business" ? e.businessMinimum : e.minimum;
  const extra = Math.max(0, boxes - e.includedBoxes);
  return floor + extra * e.perExtraBox;
}

export function estimateFor(
  tierId: string,
  type: CustomerType = "home",
): Estimate | null {
  if (!site.estimator.enabled) return null;

  const tier = volumeTiers.find((t) => t.id === tierId);
  if (!tier) return null;

  if (tier.id === "unsure") {
    return {
      kind: "custom",
      note: "Send us a photo with your request and we'll price it from that — usually within the hour.",
    };
  }

  const [min, max] = tier.boxes;
  if (max === null) {
    return {
      kind: "custom",
      note: "Jobs this size are quoted individually, and almost always work out cheaper per box.",
    };
  }

  const low = priceFor(min, type);
  const high = Math.round(priceFor(max, type) * (1 + site.estimator.rangePadding));

  return {
    kind: "range",
    low,
    high: Math.max(high, low),
    note:
      low === high
        ? "Collection, shredding, certificate and recycling included."
        : "Includes collection, shredding, your certificate and recycling. Your exact price is fixed in writing before we book.",
  };
}

/** "$89" or "$89–$140" */
export function formatEstimate(estimate: Estimate): string {
  if (estimate.kind === "custom") return "Custom quote";
  const { low, high } = estimate;
  const c = site.currency;
  return low === high ? `${c}${low}` : `${c}${low}–${c}${high}`;
}

/**
 * Does this postal code or town fall inside the service area?
 *
 * Postal codes are matched as prefixes rather than exact strings, because
 * Canadian codes carry the area in their first three characters — the forward
 * sortation area. "L4M" therefore covers "L4M 1A1", "l4m2b3" and "L4M" alike,
 * without anyone having to list thousands of individual codes. The same prefix
 * logic works for UK outward codes and US ZIP prefixes, so this survives a
 * move without a rewrite.
 */
export function checkArea(input: string): {
  status: "covered" | "unknown" | "empty";
  town?: string;
} {
  const raw = input.trim();
  if (!raw) return { status: "empty" };

  // Strip spaces and hyphens so "L4M 1A1" and "l4m-1a1" both normalise.
  const code = raw.toUpperCase().replace(/[\s-]/g, "");
  const looksLikeCode = /^[A-Z]\d[A-Z]/.test(code) || /^\d{3,}/.test(code);

  if (looksLikeCode) {
    const hit = site.serviceAreas.find((a) =>
      (a.postcodes as readonly string[]).some((prefix) =>
        code.startsWith(prefix.toUpperCase().replace(/[\s-]/g, "")),
      ),
    );
    return hit ? { status: "covered", town: hit.town } : { status: "unknown" };
  }

  const q = raw.toLowerCase();
  const hit = site.serviceAreas.find(
    (a) => a.town.toLowerCase().includes(q) || q.includes(a.town.toLowerCase()),
  );
  return hit ? { status: "covered", town: hit.town } : { status: "unknown" };
}
