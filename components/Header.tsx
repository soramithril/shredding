"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { site, telHref } from "@/config/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-areas", label: "Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Give the header a background and a hairline once the page starts moving.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Don't let the page scroll behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-page">
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          {/* ── Desktop navigation ── */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors ${
                    active
                      ? "bg-ink/[0.06] text-ink"
                      : "text-muted hover:bg-ink/[0.04] hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-2 rounded-full px-3.5 py-2 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-ink/[0.05] md:inline-flex"
            >
              <Icon name="phone" className="size-4" />
              {site.phone}
            </a>
            {/* Below `sm` the sticky bottom bar carries this action instead,
                which keeps the small-screen header uncluttered. */}
            <Link href="/quote" className="btn btn-accent btn-sm hidden sm:inline-flex">
              Get a free quote
            </Link>

            {/* ── Mobile menu toggle ── */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="-mr-1 ml-1 inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] lg:hidden"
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
        className="border-t border-line bg-paper lg:hidden"
      >
        <nav
          className="container-page flex flex-col py-3"
          aria-label="Mobile primary"
          // Tapping any link navigates, so close the menu on the way out.
          onClick={() => setOpen(false)}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line/70 py-3.5 font-display text-lg font-semibold text-ink last:border-0"
            >
              {item.label}
              <Icon name="arrow-right" className="size-4 text-muted-2" />
            </Link>
          ))}
          <div className="mt-4 mb-2 flex flex-col gap-2.5">
            <Link href="/quote" className="btn btn-accent w-full">
              Get a free quote
            </Link>
            <a href={telHref} className="btn btn-ghost w-full">
              <Icon name="phone" className="size-4" />
              Call {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
