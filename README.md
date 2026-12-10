# resilient-website — DRAFT

> **Status: DRAFT for internal review only. Not deployed. Do not point resilient.tech DNS at this yet.**
> The live [resilient.tech](https://www.resilient.tech) site is unchanged.

This repository tracks the product-led redesign of resilient.tech (Astro static site).

- The redesign itself lives on the **`draft/product-led-redesign`** branch and is proposed in the
  **Draft Pull Request against `main`** — please review/comment there.
- `main` intentionally contains only this notice until the draft is approved.

## Why a redesign? (summary — details in the Draft PR)

The live one-page site does not mention Resilient's flagship product, India Compliance
(294★ / 314 forks on GitHub), or its other 8 open-source ERPNext apps; it has no sitemap,
canonical URLs or structured data, and its Services copy is dated.

## What needs improvement before launch (tracked in the Draft PR)

- Replace the placeholder text logo/favicon with the official Resilient logo
- Set the real Formspree form ID (`PUBLIC_FORMSPREE_ID`) and test a submission end-to-end
- Add client logos/testimonials **only with permission**; consider a team section
- Re-verify the GitHub stats snapshot (Dec 2026) right before launch
- Deploy a preview URL (Cloudflare Pages), check www/apex redirects, add redirects for the
  old `/#services`, `/#contact`, `/#erpnext` anchors, submit the sitemap in Search Console

See the Draft PR description for the full audit, build verification, and launch checklist.
