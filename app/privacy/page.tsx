import type { Metadata } from "next";
import { PageHead, Section } from "@/components/Section";
import { site, mailHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects the personal information you share when requesting a quote or booking a collection.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

/* ---------------------------------------------------------------------------
   TEMPLATE — not legal advice.
   This is an honest, plain-English starting point that reflects how the site
   actually behaves. Have it reviewed against the rules that apply to you
   (PIPEDA federally, PHIPA if you handle Ontario health records, and any
   sector rules) before you rely on it.
   --------------------------------------------------------------------------- */

export default function PrivacyPage() {
  const updated = "August 2026"; // TODO: update whenever you change this page

  return (
    <>
      <PageHead
        label="Legal"
        title="Privacy policy"
        lede={`How we handle your information — written to be read, not skimmed. Last updated ${updated}.`}
      />

      <Section tone="white">
        <div className="wrap-narrow prose-legal">
          <p>
            {site.legalName} (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;) provides document collection and destruction
            services. This policy explains what personal information we collect
            through this website and our service, why we collect it, and what
            we do with it.
          </p>

          <h2>The short version</h2>
          <p>
            We collect the details you give us so we can quote and carry out
            your job. We do not sell your information, we do not share it for
            advertising, and we do not read the documents you give us to
            destroy.
          </p>

          <h2>What we collect</h2>
          <h3>Information you give us</h3>
          <ul>
            <li>
              Your name, email address, phone number and collection address
            </li>
            <li>
              Details about the job — volume, service type, timing and any notes
              you add
            </li>
            <li>
              Any other information you choose to include in an email or phone
              call
            </li>
          </ul>

          <h3>Information collected automatically</h3>
          <p>
            Like most websites, our host records basic technical information
            such as IP address, browser type and the pages requested. This is
            used to keep the site running and secure.
          </p>

          <h2>What we do with it</h2>
          <ul>
            <li>Prepare and send you a quote</li>
            <li>Schedule, carry out and invoice your collection</li>
            <li>
              Issue your Certificate of Destruction and keep a record of the job
            </li>
            <li>Reply to your questions and handle any problems</li>
            <li>Meet our own legal, tax and insurance obligations</li>
          </ul>
          <p>
            We will only send you marketing if you have asked us to, and every
            such message will include a way to stop receiving them.
          </p>

          <h2>Your documents</h2>
          <p>
            <strong>
              We do not read, copy, scan, sort or retain the contents of the
              material you give us to destroy.
            </strong>{" "}
            Your material is transferred into a locked container and stays there
            until it is destroyed. The only record we keep of a job is the
            administrative one: who booked it, when, roughly how much material
            there was, and how it was destroyed.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We do not sell your personal information. We share it only with:
          </p>
          <ul>
            <li>
              Service providers who help us operate — for example our website
              host, form provider, email provider and accounting software — who
              may only use it to provide that service to us
            </li>
            <li>
              Professional advisors, insurers or authorities where we are
              legally required to do so
            </li>
          </ul>

          <h2>How long we keep it</h2>
          <p>
            Quote enquiries that don&apos;t become jobs are kept for up to 12
            months. Records of completed jobs — including Certificates of
            Destruction — are kept for as long as we need them for tax,
            insurance and legal purposes, typically seven years.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable technical and organizational measures to protect
            your information, including access controls and encrypted
            connections to this website. No system is perfect, and we will tell
            you promptly if a breach affects your information.
          </p>

          <h2>Cookies</h2>
          <p>
            This site does not set advertising or tracking cookies. If we add
            analytics in future, we will update this page first and, where
            required, ask for your consent.
          </p>

          <h2>Your rights</h2>
          <p>
            Under Canada&apos;s Personal Information Protection and Electronic
            Documents Act (PIPEDA) you may ask us for a copy of the information
            we hold about you, ask us to correct it, or withdraw your consent to
            our using it. Email <a href={mailHref}>{site.email}</a> and we will
            respond within 30 days, as PIPEDA requires. If you are not satisfied
            with our answer you can complain to the Office of the Privacy
            Commissioner of Canada at priv.gc.ca.
          </p>

          <h2>Children</h2>
          <p>
            Our services are intended for adults. We do not knowingly collect
            information from children.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change this policy we will update the date at the top of the
            page. Material changes will be highlighted here.
          </p>

          <h2>Contact us</h2>
          <p>
            Questions about this policy, or about the information we hold?
            Email <a href={mailHref}>{site.email}</a> or call {site.phone}.
          </p>
          <p>
            {site.legalName}
            <br />
            {site.address.street}, {site.address.city}, {site.address.region}{" "}
            {site.address.postalCode}
          </p>
        </div>
      </Section>
    </>
  );
}
