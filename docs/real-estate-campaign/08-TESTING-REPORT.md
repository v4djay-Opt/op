# 08 — Testing Report

Verified against `next dev` + production build on this machine.

## Automated checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | ✅ 0 errors |
| `npm run lint` | ✅ 0 errors (3 pre-existing warnings in unrelated files) |
| `npm run build` (`next build --webpack`) | ✅ succeeds; page is `○` static, `/api/real-estate-enquiry` is `ƒ` |

## Route & SEO

- `GET /real-estate-website-development` → 200; direct refresh works
- `<title>` exact match; canonical, OG, Twitter tags present
- JSON-LD: Service, FAQPage, BreadcrumbList all emitted
- `/sitemap.xml` includes the route
- Homepage & other pages unaffected (global header/footer still render; the
  campaign page swaps in its own chrome)

## Functional (verified in-browser)

- Portfolio: category tabs filter instantly; only categories with visible
  projects appear; featured first
- "Compare All Features" expands the 17-row × 4-package table (sticky first
  column, horizontal scroll on mobile)
- Pricing CTAs open the enquiry modal with the correct package pre-selected
  and the price shown in "Selected package:"
- Modal: ESC closes, focus trap, close button, backdrop click
- Mobile (302px viewport): no horizontal overflow; sticky bottom bar renders
  Call / WhatsApp / Get Quote; hidden while modal is open
- WhatsApp links URL-encoded (`wa.me/918957079052?text=…`); package-specific
  message on each pricing card; `tel:` links work

## Enquiry API

| Request | Result |
|---|---|
| Missing required fields | 400 "Please fill in all required fields." |
| Honeypot filled | 200 + silently dropped (no email) |
| Invalid phone | 400 "valid 10-digit mobile number" |
| Invalid business type/package | 400 "Invalid selection." |
| Same phone+package <10 min | 409 duplicate message |
| >5 req/min/IP | 429 rate limited |
| Valid, no `RESEND_API_KEY` | 503 — UI shows error, never fake-success |

## Attribution

`?utm_source=google&utm_medium=cpc&utm_campaign=…&gclid=…` → captured into
sessionStorage (`optimax_realestate_attr`) and included in the enquiry POST
+ email. `campaign_page_view` pushed to `dataLayer`.

## Known limitations

- Email delivery untested locally — `RESEND_API_KEY` not set in this
  environment (tested behaviour = correct 503, not a fake success)
- Ads tags not loaded — env IDs unset (by design)
- Pre-existing warnings (not introduced here): `<img>` usage in
  `app/about/page.tsx`, `components/sections/CaseStudies.tsx`; unused import
  in `app/about/page.tsx`
