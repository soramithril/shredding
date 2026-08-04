import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Page section. Vertical rhythm lives in one place so the whole site keeps a
 * consistent, slightly tighter pace than a typical marketing template — dense
 * pages read as substantive, airy ones read as thin.
 */
export function Section({
  children,
  className = "",
  tone = "white",
  size = "md",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "soft" | "ink";
  size?: "sm" | "md" | "lg";
  id?: string;
}) {
  const tones = {
    white: "bg-white text-ink",
    soft: "bg-surface-2 text-ink",
    ink: "on-dark bg-ink text-white",
  } as const;

  // Roomier than the last pass. Air is what makes a page read as clean.
  const sizes = {
    sm: "py-16 md:py-20",
    md: "py-20 md:py-28",
    lg: "py-24 md:py-36",
  } as const;

  return (
    <section
      id={id}
      className={`relative ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * Section heading.
 *
 * The label is a short coloured rule plus sentence-case text — deliberately
 * not the tiny uppercase letter-spaced chip floating above an oversized
 * headline, which is now the most recognisable signature of a generated page.
 */
export function Heading({
  label,
  title,
  lede,
  align = "left",
  className = "",
  maxWidth = "max-w-2xl",
  level = 2,
}: {
  label?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  maxWidth?: string;
  level?: 2 | 3;
}) {
  const Tag = level === 2 ? "h2" : "h3";
  const centered = align === "center";

  return (
    <Reveal
      className={`${maxWidth} ${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      {label && (
        <p className={`label ${centered ? "justify-center" : ""}`}>{label}</p>
      )}
      <Tag
        className={`${label ? "mt-3" : ""} text-[clamp(1.75rem,1.2rem+1.9vw,2.625rem)]`}
      >
        {title}
      </Tag>
      {lede && (
        <p className="mt-4 text-[1.0625rem] leading-relaxed opacity-75 md:text-lg">
          {lede}
        </p>
      )}
    </Reveal>
  );
}

/** Interior page header. Compact — the job is orientation, not spectacle. */
export function PageHead({
  label,
  title,
  lede,
  children,
}: {
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="wrap relative py-12 md:py-16">
        <Reveal className="max-w-3xl">
          <p className="label">{label}</p>
          <h1 className="mt-3 text-[clamp(2rem,1.3rem+2.6vw,3.25rem)]">
            {title}
          </h1>
          {lede && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">
              {lede}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
