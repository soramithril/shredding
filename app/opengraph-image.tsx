import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/**
 * The preview card shown when someone shares the site on social media or in a
 * message. Generated from `config/site.ts`, so it rebrands with the business.
 */

// Rendered once at build time — static export has no server to render it
// on demand.
export const dynamic = "force-static";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c2b4b",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* shredded-strip texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(247,247,242,0.05) 0px, rgba(247,247,242,0.05) 3px, transparent 3px, transparent 22px)",
          }}
        />

        {/* logo row — same mark as components/Logo.tsx */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#ffffff" />
            <path d="M10 6.5h9.2L22 9.2v3.3H10z" fill="#0c2b4b" opacity="0.95" />
            <rect
              x="6.5"
              y="13.5"
              width="19"
              height="3.4"
              rx="0.8"
              fill="#c4470c"
            />
            <g fill="#0c2b4b" opacity="0.95">
              <rect x="9" y="18.6" width="2.2" height="5.4" rx="1.1" />
              <rect x="13" y="18.6" width="2.2" height="7.6" rx="1.1" />
              <rect x="17" y="18.6" width="2.2" height="4.2" rx="1.1" />
              <rect x="21" y="18.6" width="2.2" height="6.6" rx="1.1" />
            </g>
          </svg>
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: "#f7f7f2",
              letterSpacing: "-0.02em",
            }}
          >
            {site.name}
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 82,
              fontWeight: 700,
              color: "#f7f7f2",
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              maxWidth: 940,
            }}
          >
            <span>Document shredding,&nbsp;</span>
            <span style={{ color: "#e35a15" }}>picked up.</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 30,
              color: "rgba(247,247,242,0.65)",
              maxWidth: 860,
            }}
          >
            {`Free pickup across ${site.serviceRegion}. Certificate the same day.`}
          </div>
        </div>

        {/* footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            fontSize: 24,
            color: "rgba(247,247,242,0.55)",
          }}
        >
          <span>{site.domain}</span>
          <span style={{ color: "#e35a15" }}>·</span>
          <span>{site.phone}</span>
          <span style={{ color: "#e35a15" }}>·</span>
          <span>Licensed &amp; insured</span>
        </div>
      </div>
    ),
    size,
  );
}
