# 07 — SEO Configuration

All in `app/real-estate-website-development/page.tsx`.

## Metadata

- **Title** (exact, via `title.absolute` to bypass the root template):
  `Real Estate Website Development Company in India | Starting ₹9,999 | Optimax Studio`
- **Description:** campaign meta description (see page file)
- **Canonical:** `https://optimaxstudio.com/real-estate-website-development`
- **Keywords:** primary `Real Estate Website Development` + 9 secondaries
- **Open Graph:** type `website`, `en_IN`, image `/industries/real-estate-2.jpg`
- **Twitter:** `summary_large_image`

> Optional upgrade: create a dedicated `public/og/real-estate-campaign.jpg`
> (1200×630) and point `openGraph.images`/`twitter.images` at it.

## Structured data (JSON-LD)

- `Service` — Real Estate Website Development + OfferCatalog with the 4
  packages (INR PriceSpecification; no prices are hardcoded in markup)
- `FAQPage` — generated from `lib/data/real-estate-faqs.ts` (keep it in sync
  automatically — same data renders the accordion)
- `BreadcrumbList` — Home → Real Estate Website Development

No review/rating schema — per policy, no fake reviews.

## Indexing & sitemap

- Entry added in `app/sitemap.ts` at priority 0.9
- Slug added to `RESERVED_SLUGS` (`lib/site.ts`) so a WordPress page with the
  same slug can never shadow this route
- Route is fully static (`○` prerendered), so refresh/deep links work

## On-page hygiene

- Single `<h1>` (hero); all sections use `<h2>`/`<h3>` hierarchy
- Semantic landmarks: header/nav/main/article/footer
- Descriptive alt text on every image; decorative blobs are CSS-only
- Anchor nav (`#portfolio` `#features` `#pricing` `#faqs` `#enquiry`) with
  `scroll-mt-24` offsets for the fixed header
- UTM/gclid/fbclid parameters pass through untouched (client-side capture)

## Notes

- The campaign page intentionally uses its own header/footer; the rest of the
  site is unaffected, including `/industries/real-estate` (CRM-focused — kept).
