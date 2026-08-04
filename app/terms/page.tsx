import type { Metadata } from "next";
import { PageHead, Section } from "@/components/Section";
import { site, mailHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `The terms on which ${site.name} provides document collection and destruction services.`,
  alternates: { canonical: "/terms" },
};

/* ---------------------------------------------------------------------------
   TEMPLATE — not legal advice.
   These terms describe a straightforward, fair shredding service. Have them
   reviewed by a lawyer in your jurisdiction, and make sure they match your
   actual insurance cover, before you rely on them.
   --------------------------------------------------------------------------- */

export default function TermsPage() {
  const updated = "August 2026"; // TODO: update whenever you change this page

  return (
    <>
      <PageHead
        label="Legal"
        title="Terms of service"
        lede={`The terms we work to. Written plainly, because terms you can't read aren't terms you agreed to. Last updated ${updated}.`}
      />

      <Section tone="white">
        <div className="wrap-narrow prose-legal">
          <p>
            These terms apply when you book document collection or destruction
            services from {site.legalName} (&ldquo;{site.name}&rdquo;,
            &ldquo;we&rdquo;, &ldquo;us&rdquo;). Booking a collection means you
            accept them.
          </p>

          <h2>1. Quotes and prices</h2>
          <ul>
            <li>
              Quotes are based on the information you give us and are valid for
              30 days.
            </li>
            <li>
              The quoted price is fixed. If the job on arrival is materially
              larger or harder to access than described, we will tell you the
              revised price before starting, and you may decline without charge.
            </li>
            <li>Prices exclude tax unless stated otherwise.</li>
          </ul>

          <h2>2. Booking and cancellation</h2>
          <ul>
            <li>
              A booking is confirmed when we send you a written confirmation of
              the date and price.
            </li>
            <li>
              You may cancel or reschedule at no cost up to 24 hours before the
              agreed slot.
            </li>
            <li>
              If we cannot access the material at the agreed time through no
              fault of ours, we may charge a reasonable call-out fee.
            </li>
          </ul>

          <h2>3. What you agree to</h2>
          <ul>
            <li>
              That you own the material, or are authorized by its owner to have
              it destroyed.
            </li>
            <li>
              That the material contains nothing hazardous, illegal, explosive,
              biologically contaminated or otherwise dangerous.
            </li>
            <li>
              That you have removed anything you want to keep.{" "}
              <strong>Destruction is irreversible</strong> — once material is
              shredded it cannot be recovered.
            </li>
            <li>
              That you have told us about anything affecting access, such as
              stairs, restricted parking or security procedures.
            </li>
          </ul>

          <h2>4. What we agree to</h2>
          <ul>
            <li>
              To keep your material in a locked container from collection until
              destruction, and not to open, sort, read or copy it.
            </li>
            <li>
              To destroy it using the method agreed —{" "}
              {site.promises.shredStandard} for paper.
            </li>
            <li>
              To issue a Certificate of Destruction recording the date, volume,
              method and operator.
            </li>
            <li>
              To recycle {site.promises.recycledPercent}% of the shredded paper
              we collect wherever recycling facilities accept it.
            </li>
            <li>
              To arrive within the agreed window, and to call you promptly if
              anything changes.
            </li>
          </ul>

          <h2>5. Items we cannot accept</h2>
          <p>
            We cannot take hazardous or clinical waste, batteries, aerosols,
            liquids, food waste, or anything unlawful to possess. If such items
            are found in a collection, we may refuse it or return it to you, and
            you remain responsible for its lawful disposal.
          </p>

          <h2>6. Payment</h2>
          <p>
            Payment is due on completion unless we have agreed account terms in
            writing. Invoices on account terms are payable within 14 days.
          </p>

          <h2>7. Liability</h2>
          <ul>
            <li>
              We are responsible for loss or damage we cause through our
              negligence, up to the limits of our insurance.
            </li>
            <li>
              We are not liable for the destruction of material you asked us to
              destroy, including anything you left in the pile by mistake.
            </li>
            <li>
              We are not liable for indirect or consequential losses such as
              lost profit or lost business.
            </li>
            <li>
              Nothing in these terms limits liability that cannot lawfully be
              limited, including for death or personal injury caused by
              negligence, or for fraud.
            </li>
          </ul>

          <h2>8. If something goes wrong</h2>
          <p>
            Tell us. Email <a href={mailHref}>{site.email}</a> or call{" "}
            {site.phone} and we will investigate and respond within five working
            days. We would much rather fix a problem than have you live with it.
          </p>

          <h2>9. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. The version in force is
            the one published here when you book.
          </p>

          <h2>10. Governing law</h2>
          <p>
            These terms are governed by the laws of{" "}
            {site.address.regionName} and the federal laws of{" "}
            {site.address.countryName} that apply there, and the courts of{" "}
            {site.address.regionName} have exclusive jurisdiction.{" "}
            {/* TODO: confirm with your lawyer */}
          </p>

          <h2>Contact</h2>
          <p>
            {site.legalName}
            <br />
            {site.address.street}, {site.address.city}, {site.address.region}{" "}
            {site.address.postalCode}
            <br />
            <a href={mailHref}>{site.email}</a> · {site.phone}
          </p>
        </div>
      </Section>
    </>
  );
}
