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
  tone?: "white" | "paper" | "navy" | "navy-deep";
  size?: "sm" | "md" | "lg";
  id?: string;
}) {
  const tones = {
    white: "bg-white text-ink",
    paper: "bg-paper text-ink border-y border-line",
    navy: "on-navy bg-navy text-white",
    "navy-deep": "on-navy bg-navy-deep text-white",
  } as const;

  const sizes = {
    sm: "py-12 md:py-16",
    md: "py-16 md:py-20",
    lg: "py-20 md:py-28",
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
    <section className="on-navy relative overflow-hidden bg-navy text-white">
      <div className="envelope absolute inset-0" aria-hidden="true" />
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
