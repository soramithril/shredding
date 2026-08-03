import Link from "next/link";
import { site } from "@/config/site";

/**
 * The logo mark: a sheet of paper entering a shredder, coming out as strips.
 *
 * It is drawn as vector shapes rather than loaded from an image file, so it
 * stays razor sharp at every size and recolours itself for dark backgrounds.
 * Because the wordmark is real text pulled from `config/site.ts`, renaming the
 * company updates the logo automatically — no design work required.
 */
export function LogoMark({
  className = "size-9",
  tone = "dark",
}: {
  className?: string;
  /** "dark" = ink tile on light backgrounds. "light" = lime tile on dark. */
  tone?: "dark" | "light";
}) {
  const tile = tone === "dark" ? "#0b1310" : "#c9f24c";
  const cut = tone === "dark" ? "#c9f24c" : "#0b1310";
  const sheet = tone === "dark" ? "#f7f7f2" : "#0b1310";

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label={`${site.name} logo`}
    >
      <rect width="32" height="32" rx="9" fill={tile} />
      {/* the sheet going in */}
      <path d="M10 6.5h9.2L22 9.2v3.3H10z" fill={sheet} opacity="0.92" />
      {/* the shredder slot */}
      <rect x="6.5" y="13.5" width="19" height="3.4" rx="1.7" fill={cut} />
      {/* strips coming out, at staggered lengths */}
      <g fill={sheet} opacity="0.92">
        <rect x="9" y="18.6" width="2.2" height="5.4" rx="1.1" />
        <rect x="13" y="18.6" width="2.2" height="7.6" rx="1.1" />
        <rect x="17" y="18.6" width="2.2" height="4.2" rx="1.1" />
        <rect x="21" y="18.6" width="2.2" height="6.6" rx="1.1" />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className = "",
  href = "/",
}: {
  tone?: "dark" | "light";
  className?: string;
  href?: string | null;
}) {
  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} className="size-9 shrink-0" />
      <span
        className="font-display text-[1.0625rem] font-bold tracking-[-0.035em]"
        style={{ color: tone === "dark" ? "var(--color-ink)" : "#f7f7f2" }}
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
