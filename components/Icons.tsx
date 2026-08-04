/**
 * A single, consistent icon set drawn inline as SVG.
 *
 * Everything is stroked at 1.5px on a 24px grid and inherits `currentColor`,
 * so icons always match the text they sit next to. Drawing them inline (rather
 * than pulling in an icon library) keeps the site fast and dependency-free.
 */

export type IconKey =
  | "home"
  | "building"
  | "calendar"
  | "boxes"
  | "drive"
  | "sparkle"
  | "shield"
  | "truck"
  | "certificate"
  | "leaf"
  | "clock"
  | "eye"
  | "lock"
  | "badge"
  | "check"
  | "arrow-right"
  | "arrow-up-right"
  | "phone"
  | "mail"
  | "map-pin"
  | "menu"
  | "close"
  | "chevron-down"
  | "quote"
  | "star"
  | "clock-fast"
  | "shredder";

const paths: Record<IconKey, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.2 12 3l9 7.2" />
      <path d="M5.5 9.2V20h13V9.2" />
      <path d="M9.8 20v-5.4h4.4V20" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V21" />
      <path d="M14 10h4.5A1.5 1.5 0 0 1 20 11.5V21" />
      <path d="M2.5 21h19" />
      <path d="M7 8h4M7 12h4M7 16h4M17 14h0M17 17.5h0" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.75h17" />
      <path d="M8 3.5V6M16 3.5V6" />
      <path d="M7.75 13.5h2M11 13.5h2M14.25 13.5h2M7.75 17h2M11 17h2" />
    </>
  ),
  boxes: (
    <>
      <path d="M3 8.2 12 4l9 4.2-9 4.2z" />
      <path d="M3 8.2v7.6L12 20l9-4.2V8.2" />
      <path d="M12 12.4V20" />
    </>
  ),
  drive: (
    <>
      <rect x="2.75" y="6" width="18.5" height="12" rx="2.5" />
      <circle cx="8" cy="12" r="2.6" />
      <path d="M13.5 9.75h5M13.5 14.25h5" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5 13.9 9 19.5 11l-5.6 2L12 18.5 10.1 13 4.5 11 10.1 9z" />
      <path d="M18.5 4v3M20 5.5h-3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.25 19 6v5.6c0 4.3-2.9 7.3-7 9.15-4.1-1.85-7-4.85-7-9.15V6z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  truck: (
    <>
      <path d="M2.75 6.5h11v9.75h-11z" />
      <path d="M13.75 10h3.6l3.9 3.4v2.85h-7.5z" />
      <circle cx="7" cy="18" r="1.9" />
      <circle cx="17" cy="18" r="1.9" />
      <path d="M8.9 18h6.2M2.75 16.25h2.35" />
    </>
  ),
  certificate: (
    <>
      <path d="M19 12.5V5.5A1.5 1.5 0 0 0 17.5 4h-11A1.5 1.5 0 0 0 5 5.5v13A1.5 1.5 0 0 0 6.5 20h5" />
      <path d="M8.25 8h7.5M8.25 11.5h5.5" />
      <circle cx="16.75" cy="16.25" r="3" />
      <path d="m15 18.75-.5 3 2.25-1.2 2.25 1.2-.5-3" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4.5c.6 6.9-2.2 11.4-6.6 12.8-3.3 1-6.4-.6-7.2-3.4-.8-2.8 1-5.5 4-6.1 2.3-.5 4 .4 4.7 1.9" />
      <path d="M4.5 20c1.4-4 4.3-7.4 8.2-9.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.25V12l3.25 2" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.75 12 5.75 21.5 12 21.5 12 18 18.25 12 18.25 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.9" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10.25" rx="2.25" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      <path d="M12 14v2.5" />
    </>
  ),
  badge: (
    <>
      <path d="M12 3.25 14 5l2.6-.35.6 2.55 2.3 1.3-1.3 2.3 1.3 2.3-2.3 1.3-.6 2.55L14 16.6 12 18.4 10 16.6l-2.6.35-.6-2.55L4.5 13.1l1.3-2.3-1.3-2.3 2.3-1.3.6-2.55L10 5z" />
      <path d="m9.6 11.4 1.7 1.7 3.2-3.4" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  "arrow-right": (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  phone: (
    <path d="M6.2 3.75h3l1.5 3.75-1.9 1.4a12.5 12.5 0 0 0 5.3 5.3l1.4-1.9 3.75 1.5v3a1.75 1.75 0 0 1-1.9 1.75C10.6 18.05 5.95 13.4 4.45 5.65A1.75 1.75 0 0 1 6.2 3.75Z" />
  ),
  mail: (
    <>
      <rect x="2.75" y="5" width="18.5" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M12 21s7-5.2 7-10.4A7 7 0 0 0 5 10.6C5 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.6" />
    </>
  ),
  menu: <path d="M4 7.5h16M4 12h16M4 16.5h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  "chevron-down": <path d="m5.5 9 6.5 6.5L18.5 9" />,
  quote: (
    <path d="M9.5 6.5C6.6 7.7 5 10.2 5 13.5v4h5.5v-6H8c0-1.9.6-3.3 1.5-4Zm9 0c-2.9 1.2-4.5 3.7-4.5 7v4H19.5v-6H17c0-1.9.6-3.3 1.5-4Z" />
  ),
  star: (
    <path d="M12 3.6l2.6 5.3 5.9.85-4.25 4.15 1 5.85-5.25-2.76-5.25 2.76 1-5.85L3.5 9.75l5.9-.85z" />
  ),
  "clock-fast": (
    <>
      <path d="M12.5 20.4a8.5 8.5 0 1 0-8.4-9.9" />
      <path d="M12.5 7.5V12l3 1.9" />
      <path d="M2 8.5h5M2.6 12h3.4" />
    </>
  ),
  shredder: (
    <>
      <rect x="3" y="4.5" width="18" height="6.5" rx="2" />
      <path d="M6.5 7.75h5" />
      <path d="M6 14v2.5M9.5 14v5.5M13 14v3.5M16.5 14v6M20 14v2" />
    </>
  ),
};

const filled: Partial<Record<IconKey, boolean>> = {
  phone: true,
  quote: true,
  star: true,
};

export function Icon({
  name,
  className = "size-5",
  strokeWidth = 1.5,
}: {
  name: IconKey;
  className?: string;
  strokeWidth?: number;
}) {
  const isFilled = filled[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
