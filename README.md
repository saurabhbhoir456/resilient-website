# resilient.tech — redesigned website

A product-led rebuild of [resilient.tech](https://www.resilient.tech) in **Astro** (static output).

> **DRAFT — for review only. Not deployed; do not merge to production or point DNS at this yet.**
> This branch (`draft/product-led-redesign`) is proposed via Draft PR against `main`, which intentionally
> contains only a draft notice. The live site is untouched. Improvements still needed before launch are
> listed in the Draft PR description and in “Before flipping DNS to this” below.

## Why rebuild? Audit of the current site (Dec 2026)

The live site is a single-page Nuxt site (~326 KB of HTML) with four anchors: Intro, “We ERPNext”, Services, Contact.
Verified problems:

| # | Problem | Evidence |
|---|---------|----------|
| 1 | **Flagship product invisible.** India Compliance — 294★, 314 forks, released v16.12.0 / v15.34.0 on 7 Dec 2026 — is not mentioned anywhere on resilient.tech | github.com/resilient-tech/india-compliance; indiacompliance.app |
| 2 | **8 other products invisible** — RazorpayX Integration, Bank Integration, Payments Processor, Payment Integration Utils, Sync Customizations, MySQLClient v15, Transaction Parser, DocSigner | GitHub org: 37 public repos, 429 stars total |
| 3 | **No proof anywhere** — no numbers, clients, releases, or dates. “Since 2018” (org created Oct 2018) never stated | Current page copy |
| 4 | **Weak SEO** — single page, no canonical, no JSON-LD structured data, no sitemap (robots.txt is only Cloudflare’s content-signals boilerplate) | Live HTML audit |
| 5 | **Dated copy** — “Dropbox Backups”, “SMS” setup; nothing about v15/v16, Frappe Cloud, GST APIs, or payments | Current Services section |
| 6 | **Contact form is fragile** — `method="POST"` with no action in the rendered page; the “Send Message” link points at `#` | Live HTML audit |
| 7 | **No wayfinding** — no Products/Services/About pages, no docs/demo links, no FAQ, no team/company page | Single-page structure |

## What this rebuild does

Product-led positioning (per stakeholder decision), services as the second door:

- **Home** — hero leads with India Compliance, proof stats (294★ / 314 forks / 9 products / since 2018),
  flagship feature grid, product grid, updated services, principles, process, FAQ, contact CTA.
- **`/products/` + `/products/<slug>/`** — one page per product (9 products), generated from
  `src/data/products.ts`, each with features (from the repo READMEs), GitHub stars/forks/license snapshot,
  and links to repo/site/docs/demo where they exist.
- **`/services/`** — Setup, Customisation, Data Migration, Integrations, Training, Support & Maintenance
  (copy refreshed; Dropbox/SMS bullets replaced), process steps, FAQ with FAQPage structured data.
- **`/about/`** — company facts only (Vadodara address, since 2018, product counts). No invented team/people.
- **`/contact/`** — Formspree-ready form (see below) with mailto fallback, address/email/social cards.
- **SEO/technical** — per-page titles/descriptions, canonical URLs, Open Graph + Twitter cards
  (`public/og-cover.jpg`), Organization/WebSite/SoftwareApplication/FAQPage JSON-LD, auto-generated
  sitemap (`sitemap-index.xml`) + real `robots.txt`, semantic HTML, skip-link, mobile nav.
  Homepage HTML is ~20 KB (vs ~326 KB live); zero client JS except a 10-line mobile-menu toggle.
- **Honesty guardrails** — no invented clients, testimonials, pricing, SLAs or ratings. The hero
  checklist card is labelled “illustrative”. GitHub numbers are labelled a Dec 2026 snapshot.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # preview the production build
```

## Edit content (one place each)

| What | File |
|------|------|
| Company info, stats, nav | `src/data/site.ts` |
| Products (name, features, stars, links) | `src/data/products.ts` |
| Services, process, FAQs | `src/data/services.ts` |
| Design | `src/styles/global.css` |
| Pages | `src/pages/` |

Pre-launch content TODO for the Resilient team: replace the text “R” logo/favicon with the official logo,
add real client logos/testimonials *only with permission*, confirm the stats snapshot, add a team section
if desired, and consider a blog/changelog later (Astro makes this easy).

## Contact form setup (Formspree)

1. Create a form at [formspree.io](https://formspree.io), note its ID (e.g. `xqkrpzab`).
2. Copy `.env.example` to `.env` and set `PUBLIC_FORMSPREE_ID=<your-id>`.
3. Rebuild/redeploy. Until the ID is set, the form falls back to `mailto:info@resilient.tech`
   (visible in the page source — nothing is silently lost).

Alternative later: point the form at an ERPNext Web Form instead — only the `action` in
`src/components/ContactForm.astro` changes.

## Deploy options

Static output (`dist/`) deploys anywhere. Recommended, in order:

1. **Cloudflare Pages** (the domain already sits behind Cloudflare) — connect the GitHub repo,
   build command `npm run build`, output `dist`, set `PUBLIC_FORMSPREE_ID` as an env var.
2. **GitHub Pages** — push to a repo under `resilient-tech`, enable Pages from the build artifact.
3. **Frappe Cloud / own server** — upload `dist/` anywhere static files are served.

## Before flipping DNS to this

- [ ] Stakeholder review of copy, logo and stats.
- [ ] Formspree ID set and a test submission received.
- [ ] `www` + apex redirects verified (live site already redirects apex → www).
- [ ] Submit `https://www.resilient.tech/sitemap-index.xml` in Google Search Console.
- [ ] Keep old anchor behaviour in mind: live site used `/#services`, `/#contact`, `/#erpnext` — add redirects
      (`/services/`, `/contact/`) if external links point at anchors.
- [ ] Note: `npm audit` currently reports 4 moderate advisories in a build-time transitive dependency
      (`svgo` → `css-select` → `css-what`). No fix exists without downgrading Astro; the deployed output
      is static HTML with no server runtime. Re-check on each Astro upgrade.

## Stack

Astro 7.5 + `@astrojs/sitemap`. No framework UI, no database — content lives in typed data files,
so any maintainer can ship a text change without touching templates.
