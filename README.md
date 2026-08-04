# Shredy Ready — website

A lead-generation website for a local document collection and shredding
service. Next.js + TypeScript + Tailwind, every page pre-rendered to static
HTML so it loads fast and hosts anywhere for free.

It is not designed to win a design award. It is designed to turn visitors into
phone calls and quote requests, and every layout decision below is traceable to
published conversion research.

---

## The one file you actually need

**`config/site.ts`** holds every business detail — name, phone, prices,
credentials, service areas, reviews, photos. Change a value there and it
updates everywhere: page titles, footer, logo, legal pages, sitemap, Google
structured data, social share image.

**Renaming the company** is three lines:

```ts
name: "Shredy Ready",
domain: "shredyready.com",
url: "https://shredyready.com",
```

`config/content.ts` holds the words — services, process steps, FAQs.

---

## Why the site is built this way

| Decision | Evidence |
| --- | --- |
| Phone number is the biggest element in the header, in every section, and in a sticky mobile bar | Phone leads convert at ~46% vs 7.8% for web leads overall; calls close 10–12× better than form fills; 37% close on the first call |
| Quote form is three steps, not one screen | Multi-step forms convert 86–206% better than the same questions shown at once |
| No step shows more than three fields | 3 fields ≈ 23% completion, 5 ≈ 17%, 7 ≈ 11%, 10+ ≈ 7% |
| Phone number is asked on step 3, never earlier | The phone field is the single most damaging field on a form, ~−19% on its own |
| Step 1 gives a real price before asking anything personal | The best-converting shredding operators all publish a 30-second estimate with no details required |
| Trust badges sit beside the buttons, not in a band of their own | Badges adjacent to a CTA lift conversion ~12.6% |
| Prices are published on the homepage | The highest-rated independent shredders lead with the number |
| Reviews sit mid-page | Doubt appears around halfway down; proof has to be waiting there |
| Headlines are plain and name the city | Straightforward headlines beat clever ones ~88% of the time on lead-gen pages |
| Almost no JavaScript, no animation libraries, static HTML | ~8% conversion per 0.1s of load time; INP is now a ranking signal |

Sources are listed at the bottom of this file.

---

## Before you go live

Everything marked `// TODO` in `config/site.ts`.

- [ ] Real phone number (`phone` **and** `phoneHref`)
- [ ] Real email and domain
- [ ] Real city in `serviceCity` / `serviceRegion` — it is in the H1 and the page title
- [ ] Check `config/content.ts` → `compliance` still names the right statutes
      if you ever work outside Ontario (currently PIPEDA, PHIPA, CRA, FIPPA)
- [ ] Real towns **and postal-code prefixes** in `serviceAreas` — this powers the
      coverage checker. Canadian codes match on the first three characters (the
      forward sortation area), so `L4M` covers all of `L4M *`
- [ ] Real prices in `pricing` and `estimator`, or set `showPrices: false`
- [ ] Licence number and insurance amount in `credentials`
- [ ] Connect the quote form (below)
- [ ] Add photos (below) — the biggest single improvement left
- [ ] Have `app/privacy` and `app/terms` reviewed by a lawyer
- [ ] Set up a Google Business Profile and start collecting reviews

Three things are deliberately **empty** and should stay that way until true:

- `reviews` — the stars in the hero, the reviews section and the aggregate
  rating in Google's structured data all stay hidden while the count is 0.
  Invented review markup is a Google penalty and a legal risk.
- `certifications` — NAID AAA and similar are audited. Do not claim one you
  do not hold.
- `credentials.licenseNumber` / `bbbRating` — shown only when set.

Reviews are the highest-return thing you can collect: every 0.1 of a star is
worth roughly 4.4% more conversion, and replying to all your reviews is worth
about 16% on its own.

---

## Photos

`/public/photos/README.txt` has the shot list — six phone photos, about twenty
minutes of work. Around 68% of local-service sites use stock imagery, and it is
the fastest way to look like everyone else.

Every slot is optional. Leave one empty and that section closes up; the site
never shows a broken frame.

---

## Making the quote form reach you

It works with no setup — it falls back to opening the visitor's email app with
every answer filled in. That is a safety net, not a plan. Wire up a free
service:

```ts
form: { provider: "web3forms", key: "your-access-key" },
// or
form: { provider: "formspree", key: "https://formspree.io/f/xxxxxxx" },
```

Then answer within an hour. Lead conversion drops roughly 80% once five
minutes have passed, which is why the site promises a response time — make
sure it is one you can keep.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Deploying

### GitHub Pages (already wired up)

`.github/workflows/deploy.yml` builds the site and pushes it to the `gh-pages`
branch on every push to `main`. That branch already exists and already holds a
build, so the site may be live already at
`https://<your-username>.github.io/shredding/`.

If it is not, set the publishing source once:

**Settings → Pages → Build and deployment → Deploy from a branch →
Branch: `gh-pages`, Folder: `/ (root)`**

Nothing to click after that — every push redeploys.

*Why a branch rather than the newer Actions-artifact deployment: creating a
Pages site requires a permission the automatic Actions token does not have, so
that route cannot start itself. Pushing a branch needs only `contents: write`,
which it does have.*

The workflow picks the URL up from `actions/configure-pages`, so the base path
and every canonical URL stay correct even if you rename the repo. Nothing in
the codebase hardcodes a path.

The workflow currently deploys from `main` **and** from the working branch, so
it publishes immediately. Once the work is merged, delete the branch line from
the `on: push: branches:` list in the workflow.

**Adding your own domain later**: Settings → Pages → Custom domain. The base
path becomes empty automatically, so nothing needs changing in the code — but
do set `url` in `config/site.ts` to your domain so canonical URLs and the
sitemap point at it.

### Anywhere else

The build produces a plain `out/` folder, so Netlify, Cloudflare Pages or any
static host works too — build command `npm run build`, publish directory `out`.
Those hosts serve from the root, so leave `NEXT_PUBLIC_BASE_PATH` unset.

After it is live, submit `https://yourdomain.com/sitemap.xml` in Google Search
Console and set up your Google Business Profile — for a local service business
it usually drives more calls than the website does. The site already publishes
matching LocalBusiness structured data.

---

## What is in here

| Page | Path |
| --- | --- |
| Home | `/` |
| Get an instant price | `/quote` |
| Services | `/services` |
| Pricing | `/pricing` |
| How it works | `/how-it-works` |
| Service areas | `/service-areas` |
| FAQ | `/faq` |
| About | `/about` |
| Contact | `/contact` |
| Privacy / Terms | `/privacy`, `/terms` |

```
config/site.ts        ← all business details (edit this)
config/content.ts     ← services, steps, FAQs (edit this)
lib/estimate.ts       ← the pricing maths + ZIP matching
components/QuoteForm  ← the three-step estimator
components/Trust      ← badges, stars, guarantee (all config-driven)
app/globals.css       ← colours, type, buttons — the design system
public/photos/        ← drop your photos here
```

## Design notes

- **Palette**: near-monochrome. Near-black `#0e1113` carries the primary action
  (the highest-contrast thing that can sit on white, so it needs no colour to
  be found), white and warm off-white `#f7f6f3` carry the surfaces, and a
  single deep green `#0b7a5a` appears only where something is verified, secure
  or recycled. That leaves colour meaning something on every use.
- **Type**: Instrument Sans for headings at 600 — light enough that large type
  reads calm rather than shouty — with Inter for body.
- **Space over chrome**: hairline borders instead of heavy ones, generous
  radii, roomy sections. The estimator card is the only element on the page
  with a real shadow, which is what pulls the eye to it without colour.
- **Two aesthetics deliberately avoided**: dark background + neon accent +
  glass cards + gradient orbs, which now reads as machine-generated; and
  navy + safety-orange + tight radii + heavy borders, which reads a decade old.
- **Motion**: one 0.5s fade, once. Disabled under `prefers-reduced-motion`,
  and all content is visible without JavaScript.
- **Accessibility**: skip link, visible focus rings, keyboard-operable menu and
  accordions, labelled fields with unique ids per form instance.

## Sources

- [Home services lead conversion benchmarks](https://clicksgeek.com/lead-generation-for-local-services/)
- [Multi-step form conversion data](https://www.leadgen-economy.com/blog/multi-step-forms-conversion-optimization/)
- [Form field count benchmarks](https://www.digitalapplied.com/blog/form-conversion-rate-benchmarks-2026-data-points)
- [Contractor website conversion essentials](https://gohighpointdigital.com/guide/what-every-contractor-website-needs-to-convert-visitors-into-calls/)
- [Click-to-call impact on mobile](https://rookdigital.com/how-click-to-call-features-boost-local-conversions-on-mobile/)
- [Google review statistics](https://wiserreview.com/blog/google-review-statistics/)
- [Core Web Vitals and conversion](https://www.digitalapplied.com/blog/core-web-vitals-2026-inp-lcp-cls-optimization-guide)
- [Landing page conversion benchmarks](https://unbounce.com/landing-pages/whats-a-good-conversion-rate/)
- [Clarity beats cleverness in headlines](https://www.terris.sg/blog/website-copywriting-tips-convert)
