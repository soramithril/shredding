import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { site, telHref, mailHref, credentialLine } from "@/config/site";
import { services } from "@/config/content";

const socialLinks = [
  { key: "google", label: "Google Business Profile", href: site.social.google },
  { key: "facebook", label: "Facebook", href: site.social.facebook },
  { key: "instagram", label: "Instagram", href: site.social.instagram },
  { key: "linkedin", label: "LinkedIn", href: site.social.linkedin },
].filter((s) => s.href);

export function Footer() {
  const year = new Date().getFullYear();
  const line = credentialLine();

  return (
    <footer className="on-dark bg-ink text-white">
      {/* Last chance to call. */}
      <div className="border-b border-white/10">
        <div className="wrap flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-semibold">
            Still deciding? Call and ask us anything.
          </p>
          <a href={telHref} className="btn btn-primary shrink-0">
            <Icon name="phone" className="size-5" />
            {site.phone}
          </a>
        </div>
      </div>

      <div className="wrap py-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div className="max-w-xs">
            <Logo tone="light" />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/65">
              {site.tagline} Locally owned and operated in {site.serviceCity}.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-[0.9375rem]">
              <a
                href={telHref}
                className="inline-flex w-fit items-center gap-2.5 font-display text-lg font-semibold hover:text-accent-light"
              >
                <Icon name="phone" className="size-4" />
                {site.phone}
              </a>
              <a
                href={mailHref}
                className="inline-flex w-fit items-center gap-2.5 text-white/70 hover:text-white"
              >
                <Icon name="mail" className="size-4" />
                {site.email}
              </a>
            </div>

            {socialLinks.length > 0 && (
              <ul className="mt-5 space-y-1.5">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm text-white/65 hover:text-white"
                    >
                      {s.label}
                      <Icon name="arrow-up-right" className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 className="font-display text-[0.9375rem] font-semibold text-accent-light">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-[0.9375rem] text-white/65 hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.9375rem] font-semibold text-accent-light">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/pricing", label: "Pricing" },
                { href: "/how-it-works", label: "How it works" },
                { href: "/about", label: "About us" },
                { href: "/service-areas", label: "Service areas" },
                { href: "/faq", label: "FAQ" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.9375rem] text-white/65 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.9375rem] font-semibold text-accent-light">
              Where we collect
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/65">
              {site.serviceRegion}, plus up to {site.serviceRadius} out for
              larger jobs.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.875rem] text-white/55">
              {site.serviceAreas.slice(0, 8).map((a) => (
                <li key={a.town}>{a.town}</li>
              ))}
            </ul>

            <dl className="mt-6 space-y-1.5 text-[0.875rem] text-white/65">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt>{h.days}</dt>
                  <dd className="text-white/85">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}
            {line && ` · ${line}`}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
