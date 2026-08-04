import { site } from "@/config/site";
import { faqs, services } from "@/config/content";

/**
 * Structured data (JSON-LD).
 *
 * This is the machine-readable version of the site. Google reads it to build
 * local map results, business panels and the expandable FAQ snippets that push
 * competitors down the page. All of it is generated from `config/site.ts`, so
 * it stays correct when the business details change.
 */

const dayMap: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};

/** "8:00am – 6:00pm" → "08:00-18:00" (schema.org wants 24-hour times). */
function to24Hour(range: string): string | null {
  const match = range.match(
    /(\d{1,2}):(\d{2})\s*(am|pm)\s*[–—-]\s*(\d{1,2}):(\d{2})\s*(am|pm)/i,
  );
  if (!match) return null;

  const convert = (h: string, m: string, meridiem: string) => {
    let hour = Number(h) % 12;
    if (meridiem.toLowerCase() === "pm") hour += 12;
    return `${String(hour).padStart(2, "0")}:${m}`;
  };

  return `${convert(match[1], match[2], match[3])}-${convert(
    match[4],
    match[5],
    match[6],
  )}`;
}

function openingHours() {
  return site.hours
    .filter((h) => !/closed/i.test(h.time))
    .map((h) => {
      const days = h.days
        .split(/[–—-]/)
        .map((d) => dayMap[d.trim()])
        .filter(Boolean)
        .join("-");
      const time = to24Hour(h.time);
      return days && time ? `${days} ${time}` : null;
    })
    .filter(Boolean) as string[];
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phoneHref,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.serviceAreas.map((area) => ({
      "@type": "City",
      name: area.town,
    })),
    openingHours: openingHours(),
    foundingDate: site.credentials.since
      ? String(site.credentials.since)
      : undefined,
    sameAs: Object.values(site.social).filter(Boolean),
    // Only published once there are genuine reviews to aggregate. Google
    // penalises invented review markup, and an absent field costs nothing.
    ...(site.reviews.count && site.reviews.average
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: site.reviews.average,
            reviewCount: site.reviews.count,
          },
        }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Shredding services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.short,
        },
      })),
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { "@id": `${site.url}/#business` },
        areaServed: site.serviceRegion,
        url: `${site.url}/services#${service.slug}`,
      },
    })),
  };
}
