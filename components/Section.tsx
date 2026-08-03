import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Standard page section. Keeping vertical rhythm in one place is what makes
 * the whole site feel like it was designed rather than assembled.
 */
export function Section({
  children,
  className = "",
  tone = "paper",
  size = "md",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "white" | "ink" | "forest";
  size?: "sm" | "md" | "lg";
  id?: string;
}) {
  const tones = {
    paper: "bg-paper text-ink",
    white: "bg-white text-ink",
    ink: "on-dark bg-ink text-paper",
    forest: "on-dark bg-forest text-paper",
  } as const;

  const sizes = {
    sm: "py-14 md:py-18",
    md: "py-18 md:py-26",
    lg: "py-22 md:py-32",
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
 * Eyebrow → headline → supporting line. Used at the top of nearly every
 * section so headings are always weighted and spaced identically.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
  maxWidth = "max-w-2xl",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  maxWidth?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${maxWidth} ${centered ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <p className="eyebrow">
          <span
            className="inline-block h-px w-6 bg-current opacity-50"
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-[clamp(1.875rem,1.1rem+2.6vw,3.125rem)] leading-[1.06]">
        {title}
      </h2>
      {lede && (
        <p className="mt-5 text-[1.0625rem] leading-relaxed opacity-70 md:text-lg">
          {lede}
        </p>
      )}
    </Reveal>
  );
}

/** Full-bleed page header used on every interior page. */
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink pt-14 pb-18 text-paper md:pt-20 md:pb-24">
      <div
        className="shred-strips pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 -right-24 size-[26rem] rounded-full bg-forest-2/35 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">
            <span
              className="inline-block h-px w-6 bg-current opacity-60"
              aria-hidden="true"
            />
            {eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(2.25rem,1.2rem+3.6vw,4rem)] leading-[1.02]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              {lede}
            </p>
          )}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
