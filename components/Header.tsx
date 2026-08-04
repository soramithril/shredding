"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";

/**
 * Header.
 *
 * One clean white bar — no dark utility strip above it, which was the single
 * thing that most dated the previous pass. The phone number is still the most
 * prominent item after the logo (calls close 10–12x better than form fills),
 * but it earns that through size and weight rather than a coloured box.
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

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-xl">
      <div className="wrap">
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.9375rem] transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={telHref}
              className="hidden items-center gap-2 text-[1.0625rem] font-medium text-ink transition-colors hover:text-accent sm:flex"
              aria-label={`Call ${site.name} on ${site.phone}`}
            >
              <Icon name="phone" className="size-[1.125rem] text-accent" />
              {site.phone}
            </a>

            {/* Below `sm` the sticky bottom bar carries both actions. */}
            <Link
              href="/quote"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              Get a price
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="-mr-2 inline-flex size-10 items-center justify-center rounded-sm text-ink transition-colors hover:bg-surface-2 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <Icon name={open ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <nav
          className="wrap flex flex-col py-3"
          aria-label="Mobile primary"
          onClick={() => setOpen(false)}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-3.5 font-display text-lg font-medium text-ink last:border-0"
            >
              {item.label}
              <Icon name="arrow-right" className="size-4 text-muted-2" />
            </Link>
          ))}
          <a href={telHref} className="btn btn-primary btn-lg my-4">
            <Icon name="phone" className="size-5" />
            Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
