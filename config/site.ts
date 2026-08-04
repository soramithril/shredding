/**
 * ============================================================================
 *  SITE CONFIGURATION — EDIT THIS FILE, NOT THE PAGES.
 * ============================================================================
 *
 *  Everything specific to the business lives here: name, phone number, prices,
 *  service areas, reviews, credentials. Every page reads from this file, so a
 *  change here updates the whole site — browser tab, footer, legal pages,
 *  sitemap, Google structured data and the social share image included.
 *
 *  ► RENAMING THE COMPANY?
 *    Change `name`, `domain` and `url` and the entire site rebrands itself.
 *
 *  ► Anything marked  // TODO  is a placeholder. Replace it before going live.
 * ============================================================================
 */

export const site = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: "Shredy Ready",
  legalName: "Shredy Ready LLC", // TODO: your registered entity
  monogram: "S",
  tagline: "Secure document shredding, picked up from your door.",
  description:
    "Local document shredding with free pickup. We collect your paperwork, shred it securely, and email you a Certificate of Destruction the same day. Free quotes, fixed prices, no contracts.",

  // ── Where the site lives ──────────────────────────────────────────────────
  /**
   * The GitHub Pages deploy workflow overrides `url` with the real published
   * address so canonicals, the sitemap and the share image always point at
   * wherever the site actually is. Set your own domain here once you have one
   * and it takes precedence locally.
   */
  domain: "shredyready.com", // TODO
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shredyready.com", // TODO

  // ── Contact ───────────────────────────────────────────────────────────────
  /**
   * The single most important thing on this website.
   * Phone leads convert at roughly 46% versus 7.8% for web leads overall, and
   * 37% of them close on the first call — which is why the number appears in
   * the top bar, the header, the hero, every section break and the mobile bar.
   */
  phone: "(705) 555-0123", // TODO — 705/249 is the Barrie–Orillia area code
  phoneHref: "+17055550123", // TODO — E.164, used for click-to-call
  email: "hello@shredyready.com", // TODO

  address: {
    street: "123 Example Street", // TODO
    city: "Barrie", // TODO
    region: "ON", // short form, used in structured data
    regionName: "Ontario", // long form, used in the legal pages
    postalCode: "L4M 1A1", // TODO
    country: "CA",
    countryName: "Canada",
  },

  hours: [
    { days: "Monday – Friday", time: "7:00am – 6:00pm" },
    { days: "Saturday", time: "8:00am – 2:00pm" },
    { days: "Sunday", time: "Closed" },
  ] as const,

  // ── Coverage ──────────────────────────────────────────────────────────────
  /** Used in headlines. Local specificity is the strongest local-SEO signal. */
  serviceRegion: "Barrie, Orillia & Innisfil",
  /** The single town that leads the H1 and the page title. Pick the biggest. */
  serviceCity: "Barrie",
  serviceRadius: "50 km",
  /** "postal code" in Canada/UK, "ZIP code" in the US. Used on every form. */
  postcodeLabel: "postal code",

  /**
   * Every town you cover. Drives the postal-code checker, the service-area
   * page and the structured data.
   *
   * `postcodes` are matched as PREFIXES, so a Canadian forward sortation area
   * ("L4M") matches every code inside it ("L4M 1A1", "l4m2b3"). The same field
   * works for UK outward codes or US ZIP prefixes if you ever move.
   *
   * Only list towns you genuinely serve — an unlisted caller still gets a
   * "call us and we'll tell you honestly" rather than a dead end. To add one:
   *   { town: "Alliston", postcodes: ["L9R"] },
   */
  serviceAreas: [
    { town: "Barrie", postcodes: ["L4M", "L4N"] },
    { town: "Orillia", postcodes: ["L3V"] },
    { town: "Innisfil", postcodes: ["L9S"] },
  ],

  // ── Credentials shown above the fold ──────────────────────────────────────
  /**
   * Trust badges placed next to a call-to-action lift conversion by about 13%.
   * Leave a field empty and its badge disappears — an empty badge is always
   * safer, and more credible, than an invented one.
   */
  credentials: {
    licensed: true,
    licenseNumber: "", // TODO e.g. "IL-SHR-0042" — shown when set
    insured: true,
    insuranceAmount: "$2M", // TODO — general liability cover
    bonded: false,
    backgroundChecked: true,
    /** Shown as "Locally owned since 2026". Set to null to hide. */
    since: 2026 as number | null,
    bbbRating: "", // TODO e.g. "A+" — shown when set
  },

  /**
   * Formal accreditations. LEAVE EMPTY until genuinely held — NAID AAA and
   * similar are audited certifications and claiming one you don't hold is
   * both illegal and easily checked.
   */
  certifications: [] as { label: string; detail: string }[],

  // ── Reviews ───────────────────────────────────────────────────────────────
  /**
   * Real reviews only. The whole reviews section, the star rating in the hero
   * and the aggregate rating in Google's structured data all stay hidden while
   * `count` is 0 — so an empty list simply removes them rather than breaking
   * anything. Fill this in as soon as you have your first few.
   */
  reviews: {
    average: 0 as number, // e.g. 4.9
    count: 0 as number, // e.g. 37
    /** Link to your Google Business Profile reviews. */
    url: "", // TODO
    items: [] as {
      quote: string;
      author: string;
      location?: string;
      rating?: number;
      date?: string;
    }[],
  },

  // ── Photos ────────────────────────────────────────────────────────────────
  /**
   * THE SINGLE BIGGEST IMPROVEMENT YOU CAN MAKE TO THIS SITE.
   *
   * Around 68% of local-service sites use stock photography, and it is the
   * fastest way to look like everyone else. Six photos taken on a phone — you,
   * your van, a crew member at a doorstep, boxes going in, the shredder
   * running, a bale of shredded paper — will outperform any design change.
   *
   * Drop files into /public/photos/ and list them here. Every slot below is
   * optional: leave it empty and that section quietly rearranges itself so
   * nothing ever looks broken or half-finished.
   *
   * See /public/photos/README.txt for the exact shot list.
   */
  photos: {
    hero: "", // e.g. "/photos/van-at-door.jpg" — van or crew at a customer's door
    crew: "", // you and your team, in uniform, in front of the van
    collection: "", // boxes being carried out / loaded
    shredding: "", // the shredder running, or paper going in
    bales: "", // baled shredded paper ready for recycling
    certificate: "", // a real Certificate of Destruction
  },

  // ── Pricing ───────────────────────────────────────────────────────────────
  showPrices: true,
  /** Prices are in Canadian dollars. */
  currency: "$",

  /**
   * Powers the instant quote estimator. The best-converting shredding sites
   * all give a price in about 30 seconds without asking for personal details
   * first — the estimate is what earns the contact details on the next step.
   */
  estimator: {
    enabled: true,
    /** Minimum charge — covers the visit plus the first `includedBoxes`. */
    minimum: 89, // TODO
    includedBoxes: 5, // TODO
    perExtraBox: 12, // TODO
    /** Business jobs are quoted from the same maths but with a higher floor. */
    businessMinimum: 129, // TODO
    /** Padding applied to the top of every estimate range, as a fraction. */
    rangePadding: 0.15,
  },

  pricing: {
    residential: {
      from: 89, // TODO
      unit: "per pickup",
      includes: "up to 5 standard boxes or bags",
      extra: 12, // TODO
    },
    business: {
      from: 129, // TODO
      unit: "per purge",
      includes: "up to 10 boxes or 2 full consoles",
      extra: 10, // TODO
    },
    scheduled: {
      from: 45, // TODO
      unit: "per visit",
      includes: "one locked console, serviced on your schedule",
      extra: null,
    },
    media: {
      from: 15, // TODO
      unit: "per drive",
      includes: "hard drives, SSDs, tapes, phones and USB media",
      extra: null,
    },
  },

  // ── Promises used throughout the copy ─────────────────────────────────────
  /**
   * Response time is a genuine conversion lever, not marketing fluff: lead
   * conversion drops by around 80% once five minutes have passed. Whatever you
   * put here, make sure you can actually do it.
   */
  promises: {
    responseTime: "1 business hour",
    bookingLeadTime: "next-day pickup in most cases",
    shredStandard: 'cross-cut to 5/16" particles', // TODO — match your shredder
    recycledPercent: 100,
    /** Shown as a guarantee badge. Set to "" to hide it. */
    guarantee: "On time, or we take $25 off the job.", // TODO — only if you mean it
  },

  // ── Quote form delivery ───────────────────────────────────────────────────
  /**
   * Paste a form endpoint here and quote requests go straight to your inbox —
   * no server needed. Both of these are free:
   *
   *   • https://web3forms.com   → paste your Access Key
   *   • https://formspree.io    → paste your full form URL
   *
   * Leave it empty and the form still works: it opens the visitor's email app
   * with every answer filled in, addressed to you.
   */
  form: {
    provider: "" as "web3forms" | "formspree" | "",
    key: "", // TODO
  },

  // ── Social (empty values are hidden) ──────────────────────────────────────
  social: {
    google: "", // TODO — your Google Business Profile
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export type Site = typeof site;

export const telHref = `tel:${site.phoneHref}`;
export const mailHref = `mailto:${site.email}`;

export function price(value: number): string {
  return `${site.currency}${value}`;
}

/** Flat list of every town name, for copy and structured data. */
export const areaTowns = site.serviceAreas.map((a) => a.town);

/** "Licensed and insured since 2026" style line, built from what's set. */
export function credentialLine(): string {
  const c = site.credentials;
  const parts: string[] = [];
  if (c.licensed) parts.push("Licensed");
  if (c.insured) parts.push("insured");
  if (c.bonded) parts.push("bonded");
  const head = parts.length
    ? parts.join(" & ").replace(/^(\w)/, (m) => m.toUpperCase())
    : "";
  if (head && c.since) return `${head} · Locally owned since ${c.since}`;
  if (head) return head;
  return c.since ? `Locally owned since ${c.since}` : "";
}
