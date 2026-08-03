/**
 * ============================================================================
 *  SITE CONTENT — the words on the page.
 * ============================================================================
 *  Services, process steps and FAQs live here so you can reword them without
 *  touching any layout code. Add, remove or reorder items freely; the pages
 *  render whatever is in these lists.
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
};

export const services: Service[] = [
  {
    slug: "residential",
    title: "Home & Residential Pickup",
    short: "Old tax returns, bank statements and mail — gone for good.",
    description:
      "Boxes in the loft, a filing cabinet you've outgrown, a decade of statements you were told to keep. We come to your door, take it away and destroy it. You never have to load your car or queue at a drop-off centre.",
    icon: "home",
    bestFor: "Homes, home offices, downsizing and estate clear-outs",
    bullets: [
      "No minimum — one bag or twenty boxes",
      "Staples, paper clips, folders and binder clips are fine",
      "We can shred at the kerb so you can watch it happen",
      "Certificate of Destruction emailed the same day",
    ],
  },
  {
    slug: "business",
    title: "Business & Office Shredding",
    short: "Clear the archive room without tying up your team.",
    description:
      "Client files, HR records, invoices, contracts — the paperwork you're legally required to destroy properly. We handle the lifting, the destruction and the paper trail that proves it was done.",
    icon: "building",
    bestFor: "Offices, clinics, law firms, accountants and property managers",
    bullets: [
      "One-off purges or a standing schedule",
      "We do the lifting — basements and upper floors included",
      "Out-of-hours and weekend visits available",
      "Documentation for your compliance file, every visit",
    ],
  },
  {
    slug: "scheduled",
    title: "Scheduled Service",
    short: "Locked consoles, emptied on a rhythm that suits you.",
    description:
      "We place lockable collection consoles wherever your paper piles up, then come back weekly, fortnightly or monthly to empty them. Staff drop documents in; nobody thinks about it again.",
    icon: "calendar",
    bestFor: "Any business producing confidential paper every week",
    bullets: [
      "Consoles and 64-gallon bins supplied at no extra cost",
      "Weekly, fortnightly, monthly or on-call",
      "Only the key holder can open a console",
      "Change or pause your schedule any time — no lock-in",
    ],
  },
  {
    slug: "purge",
    title: "One-Time Purge",
    short: "Years of backlog cleared in a single visit.",
    description:
      "Moving office, closing a practice, or finally clearing a storage unit? A purge is a single scheduled visit sized to the job, however big it is. We'll quote from a photo.",
    icon: "boxes",
    bestFor: "Office moves, closures, renovations and storage clear-outs",
    bullets: [
      "Quoted from a photo or a quick site visit",
      "Whole filing cabinets and pallets welcome",
      "Fixed price agreed before we arrive",
      "Same-week slots for urgent jobs",
    ],
  },
  {
    slug: "media",
    title: "Hard Drive & Media Destruction",
    short: "Deleting a file doesn't delete the data. Destroying the drive does.",
    description:
      "Hard drives, SSDs, backup tapes, phones, USB sticks and ID badges are physically destroyed so nothing can be recovered — not by software, not by a lab. Every serial number is logged.",
    icon: "drive",
    bestFor: "IT refreshes, decommissioned laptops and old backups",
    bullets: [
      "Serial numbers recorded on your certificate",
      "Physical destruction, not just a wipe",
      "Covers drives, tapes, phones, cards and badges",
      "Destroyed materials sent for electronics recycling",
    ],
  },
  {
    slug: "specialty",
    title: "Specialty & Product Destruction",
    short: "For everything that isn't paper but still can't be thrown away.",
    description:
      "Uniforms carrying your logo, expired stock, prototypes, branded packaging, X-rays and medical films. If it would damage you to see it resold or photographed, we'll destroy it properly.",
    icon: "sparkle",
    bestFor: "Retail, manufacturing, healthcare and marketing teams",
    bullets: [
      "Branded uniforms and promotional stock",
      "Prototypes, samples and recalled product",
      "X-rays, films and laminated records",
      "Witnessed destruction available on request",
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
    number: "01",
    title: "Book in about a minute",
    body: `Tell us roughly how much you have and where you are. We'll come back with a fixed price within ${site.promises.responseTime} — usually with ${site.promises.bookingLeadTime}.`,
    icon: "clock",
  },
  {
    number: "02",
    title: "We come and collect",
    body: "A uniformed, background-checked team arrives in the agreed window and does the lifting. Nothing is opened, sorted or read — your material goes straight into a locked container.",
    icon: "truck",
  },
  {
    number: "03",
    title: "Destroyed, and proven",
    body: `Your documents are ${site.promises.shredStandard}. Stay and watch if you'd like. Either way, your Certificate of Destruction lands in your inbox the same day.`,
    icon: "certificate",
  },
  {
    number: "04",
    title: "Baled and recycled",
    body: `${site.promises.recycledPercent}% of the shredded paper we collect is baled and sent on to be pulped into new paper. Nothing confidential ever reaches a landfill.`,
    icon: "leaf",
  },
];

export type Feature = {
  title: string;
  body: string;
  icon: IconName;
};

export const differentiators: Feature[] = [
  {
    title: "An unbroken chain of custody",
    body: "From the moment we take your material to the moment it's destroyed, it stays in a locked container with a single set of keys. No warehouse stop, no overnight storage, no third party.",
    icon: "lock",
  },
  {
    title: "Watch it happen",
    body: "We can shred on-site, at your kerb, while you stand there. It's the only way to be certain — and it costs nothing extra.",
    icon: "eye",
  },
  {
    title: "Paperwork that stands up",
    body: "Every job ends with a Certificate of Destruction listing the date, volume, method and operator. That's the document an auditor, insurer or regulator will ask you for.",
    icon: "certificate",
  },
  {
    title: "Vetted, uniformed people",
    body: "The person at your door is our employee, background-checked and ID-carrying — never a subcontractor we've never met.",
    icon: "badge",
  },
  {
    title: "Priced before we arrive",
    body: "You get a fixed price up front. No fuel levies, no per-minute charges, no invoice that grew on the drive back.",
    icon: "shield",
  },
  {
    title: "Recycled, every last strip",
    body: `Security and sustainability aren't a trade-off. ${site.promises.recycledPercent}% of what we shred is recycled into new paper stock.`,
    icon: "leaf",
  },
];

/** Regulations a shredding service helps customers comply with. */
export const compliance = [
  {
    label: "HIPAA",
    body: "Protected health information must be rendered unreadable before disposal.",
  },
  {
    label: "FACTA",
    body: "Consumer report information has to be destroyed, not just discarded.",
  },
  {
    label: "GLBA",
    body: "Financial institutions must protect customer records through disposal.",
  },
  {
    label: "State privacy laws",
    body: "Most states require reasonable steps to destroy records holding personal data.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Do I need to remove staples, paper clips or binder clips?",
    answer:
      "No. Staples, paper clips, elastic bands, folders and binder clips all go through our shredder without any trouble. Please do take out ring binders, box files and anything metal larger than a bulldog clip.",
  },
  {
    question: "Can I watch my documents being destroyed?",
    answer:
      "Yes, and we'd encourage it. When we shred on-site you're welcome to stand and watch the whole thing. It's the simplest possible proof that the job was done.",
  },
  {
    question: "What is a Certificate of Destruction, and why does it matter?",
    answer:
      "It's a dated record showing what was destroyed, when, how, and by whom. If a regulator, auditor or insurer ever asks how you disposed of confidential records, that certificate is your answer. We email one after every single job at no extra charge.",
  },
  {
    question: "How much paper is in a standard box?",
    answer:
      "A standard file box (roughly 12\" × 15\" × 10\") holds about 30 lbs of paper — around 3,500 sheets. A full kitchen bin liner is about two-thirds of a box. If you're unsure, send us a photo and we'll size it for you.",
  },
  {
    question: "Is there a minimum charge?",
    answer: site.showPrices
      ? `Residential pickups start at ${site.currency}${site.pricing.residential.from} and include ${site.pricing.residential.includes}. There's no minimum volume — if you only have one bag, that's fine.`
      : "There's no minimum volume — one bag is as welcome as twenty boxes. Every job is quoted individually, so you'll know the exact price before we set off.",
  },
  {
    question: "Do you shred anything besides paper?",
    answer:
      "Yes — hard drives, SSDs, backup tapes, phones, USB sticks, ID badges, X-rays, uniforms and branded stock. If you're not sure whether we can handle something, ask. The answer is usually yes.",
  },
  {
    question: "How securely is the paper actually shredded?",
    answer: `Documents are ${site.promises.shredStandard}, which reduces a page to thousands of unreadable fragments. The shredded material is then mixed with tonnes of other paper and baled, making reconstruction impossible in practice.`,
  },
  {
    question: "What happens to the paper afterwards?",
    answer: `${site.promises.recycledPercent}% of it is baled and sold on to paper mills, where it's pulped and turned back into new paper products. Nothing confidential goes to landfill.`,
  },
  {
    question: "Do I have to sign a contract?",
    answer:
      "Not for a one-off pickup or purge — book it, we do it, that's the end of the arrangement. Scheduled service runs on a rolling basis you can change or pause whenever you like.",
  },
  {
    question: "How quickly can you come out?",
    answer: `We reply to every request within ${site.promises.responseTime} during business hours, and can usually offer ${site.promises.bookingLeadTime}. Urgent job? Call us — we keep slots free for exactly that.`,
  },
  {
    question: "Which areas do you cover?",
    answer: `We cover ${site.serviceRegion} and travel up to ${site.serviceRadius} for larger jobs. If you're just outside that, get in touch anyway — we'll tell you honestly whether we can help.`,
  },
  {
    question: "Is my information safe with your staff?",
    answer:
      "Every member of our team is directly employed, background-checked, uniformed and carries ID. Nobody opens, sorts or reads your material — it goes from your hands into a locked container and stays there until it's destroyed.",
  },
];
