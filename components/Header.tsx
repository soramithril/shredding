"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { site, telHref, credentialLine } from "@/config/site";

/**
 * Header, built around the phone number.
 *
 * Phone leads convert at roughly 46% against 7.8% for web leads overall, and
 * calls convert 10–12x better than form fills — so the number is the largest
 * interactive element up here, not a small link tucked beside the nav. A thin
 * utility bar above it carries the credentials and coverage that a local
 * visitor is checking for in their first two seconds.
 */

const nav = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/service-areas", label: "Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const line = credentialLine();

  return (
    <header className="sticky top-0 z-50">
      {/* ── Utility bar ── */}
      <div className="hidden bg-navy-deep text-white md:block">
        <div className="wrap flex h-9 items-center justify-between text-[0.8125rem]">
          <p className="flex items-center gap-2 text-white/75">
            <Icon name="map-pin" className="size-3.5 text-action-bright" />
            Serving {site.serviceRegion}
            {line && (
              <>
                <span className="text-white/25">|</span>
                <span>{line}</span>
              </>
            )}
          </p>
          <p className="flex items-center gap-2 text-white/75">
            <Icon name="clock-fast" className="size-3.5 text-action-bright" />
            Free quotes answered within {site.promises.responseTime}
          </p>
        </div>
      </div>

      {/* ── Main bar ── */}
      <div className="border-b border-line bg-white">
        <div className="wrap">
          <div className="flex h-[4.25rem] items-center justify-between gap-4">
            <Logo />

            <nav
              className="hidden items-center gap-0.5 xl:flex"
              aria-label="Primary"
            >
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xs px-3 py-2 text-[0.9375rem] font-semibold transition-colors ${
                      active
                        ? "text-action"
                        : "text-slate hover:bg-paper hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              {/* The phone number is the loudest thing in the header. */}
              <a
                href={telHref}
                className="hidden items-center gap-2.5 sm:flex"
                aria-label={`Call ${site.name} on ${site.phone}`}
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-action-tint text-action">
                  <Icon name="phone" className="size-4" />
                </span>
                <span className="leading-none">
                  <span className="block text-[0.6875rem] font-semibold tracking-wide text-slate uppercase">
                    Call us free
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-extrabold text-ink">
                    {site.phone}
                  </span>
                </span>
              </a>

              {/* Hidden on the narrowest screens: the sticky bottom bar
                  already carries Call and Get my price down there. */}
              <Link
                href="/quote"
                className="btn btn-action btn-sm hidden sm:inline-flex"
              >
                Get my price
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="-mr-1 inline-flex size-10 items-center justify-center rounded-sm text-navy hover:bg-paper xl:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                <Icon name={open ? "close" : "menu"} className="size-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-b border-line bg-white shadow-raise xl:hidden"
      >
        <nav
          className="wrap flex flex-col py-2"
          aria-label="Mobile primary"
          onClick={() => setOpen(false)}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-3.5 font-display text-lg font-bold text-ink last:border-0"
            >
              {item.label}
              <Icon name="arrow-right" className="size-4 text-slate-2" />
            </Link>
          ))}
          <a href={telHref} className="btn btn-action btn-lg my-4">
            <Icon name="phone" className="size-5" />
            Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
