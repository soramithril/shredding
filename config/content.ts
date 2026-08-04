/**
 * ============================================================================
 *  SITE CONTENT — the words on the page.
 * ============================================================================
 *  Services, process steps and FAQs. Add, remove or reword freely; the pages
 *  render whatever is in these lists.
 *
 *  A note on the writing style: it is deliberately plain. Straightforward,
 *  specific headlines beat clever ones on lead-generation pages roughly 88% of
 *  the time, sometimes by more than double. Concrete beats memorable here —
 *  prices, timescales and place names do the persuading.
 * ============================================================================
 */

import { site } from "./site";

export type IconName =
  | "home"
  | "building"
  | "calendar"
  | "boxes"
  | "drive"
  | "sparkle"
  | "shield"
  | "truck"
  | "certificate"
  | "leaf"
  | "clock"
  | "eye"
  | "lock"
  | "badge";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: IconName;
  bullets: string[];
  bestFor: string;
  priceFrom?: string;
};

export const services: Service[] = [
  {
    slug: "residential",
    title: "Home shredding pickup",
    short:
      "Old statements, tax records and mail collected from your door and destroyed.",
    description:
      "You do not have to load your car, queue at a drop-off, or feed a desktop shredder one page at a time. We come to your house, carry it out, and shred it — at the curb, while you watch, if you want.",
    icon: "home",
    bestFor: "Homes, home offices, downsizing, estate clear-outs",
    priceFrom: `${site.currency}${site.pricing.residential.from}`,
    bullets: [
      "No minimum — one bag or twenty boxes",
      "Staples, paper clips, folders and binder clips all fine",
      "We do the carrying, including stairs",
      "Certificate of Destruction emailed the same day",
    ],
  },
  {
    slug: "business",
    title: "Office & business shredding",
    short:
      "Clear a records room in one visit, with the paperwork to prove it was done properly.",
    description:
      "Client files, HR records, invoices and contracts you are legally required to destroy properly. We handle the lifting, the destruction and the documentation your auditor will ask for.",
    icon: "building",
    bestFor: "Offices, clinics, law firms, accountants, property managers",
    priceFrom: `${site.currency}${site.pricing.business.from}`,
    bullets: [
      "One-off purges or a standing schedule",
      "Out-of-hours and weekend visits available",
      "Basements and upper floors included",
      "Compliance documentation on every visit",
    ],
  },
  {
    slug: "scheduled",
    title: "Scheduled collections",
    short: "Locked consoles on site, emptied weekly, biweekly or monthly.",
    description:
      "We place lockable collection consoles wherever paper piles up, then come back on a schedule that suits you. Staff drop documents in; nobody has to think about it again.",
    icon: "calendar",
    bestFor: "Any business producing confidential paper every week",
    priceFrom: `${site.currency}${site.pricing.scheduled.from}`,
    bullets: [
      "Consoles and 64-gallon bins supplied free",
      "Weekly, biweekly, monthly or on-call",
      "Only the key holder can open a console",
      "Change or pause any time — no lock-in contract",
    ],
  },
  {
    slug: "purge",
    title: "One-time purge",
    short: "Years of backlog cleared in a single scheduled visit.",
    description:
      "Moving office, closing a practice, or finally emptying a storage unit. A purge is one visit sized to the job, however big. Send a photo and we will quote from it.",
    icon: "boxes",
    bestFor: "Office moves, closures, renovations, storage clear-outs",
    bullets: [
      "Quoted from a photo or a quick site visit",
      "Whole filing cabinets and pallets welcome",
      "Fixed price agreed before we arrive",
      "Same-week slots for urgent jobs",
    ],
  },
  {
    slug: "media",
    title: "Hard drive & media destruction",
    short:
      "Drives, tapes, phones and USB sticks physically destroyed, serial numbers logged.",
    description:
      "Deleting a file does not delete the data and neither does a factory reset. We destroy the device itself so nothing can be recovered — not by software, not by a lab.",
    icon: "drive",
    bestFor: "IT refreshes, decommissioned laptops, old backups",
    priceFrom: `${site.currency}${site.pricing.media.from}`,
    bullets: [
      "Every serial number recorded on your certificate",
      "Physical destruction, not a wipe",
      "Drives, SSDs, tapes, phones, cards and badges",
      "Sent on for certified electronics recycling",
    ],
  },
  {
    slug: "specialty",
    title: "Specialty & product destruction",
    short: "Uniforms, expired stock, prototypes, X-rays and branded goods.",
    description:
      "If it carries your logo, your patient data or your unreleased design, throwing it in a skip is a risk. We destroy it properly and document that we did.",
    icon: "sparkle",
    bestFor: "Retail, manufacturing, healthcare, marketing teams",
    bullets: [
      "Branded uniforms and promotional stock",
      "Prototypes, samples and recalled product",
      "X-rays, films and laminated records",
      "Witnessed destruction on request",
    ],
  },
];

export type Step = {
  number: string;
  title: string;
  body: string;
  icon: IconName;
};

export const steps: Step[] = [
  {
    number: "1",
    title: "Get your price",
    body: `Use the estimator or call us. You get a fixed price within ${site.promises.responseTime} — not a range, and not "we'll see on the day".`,
    icon: "clock",
  },
  {
    number: "2",
    title: "We collect",
    body: "A uniformed, background-checked crew arrives in the agreed window and does the lifting. Your material goes straight into a locked container.",
    icon: "truck",
  },
  {
    number: "3",
    title: "Shredded and certified",
    body: `Documents are ${site.promises.shredStandard}. Watch it happen at your curb if you like. Your Certificate of Destruction is emailed the same day.`,
    icon: "certificate",
  },
];

export type Feature = {
  title: string;
  body: string;
  icon: IconName;
};

export const differentiators: Feature[] = [
  {
    title: "Locked from your hands to the shredder",
    body: "Your material goes into a sealed container and stays there until it is destroyed. No warehouse stop, no overnight storage, no third party handling it.",
    icon: "lock",
  },
  {
    title: "You can stand and watch",
    body: "We shred on-site, at your curb, while you are there. It costs nothing extra and it is the only way to be certain.",
    icon: "eye",
  },
  {
    title: "A certificate on every single job",
    body: "Date, volume, method and operator, emailed the same day. That is the document an auditor, insurer or regulator will ask you for.",
    icon: "certificate",
  },
  {
    title: "Our own vetted crew",
    body: "The person at your door is our employee — background-checked, uniformed and carrying ID. Never a subcontractor we have not met.",
    icon: "badge",
  },
  {
    title: "The price is the price",
    body: "Fixed and confirmed in writing before we set off. No fuel levies, no per-minute charges, no invoice that grew on the drive back.",
    icon: "shield",
  },
  {
    title: "Recycled, not landfilled",
    body: `${site.promises.recycledPercent}% of the paper we shred is baled and pulped into new paper stock.`,
    icon: "leaf",
  },
];

/** Why use a local operator rather than a national chain. */
export const localAdvantage = [
  {
    them: "Call centre in another state",
    us: `You speak to someone in ${site.serviceCity} who knows where your job is`,
  },
  {
    them: "Quote by the minute, invoice after the fact",
    us: "Fixed price agreed in writing before we set off",
  },
  {
    them: "Annual contract with an auto-renew clause",
    us: "Book one job or a standing schedule — cancel any time",
  },
  {
    them: "Fuel surcharges and environmental levies",
    us: "One number, everything included",
  },
  {
    them: "A subcontractor you have never met",
    us: "Our own uniformed, background-checked crew",
  },
];

/**
 * Canadian and Ontario obligations. Privacy law is jurisdictional — if you ever
 * work outside Ontario these are the first entries to revisit, because citing
 * another country's statutes is worse than citing none at all.
 */
export const compliance = [
  {
    label: "PIPEDA",
    body: "Federal law requires personal information to be securely destroyed once you no longer need it.",
  },
  {
    label: "PHIPA",
    body: "Ontario health information custodians must dispose of records in a way that keeps them confidential.",
  },
  {
    label: "CRA retention",
    body: "Business records must be kept six years. After that, destroying them properly is on you.",
  },
  {
    label: "FIPPA & MFIPPA",
    body: "Ontario public bodies and municipalities carry their own disposal duties for personal records.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How much does it cost?",
    answer: site.showPrices
      ? `Home pickups start at ${site.currency}${site.pricing.residential.from} and cover ${site.pricing.residential.includes}, then ${site.currency}${site.pricing.residential.extra} per extra box. Business purges start at ${site.currency}${site.pricing.business.from}. Use the estimator on this page for a price in about thirty seconds, or call and we will tell you over the phone.`
      : "Every job is quoted individually and fixed in writing before we book. Use the estimator for a ballpark, or call and we will price it over the phone in a couple of minutes.",
  },
  {
    question: "Do I need to remove staples, paper clips or binder clips?",
    answer:
      "No. Staples, paper clips, elastic bands, folders and binder clips all go through the shredder fine. Please do take out ring binders, box files and anything metal bigger than a bulldog clip.",
  },
  {
    question: "Can I watch my documents being destroyed?",
    answer:
      "Yes, and we would encourage it. On-site jobs are shredded in the truck at your curb and you are welcome to stand and watch the whole thing. It is the simplest possible proof the job was done.",
  },
  {
    question: "What is a Certificate of Destruction, and why does it matter?",
    answer:
      "It is a dated record of what was destroyed, when, how and by whom. If a regulator, auditor or insurer ever asks how you disposed of confidential records, that certificate is your answer. We email one after every job at no extra charge.",
  },
  {
    question: "How much paper is in a standard box?",
    answer:
      'A standard file box (about 12" x 15" x 10") holds roughly 30 lbs of paper — around 3,500 sheets. A full kitchen bin liner is about two-thirds of a box. If you are unsure, send a photo and we will size it for you.',
  },
  {
    question: "Is there a minimum charge?",
    answer: site.showPrices
      ? `Yes — ${site.currency}${site.pricing.residential.from}, which covers the visit plus ${site.pricing.residential.includes}. There is no minimum volume, so if you only have one bag that is completely fine.`
      : "There is no minimum volume — one bag is as welcome as twenty boxes — but every visit has a call-out floor that we will tell you up front.",
  },
  {
    question: "How quickly can you come out?",
    answer: `We answer every request within ${site.promises.responseTime} in business hours and can usually offer ${site.promises.bookingLeadTime}. If it is urgent, call — we hold slots back for exactly that.`,
  },
  {
    question: "Which areas do you cover?",
    answer: `We collect across ${site.serviceRegion} and travel up to ${site.serviceRadius} for larger jobs. Use the postal code checker on this site, or just call and ask.`,
  },
  {
    question: "Do you shred anything besides paper?",
    answer:
      "Yes — hard drives, SSDs, backup tapes, phones, USB sticks, ID badges, X-rays, uniforms and branded stock. If you are not sure whether we take something, ask; the answer is usually yes.",
  },
  {
    question: "How securely is the paper actually shredded?",
    answer: `Documents are ${site.promises.shredStandard}, which reduces a page to thousands of unreadable fragments. The shredded material is then mixed with tonnes of other paper and baled, which makes reconstruction impossible in practice.`,
  },
  {
    question: "What happens to the paper afterwards?",
    answer: `${site.promises.recycledPercent}% of it is baled and sold on to paper mills to be pulped into new paper products. Nothing confidential goes to landfill.`,
  },
  {
    question: "Do I have to sign a contract?",
    answer:
      "Not for a one-off pickup or purge — book it, we do it, that is the end of the arrangement. Scheduled service runs on a rolling basis you can pause or cancel whenever you like.",
  },
  {
    question: "Is my information safe with your staff?",
    answer:
      "Every crew member is directly employed, background-checked, uniformed and carries ID. Nobody opens, sorts or reads your material — it goes from your hands into a locked container and stays there until it is destroyed.",
  },
];
