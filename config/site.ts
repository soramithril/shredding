/**
 * ============================================================================
 *  SITE CONFIGURATION — EDIT THIS FILE, NOT THE PAGES.
 * ============================================================================
 *
 *  Everything that is specific to the business lives here: the name, phone
 *  number, prices, service areas, opening hours, and so on. Every page pulls
 *  from this file, so changing a value here updates it everywhere on the site
 *  (including the browser tab, the footer, the sitemap and the SEO metadata).
 *
 *  ► RENAMING THE COMPANY?
 *    Change `name` and `domain` below and the entire site rebrands itself —
 *    logo, page titles, email templates, legal pages, all of it.
 *
 *  ► Anything marked  // TODO  is a placeholder that must be replaced with
 *    real information before you go live.
 * ============================================================================
 */

export const site = {
  // ── Identity ──────────────────────────────────────────────────────────────
  /** Trading name, shown everywhere. Change this to rebrand the whole site. */
  name: "Shredy Ready",
  /** Registered legal entity, used on the legal pages only. */
  legalName: "Shredy Ready LLC", // TODO: confirm your registered entity name
  /** Used in the logo mark. Keep it to 1–2 characters. */
  monogram: "S",
  /** One line that says exactly what you do. Used in the footer + metadata. */
  tagline: "Secure document shredding, picked up from your door.",
  description:
    "We collect your documents, shred them securely, and send you a Certificate of Destruction. Simple, on-site paper shredding for homes and businesses — no drop-offs, no contracts required.",

  // ── Where the site lives ──────────────────────────────────────────────────
  domain: "shredyready.com", // TODO: your real domain
  url: "https://shredyready.com", // TODO: no trailing slash

  // ── Contact ───────────────────────────────────────────────────────────────
  /** Displayed on the page. */
  phone: "(555) 555-0123", // TODO: your real phone number
  /** Same number in E.164 format — used for click-to-call links. */
  phoneHref: "+15555550123", // TODO
  email: "hello@shredyready.com", // TODO
  /** Optional: a separate address customers can mail things to. */
  address: {
    street: "123 Example Street", // TODO
    city: "Your City", // TODO
    region: "ST", // TODO — state / province
    postalCode: "00000", // TODO
    country: "US",
  },

  /** Shown on the contact page and used for the LocalBusiness schema. */
  hours: [
    { days: "Monday – Friday", time: "8:00am – 6:00pm" },
    { days: "Saturday", time: "9:00am – 2:00pm" },
    { days: "Sunday", time: "Closed" },
  ] as const,

  // ── Coverage ──────────────────────────────────────────────────────────────
  /** The headline version, e.g. "the Greater Springfield area". */
  serviceRegion: "the Greater Springfield area", // TODO
  /** Individual towns/suburbs. Great for local search — list every one. */
  serviceAreas: [
    // TODO: replace with the towns you actually cover
    "Springfield",
    "Shelbyville",
    "Ogdenville",
    "North Haverbrook",
    "Capital City",
    "Cypress Creek",
    "Little Pwagmattasquarmsettport",
    "West Springfield",
  ],
  /** How far out you'll travel, in plain language. */
  serviceRadius: "40 miles", // TODO

  // ── Proof & credentials ───────────────────────────────────────────────────
  /**
   * IMPORTANT: leave these arrays EMPTY until the claims are genuinely true.
   * The site hides each section automatically when its array is empty, so an
   * empty list is always safer — and more credible — than an invented one.
   */
  certifications: [] as { label: string; detail: string }[],
  // e.g. { label: "NAID AAA Certified", detail: "Certificate #12345" }

  /** Real customer reviews only. The section is hidden while this is empty. */
  testimonials: [] as {
    quote: string;
    author: string;
    role?: string;
    location?: string;
  }[],

  /** Set to a real number once you can back it up, or leave null to hide. */
  stats: {
    poundsShredded: null as number | null,
    jobsCompleted: null as number | null,
    yearFounded: 2026, // TODO
  },

  // ── Pricing ───────────────────────────────────────────────────────────────
  /**
   * All prices are placeholders. Set `showPrices` to false if you'd rather
   * quote every job individually — the pricing page adapts automatically.
   */
  showPrices: true,
  currency: "$",
  pricing: {
    residential: {
      from: 89, // TODO
      unit: "per pickup",
      includes: "up to 5 standard boxes or bags",
      extra: 12, // TODO — price per additional box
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
  /** Free pickup above this order value. Set to null to hide the offer. */
  freePickupOver: null as number | null,

  // ── Quote form ────────────────────────────────────────────────────────────
  /**
   * Paste a form endpoint here and the quote form will submit straight to your
   * inbox — no server or database needed. Both of these are free:
   *
   *   • https://web3forms.com   → paste your Access Key below
   *   • https://formspree.io    → paste your full form URL below
   *
   * Leave it empty and the form still works: it opens the customer's email
   * app with every answer pre-filled, addressed to you.
   */
  form: {
    /** "web3forms" | "formspree" | "" */
    provider: "" as "web3forms" | "formspree" | "",
    /** Web3Forms access key, or the full Formspree endpoint URL. */
    key: "", // TODO
  },

  // ── Social (leave a value empty to hide that icon) ─────────────────────────
  social: {
    facebook: "", // TODO e.g. "https://facebook.com/shredyready"
    instagram: "",
    linkedin: "",
    google: "", // Google Business Profile link
  },

  // ── Operational promises used throughout the copy ──────────────────────────
  promises: {
    responseTime: "1 business hour",
    bookingLeadTime: "next-day pickup in most cases",
    shredStandard: 'cross-cut to 5/16" particles', // TODO: match your shredder
    recycledPercent: 100,
  },
} as const;

export type Site = typeof site;

/** "(555) 555-0123" → "tel:+15555550123" */
export const telHref = `tel:${site.phoneHref}`;
export const mailHref = `mailto:${site.email}`;

/** Formats a number as a price using the configured currency. */
export function price(value: number): string {
  return `${site.currency}${value}`;
}
