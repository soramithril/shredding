import Link from "next/link";
import { site } from "@/config/site";

/**
 * The logo mark: a sheet of paper entering a shredder, coming out as strips.
 *
 * Drawn as vector shapes rather than an image, so it stays sharp at any size
 * and recolours for dark backgrounds. The wordmark is real text pulled from
 * `config/site.ts` — renaming the company updates the logo with it.
 */
export function LogoMark({
  className = "size-9",
  tone = "dark",
}: {
  className?: string;
  /** "dark" = ink tile on light backgrounds. "light" = white tile on ink. */
  tone?: "dark" | "light";
}) {
  const tile = tone === "dark" ? "#0e1113" : "#ffffff";
  const sheet = tone === "dark" ? "#ffffff" : "#0e1113";
  const slot = "#0b7a5a";

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label={`${site.name} logo`}
    >
      <rect width="32" height="32" rx="9" fill={tile} />
      <path d="M10.5 7h8.4L21.5 9.4v3H10.5z" fill={sheet} opacity="0.95" />
      <rect x="6.5" y="13.6" width="19" height="3" rx="1.5" fill={slot} />
      <g fill={sheet} opacity="0.95">
        <rect x="9.4" y="18.4" width="2" height="5.2" rx="1" />
        <rect x="13.2" y="18.4" width="2" height="7.4" rx="1" />
        <rect x="17" y="18.4" width="2" height="4" rx="1" />
        <rect x="20.8" y="18.4" width="2" height="6.4" rx="1" />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "dark",
  href = "/",
}: {
  tone?: "dark" | "light";
  href?: string | null;
}) {
  const inner = (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark tone={tone} className="size-9 shrink-0" />
      <span
        className="font-display text-[1.1875rem] font-semibold tracking-[-0.03em]"
        style={{ color: tone === "dark" ? "var(--color-ink)" : "#ffffff" }}
      >
        {site.name}
      </span>
    </span>
  );

  if (!href) return inner;

  return (
    <Link href={href} aria-label={`${site.name} — home`} className="shrink-0">
      {inner}
    </Link>
  );
}
