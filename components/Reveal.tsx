"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Fades content in as it scrolls into view.
 *
 * Deliberately restrained — a 10px rise over 0.45s, once. Anything more
 * elaborate gets in the way of someone trying to read a price. If JavaScript
 * fails, or the visitor has "reduce motion" enabled, content is simply
 * visible from the start (handled in globals.css).
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  /** Stagger in milliseconds — useful for grids. */
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already on screen at load (e.g. the hero) — show it immediately so
    // there is never a flash of invisible content.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`fade-up ${className}`}
      style={{ "--fade-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
