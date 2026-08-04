import Link from "next/link";
import { site } from "@/config/site";

/**
 * The logo mark: a sheet of paper entering a shredder and coming out as strips.
 *
 * Drawn as vector shapes rather than an image file, so it stays sharp at any
 * size and recolours for dark backgrounds. The wordmark is real text pulled
 * from `config/site.ts`, so renaming the company updates the logo too.
 */
export function LogoMark({
  className = "size-10",
  tone = "dark",
}: {
  className?: string;
  /** "dark" = navy tile for light backgrounds. "light" = white tile on navy. */
  tone?: "dark" | "light";
}) {
  const tile = tone === "dark" ? "#0c2b4b" : "#ffffff";
  const slot = "#c4470c";
  const sheet = tone === "dark" ? "#ffffff" : "#0c2b4b";

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label={`${site.name} logo`}
    >
      <rect width="32" height="32" rx="5" fill={tile} />
      <path d="M10 6.5h9.2L22 9.2v3.3H10z" fill={sheet} opacity="0.95" />
      <rect x="6" y="13.5" width="20" height="3.4" rx="0.8" fill={slot} />
      <g fill={sheet} opacity="0.95">
        <rect x="9" y="18.6" width="2.2" height="5.4" rx="0.6" />
        <rect x="13" y="18.6" width="2.2" height="7.6" rx="0.6" />
        <rect x="17" y="18.6" width="2.2" height="4.2" rx="0.6" />
        <rect x="21" y="18.6" width="2.2" height="6.6" rx="0.6" />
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
      <LogoMark tone={tone} className="size-10 shrink-0" />
      <span className="leading-none">
        <span
          className="block font-display text-[1.1875rem] font-extrabold tracking-[-0.02em]"
          style={{ color: tone === "dark" ? "var(--color-ink)" : "#ffffff" }}
        >
          {site.name}
        </span>
        <span
          className="mt-1 hidden text-[0.6875rem] font-semibold tracking-wide sm:block"
          style={{
            color: tone === "dark" ? "var(--color-slate)" : "rgb(255 255 255 / 0.6)",
          }}
        >
          Shredding &amp; document destruction
        </span>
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
