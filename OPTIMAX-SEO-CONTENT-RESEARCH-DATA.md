# OPTIMAX STUDIO — SEO & BLOG CONTENT RESEARCH DATA

**Consolidated repository extraction for external content strategy**
**Production domain:** https://optimaxstudio.com/
**Repository analyzed:** Local Next.js source at project root
**Extraction date:** generated from working tree (HEAD state)
**Scope:** Read-only analysis. No website files were modified, created, or deleted.

---

## HOW TO READ THIS DOCUMENT

| Marker | Meaning |
|---|---|
| **VERIFIED** | Confirmed directly in source code or via a live API check. |
| **NOT AVAILABLE** | Information does not exist anywhere in the repository. |
| **NOT VERIFIED** | Present in code but requires owner confirmation or live-site verification. |
| **PLACEHOLDER** | Code/content exists but renders nothing or is intentionally hidden. |
| **DRAFT** | Implemented but not deployed (`.draft/` directory). |

Key repository directories:

```
app/                    Next.js App Router routes (pages, API routes, metadata routes)
components/             React components (layout/, sections/, seo/, real-estate-campaign/, ui/)
lib/                    site config, data files, WordPress client, analytics, attribution
public/                 static assets (images/, og/, icons)
wordpress/mu-plugins/   headless WordPress plugin source (content model)
.draft/                 abandoned products feature (NOT deployed)
docs/                   implementation reports, campaign docs, PRD
```

---

# SECTION 1 — BUSINESS PROFILE

Source: `lib/site.ts`, `app/layout.tsx`, `app/about/page.tsx`, `components/seo/LocalBusinessSchema.tsx`, `Optimax_Studio_Website_PRD_v1.0.md`

| Field | Value | Verification |
|---|---|---|
| Business name | Optimax Studio | VERIFIED |
| Domain | `https://optimaxstudio.com` (`SITE_URL` in `lib/site.ts`) | VERIFIED |
| Establishment | "Operating in technology since 2019" (`BUSINESS_INFO` in `lib/site.ts`) | VERIFIED (owner-approved) |
| Team experience claim | "250+ websites delivered" — `lib/site.ts` | VERIFIED (owner-approved) |
| Team experience claim | "8+ large-scale applications" — `lib/site.ts` | VERIFIED (owner-approved) |
| Expertise claim | "Real Estate Technology" expertise | VERIFIED (owner-approved) |
| Positioning | Premium website development, custom web applications and digital solutions agency | VERIFIED |
| Address | 104, GLS Crown Avenue, Wazirpur Road, Gurugram (Gurgaon), Haryana 122505, India | VERIFIED in About JSON-LD + contact map embed |
| Public phone | +91 89570 79052 (`BUSINESS.phone` / `phoneHref`) | VERIFIED |
| WhatsApp | `wa.me/918957079052` via `whatsappLink()` helper | VERIFIED |
| Public email | `hello@optimaxstudio.com` | VERIFIED |
| Consultation booking | `https://cal.com/optimax-studio` (used on all 5 service pages) | VERIFIED |
| Languages | English, Hindi (schema `availableLanguage`) | VERIFIED |
| Social — X/Twitter | `x.com/optimaxstudio` | VERIFIED (`sameAs`) |
| Social — LinkedIn | `linkedin.com/company/optimaxstudio` | VERIFIED |
| Social — Instagram | `instagram.com/optimaxstudioin` | VERIFIED |
| Social — Facebook | `facebook.com/OptimaxStudio.IN` | VERIFIED |
| Primary market | Gurgaon / Delhi NCR; India-wide remote delivery | VERIFIED |
| Target cities (PRD plan) | Gurgaon, Gorakhpur (priority); Lucknow, Basti, Deoria, Kushinagar (secondary) | PLANNED — no location pages exist yet |
| Target audiences | Small business owners/managers; established companies; real estate brokers, channel partners, builders, developers; schools, healthcare, fitness, interior design, retail | VERIFIED |
| Brand tone | Professional, honest, no-hype ("transparent pricing", "no guaranteed rankings"); premium but plain-spoken; UK/Indian-English hybrid spellings (INR, "Gurgaon") | VERIFIED from copy style |
| Tech stack shown publicly | Next.js, React, Tailwind, WordPress, Shopify, Razorpay, Google Ads, Meta Ads, Sanity, Vercel, AWS, Figma | VERIFIED (logo strip / stack mentions) |

### Claims vs owner-approved facts

Owner-approved figures: **since 2019, 250+ websites, 8–10 large applications.**

- Site consistently uses "since 2019", "250+ websites", "8+ large-scale applications" — **consistent** with owner data (the "8+" wording is within the 8–10 range).
- A prior cleanup (`docs/website-improvement/IMPLEMENTATION-REPORT.md`) already removed fabricated claims ("7+ years", "3x revenue", "40% admin time saved", "Top 3 positions", fictional client names EduPro/FitLife/Prime Realty/StyleStreet/Healing Touch).
- **Remaining unverified claims present in code:**
  - 5 fictional testimonials hardcoded in `components/sections/Testimonials.tsx` — intentionally NOT rendered (empty `testimonials` array). Do not quote them.
  - 3 fictional case-study objects in the web-dev service page source — gated behind empty `approved*` arrays, not rendered.
  - `components/sections/LogoStrip.tsx` — dead component listing fictional clients; do not re-enable.
  - `components/sections/PricingCards.tsx` — dead component with **conflicting prices** (₹25,000 / ₹30,000) vs live pricing page (₹29,999+). Do not cite.
  - Homepage/pricing FAQ default: "100% satisfaction / money-back guarantee" — kept intentionally as a payment policy claim (per implementation report), but owner confirmation advised.
  - Homepage FAQ default mentions support durations ("Starter 1 month / Growth 3 months / Enterprise SLA") — NOT VERIFIED.

---

# SECTION 2 — COMPLETE WEBSITE URL INVENTORY

Source: `.next/app-path-routes-manifest.json` (authoritative build output), `.next/prerender-manifest.json`, `app/` tree.

**Route count:** 35 manifest entries total = 25 public page routes/templates + 4 API routes + 4 metadata routes + 2 system routes.

## 2.1 Implemented public pages (static/prerendered)

| # | Page Name | Relative URL | Absolute URL | Page Type | Source File | Implementation Status | Indexability | Canonical |
|---|---|---|---|---|---|---|---|---|
| 1 | Homepage | `/` | https://optimaxstudio.com/ | Static | `app/page.tsx` | LIVE | Indexable (robots allow) | `/` |
| 2 | About | `/about` | https://optimaxstudio.com/about | Static | `app/about/page.tsx` | LIVE | Indexable | self |
| 3 | Services listing | `/services` | https://optimaxstudio.com/services | Static | `app/services/page.tsx` | LIVE | Indexable | self |
| 4 | Web Design & Development | `/services/web-design-development` | https://optimaxstudio.com/services/web-design-development | Static | `app/services/web-design-development/page.tsx` | LIVE | Indexable | absolute self |
| 5 | Digital Marketing | `/services/digital-marketing` | https://optimaxstudio.com/services/digital-marketing | Static | `app/services/digital-marketing/page.tsx` | LIVE | Indexable | absolute self |
| 6 | Social Media Management | `/services/social-media-management` | https://optimaxstudio.com/services/social-media-management | Static | `app/services/social-media-management/page.tsx` | LIVE | Indexable | absolute self |
| 7 | CRM & Custom Portals | `/services/crm-custom-portals` | https://optimaxstudio.com/services/crm-custom-portals | Static | `app/services/crm-custom-portals/page.tsx` | LIVE | Indexable | absolute self |
| 8 | Search Engine Optimization | `/services/search-engine-optimization` | https://optimaxstudio.com/services/search-engine-optimization | Static | `app/services/search-engine-optimization/page.tsx` | LIVE | Indexable | absolute self |
| 9 | Industries listing | `/industries` | https://optimaxstudio.com/industries | Static | `app/industries/page.tsx` | LIVE | Indexable | self |
| 10 | Industry — Real Estate | `/industries/real-estate` | https://optimaxstudio.com/industries/real-estate | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 11 | Industry — Schools & Education | `/industries/schools-education` | https://optimaxstudio.com/industries/schools-education | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 12 | Industry — Healthcare | `/industries/healthcare` | https://optimaxstudio.com/industries/healthcare | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 13 | Industry — Fitness & Gym | `/industries/fitness-gym` | https://optimaxstudio.com/industries/fitness-gym | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 14 | Industry — Interior Design | `/industries/interior-design` | https://optimaxstudio.com/industries/interior-design | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 15 | Industry — Retail & E-commerce | `/industries/retail-ecommerce` | https://optimaxstudio.com/industries/retail-ecommerce | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 16 | Industry — Corporate | `/industries/corporate` | https://optimaxstudio.com/industries/corporate | Prerendered | `app/industries/[slug]/page.tsx` | LIVE | Indexable | self |
| 17 | Contact | `/contact` | https://optimaxstudio.com/contact | Static | `app/contact/page.tsx` | LIVE | Indexable | `/contact` |
| 18 | Pricing | `/pricing` | https://optimaxstudio.com/pricing | Static | `app/pricing/page.tsx` | LIVE | Indexable | `/pricing` |
| 19 | Careers | `/careers` | https://optimaxstudio.com/careers | Static | `app/careers/page.tsx` | LIVE | Indexable | self |
| 20 | Real Estate Campaign LP | `/real-estate-website-development` | https://optimaxstudio.com/real-estate-website-development | Static | `app/real-estate-website-development/page.tsx` | LIVE | Indexable (sitemap 0.9) | absolute self |
| 21 | Privacy Policy | `/privacy-policy` | https://optimaxstudio.com/privacy-policy | Static | `app/privacy-policy/page.tsx` | LIVE | Indexable | self |
| 22 | Terms of Service | `/terms` | https://optimaxstudio.com/terms | Static | `app/terms/page.tsx` | LIVE | Indexable | self |
| 23 | Payment success | `/payment/success` | https://optimaxstudio.com/payment/success | Static | `app/payment/success/page.tsx` | LIVE (orphan — no inbound links) | Indexable | self |
| 24 | Blog listing | `/blog` | https://optimaxstudio.com/blog | Static shell | `app/blog/page.tsx` | **LIVE CODE, EFFECTIVELY 404** — calls `notFound()` while CMS has no posts | Returns 404 today; indexable only when posts exist | `/blog` |
| 25 | Case studies listing | `/case-studies` | https://optimaxstudio.com/case-studies | Static shell | `app/case-studies/page.tsx` | **EFFECTIVELY 404** — `notFound()` while CMS empty | 404 today | `/case-studies` |
| 26 | Locations listing | `/locations` | https://optimaxstudio.com/locations | Static shell | `app/locations/page.tsx` | **EFFECTIVELY 404** — `notFound()` while CMS empty | 404 today | `/locations` |

## 2.2 Dynamic CMS routes (templates exist; render only when WordPress content is published)

| Route Template | Source File | Status |
|---|---|---|
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | Template live; **zero published posts** → all slugs 404 |
| `/case-studies/[slug]` | `app/case-studies/[slug]/page.tsx` | Template live; zero items → 404 |
| `/locations/[slug]` | `app/locations/[slug]/page.tsx` | Template live; zero items → 404 |
| `/services/[slug]` | `app/services/[slug]/page.tsx` | Generic CMS fallback for services beyond the 5 dedicated pages; reserved slugs excluded |
| `/industries/[slug]` | `app/industries/[slug]/page.tsx` | Renders 7 prerendered pages + CMS overrides |
| `/[slug]` | `app/[slug]/page.tsx` | CMS catch-all for WordPress `page` type; `RESERVED_SLUGS` in `lib/site.ts` prevents shadowing core routes |

## 2.3 API routes (not indexable; `/api/` disallowed in robots)

| Route | Source | Purpose |
|---|---|---|
| `/api/contact` | `app/api/contact/route.ts` | Contact form → Resend email; 5 req/min/IP rate limit |
| `/api/real-estate-enquiry` | `app/api/real-estate-enquiry/route.ts` | Campaign enquiry → email w/ UTM/gclid/fbclid attribution; rate limit + 10-min dedupe + `site_url` honeypot |
| `/api/payment` | `app/api/payment/route.ts` | Razorpay order creation; hard-coded valid amounts tied to the undeployed `.draft` product prices; 10 req/min |
| `/api/revalidate` | `app/api/revalidate/route.ts` | On-demand ISR revalidation from WP mu-plugin; timing-safe secret compare |

## 2.4 Metadata / system routes

| Route | Source | Notes |
|---|---|---|
| `/sitemap.xml` | `app/sitemap.ts` | Dynamic; priority-weighted; `revalidate = 3600`; blog/case-study/location URLs emitted only when WP collections are non-empty |
| `/robots.txt` | `app/robots.ts` | `Allow: /`, `Disallow: /api/`; sitemap reference |
| `/manifest.webmanifest` | `app/manifest.ts` | PWA manifest |
| `/favicon.ico` | `app/favicon.ico` | — |
| `/_not-found` | `app/not-found.tsx` | Custom 404 |
| `/_global-error` | `app/global-error.tsx` | Error boundary |

## 2.5 Redirects (`next.config.ts`)

| From | To | Type |
|---|---|---|
| `www.optimaxstudio.com/*` | `optimaxstudio.com/*` | 301 (host redirect) |
| `/services/seo` | `/services/search-engine-optimization` | 301 |
| `/studio/*` | `/` | 301 |

## 2.6 Unpublished / draft routes (NOT deployed)

`.draft/app/products/*` — a products feature that was abandoned. Draft product data exists for 5 products (`school-management-system`, `hospital-management-system`, `gym-management-system`, `real-estate-crm`, `interior-design-crm`) with full pricing/FAQs in `.draft/lib/data/products.ts`. **These URLs do not exist on production.** The `/api/payment` valid amounts still correspond to these product prices.

---

# SECTION 3 — COMPLETE SERVICE PAGE INVENTORY

All five dedicated service pages share an identical architecture: `Metadata` + `Service` JSON-LD (with `offers`/`OfferCatalog`), `FAQPage` JSON-LD, `BreadcrumbList` JSON-LD, hero with H1, "what we do" feature grid, 4-step process, stats strip, pricing offers, FAQs, Gurgaon/Delhi-NCR trust strip, dual CTA (Cal.com + `/contact`).

## 3.1 Web Design & Development — `/services/web-design-development`

Source: `app/services/web-design-development/page.tsx` (~600+ lines)

- **Meta title:** `Website Development Company in India | Optimax Studio`
- **Meta description:** "Looking for a reliable website development company? Optimax Studio builds custom, SEO-ready websites for businesses across India. Get a free consultation."
- **Canonical:** absolute self-canonical
- **OG image:** `/og/web-design.jpg` (exists)
- **H1:** Website development positioning headline (verbatim text lives in the page component)
- **Offers (JSON-LD + visible pricing):** ₹25,000 / ₹50,000 / ₹80,000 (three project tiers)
- **FAQs:** yes (FAQPage schema)
- **CTAs:** "Book a free consultation" → `https://cal.com/optimax-studio`; secondary → `/contact`
- **Contains (gated, not rendered):** `unverifiedTestimonials`, `unverifiedCaseStudies` arrays — fictional; do not quote.
- **Keywords evident:** website development company in India, web design services, custom website development, SEO-ready websites

## 3.2 Search Engine Optimization — `/services/search-engine-optimization`

Source: `app/services/search-engine-optimization/page.tsx`

- **Meta title:** `Search Engine Optimization Agency in Delhi NCR | Optimax Studio`
- **OG title:** `SEO Agency in Delhi NCR | Optimax Studio`
- **Meta description:** "Result-driven SEO agency in Gurgaon & Delhi NCR. On-page SEO, technical SEO, local SEO, backlink building, and content strategy for startups, local businesses, and ecommerce brands."
- **OG image:** `/og/seo.jpg` (exists)
- **Offers:** ₹5,999 / ₹14,999 / ₹24,999 **per month**
- **Notable:** explicitly disclaims guaranteed rankings; timelines framed as estimates
- **CTAs:** Cal.com + `/contact`
- **Keywords evident:** SEO agency Delhi NCR, SEO services Gurgaon, local SEO, on-page SEO, technical SEO, backlink building

## 3.3 Digital Marketing — `/services/digital-marketing`

Source: `app/services/digital-marketing/page.tsx`

- **Meta title:** `Digital Marketing Agency in Gurgaon, India | Optimax Studio`
- **Meta description:** "Optimax Studio is a results-driven digital marketing agency in Gurgaon offering SEO, paid ads, social media & performance marketing services. Book a free call."
- **OG image:** references `/og/digital-marketing.jpg` — **file is actually `public/og/digital-marketin.jpg` (typo) → OG image broken**
- **Offers:** ₹9,999 / ₹19,999 / ₹34,999
- **CTAs:** Cal.com + `/contact`
- **Keywords evident:** digital marketing agency Gurgaon, paid ads, performance marketing

## 3.4 Social Media Management — `/services/social-media-management`

Source: `app/services/social-media-management/page.tsx`

- **Meta title:** `Social Media Management Service in Gurgaon & India | Optimax Studio`
- **OG title:** `Social Media Management Service in India | Optimax Studio`; Twitter title `Social Media Management Service | Optimax Studio`
- **Meta description:** "End-to-end social media management agency in Gurgaon. Content creation, Reels, community management & influencer outreach. Starting Rs. 8,999/mo."
- **Has `keywords` meta field** (only service page that does)
- **OG image:** `/og/social-media-management.jpg` (exists)
- **Offers:** packages starting ₹8,999 / ₹14,999 / Pro tier
- **Keywords evident:** social media management Gurgaon, SMM agency, content creation, Reels, influencer outreach

## 3.5 CRM & Custom Portals — `/services/crm-custom-portals`

Source: `app/services/crm-custom-portals/page.tsx`

- **Meta title:** `CRM & Custom Portal Development in Gurgaon | Optimax Studio`
- **Meta description:** "Custom CRM and business portal development in Gurgaon. Automate workflows, track leads, and give your team real-time visibility. Built for your exact process."
- **OG image:** references `/og/crm-custom-portals.jpg` — **file is actually `public/og/crm-custom-portal.jpg` (missing 's') → OG image broken**
- **Offers:** ₹49,999 / ₹99,999 / ₹1,99,999
- **Keywords evident:** CRM development Gurgaon, custom portal development, business automation, lead tracking

## 3.6 Services WITHOUT dedicated pages

| Service | Where mentioned | Status |
|---|---|---|
| E-commerce Development | `app/about/page.tsx`, `/industries/retail-ecommerce`, Shopify in stack | **No dedicated page** — content gap |
| Real Estate Website Development | About page; campaign LP `/real-estate-website-development` serves as the de facto service page | Served by campaign LP, not `/services/*` |
| Business Automation | Contact form dropdown option | No dedicated page |
| Productized SaaS (School/Hospital/Gym/Real-estate/Interior CRM) | `.draft/` only | NOT DEPLOYED |

## 3.7 Service data model (local fallback)

`lib/data/services.ts` mirrors the 5 services with: `tagline`, `whatWeDo` (bullet list), `process` (4 Title|Description steps), `stats`, `faqs`. The generic `/services/[slug]` route can render additional WP-driven services; WP `service` CPT fields: `tagline, icon, what_we_do, process, stats, faqs` + SEO fields (`wordpress/mu-plugins/optimax-headless.php`).

---

# SECTION 4 — EXISTING BLOG INVENTORY

**There are effectively ZERO published blog articles.**

- Blog is headless WordPress (`https://blog.optimaxstudio.com`) via WP REST API — `lib/wordpress/client.ts` (`wpFetch`: 10s timeout, 1 retry, 5-min revalidate, cache tag `wordpress`).
- Live API check returned **one** post: slug `test`, title "test", dated 2026-11-18 — a placeholder. `getPosts()` in `lib/wordpress/content.ts` explicitly **filters it out**, so the public blog is empty.
- `app/blog/page.tsx` calls `notFound()` when no posts → `/blog` currently returns **404** and is excluded from sitemap (conditional emission).
- No categories/tags archive routes exist on the frontend; WP archives 301-redirect to `/blog` (mu-plugin `template_redirect`).

| Metric | Value |
|---|---|
| Published blog articles | **0 real** (1 placeholder "test" post, filtered) |
| Blog listing live? | No — returns 404 |
| Blog in nav/footer? | Removed (`components/layout/Header.tsx`, `Footer.tsx`) |
| Blog in sitemap? | Only when posts exist (`app/sitemap.ts`) |

**Implication for the strategist: the blog program starts from zero.** The first 20 articles will be the entire blog. See Section 15 for the required authoring format.

---

# SECTION 5 — PORTFOLIO AND PROJECT INVENTORY

**No general portfolio/work section exists on the site.** There is no `/portfolio` or `/projects` route. The only project showcases are:

## 5.1 Real-estate campaign portfolio (`lib/data/real-estate-portfolio.ts`)

Displayed inside `/real-estate-website-development` via `PortfolioSection` with category tabs. **All 3 items are `demo-project` (concept designs) — no live URLs, no client names.** Each is honestly badged "Concept Design" (`PORTFOLIO_TYPE_BADGE`).

| Project Name | Industry | Project Type | Technologies | Live Website URL | Internal Portfolio URL | Description |
|---|---|---|---|---|---|---|
| Property Listing Portal | Real estate | `demo-project` (concept) | NOT SPECIFIED | NONE (button hidden) | On-LP `#portfolio` only (no detail URL) | "Concept design for a property listing website with map search, filters and enquiry capture." Image: `/industries/real-estate-2.jpg` |
| Broker Website with Lead Dashboard | Real estate | `demo-project` | NOT SPECIFIED | NONE | On-LP only | "Concept design for a broker website that routes property enquiries into a lead dashboard." Image: `/industries/real-estate-1.jpg` |
| Developer Project Showcase | Real estate | `demo-project` | NOT SPECIFIED | NONE | On-LP only | "Concept design for a developer website showcasing projects, amenities and site visit enquiries." Image: `/industries/real-estate-3.jpg` |

Portfolio categories: `property-listing`, `broker`, `builder-developer`. Image convention documented in `public/images/real-estate/portfolio/README.md` (`desktop.webp` ~1200×900 required, `mobile.webp` optional; <300 KB).

## 5.2 Other "project-like" evidence in repo

- Screenshots/gallery images per industry live under `public/industries/` (e.g. `real-estate-1..3.jpg`) — generic imagery, NOT client work.
- `.draft` product data contains fictional product screenshots under `/images/products/*` — do not cite.
- No client names are approved for public display anywhere in the codebase.

**Total real portfolio projects: 0. Total concept designs: 3 (real estate only).**

---

# SECTION 6 — EXISTING CASE STUDY INVENTORY

**Zero published case studies.** `/case-studies` and `/case-studies/[slug]` return 404 while the WP `case_study` collection is empty.

### Case study content model (ready to receive content)

WP CPT `case_study` (rest_base `case-studies`) with meta fields (`wordpress/mu-plugins/optimax-headless.php`):

| Field | Purpose |
|---|---|
| `client_label` | Anonymized label, e.g. "Gurgaon real-estate developer" — **no client names without written approval** |
| `industry`, `city` | Classification |
| `result`, `metric` | Headline result pair (e.g. "3x" + "More qualified leads") |
| `hero_metrics` | One per line: `Value | Label` |
| `approach_steps` | `Title | Description` lines |
| `results` | `Value | Label | Description` lines |
| `testimonial` | `Quote | Name | Role | Company` — with client approval only |

Fictional case studies in `Testimonials.tsx` / web-dev page are explicitly flagged unverified — **do not present them as real**.

---

# SECTION 7 — REAL ESTATE CAMPAIGN PAGE

Source: `app/real-estate-website-development/page.tsx`, `components/real-estate-campaign/*`, `lib/data/real-estate-*.ts`, `docs/real-estate-campaign/`

| Field | Value |
|---|---|
| URL | `/real-estate-website-development` |
| Status | **Fully implemented, live, statically prerendered, sitemap priority 0.9** |
| Chrome | Own `CampaignHeader`/`CampaignFooter` (route listed in `CAMPAIGN_PATHS`, global header/footer suppressed) |
| Meta title (exact, `title.absolute`) | `Real Estate Website Development Company in India \| Starting ₹9,999 \| Optimax Studio` |
| Meta description | "Get a professional real estate website for brokers, channel partners, builders and developers. Packages starting at ₹9,999. Explore our portfolio and get a free consultation." |
| Canonical | `https://optimaxstudio.com/real-estate-website-development` |
| Keywords meta | primary `Real Estate Website Development` + 9 secondaries (see page file) |
| OG | `website`, `en_IN`, image `/industries/real-estate-2.jpg`; Twitter `summary_large_image` |
| JSON-LD | `Service` + `OfferCatalog` (4 packages, INR `PriceSpecification`), `FAQPage`, `BreadcrumbList` |
| H1 | "Premium Real Estate Websites *Built for Your Business Growth.*" |
| Hero eyebrow | "Website Development for Real Estate Professionals" |
| Hero description | "Professional, mobile-responsive and enquiry-focused websites for Real Estate Brokers, Channel Partners, Builders and Developers." |
| Hero benefits | Premium Real Estate Website Design; Property Listings & Project Pages; WhatsApp & Lead Enquiry Integration; 1-Year Domain & Hosting Included; Mobile Responsive & SEO-Friendly |
| Trust strip | Real Estate Focused · Premium Website Design · Transparent Pricing · Mobile-First Development · Dedicated Technical Support |
| Target segments | Real Estate Brokers & Agents; Channel Partners & Consultants; Builders & Developers; Real Estate Enterprises (`SEGMENTS`) |
| Why-choose items | 9 (listings-first build, premium presentation, fixed packages, defined milestones, mobile-first, WhatsApp/call/form enquiries built-in, upgradeable, support window) |
| Process | 4 steps — choose package → share assets (logo, property details, images, brochures, RERA info) → build + revisions → approve & launch |

### Pricing packages (`lib/data/real-estate-pricing.ts`)

| Package | Price | Note |
|---|---|---|
| Starter | ₹9,999 | Entry package |
| Professional | ₹19,999 | — |
| Premium | ₹34,999 | — |
| Enterprise | ₹59,999 onwards | — |
| (Form option) | "Not Sure — Need Consultation" | `CONSULTATION_OPTION` |

Feature comparison: **17 rows × 4 packages** (pages, listings, design type, responsive, domain/hosting 1yr, SSL, property management, search filters, admin dashboard, lead management, marketing integrations, SEO, backups, security, revisions, support, delivery timeline).

### FAQs — 14 (`lib/data/real-estate-faqs.ts`)

Cost, domain/hosting inclusion, self-managing listings, timeline, mobile, WhatsApp enquiries, CRM integration, maintenance, Google ranking, content/images, ownership, payment process, adding properties later, redesign of existing site.

### Conversion mechanisms

- **Enquiry modal + section form** (`EnquiryForm.tsx`): fields `name`, `phone` (10-digit validated), `businessName`, `businessType`, `package` (pre-selectable), `email`, `city`, `existingWebsite`, `requirements`, honeypot `site_url` → POST `/api/real-estate-enquiry` → Resend email incl. attribution
- **Mobile sticky bar** (`MobileStickyCTA`): Call / WhatsApp / Get Quote
- **WhatsApp links:** `wa.me/918957079052` with per-package pre-filled message ("Hi Optimax Studio, I am interested in your {name} real estate website package priced at {price}…")
- **tel: links**, Cal.com not used here (modal instead)
- **Attribution:** `lib/attribution.ts` captures `utm_*`, `gclid`, `fbclid` → `sessionStorage` → included in enquiry POST + email; `campaign_page_view` pushed to `dataLayer`
- Anchor nav: `#portfolio` `#features` `#pricing` `#faqs` `#enquiry` (with `scroll-mt-24`)

### Internal links on LP

`/` (logo + "Visit Main Website" in footer), `#portfolio`, `#features`, `#pricing`, `#faqs`, `#enquiry`, `mailto:`, `tel:`, `wa.me`. Deliberately few exits (campaign isolation). **Blog articles should link IN TO this page** — it is the designated conversion destination for real-estate content.

---

# SECTION 8 — COMPLETE ON-PAGE SEO DATA

## 8.1 Page-wise metadata table

| URL | Meta Title | Title Len | Meta Description | Desc Len | H1 | Canonical | Robots | OG Title / Image |
|---|---|---|---|---|---|---|---|---|
| `/` | Optimax Studio \| Website Development & Custom Software Solutions (absolute) | ~74 | "Professional website development, custom web applications and digital solutions. Building technology since 2019, with experience delivering 250+ websites and 8+ large-scale applications." | ~174 | yes | `/` | index | site default |
| `/about` | About Us — Website Development & Digital Solutions (\| Optimax Studio via template) | ~55 | present | ~150 | yes | self | index | default |
| `/services` | Digital Services — Web Design, SEO & CRM (\| Optimax Studio) | ~55 | present | ~150 | "Everything Your Business Needs" | self | index | default |
| `/services/web-design-development` | Website Development Company in India \| Optimax Studio | ~59 | "Looking for a reliable website development company? Optimax Studio builds custom, SEO-ready websites for businesses across India. Get a free consultation." | ~158 | yes | absolute | index | `/og/web-design.jpg` ✓ |
| `/services/digital-marketing` | Digital Marketing Agency in Gurgaon, India \| Optimax Studio | ~62 | "Optimax Studio is a results-driven digital marketing agency in Gurgaon offering SEO, paid ads, social media & performance marketing services. Book a free call." | ~162 | yes | absolute | index | `/og/digital-marketing.jpg` ✗ broken (file `digital-marketin.jpg`) |
| `/services/social-media-management` | Social Media Management Service in Gurgaon & India \| Optimax Studio | ~73 | "End-to-end social media management agency in Gurgaon. Content creation, Reels, community management & influencer outreach. Starting Rs. 8,999/mo." | ~150 | yes | absolute | index | `/og/social-media-management.jpg` ✓ |
| `/services/crm-custom-portals` | CRM & Custom Portal Development in Gurgaon \| Optimax Studio | ~65 | "Custom CRM and business portal development in Gurgaon. Automate workflows, track leads, and give your team real-time visibility. Built for your exact process." | ~152 | yes | absolute | index | `/og/crm-custom-portals.jpg` ✗ broken (file `crm-custom-portal.jpg`) |
| `/services/search-engine-optimization` | Search Engine Optimization Agency in Delhi NCR \| Optimax Studio | ~66 | "Result-driven SEO agency in Gurgaon & Delhi NCR. On-page SEO, technical SEO, local SEO, backlink building, and content strategy for startups, local businesses, and ecommerce brands." | ~173 | yes | absolute | index | `/og/seo.jpg` ✓ |
| `/industries` | Industries We Serve — Real Estate, Education, Healthcare & More (\| Optimax Studio) | ~77 | present | ~150 | "Solutions Tailored to Your Industry" | self | index | default |
| `/industries/{7 slugs}` | per-industry titles from `lib/data/industries.ts` | varies | per-industry | varies | yes | self | index | industry image |
| `/contact` | Contact Us (\| Optimax Studio) | ~26 | "Get in touch with Optimax Studio. Book a free strategy call, send a message, or chat on WhatsApp." | ~99 | "Let's Discuss Your Next Project" | `/contact` | index | default |
| `/pricing` | Pricing (\| Optimax Studio) | ~24 | "Simple, transparent pricing for web design, development, digital marketing, and CRM solutions. No hidden fees." | ~105 | "Simple, Transparent Pricing" | `/pricing` | index | default |
| `/careers` | Careers (\| Optimax Studio) | ~24 | present | ~110 | "Join the Team" | self | index | default |
| `/real-estate-website-development` | Real Estate Website Development Company in India \| Starting ₹9,999 \| Optimax Studio (absolute) | ~100 | "Get a professional real estate website for brokers, channel partners, builders and developers. Packages starting at ₹9,999. Explore our portfolio and get a free consultation." | ~168 | yes (single) | absolute | index | `/industries/real-estate-2.jpg` |
| `/privacy-policy` | Privacy Policy (\| Optimax Studio) | ~30 | "Privacy Policy for Optimax Studio — how we collect, use, and protect your data." | ~80 | yes | self | index | default |
| `/terms` | Terms of Service (\| Optimax Studio) | ~30 | present | ~80 | yes | self | index | default |
| `/payment/success` | minimal | — | minimal | — | — | — | index (should arguably be noindex) | default |
| `/blog` | Blog (\| Optimax Studio) | ~20 | "Insights on digital marketing, web design, CRM, and growth strategies from the Optimax team." | ~95 | "Insights for Digital Growth" | `/blog` | currently 404 | default |
| `/case-studies` | Case Studies (\| Optimax Studio) | ~28 | present | ~95 | "Case Studies That Speak for Themselves" | self | currently 404 | default |
| `/locations` | Locations — Gurgaon, Gorakhpur & Uttar Pradesh (\| Optimax Studio) | ~64 | present | ~110 | "Where We Work" | self | currently 404 | default |

Title template in `app/layout.tsx`: `%s | Optimax Studio` (default `Optimax Studio`).

## 8.2 Identified on-page issues

| Issue | Detail | Source |
|---|---|---|
| **Broken OG images (2)** | `/og/digital-marketing.jpg` referenced but file is `public/og/digital-marketin.jpg`; `/og/crm-custom-portals.jpg` referenced but file is `public/og/crm-custom-portal.jpg` | `public/og/` vs page `openGraph.images` |
| Long meta title | Campaign LP title ~100 chars (intentional, keyword+price driven) | `app/real-estate-website-development/page.tsx` |
| Long meta description | Homepage ~174 chars, SEO page ~173 chars — may truncate in SERP | `app/page.tsx`, SEO page |
| Conditional-404 pages | `/blog`, `/case-studies`, `/locations` return 404 (deliberate); meta descriptions reference content that isn't live | respective `page.tsx` |
| Orphan page | `/payment/success` — no inbound links; indexable | build manifest |
| Missing GSC/Bing verification | no verification meta/file found in repo | — |
| No RSS feed | none implemented | — |
| Thin content risk | `/payment/success`, `/careers` (no open roles listed) | — |
| Alt attributes | All `<Image>` usages carry `alt` (spot-checked); decorative blobs are CSS-only | components |

No duplicate meta titles found. Heading hierarchy is single-H1 per page via `PageHero`/hero components.

---

# SECTION 9 — INTERNAL LINKING INVENTORY

## 9.1 Global navigation (`components/layout/Header.tsx`)

Desktop + mobile nav: **Home `/`, Services `/services` (+ dropdown → 5 service pages), Industries `/industries` (+ dropdown → industry pages), Pricing `/pricing`, Contact `/contact` + CTA button (Book/Contact).** Blog and Case Studies links were intentionally removed while collections are empty.

## 9.2 Footer (`components/layout/Footer.tsx`)

Columns: Services (5 links), Industries (links), Company (About, Careers, Pricing, Contact), Contact info + socials, Legal (`/privacy-policy`, `/terms`). Dark-green `#1e5040` footer; dynamic year.

## 9.3 Contextual / cross-links

- Homepage sections → services, industries, `/industries/real-estate` → campaign LP (`RealEstatePromo` section), `/contact`
- Industry pages (`[slug]`) → relevant services + `/contact`; real-estate industry → campaign LP
- Service pages → `/contact`, Cal.com, pricing offers
- Blog post template (when live) → related posts (same category), breadcrumb Home/Blog, sidebar CTA
- Campaign LP → `#section` anchors + `/` only (isolated)

## 9.4 Link-health observations

- **Potential orphans:** `/payment/success` (no inbound links); `/blog`, `/case-studies`, `/locations` (removed from nav, 404)
- **Broken links:** none found in internal `href`s; broken **OG image URLs** noted above are asset issues, not page links
- **Anchor text style:** descriptive service names, "Get a Free Consultation", "Book Free Call", "Let's Talk"

## 9.5 Verified internal URLs safe to cite in future blog articles

```
/                                    /services
/about                               /services/web-design-development
/contact                             /services/digital-marketing
/pricing                             /services/social-media-management
/careers                             /services/crm-custom-portals
/privacy-policy                      /services/search-engine-optimization
/terms                               /industries
/real-estate-website-development     /industries/real-estate
                                     /industries/schools-education
                                     /industries/healthcare
                                     /industries/fitness-gym
                                     /industries/interior-design
                                     /industries/retail-ecommerce
                                     /industries/corporate
```

**Do NOT link to** `/blog`, `/case-studies`, `/locations`, `/payment/success`, or any `/products/*` until those systems are populated/live.

## 9.6 Pillar-page candidates for the 20-article program

- `/services/search-engine-optimization` — SEO pillar
- `/services/web-design-development` — web dev pillar
- `/real-estate-website-development` — real-estate conversion pillar
- `/industries/real-estate` + other industry pages — vertical pillars

---

# SECTION 10 — KEYWORD & CONTENT INVENTORY

| URL | Apparent Primary Keyword | Secondary Keywords | Intent | Existing Topic | Overlap Risk |
|---|---|---|---|---|---|
| `/` | website development company | custom software solutions, digital solutions India | Commercial/Navigational | Agency overview | Overlaps web-dev service page |
| `/services/web-design-development` | website development company in India | web design services, custom websites, SEO-ready | Transactional | Web design/dev service | Shared with homepage + `/industries/*` pages |
| `/services/search-engine-optimization` | SEO agency Delhi NCR | SEO services, local SEO, on-page/technical SEO, backlinks | Transactional | SEO service | Distinct |
| `/services/digital-marketing` | digital marketing agency Gurgaon | paid ads, performance marketing, SEO | Transactional | Digital marketing | Partial overlap with SEO + SMM pages |
| `/services/social-media-management` | social media management Gurgaon | SMM agency, Reels, influencer outreach | Transactional | SMM service | Overlaps digital-marketing page |
| `/services/crm-custom-portals` | CRM development Gurgaon | custom portals, business automation, lead tracking | Transactional | CRM/portals | Distinct |
| `/industries/real-estate` | real estate website (solutions) | property websites, real estate CRM, project pages | Commercial investigation | Industry solution | **High overlap with campaign LP** — LP targets "real estate website development company India", industry page targets industry solutions; mitigate via distinct intent + cross-linking |
| `/industries/schools-education` | school website / education portal | school management system, admissions | Commercial investigation | Industry solution | `.draft` school-management product (unpublished) |
| `/industries/healthcare` | healthcare website | clinic/hospital website, appointments | Commercial investigation | Industry solution | `.draft` hospital product |
| `/industries/fitness-gym` | gym website / fitness website | gym management system | Commercial investigation | Industry solution | `.draft` gym product |
| `/industries/interior-design` | interior design website | portfolio website, branding | Commercial investigation | Industry solution | `.draft` interior CRM |
| `/industries/retail-ecommerce` | e-commerce website development | online store, Shopify, conversion | Commercial investigation | Industry solution | No dedicated e-commerce service page → gap |
| `/industries/corporate` | corporate website | business website | Commercial investigation | Industry solution | Generic |
| `/real-estate-website-development` | real estate website development company India | broker/channel-partner/builder websites, ₹9,999 package | **Transactional** | Campaign LP | See `/industries/real-estate` note |
| `/pricing` | website pricing India | web development cost, transparent pricing | Transactional | Pricing table | Thin-meta (short title/desc) |
| `/contact` | contact / free consultation | — | Navigational/Transactional | Contact | — |
| `/careers` | careers | jobs | Navigational | Hiring | Thin |

Preliminary cannibalization flags (NOT confirmed performance data): homepage vs web-dev service page; digital-marketing vs SMM; campaign LP vs `/industries/real-estate`.

---

# SECTION 11 — CONTENT GAP PRELIMINARY ANALYSIS

Strictly from existing content:

**By service:**
- **Web Design & Development** — no supporting articles (cost guides, process explainers, tech comparisons, "how to choose an agency", redesign checklists)
- **SEO** — no articles (local SEO Gurgaon, technical SEO basics, timelines, pricing explainers, ranking-factor education). Page explicitly promises "no guaranteed rankings" → articles must not contradict.
- **Digital Marketing / SMM** — no articles (ad budgets, platform comparisons, Meta vs Google, content calendars)
- **CRM & Custom Portals** — no articles (build vs buy, CRM features, automation ROI, portal use-cases)
- **E-commerce** — service mentioned but **no dedicated page and no content**; Shopify is in the stack

**By industry:**
- Real estate: rich LP exists; missing supporting articles (broker website features, RERA-aware content, site-visit funnels, CRM comparisons, portal vs own-site, cost guides) — these can funnel to the LP
- Schools/healthcare/fitness/interior/retail/corporate: industry pages exist but **zero supporting articles**; `.draft` products reveal planned vertical SaaS topics (admissions, fee management, OPD scheduling, member retention, mood boards) usable as article seeds only if owner approves product direction

**Buyer-education gaps:** pricing/cost articles, build-vs-buy, agency-vs-freelancer comparisons, website redesign timing, domain/hosting basics, WhatsApp-for-business, lead-capture best practices.

**Missing proof content:** case studies (0), testimonials (unverified), client names (none approved), portfolio (3 concepts only). Articles cannot cite client results.

**Missing local content:** no location pages live; PRD targets Gurgaon + Gorakhpur + 4 UP cities. Do NOT write city pages as blogs — locations are a structured WP content type.

---

# SECTION 12 — TECHNICAL SEO CONFIGURATION

| Area | Implementation | Source |
|---|---|---|
| Framework | Next.js **16.2.6** App Router (`--webpack` build), React 19.2.4, TypeScript, Tailwind CSS 4 | `package.json` |
| Rendering | **Static prerender** for all fixed routes (build manifest `○`); **SSR + ISR** for CMS routes (5-min revalidate, tag `wordpress`); on-demand revalidation via `/api/revalidate` | `.next/prerender-manifest.json`, `lib/wordpress/client.ts` |
| Routing | App Router; CMS catch-all `/[slug]` with `RESERVED_SLUGS` guard | `app/[slug]/page.tsx`, `lib/site.ts` |
| URL structure | Lowercase, hyphenated, clean (no extensions); no trailing-slash enforcement observed (Next default = redirects to non-trailing) | — |
| Sitemap | Dynamic `app/sitemap.ts`, priority-weighted (campaign LP 0.9), `revalidate = 3600`, conditional CMS sections | `app/sitemap.ts` |
| Robots | `Allow: /`, `Disallow: /api/`, sitemap URL | `app/robots.ts` |
| Canonical | `alternates.canonical` per page (absolute on service/campaign pages) | page files |
| Meta robots | none set → defaults index/follow; `/api/` disallowed only | `app/robots.ts` |
| Redirects | 301s: www→non-www; `/services/seo`→`/services/search-engine-optimization`; `/studio/*`→`/` | `next.config.ts` |
| 404 | Custom `app/not-found.tsx`; deliberate `notFound()` on empty collections | — |
| HTTPS | Assumed at host (Hostinger); HSTS not configured in `next.config.ts` headers | NOT VERIFIED live |
| WWW | canonical non-www via host 301 | `next.config.ts` |
| Security headers | CSP (allows googletagmanager.com, cal.com, checkout.razorpay.com, connect.facebook.net), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` | `next.config.ts` |
| Structured data | see Section 13 | — |
| OG/Twitter | per-page `openGraph` + `twitter` (`summary_large_image` on campaign) | page files |
| Images | `next/image`; local `/public` assets (JPG/PNG/WebP); remote patterns allow WP domain + unsplash; lazy loading default | `next.config.ts`, components |
| Fonts | `next/font` — Playfair Display + DM Sans (self-hosted, no render-blocking CDN) | `app/layout.tsx` |
| Caching | `.htaccess` sets immutable static caching, MIME types, `Options -Indexes`; ISR 5-min; Hostinger/cPanel **Passenger** Node.js via custom `server.js` | `.htaccess`, `server.js` |
| Mobile | Fully responsive (Tailwind breakpoints); campaign has mobile sticky CTA | components |
| Pagination | NOT IMPLEMENTED (blog empty; grid likely paginates/filters client-side when populated) | `app/blog/BlogGrid.tsx` |
| Blog categories | WP categories only; rendered as card badges; **no `/blog/category/*` routes** | `lib/wordpress/content.ts` |
| RSS | **none** | — |
| Lighthouse/CWV | NOT VERIFIED — requires live testing; no reports in repo | — |
| IndexNow/hreflang | none (single-language en_IN) | — |

---

# SECTION 13 — STRUCTURED DATA INVENTORY

| Schema Type | Page(s) | Source | Notes |
|---|---|---|---|
| `Organization` | `/` | `app/page.tsx` | name, @id `#organization`, url, logo, ContactPoint (+91-89570-79052, sales, IN, en/hi), `sameAs` (4 socials), description w/ approved stats |
| `LocalBusiness`/`ProfessionalService` | global (layout) | `components/seo/LocalBusinessSchema.tsx` | `areaServed` trimmed to Gurugram + India (implementation report) |
| `WebSite` | root | `app/layout.tsx` | standard |
| `Service` + `OfferCatalog` | 5 service pages; campaign LP | each `page.tsx` | includes INR `PriceSpecification` offers |
| `FAQPage` | 5 service pages, campaign LP, industry pages | page files / `lib/data/*` | generated from same FAQ arrays as accordions |
| `BreadcrumbList` | service pages, campaign, industry, blog/case-study templates | page files | — |
| `BlogPosting`/`Article` | `/blog/[slug]` template | `app/blog/[slug]/page.tsx` | emitted per post; needs posts to matter |
| `ItemList` | `/industries` | `app/industries/page.tsx` | industry collection |
| `ImageObject` | inside featured images | templates | via `optimax.featured_image` |
| `Person` | blog author block | `app/blog/[slug]/page.tsx` | author name/role/bio from WP meta |

No review/rating schema anywhere (deliberate — anti-fake-review policy). Inconsistencies: none structural; the 2 broken OG image URLs are the main asset-level issue.

---

# SECTION 14 — BLOG TECHNICAL ARCHITECTURE  ⭐ (authoring format for the 20 articles)

## 14.1 Where blog content lives

**Headless WordPress** at `https://blog.optimaxstudio.com` — standard `post` post type. The Next.js frontend fetches via WP REST API (`/wp/v2/posts`). **There is no Markdown/MDX/JSON file-based blog** — articles must be published in WordPress.

| Concern | Implementation | Source |
|---|---|---|
| Storage | WordPress `post` (Gutenberg HTML in `content.rendered`) | `wordpress/mu-plugins/optimax-headless.php` |
| Markdown/MDX | **Not supported** — write HTML (Gutenberg blocks render to HTML) | — |
| Frontend fetch | `wpFetch` — 10s timeout, 1 retry, `next: { revalidate: 300, tags: ['wordpress'] }` | `lib/wordpress/client.ts` |
| Post mapping | `getPosts()`/`getPost(slug)` map REST → `Post` type; placeholder slug `test` filtered | `lib/wordpress/content.ts` |
| Templates | `app/blog/page.tsx` (listing), `app/blog/BlogGrid.tsx` (client grid), `app/blog/[slug]/page.tsx` (article) | — |
| Dynamic routing | `/blog/[slug]` | — |
| Categories | WP post categories via `optimax.categories` REST field; shown as card badge; **no category archive routes** | mu-plugin |
| Tags | not exposed to frontend | — |
| Images | WP featured image → `optimax.featured_image` `{url, width, height, alt}`; remote WP domain whitelisted in `next/image` | mu-plugin, `next.config.ts` |
| Metadata | `seo_title` (suffix "| Optimax Studio" auto-added), `seo_description` (fallback = excerpt), `og_image` (fallback = featured image) | mu-plugin meta fields |
| Structured data | `BlogPosting` + `BreadcrumbList` JSON-LD per article | `app/blog/[slug]/page.tsx` |
| Reading time | `readingTimeMinutes()` = words/200, min 1; overridable via `read_time` meta; card default shows `estimatedReadTime || 5` | `lib/wordpress/html.ts`, `BlogGrid.tsx` |
| Table of contents | `withHeadingIds()` auto-adds `id` to **`<h2>` only** and returns headings list → used for TOC | `lib/wordpress/html.ts` |
| Related articles | yes — posts sharing a category rendered under the article | `app/blog/[slug]/page.tsx` |
| Author | WP `display_name` via `optimax.author`; optional `author_role`, `author_bio` meta render an author card | mu-plugin |
| Dates | `publishedAt` from post date; WP `modified` used for updated date | `lib/wordpress/content.ts` |
| Revalidation | WP publish/update/unpublish → mu-plugin POSTs `/api/revalidate` (secret header) → `revalidateTag('wordpress')` + `revalidatePath` + sitemap | mu-plugin, `app/api/revalidate/route.ts` |

## 14.2 Actual existing post data format (what a strategist must produce)

A blog post = one published WP post with:

```
Title                    → H1 + default title/desc fallback
Slug                     → /blog/{slug}
Content (Gutenberg HTML) → rendered in .prose; ONLY <h2> get TOC ids — use h2 for sections
Excerpt                  → meta description fallback (write seo_description anyway)
Featured image + ALT     → hero + OG fallback
Categories               → badge + related-posts grouping (pick ONE primary)
Meta keys (Optimax fields meta box):
  seo_title       — SERP title ("| Optimax Studio" appended automatically)
  seo_description — 140–160 chars
  og_image        — social image URL (blank = featured image)
  read_time       — minutes (blank = auto-calc words/200)
  author_role     — e.g. "Content Strategist"
  author_bio      — short bio paragraph
```

Card fields consumed by `BlogGrid`: `title`, `slug`, `excerpt`, `publishedAt`, `estimatedReadTime`, `categories[0]` (badge), `author` (initial badge), `featured_image`.

**Do not assume fields not listed above exist** (e.g., no tags UI, no category pages, no series/difficulty fields).

---

# SECTION 15 — DESIGN SYSTEM & BRAND GUIDELINES

Source: `app/globals.css` (Tailwind 4 `@theme`), `app/layout.tsx`, campaign components.

## Colors (HEX)

| Token | Value | Use |
|---|---|---|
| `--background` / `bg-background` | `#F5F2EC` | page background (warm cream) |
| `--surface` | `#FFFFFF` | cards |
| `--surface-alt` | `#E8F0E4` | alt sections |
| `--text` | `#1A2E1E` | primary text (deep green-black) |
| `--text-secondary` | `#3D5444` | body secondary |
| `--muted` | `#7A9282` | muted text |
| `--accent` | `#2D6A4F` | primary green (buttons, links) |
| `--accent-hover` | `#235A41` | hover |
| `--accent-light` | `#D8E8D4` | light accent bg |
| `--highlight` | `#E8A838` | amber highlight |
| `--border` | `#E2EDE0` | borders |
| Dark greens (heroes/banners/footer) | `#1a4a3a`, `#235142`, `#1a3c2e`, `#1e5040` | hero gradients, breadcrumb bar, footer |
| Campaign gold | `#c9a84c`, `#e8c96a` | campaign footer accents |

## Typography

| Role | Font | Source |
|---|---|---|
| Display/headings | **Playfair Display** (`--font-display`), weights 400–900, normal+italic; `<em>` inside headings = italic accent | `app/layout.tsx`, `globals.css` |
| Body | **DM Sans** (`--font-sans`) | same |

- `.prose` (blog): Playfair `h2`/`h3`, accent-colored links & blockquote borders — articles must use `h2` for sections
- `.inner-page`: h2 `#1a1a1a`, p `#3a3a3a`
- Body text sizes: base `text-base`, lead `text-lg`; hero H1 `clamp(2.2rem,4.5vw,3.6rem)` campaign / similar scale sitewide

## Components & motion

- Buttons: rounded-full pills; primary `bg-accent` → `hover:bg-accent-hover` + lift (`-translate-y-0.5`) + shadow; secondary = bordered white/translucent
- Cards: `rounded-2xl`, `border-border`, `shadow-card`, `hover:shadow-card-hover`
- Container: `max-w-7xl` w/ `px-4 sm:px-6 lg:px-8`
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024)
- Animations: `animate-mesh`, `animate-float`, `blob-float`, `marquee`; `prefers-reduced-motion` respected; framer-motion + GSAP used
- **No dark mode** — single light theme
- Blog layout: cream bg, white cards, featured hero card, category badge top-left, author initial chip, read-time line

**Strategist note:** future article visuals/CTA blocks must reuse accent `#2D6A4F`, cream `#F5F2EC`, Playfair headings, pill CTAs.

---

# SECTION 16 — CONVERSION & LEAD GENERATION INVENTORY

| Mechanism | Destination | Source | Tracking |
|---|---|---|---|
| Contact form | POST `/api/contact` → Resend | `app/contact/page.tsx`, `app/api/contact/route.ts` | rate-limited 5/min; fields incl. service dropdown (incl. real-estate, e-commerce, business automation) |
| Book Free Call / Free Consultation | `https://cal.com/optimax-studio` | service pages, CTAs | external |
| Primary CTA buttons | `/contact` | `BottomCTA`, `CTABanner` ("Let's Talk") | — |
| WhatsApp | `wa.me/918957079052?text=…` | `whatsappLink()` everywhere | `whatsapp_click` event (campaign) |
| Phone | `tel:+918957079052` | header, campaign, footer | `phone_click` (campaign) |
| Campaign enquiry form/modal | POST `/api/real-estate-enquiry` → Resend (+ attribution) | `EnquiryForm.tsx` | full funnel events + Google Ads `conversion` via `trackLeadConversion` |
| Mobile sticky CTA | Call / WhatsApp / Get Quote | `MobileStickyCTA.tsx` | tracked |
| Pricing CTAs | `/contact` or package-preselected enquiry modal | `app/pricing/page.tsx`, campaign | `package_selected` (campaign) |
| Payments | Razorpay `/api/payment` → `/payment/success` | `app/api/payment/route.ts`, `components/ui/RazorpayButton.tsx` | component exists; wiring NOT VERIFIED as live flow |

**Verified CTA destinations for articles:** `/contact`, `/services/{5 slugs}`, `/real-estate-website-development`, `/pricing`, Cal.com link, `wa.me` link (use sparingly in editorial content), `tel:` (mobile).

**Form success behavior:** contact → inline success state; campaign enquiry → success state + `lead_form_submit_success` + ads conversion event; no fake success when `RESEND_API_KEY` missing (503 surfaced).

---

# SECTION 17 — ANALYTICS & SEARCH ENGINE INTEGRATIONS

| Tool | Status | Evidence |
|---|---|---|
| Google Tag Manager | **Configured — campaign page only** | `NEXT_PUBLIC_GTM_ID` in `.env.local` (key present, value not read); loaded by `components/seo/CampaignAnalytics.tsx`, mounted only in `components/real-estate-campaign/CampaignPage.tsx` |
| Google Analytics 4 | **Configured — campaign page only** | `NEXT_PUBLIC_GA_ID` env key; same gating |
| Google Ads + lead conversion | Configured — campaign page only | `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` env keys; `trackLeadConversion()` fires `conversion` after backend-confirmed submit |
| Meta Pixel | Configured — campaign page only | `NEXT_PUBLIC_META_PIXEL_ID` env key; CSP allows `connect.facebook.net` |
| **Rest of site (non-campaign)** | **NO analytics loaded** — GTM/GA/Pixel mount only inside the campaign route | `CampaignPage.tsx` line ~25 is the sole mount point |
| Google Search Console | NOT FOUND in code (PRD says account exists — NOT VERIFIED) | — |
| Bing Webmaster Tools | NOT FOUND | — |
| Event tracking | `trackEvent()`: `campaign_page_view`, `portfolio_view`, `portfolio_filter`, `portfolio_live_website_click`, `portfolio_preview`, `pricing_view`, `package_selected`, `enquiry_modal_open`, `lead_form_start`, `lead_form_submit_success`, `whatsapp_click`, `phone_click`, `faq_expand` → `dataLayer`/`gtag`/`fbq` | `lib/analytics.ts` |
| Attribution | `utm_*`, `gclid`, `fbclid` → sessionStorage → enquiry payload + email | `lib/attribution.ts` |
| Form/WA tracking | `lead_form_*`, `whatsapp_click`, `phone_click` (campaign scope only) | `lib/analytics.ts` |

**No Search Console / GA performance data exists in the repository** — all keyword/rank metrics must come from external research.

---

# SECTION 18 — EXISTING SEO / AUDIT REPORTS IN REPO

| Document | Path | Key reusable findings |
|---|---|---|
| Implementation report (content cleanup audit) | `docs/website-improvement/IMPLEMENTATION-REPORT.md` | Approved-facts policy; removed fabricated stats/testimonials/clients; `/blog`, `/case-studies`, `/locations` intentionally 404 when empty; dead components flagged (`LogoStrip` fictional clients, `PricingCards` conflicting prices); `tsc`/`lint`/build all clean; 36 routes built |
| Campaign implementation + SEO doc | `docs/real-estate-campaign/` 01–09, esp. `07-SEO-CONFIGURATION.md` | LP metadata/schema/indexing decisions; deliberate own-chrome design; UTM passthrough; no review schema policy |
| Campaign testing report | `docs/real-estate-campaign/08-TESTING-REPORT.md` | Verified: LP 200, JSON-LD emitted, sitemap includes route, modal/filters/sticky-CTA work, enquiry API validation/rate-limit/dedupe/honeypot all behave; known limit: email + ads untested locally |
| PRD | `Optimax_Studio_Website_PRD_v1.0.md` | Strategy: preserve design & URLs; headless WP; 6-city plan (Gurgaon, Gorakhpur, Lucknow, Basti, Deoria, Kushinagar); no fake offices/reviews/rankings; "blog cluster program" is a P1 item — this extraction supports it |
| Image audit | `images.md`, `image-requirements.md` | Full image inventory + alt-text suggestions + AI-generation prompts per image |
| Setup guide | `docs/setup-guide.html` | Deployment/setup reference |

No prior report named `OPTIMAX-CURRENT-WEBSITE-AUDIT.md` exists.

---

# SECTION 19 — FINAL CONTENT STRATEGIST HANDOVER

## 19.1 Verified business facts (safe to use)

- Optimax Studio — website development, custom web applications & digital solutions agency; **in technology since 2019**; **250+ websites** delivered (team experience); **8+ large-scale applications**; real-estate-technology expertise.
- HQ: 104, GLS Crown Avenue, Wazirpur Road, Gurugram, Haryana 122505, India.
- Phone `+91 89570 79052` · WhatsApp `918957079052` · `hello@optimaxstudio.com` · Cal.com `https://cal.com/optimax-studio`.
- Socials: X `@optimaxstudio`, LinkedIn `/company/optimaxstudio`, Instagram `@optimaxstudioin`, Facebook `OptimaxStudio.IN`.
- Languages English + Hindi. Market: Gurgaon/Delhi NCR primary, India-wide remote.

## 19.2 Implemented URL list

See Section 2.1/2.2 — **25 public routes/templates**; live indexable pages today: `/`, `/about`, `/services` + 5 service pages, `/industries` + 7 industry pages, `/contact`, `/pricing`, `/careers`, `/real-estate-website-development`, `/privacy-policy`, `/terms`, `/payment/success`. `/blog`, `/case-studies`, `/locations` exist but 404 until WP content is published.

## 19.3 Complete service list

Dedicated pages: Web Design & Development; SEO; Digital Marketing; Social Media Management; CRM & Custom Portals. Mentioned without pages: E-commerce Development, Real Estate Website Development (campaign LP), Business Automation. Draft/unpublished products: school/hospital/gym/real-estate/interior management systems.

## 19.4 Real-estate campaign details

`/real-estate-website-development` — live LP, packages ₹9,999 / ₹19,999 / ₹34,999 / ₹59,999+, 4 segments (brokers, channel partners, builders, enterprises), 14 FAQs, enquiry modal + WhatsApp + call, full ad attribution. **Primary conversion target for real-estate articles.**

## 19.5 Existing blog topics

**NONE.** Zero published articles — the 20-article program starts the blog from scratch.

## 19.6 Existing portfolio categories

Real-estate only: `property-listing`, `broker`, `builder-developer` — all 3 are labeled concept designs. **No real client projects are published.** Articles must never cite named clients, results, or case studies.

## 19.7 Recommended internal-link destinations

Highest-value: `/services/search-engine-optimization`, `/services/web-design-development`, `/real-estate-website-development`, `/services/digital-marketing`, `/services/social-media-management`, `/services/crm-custom-portals`, industry pages matching article topic, `/pricing`, `/contact`. See §9.5 whitelist; **never link `/blog`, `/case-studies`, `/locations`, `/products/*`, `/payment/success`.**

## 19.8 Verified CTA destinations

`/contact` (form), `https://cal.com/optimax-studio` (booking), `wa.me/918957079052` + `tel:+918957079052`, campaign enquiry modal anchors (`#enquiry`, `#pricing`), `/pricing`.

## 19.9 Blog file format (authoring spec)

Articles go into **WordPress (blog.optimaxstudio.com) as posts** — Gutenberg HTML, not files. Required: title, slug, H2-sectioned content (only `h2` generates TOC anchors), excerpt, featured image + alt, ONE primary category, and meta keys `seo_title`, `seo_description`, `og_image`, `read_time`, `author_role`, `author_bio`. See §14.2. Publishing in WP auto-revalidates the frontend via `/api/revalidate`.

## 19.10 Content tone

Professional, direct, honest; premium without hype; explicit "no guaranteed rankings" positioning on SEO page must not be contradicted; Indian market context (INR pricing, Gurgaon/Delhi NCR, WhatsApp-first contact, RERA-aware real-estate language); headings in Playfair-style serif (rendered); plain-English, benefit-led, non-salesy editorial voice matching existing copy.

## 19.11 Preliminary keyword-overlap observations

- Homepage vs web-dev page share "website development company" intent — articles should funnel to the service page, not compete.
- LP vs `/industries/real-estate` — articles should target long-tail informational intent and link to BOTH appropriately (LP = transactional).
- Digital-marketing vs SMM pages — avoid generic "digital marketing" article titles that cannibalize; prefer specific subtopics.

## 19.12 Content restrictions (hard rules)

- No invented client names, testimonials, results, traffic/conversion figures, or review/ratings claims.
- Only approved stats: since 2019 · 250+ websites · 8+ large-scale apps. Do not inflate.
- No guaranteed-ranking promises; timelines = estimates.
- Only link URLs from §9.5; do not fabricate URLs.
- Case-study references: anonymized `client_label` convention only, when real ones exist (currently none).
- Match design system; articles render in `.prose` — use `h2` for section headings.

## 19.13 Missing info requiring owner confirmation

- Whether the "100% satisfaction / money-back guarantee" FAQ claim is current policy.
- Whether the 5 hidden testimonials / 3 hidden case studies may be verified & published.
- Whether the 5 `.draft` productized SaaS offerings (school/hospital/gym/RE-CRM/interior CRM + their prices) are part of the strategy (affects article topics + `/api/payment` amounts).
- Whether to add real portfolio projects to the campaign LP (`lib/data/real-estate-portfolio.ts` supports `client-project` + `team-previous-work` types).
- Approved public client list (currently none).
- GA4/GSC property access & baselines (PRD says accounts exist).
- Whether global (non-campaign) analytics should be added — currently none sitewide.

## 19.14 Information requiring external SEO research

Search volumes, keyword difficulty, CPC, SERP features, competitor analysis, backlink profile, current rankings, GSC queries — **none available in repo.** Not invented here.

## 19.15 Top technical fixes found during extraction (for owner/SEO backlog)

1. Broken OG images ×2 — rename or fix references: `digital-marketin.jpg`→`digital-marketing.jpg`, `crm-custom-portal.jpg`→`crm-custom-portals.jpg`.
2. No sitewide analytics (GTM/GA only on campaign page).
3. `/payment/success` indexable + orphaned.
4. Payment API accepts amounts matching undeployed `.draft` product prices; RazorpayButton usage unverified.
5. No GSC/Bing verification, no RSS, no HSTS header (verify live).
6. Long meta descriptions on `/` (~174 chars) and SEO page (~173) — likely SERP truncation; campaign title ~100 chars (intentional).
7. Empty-collection 404s are deliberate but mean `/blog` currently has zero presence — publishing the 20 articles will activate blog + sitemap + auto-revalidation automatically.

---

## APPENDIX — KEY SOURCE FILES

| Area | Files |
|---|---|
| Site config | `lib/site.ts` (SITE_URL, BUSINESS_INFO, CAMPAIGN_PATHS, RESERVED_SLUGS, whatsappLink) |
| Root layout/theme | `app/layout.tsx`, `app/globals.css` |
| Sitemap/robots/manifest | `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `next.config.ts` |
| Services | `app/services/*/page.tsx`, `lib/data/services.ts` |
| Industries | `app/industries/*`, `lib/data/industries.ts` |
| Blog | `app/blog/*`, `lib/wordpress/{client,content,html}.ts`, `wordpress/mu-plugins/optimax-headless.php` |
| Campaign | `app/real-estate-website-development/page.tsx`, `components/real-estate-campaign/*`, `lib/data/real-estate-{content,pricing,faqs,portfolio}.ts`, `lib/{analytics,attribution}.ts` |
| APIs | `app/api/{contact,payment,real-estate-enquiry,revalidate}/route.ts` |
| Hosting | `server.js` (Passenger), `.htaccess` |
| Drafts | `.draft/app/products/*`, `.draft/lib/data/products.ts` |
| Docs | `docs/website-improvement/IMPLEMENTATION-REPORT.md`, `docs/real-estate-campaign/01–09`, `Optimax_Studio_Website_PRD_v1.0.md`, `images.md`, `image-requirements.md` |

*End of report. All findings derive from repository source; live-site behavior beyond the documented smoke tests is marked NOT VERIFIED where applicable.*
