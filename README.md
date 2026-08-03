# Shredy Ready — website

A complete marketing and lead-generation site for a document collection and
shredding service. Built with Next.js, TypeScript and Tailwind CSS. Every page
is pre-rendered to static HTML, so it loads fast and can be hosted almost
anywhere, free.

---

## The one file you actually need

**`config/site.ts`** holds every business detail on the site — name, phone
number, email, prices, opening hours, service areas, social links. Change a
value there and it updates everywhere: page titles, the footer, the logo, the
legal pages, the sitemap, the Google structured data, the social share image.

**Renaming the company** is two lines:

```ts
name: "Shredy Ready",        // ← your new trading name
domain: "shredyready.com",   // ← your new domain
url: "https://shredyready.com",
```

No design work, no find-and-replace. The logo is drawn from the name, so it
rebrands itself.

`config/content.ts` holds the words — services, process steps, FAQs. Add,
remove or reword items and the pages render whatever is in those lists.

---

## Before you go live

Everything marked `// TODO` in `config/site.ts` is a placeholder.

- [ ] Real phone number (`phone` **and** `phoneHref`)
- [ ] Real email address
- [ ] Real domain in `domain` and `url`
- [ ] Real service areas — list every town you cover, it matters for local search
- [ ] Real prices in `pricing`, or set `showPrices: false` to quote every job
- [ ] Business address (used for the Google Business listing data)
- [ ] Connect the quote form (see below)
- [ ] Have `app/privacy/page.tsx` and `app/terms/page.tsx` reviewed by a lawyer

Two things are deliberately left **empty**, and should stay that way until
they're true:

- `testimonials` — the reviews section is hidden while this is empty. Invented
  reviews are a legal and reputational risk, and an absent section costs you
  nothing. Paste real ones in and the section appears on its own.
- `certifications` — same. Don't claim NAID AAA or similar until you hold it.

The About page says plainly that the business is new, and offers reasons to
choose it anyway. That's deliberate — it's more persuasive than fake social
proof, and it can't backfire.

---

## Making the quote form send you email

The form works out of the box with no setup: it opens the visitor's email app
with every answer pre-filled and addressed to you. That's a fallback, not a
plan — some people will drop off. Wire up a real form service (both have free
tiers, neither needs a server):

**Web3Forms** — sign up at web3forms.com, copy your access key:

```ts
form: { provider: "web3forms", key: "your-access-key-here" },
```

**Formspree** — create a form at formspree.io, copy the endpoint URL:

```ts
form: { provider: "formspree", key: "https://formspree.io/f/xxxxxxx" },
```

Submissions then land in your inbox. Nothing else needs changing.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Putting it online

The site is static, so any host works. The simplest route:

1. Push this repository to GitHub.
2. Go to vercel.com, sign in with GitHub, **Add New → Project**, pick this repo.
3. Accept the defaults and deploy. It'll be live in about a minute.
4. Add your domain under **Settings → Domains**.

Netlify and Cloudflare Pages work the same way (build command `npm run build`).

After it's live, two things worth doing the same day:

- Create a **Google Business Profile** — for a local service business it usually
  drives more calls than the website does. The site already publishes matching
  structured data.
- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

---

## What's in here

| Page | Path | Purpose |
| --- | --- | --- |
| Home | `/` | The full pitch, top to bottom |
| Services | `/services` | Six services in detail |
| How it works | `/how-it-works` | Chain of custody, on-site vs off-site |
| Pricing | `/pricing` | Starting prices and what moves them |
| Service areas | `/service-areas` | Towns covered — local SEO |
| FAQ | `/faq` | Twelve common questions |
| About | `/about` | Story, values, sustainability |
| Get a quote | `/quote` | The main conversion page |
| Contact | `/contact` | Phone, email, hours, form |
| Privacy / Terms | `/privacy`, `/terms` | Legal templates |

```
config/site.ts        ← all business details (edit this)
config/content.ts     ← services, steps, FAQs (edit this)
components/           ← reusable pieces (header, footer, form, cards…)
app/                  ← one folder per page
app/globals.css       ← colours, type, buttons — the design system
lib/schema.ts         ← Google structured data, generated from config
```

## Design notes

- **Palette**: warm paper `#f7f7f2`, near-black ink `#0b1310`, and one signal
  colour — lime `#c9f24c`. Green does double duty here: secure, and recycled.
  All defined as tokens at the top of `app/globals.css`.
- **Type**: Space Grotesk for headings, Inter for body.
- **Motion**: content fades in on scroll, and is disabled entirely for visitors
  who have "reduce motion" turned on. If JavaScript fails, everything is
  visible anyway.
- **Mobile**: a fixed Call / Free quote bar sits at the bottom of every page.
  Most local-service traffic is mobile and impatient.
- **Accessibility**: semantic headings, a skip link, visible focus rings, a
  keyboard-operable menu and accordions, labelled form fields.
- **SEO**: per-page titles and descriptions, canonical URLs, generated sitemap
  and robots.txt, LocalBusiness + Service + FAQ structured data, and a generated
  social share image.
