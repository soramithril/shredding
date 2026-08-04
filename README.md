# Shredy Ready — landing page

A single-page site for Shredy Ready: secure document shredding with free pickup
across Barrie, Orillia and Innisfil.

Static. No build step, no framework, no runtime dependencies. Open `index.html`
in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Layout

```
index.html                 the whole page
assets/css/fonts.css       @font-face declarations
assets/css/styles.css      design tokens + all styling
assets/js/main.js          interactions (~230 lines, no dependencies)
assets/fonts/*.woff2       self-hosted Inter + Instrument Serif (77 KB, latin subset)
.github/workflows/         publishes to the gh-pages branch on push
```

## Relationship to the Next.js site

This is a one-page alternative to the multi-page Next.js site on the
`claude/shredy-ready-website-vwqwi7` branch. That site has pages this one does
not: about, contact, pricing, quote, service-areas, photos, privacy and terms.
This page covers the same ground in a single scroll.

Both branches publish to `gh-pages` and **both force-push**, so whichever
workflow runs last owns `soramithril.github.io/shredding/`. If both need to stay
live, split them into separate repositories.

## Content source

Copy, prices and service areas are taken from `config/site.ts` and
`config/content.ts` on the Next.js branch. Where the two disagree, that config
is the source of truth — it drives structured data and the legal pages too.

Values duplicated here that must be kept in step if the config changes:

| Value | Here | Config key |
|---|---|---|
| Home minimum / included / extra | $89 / 5 / $12 | `pricing.residential` |
| Business minimum / included / extra | $129 / 10 / $10 | `pricing.business` |
| Estimate range padding | 15% | `estimator.rangePadding` |
| Postal prefixes | L4M L4N L3V L9S | `serviceAreas` |
| Phone | (705) 555-0123 | `phone` |

## Deliberately absent

Two things the config marks as off-limits, and this page honours:

- **No testimonials.** `reviews.count` is 0 and the config says real reviews
  only. The section is omitted rather than filled with invented quotes.
- **No accreditation badges.** `certifications` is empty, with a note that
  claiming NAID AAA or similar unheld is illegal and easily checked. Only the
  credentials actually set — licensed, insured to $2M, background-checked,
  locally owned since 2026 — appear.

## Still placeholder

These come from the config still marked `// TODO`, and are wrong until replaced:

- Phone `(705) 555-0123` and email `hello@shredyready.com`
- The `$2M` insurance figure and the licensed / background-checked claims
- Prices, which are marked TODO throughout `config/site.ts`

The phone number appears in ten places on the page. Changing it means changing
every `tel:+17055550123` link and its visible text.

## Design

Blue and white. Tokens sit at the top of `styles.css`: white page (`--bg`), a
light blue tint for bands and cards (`--bg-2`), navy text (`--text`) and a
single blue accent (`--accent`). Shadows are soft and blue-tinted rather than
black — on a white page a black shadow reads as dirt. Inter for UI, Instrument
Serif italic for the last phrase of each heading.

The hero object is a shredder rendered entirely in CSS: a CONFIDENTIAL sheet
feeds down into the slot on a loop, is clipped at the blade line so it looks
swallowed, and hangs below as blue-grey ribbons that sway on co-prime timings so
they never move as one block. The machine body stays dark navy — that contrast
against the white page is what makes the object read.

The Certificate of Destruction is reused, smaller, inside the feature grid.

## Interactions

- Quote estimator — box count and home/business toggle, priced from the rates above
- Postal code checker, matching forward sortation area prefixes
- Cursor-tracked 3D tilt on the shredder (pointer devices only)
- Scroll reveals, animated counters, pointer-follow glow on the feature tiles
- FAQ accordion, one panel open at a time
- Sticky call bar under 860px — phone leads convert far better than form fills

## Accessibility & robustness

- `prefers-reduced-motion` disables animation and shows all content immediately
- A `<noscript>` block un-hides reveal content when JS is unavailable
- The FAQ uses native `<details>`, so it works unscripted; the estimator and
  postal checker degrade to plain controls
- Segmented control is a labelled radio group with `aria-checked`; the estimate
  and checker results announce via `aria-live`
- Verified no horizontal overflow from 320px to 1920px
- Every sampled text/background pair meets WCAG AA contrast
