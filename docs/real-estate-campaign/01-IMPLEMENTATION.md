# 01 — Implementation Overview

Campaign landing page for real estate website development, used for Google Ads
and Meta Ads traffic.

**URL:** `/real-estate-website-development`
**Production:** https://optimaxstudio.com/real-estate-website-development

## Architecture

The page lives inside the existing Next.js (App Router) site and reuses its
design system, components and infrastructure. No CMS, database, admin panel or
new backend was added. All content is static TypeScript data.

```
app/real-estate-website-development/page.tsx   route + metadata + JSON-LD
app/api/real-estate-enquiry/route.ts           enquiry endpoint (Resend)

components/real-estate-campaign/
  EnquiryContext.tsx     modal/package state + events
  CampaignHeader.tsx     campaign-only sticky header + mobile menu
  HeroSection.tsx        hero with browser/phone mockups
  TrustStrip.tsx         benefits strip
  PortfolioSection.tsx   filter tabs + grid + load more
  PortfolioCard.tsx      browser-mockup card (+ optional mobile shot)
  PortfolioPreview.tsx   screenshot preview modal
  CustomerSegments.tsx   4 audience cards
  FeaturesSection.tsx    16 website features
  PricingSection.tsx     4 package cards + terms
  PricingComparison.tsx  expandable comparison table
  WhyChooseUs.tsx        8 differentiators
  DevelopmentProcess.tsx 4-step process
  FaqSection.tsx         wraps existing FAQ accordion (+ tracking)
  LeadSection.tsx        enquiry form + direct contact cards
  FinalCTA.tsx           dark closing CTA
  MobileStickyCTA.tsx    mobile-only bottom bar (call/WhatsApp/quote)
  CampaignFooter.tsx     lightweight campaign footer
  EnquiryModal.tsx       accessible enquiry dialog (used by all CTAs)
  EnquiryForm.tsx        shared enquiry form (section + modal)
  CampaignPage.tsx       composition root

components/seo/CampaignAnalytics.tsx   env-gated GTM/GA4/Meta Pixel loader

lib/data/real-estate-portfolio.ts   portfolio entries + categories
lib/data/real-estate-pricing.ts     packages + comparison (single source)
lib/data/real-estate-faqs.ts        FAQ copy (page + schema)
lib/data/real-estate-content.ts     hero/trust/segments/features/etc.

lib/analytics.ts      trackEvent() + trackLeadConversion()
lib/attribution.ts    UTM/gclid/fbclid capture (sessionStorage)
lib/site.ts           BUSINESS contact constants, CAMPAIGN_PATHS
```

## Section order (per campaign spec)

Header → Hero → Trust strip → Portfolio → Segments → Features → Pricing →
Comparison → Why Optimax → Process → Testimonials → FAQ → Enquiry form →
Final CTA → Footer. Mobile sticky CTA + enquiry modal overlay.

## Global chrome isolation

`components/layout/Header.tsx` and `Footer.tsx` early-return `null` when
`isCampaignPath(pathname)` matches a slug in `CAMPAIGN_PATHS` (lib/site.ts).
The campaign page renders `CampaignHeader`/`CampaignFooter` instead. Every
other page is untouched.

## Reused existing pieces

- Design tokens, fonts, blobs/animations — `app/globals.css` (untouched except
  an added `prefers-reduced-motion` guard)
- `FadeIn`, `SectionHeading`, `FAQ`, `Testimonials`
- Header/Footer visual language (mirrored, not modified visually)
- Contact patterns: input styling, WhatsApp cards, Resend pipeline shape
- `LocalBusinessSchema` patterns → page ships Service/FAQPage/BreadcrumbList
- Business phone/WhatsApp/email — centralized in `lib/site.ts`

## Modified existing files

| File | Change |
|------|--------|
| `lib/site.ts` | BUSINESS constants, `CAMPAIGN_PATHS`, `isCampaignPath`, `whatsappLink`, reserved slug |
| `components/layout/Header.tsx` | early return on campaign paths |
| `components/layout/Footer.tsx` | early return on campaign paths |
| `app/sitemap.ts` | sitemap entry |
| `next.config.ts` | CSP widened for GTM/GA4/Meta endpoints (documented in 06-ADS-TRACKING) |
| `.env.example` | ads tracking env vars |
| `app/globals.css` | `prefers-reduced-motion` media query |
| `components/sections/CaseStudies.tsx`, `Testimonials.tsx` | pre-existing lint fix (ref write during render) |
| `server.js` | eslint-disable for CommonJS require() |
| `package.json` | `dev` script → `next dev --webpack` (matches build) |
