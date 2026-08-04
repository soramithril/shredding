# OneCard

An elegant credit-card payments landing page — obsidian and champagne, brushed-steel
card renders, editorial serif accents.

Static site. No build step, no framework, no runtime dependencies. Open `index.html`
in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Layout

```
index.html                 markup for the whole page
assets/css/fonts.css       @font-face declarations
assets/css/styles.css      design tokens + all styling
assets/js/main.js          interactions (~180 lines, no dependencies)
assets/fonts/*.woff2       self-hosted Inter + Instrument Serif (77 KB, latin subset)
```

## Design

Tokens live at the top of `styles.css`. The palette is deliberately narrow — near-black
(`--ink`), warm off-white (`--paper`), champagne (`--gold`) — so the card render is the
only saturated object on the page.

Type pairs Inter (tight negative tracking on display sizes) with Instrument Serif
italic, used only for the last phrase of each heading.

The card is pure CSS: layered gradients for the metal, `repeating-linear-gradient`
striations for the brushed finish, a skewed specular band on a loop, and an embossed
number via `text-shadow`. Three finishes swap by writing custom properties on the
card face.

## Interactions

- Cursor-tracked 3D tilt on the hero card (pointer devices only)
- Card finish switcher — Obsidian / Champagne / Steel
- Scroll reveals via `IntersectionObserver`, staggered with a `--d` delay variable
- Counters that animate once on entry
- Pointer-follow glow on the feature tiles
- FAQ accordion, one panel open at a time
- Client-side email validation on the signup form

## Accessibility & robustness

- `prefers-reduced-motion` disables animation and shows all content immediately
- A `<noscript>` block un-hides reveal content when JS is unavailable
- Swatches are a labelled radio group with `aria-checked`; the FAQ uses native
  `<details>`, so it works without JS
- Visible focus rings; decorative SVG marked `aria-hidden`
- Fonts are self-hosted, so no third-party request and no layout shift

## Notes

Copy, figures and testimonials are placeholder content for a fictional product.
The signup form is client-side only — it validates and confirms, but posts nowhere.
