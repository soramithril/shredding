import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { site, telHref, mailHref } from "@/config/site";
import { services } from "@/config/content";

const columns = [
  {
    heading: "Services",
    links: services.map((s) => ({
      href: `/services#${s.slug}`,
      label: s.title,
    })),
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/service-areas", label: "Service areas" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const socialLinks = [
  { key: "facebook", label: "Facebook", href: site.social.facebook },
  { key: "instagram", label: "Instagram", href: site.social.instagram },
  { key: "linkedin", label: "LinkedIn", href: site.social.linkedin },
  { key: "google", label: "Google", href: site.social.google },
].filter((s) => s.href);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-paper">
      <div
        className="shred-strips pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="container-page relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <Logo tone="light" />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-paper/60">
              {site.tagline}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-[0.9375rem]">
              <a
                href={telHref}
                className="inline-flex w-fit items-center gap-2.5 font-semibold text-paper transition-colors hover:text-lime"
              >
                <Icon name="phone" className="size-4" />
                {site.phone}
              </a>
              <a
                href={mailHref}
                className="inline-flex w-fit items-center gap-2.5 text-paper/70 transition-colors hover:text-lime"
              >
                <Icon name="mail" className="size-4" />
                {site.email}
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-lime hover:text-lime"
                    aria-label={s.label}
                  >
                    <Icon name="arrow-up-right" className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className="font-display text-[0.8125rem] font-bold tracking-[0.12em] text-lime uppercase">
                {col.heading}
              </h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="link-underline text-[0.9375rem] text-paper/65 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Coverage + CTA */}
          <div>
            <h2 className="font-display text-[0.8125rem] font-bold tracking-[0.12em] text-lime uppercase">
              Where we work
            </h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-paper/65">
              Serving {site.serviceRegion} and up to {site.serviceRadius} beyond
              it.
            </p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {site.serviceAreas.slice(0, 6).map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-paper/15 px-2.5 py-1 text-xs text-paper/60"
                >
                  {area}
                </li>
              ))}
            </ul>
            <Link href="/quote" className="btn btn-accent btn-sm mt-6">
              Get a free quote
              <Icon name="arrow-right" className="size-4" />
            </Link>
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-paper/12 pt-7 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-paper">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-paper">
              Terms of service
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-paper"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
