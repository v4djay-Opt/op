# OPTIMAX STUDIO — UPDATED SEO & CONTENT DATA (POST-WORDPRESS)

**Consolidated repository extraction for external content strategy — supersedes `OPTIMAX-SEO-CONTENT-RESEARCH-DATA.md`**
**Production domain:** https://optimaxstudio.com/
**Repository analyzed:** Local Next.js source at project root (uncommitted working tree)
**Extraction date:** 2026-12-06
**Scope:** Read-only analysis. No website files were modified. This file documents ONLY the current post-removal state and marks every delta against the previous report.

---

## HOW TO READ THIS DOCUMENT

| Marker | Meaning |
|---|---|
| **VERIFIED** | Confirmed directly in current source code or build output. |
| **CHANGED** | Differs from the previous report (`OPTIMAX-SEO-CONTENT-RESEARCH-DATA.md`). |
| **NEW** | Did not exist in the previous report. |
| **REMOVED** | Existed in the previous report, gone now. |
| **NOT VERIFIED** | Present in code but requires owner confirmation or live-site verification. |
| **STALE** | Repo file/doc that contradicts the current architecture. |

Key repository directories (current):

```
app/                    Next.js App Router routes (pages, API routes, metadata routes)
components/             React components (layout/, sections/, seo/, real-estate-campaign/, ui/)
lib/                    site config, seo helper, html helpers, data files, analytics, attribution
lib/data/               ALL content lives here (posts, case-studies, services, industries, faqs, real-estate-*)
public/                 static assets (images/, og/, industries/, icons)
.draft/                 abandoned products feature (NOT deployed)
docs/                   implementation reports, campaign docs, PRD (some STALE — see §2.3)
```

---

# SECTION 0 — EXECUTIVE DELTA (what changed since the previous report)

| Area | Previous state | Current state |
|---|---|---|
| CMS | Headless WordPress (`blog.optimaxstudio.com`) via WP REST API | **REMOVED — no CMS at all.** All content is local TypeScript data files. |
| Blog storage | WordPress `post` + Gutenberg HTML + WP meta keys | **NEW:** `Post` objects in `lib/data/posts.ts` (`bodyHtml` field). Array currently empty. |
| Case studies | WP `case_study` CPT | **NEW:** `CaseStudy` objects in `lib/data/case-studies.ts`. Array currently empty. |
| CMS routes | `/[slug]` catch-all, `/locations/*`, WP-driven service/industry overrides | **REMOVED:** `app/[slug]/page.tsx`, `app/locations/page.tsx`, `app/locations/[slug]/page.tsx` deleted. |
| Revalidation | `POST /api/revalidate` + ISR `wordpress` tag (5-min) | **REMOVED:** `app/api/revalidate/route.ts` deleted. Site is fully static — content changes need a redeploy. |
| Data layer | `lib/wordpress/{client,content,html}.ts` | **REMOVED.** Replaced by `lib/html.ts` + `lib/seo.ts` + `lib/data/*`. |
| Metadata system | Per-page `Metadata` + WP SEO meta keys | **CHANGED:** shared `cmsMetadata()` helper (`lib/seo.ts`) consumes a `seo` object on every content type. |
| Env vars | `WORDPRESS_URL`, `WORDPRESS_REVALIDATE_SECRET` | **REMOVED** from `.env.example`/`.env.local`. `NEXT_PUBLIC_SITE_URL` now drives `SITE_URL`. |
| Nav | Services dropdown = 5 service pages | **CHANGED:** "Real Estate Websites" (campaign LP) added as first Services item in header dropdown + footer. |
| Route count | 35 manifest entries | **31 manifest entries** (−/[slug], −/locations ×2, −/api/revalidate). |
| Blog grid data | WP posts via REST | **CHANGED:** `publishedPosts` from `lib/data/posts.ts` (filter `!draft`, sort `publishedAt` desc). |
| Sitemap | conditional WP collections | **CHANGED:** conditional on local `publishedPosts`/`publishedCaseStudies`; services/industries emit `lastModified` when `modifiedAt` set. |
| robots.txt | Allow /, Disallow /api/, sitemap | **CHANGED:** adds `host` directive. |
| Images | `next/image` remote patterns whitelisted WP domain | **CHANGED:** no `images` config at all → **local `/public` images only**; remote image URLs will fail. |
| About page | "Full-Service Digital Agency" positioning | **CHANGED:** retitled "Website Development & Digital Solutions", brand normalized to "Optimax Studio" everywhere, new icon set. |
| Analytics env | keys listed as "present" | **CHANGED:** `.env.local` keys exist but are **EMPTY** (except `TO_EMAIL`) → no analytics loads locally; production values unknown. |

Everything else (business facts, service pricing, campaign LP, portfolio, contact flows, design tokens) is **unchanged** and re-verified below.

---

# SECTION 1 — TECHNOLOGY STACK & WEBSITE ARCHITECTURE (UPDATED)

| Area | Implementation | Source |
|---|---|---|
| Framework | Next.js **16.2.6** App Router, React **19.2.4**, TypeScript, Tailwind CSS **4** | `package.json` |
| Build | `next build --webpack` (Turbopack for `next dev` only; webpack alias `"@"` set because Hostinger builds failed on tsconfig paths) | `package.json`, `next.config.ts` |
| Runtime | Custom Node HTTP server `server.js` (`npm start`) — sets correct MIME types + 404s missing `_next/static` chunks | `server.js` |
| Hosting | **Hostinger cPanel + Phusion Passenger**, Node 22 (`alt-nodejs22`), `PassengerStartupFile server.js` | `.htaccess` |
| Rendering | **100% static generation at build time.** No SSR fetch layer, no ISR, no revalidate endpoints. Dynamic routes use `generateStaticParams()` over local arrays + `notFound()` for unknown slugs. | `app/*/page.tsx`, `.next/prerender-manifest.json` |
| Content storage | `lib/data/*.ts` — typed arrays (`services`, `industries`, `posts`, `caseStudies`, `homeFaqs`, `realEstate*`) | `lib/data/` |
| SEO metadata | `cmsMetadata()` helper + `Seo` interface (`lib/seo.ts`); dedicated pages keep hand-written `Metadata` exports | `lib/seo.ts` |
| HTML utilities | `lib/html.ts`: `toPlainText`, `decodeEntities`, `slugify`, `withHeadingIds` (h2→TOC), `readingTimeMinutes` (words/200, min 1) | `lib/html.ts` |
| Fonts | `next/font/google` — Playfair Display (display/headings) + DM Sans (body), self-hosted at build | `app/layout.tsx` |
| Images | `next/image`, **local `/public` assets only** (no `remotePatterns` — external URLs rejected) | `next.config.ts`, components |
| Email | Resend (`/api/contact`, `/api/real-estate-enquiry`) | `app/api/*/route.ts` |
| Payments | Razorpay order API (`/api/payment`) — see issues §13 | `app/api/payment/route.ts` |
| Site config | `SITE_URL` = `NEXT_PUBLIC_SITE_URL` env or fallback `https://optimaxstudio.com`; `BUSINESS`, `BUSINESS_INFO` (approved stats), `CAMPAIGN_PATHS`, `whatsappLink()` | `lib/site.ts` |
| Animations | framer-motion + GSAP; `prefers-reduced-motion` respected | components |
| Analytics surface | `lib/analytics.ts` (dataLayer/gtag/fbq fan-out) + `lib/attribution.ts` (UTM/gclid/fbclid → sessionStorage) — campaign page only | `lib/` |

**Architecture summary for the strategist:** a fully static marketing site. Every piece of content that can change (posts, case studies, services, industries, FAQs, pricing, portfolio) is a typed object in `lib/data/`. Publishing = code change → commit → deploy.

---

# SECTION 2 — WORDPRESS REMOVAL CONFIRMATION & RESIDUAL REFERENCES

## 2.1 Removed (verified gone from source and build manifest)

| Removed item | Former location |
|---|---|
| WP REST client, content mapper, HTML helpers | `lib/wordpress/client.ts`, `content.ts`, `html.ts` (git status: deleted) |
| Headless WP mu-plugin | `wordpress/mu-plugins/optimax-headless.php` (deleted) |
| CMS catch-all page route | `app/[slug]/page.tsx` (deleted) |
| Locations module | `app/locations/page.tsx`, `app/locations/[slug]/page.tsx` (deleted) |
| On-demand ISR endpoint | `app/api/revalidate/route.ts` (deleted) |
| Reserved-slug guard | `RESERVED_SLUGS` removed from `lib/site.ts` |
| WP env vars | `WORDPRESS_URL`, `WORDPRESS_REVALIDATE_SECRET` gone from `.env.example`/`.env.local` |
| Remote image whitelist | `images.remotePatterns` for the WP domain removed — `next.config.ts` now has **no** `images` block |
| Sanity env vars | `NEXT_PUBLIC_SANITY_*` also absent from env files (Sanity client was removed in an earlier phase) |

## 2.2 Residual WordPress mentions (cosmetic — NOT dependencies)

| Location | Nature | Action needed? |
|---|---|---|
| `lib/data/services.ts` ("CMS integration (Sanity, WordPress, or custom)") and `app/services/web-design-development/page.tsx` (FAQ + hidden testimonial copy) | Service-offering copy — selling CMS work, not using a CMS | Content decision for owner — factually still an offered capability |
| `components/sections/IntegrationsGrid.tsx` — "Tools We Use" marquee lists **WordPress** + **Sanity** | Homepage tech-stack claim | Owner decision — arguably misleading now that the site itself runs neither |
| `docs/setup-guide.html` | Entire headless-WP setup checklist (plugin install, `WORDPRESS_*` env vars, revalidate test) | **STALE — obsolete doc** |
| `Optimax_Studio_Website_PRD_v1.0.md` | PRD still prescribes headless-WP CMS + revalidate journey | **STALE strategy doc** |
| `docs/website-improvement/IMPLEMENTATION-REPORT.md` | Historical (describes WP-era state) | Reference only |
| `.windsurf/workflows/sanity-deploy.md` | Sanity Studio deploy guide (pre-WP era) | **STALE — obsolete doc** |
| `OPTIMAX-SEO-CONTENT-RESEARCH-DATA.md` | The previous report (WP-era) | Superseded by this file |

**Confirmation:** zero WordPress/Sanity runtime dependencies remain in `app/`, `lib/`, `components/`, `package.json`, or env configuration. `npm run dev`/`build` need no CMS.

## 2.3 Dead/unused code that survived the removal

| Item | Detail |
|---|---|
| `components/sections/LogoStrip.tsx`, `components/sections/PricingCards.tsx` | Dead components (fictional clients / conflicting prices) — still not imported anywhere |
| `components/ui/RazorpayButton.tsx` | **No importers anywhere** — dead component |
| `.draft/` | Abandoned products feature: `app/products/`, `products_pages/[slug]`, `ProductsShowcase`, `lib/data/products.ts` (5 products with monthly pricing — see §3.7) |
| `app/services/[slug]/page.tsx` | Local-data fallback; all 5 service slugs are shadowed by dedicated pages → currently unreachable; exists for future services added to the `services` array |
| `industries[].relevantProducts` | References unpublished `.draft` product names; **not rendered anywhere** — dead data field |
| `services[].relatedCaseStudy` | Optional field exists; not consumed by any template yet |

---

# SECTION 3 — COMPLETE UPDATED PUBLIC URL INVENTORY

Source: `.next/app-path-routes-manifest.json` (post-removal build, 2026-12-06) + `.next/prerender-manifest.json` + `app/` tree.

**Route count: 31 manifest entries** = 22 page routes/templates + 3 API + 4 metadata + 2 system.

## 3.1 Implemented public pages

| # | Page | Relative URL | Status | Source | Indexable? |
|---|---|---|---|---|---|
| 1 | Homepage | `/` | LIVE, static | `app/page.tsx` | yes, canonical `/` |
| 2 | About | `/about` | LIVE, static | `app/about/page.tsx` | yes |
| 3 | Services listing | `/services` | LIVE, static | `app/services/page.tsx` | yes |
| 4 | Web Design & Development | `/services/web-design-development` | LIVE, static | dedicated `page.tsx` | yes, absolute canonical |
| 5 | Digital Marketing | `/services/digital-marketing` | LIVE, static | dedicated `page.tsx` | yes |
| 6 | Social Media Management | `/services/social-media-management` | LIVE, static | dedicated `page.tsx` | yes |
| 7 | CRM & Custom Portals | `/services/crm-custom-portals` | LIVE, static | dedicated `page.tsx` | yes |
| 8 | Search Engine Optimization | `/services/search-engine-optimization` | LIVE, static | dedicated `page.tsx` | yes |
| 9 | Industries listing | `/industries` | LIVE, static | `app/industries/page.tsx` | yes |
| 10–16 | Industry pages | `/industries/{real-estate, schools-education, healthcare, fitness-gym, interior-design, retail-ecommerce, corporate}` | LIVE, prerendered | `app/industries/[slug]/page.tsx` × 7 `generateStaticParams` | yes |
| 17 | Contact | `/contact` | LIVE, static | `app/contact/page.tsx` + `layout.tsx` (metadata) | yes |
| 18 | Pricing | `/pricing` | LIVE, static | `app/pricing/page.tsx` | yes |
| 19 | Careers | `/careers` | LIVE, static | `app/careers/page.tsx` | yes |
| 20 | Real Estate Campaign LP | `/real-estate-website-development` | LIVE, static | `app/real-estate-website-development/page.tsx` | yes, sitemap 0.9 |
| 21 | Privacy Policy | `/privacy-policy` | LIVE, static | `app/privacy-policy/page.tsx` | yes |
| 22 | Terms of Service | `/terms` | LIVE, static | `app/terms/page.tsx` | yes |
| 23 | Payment success | `/payment/success` | LIVE (orphan — no inbound links; **no metadata export** → inherits root defaults) | `app/payment/success/page.tsx` | indexable (should be noindex) |
| 24 | Blog listing | `/blog` | **EFFECTIVELY 404** — `notFound()` while `publishedPosts` is empty | `app/blog/page.tsx` | 404 today; live when first post exists |
| 25 | Case studies listing | `/case-studies` | **EFFECTIVELY 404** — `notFound()` while `publishedCaseStudies` is empty | `app/case-studies/page.tsx` | 404 today |

## 3.2 Dynamic routes (local-data templates — no CMS)

| Template | Data source | Behavior |
|---|---|---|
| `/blog/[slug]` | `publishedPosts` (`lib/data/posts.ts`) | `generateStaticParams` → one static page per non-draft post; unknown/draft slugs → 404 |
| `/case-studies/[slug]` | `publishedCaseStudies` (`lib/data/case-studies.ts`) | same pattern |
| `/industries/[slug]` | `industries` array | 7 prerendered pages; `seo`/`modifiedAt`/`caseStudy` optional data fields supported |
| `/services/[slug]` | `services` array | Fallback for future services; all 5 current slugs shadowed by dedicated pages → unreachable today |

## 3.3 API routes (unchanged; `/api` disallowed in robots)

| Route | Purpose |
|---|---|
| `/api/contact` | Contact form → Resend; 5 req/min/IP |
| `/api/real-estate-enquiry` | Campaign enquiry → Resend + attribution; rate limit + dedupe + `site_url` honeypot |
| `/api/payment` | Razorpay orders; `VALID_AMOUNTS` still tied to `.draft` product prices; 10 req/min |

**REMOVED:** `/api/revalidate`.

## 3.4 Metadata / system routes

`/sitemap.xml` (`app/sitemap.ts`), `/robots.txt` (`app/robots.ts`), `/manifest.webmanifest` (`app/manifest.ts`), `/favicon.ico`, `/_not-found` (custom 404 in `app/not-found.tsx`), `/_global-error` (Next internal; no `app/global-error.tsx` file exists).

## 3.5 Redirects (`next.config.ts` — unchanged)

| From | To | Type |
|---|---|---|
| `www.optimaxstudio.com/*` | `optimaxstudio.com/*` | 301 (host) |
| `/services/seo` | `/services/search-engine-optimization` | 301 |
| `/studio/*` | `/` | 301 |

## 3.6 REMOVED routes (return 404 now)

| Removed route | Was |
|---|---|
| `/[slug]` | WordPress page catch-all |
| `/locations`, `/locations/[slug]` | Locations listing + detail (never had content) |
| `/api/revalidate` | WP→Next ISR webhook |

## 3.7 Unpublished/draft (still NOT deployed)

`.draft/` products feature: `school-management-system` (₹2,999/₹5,999/mo), `hospital-management-system` (₹4,999/₹14,999/mo), `gym-management-system` (₹2,499/₹4,999/mo), `real-estate-crm` (₹1,999/₹7,999/mo), `interior-design-crm` (₹1,499/₹5,999/mo) — all + Custom tiers. `/api/payment` `VALID_AMOUNTS` still match these prices.

---

# SECTION 4 — SERVICE PAGES, CONTENT & PRICING (VERIFIED CURRENT)

All five dedicated service pages unchanged in structure: `Metadata` + `Service`/`OfferCatalog` + `FAQPage` + `BreadcrumbList` JSON-LD, hero H1, feature grid, 4-step process, stats, visible pricing, FAQs, Cal.com + `/contact` CTAs.

| Service page | Meta title | Offers (JSON-LD + visible) | OG image status |
|---|---|---|---|
| `/services/web-design-development` | `Website Development Company in India \| Optimax Studio` | ₹25,000 / ₹50,000 / ₹80,000 (Starter/Business/Ecommerce Website) | `/og/web-design.jpg` ✓ exists |
| `/services/search-engine-optimization` | `Search Engine Optimization Agency in Delhi NCR \| Optimax Studio` | ₹5,999 / ₹14,999 / ₹24,999 **/mo** (Starter/Growth/Scale, `UnitPriceSpecification MONTH`) | `/og/seo.jpg` ✓ exists |
| `/services/digital-marketing` | `Digital Marketing Agency in Gurgaon, India \| Optimax Studio` | ₹9,999 / ₹19,999 / ₹34,999 **/mo** (Starter/Growth/Pro) | **BROKEN** — refs `/og/digital-marketing.jpg`, file is `digital-marketin.jpg` |
| `/services/social-media-management` | `Social Media Management Service in Gurgaon & India \| Optimax Studio` | ₹8,999 / ₹14,999 / ₹24,999 **/mo** | `/og/social-media-management.jpg` ✓ exists |
| `/services/crm-custom-portals` | `CRM & Custom Portal Development in Gurgaon \| Optimax Studio` | ₹49,999 / ₹99,999 / ₹1,99,999 (Basic Portal/Business CRM/Enterprise Portal) | **BROKEN** — refs `/og/crm-custom-portals.jpg`, file is `crm-custom-portal.jpg` |

Still gated/not rendered: `unverifiedTestimonials`, `unverifiedCaseStudies` arrays inside web-dev page (fictional — do not quote).

**`lib/data/services.ts`** mirrors the 5 services (`tagline`, `description`, `whatWeDo`, `process`, `stats`, `faqs`) and now supports optional `seo`, `modifiedAt`, `relatedCaseStudy`. Copy notes: "no guaranteed rankings" positioning retained on SEO page ("No ethical agency can guarantee rankings…"); web-dev FAQ still names WordPress/Sanity/Shopify/WooCommerce as build options (service copy — see §2.2).

**Pricing page `/pricing`:** Starter ₹29,999/project · Growth ₹79,999/project (featured) · Enterprise Custom + clarification note + real-estate packages band (→ LP, "Starting at ₹9,999") + 6 FAQs incl. "satisfaction guarantee on the first milestone … or refund that milestone".

**Services without dedicated pages (unchanged):** E-commerce Development (mentioned on About + contact dropdown + `/industries/retail-ecommerce`), Real Estate Website Development (served by campaign LP, now also in nav/footer as "Real Estate Websites"), Business Automation (contact dropdown option only).

**About page changed:** title now "About Us — Website Development & Digital Solutions"; description/keywords rewritten around website development + custom web applications + since-2019 stats; Organization + AboutPage JSON-LD with verified address; service grid lists Web Design & Development, **Real Estate Website Development**, Custom Web Applications & CRM, **E-commerce Development**, Digital Marketing & SEO, Social Media & Automation.

---

# SECTION 5 — BLOG & CASE STUDY ARCHITECTURE (NEW FILE-BASED MODULES)

**IMPORTANT CONTEXT:** Both modules were rebuilt from scratch as **local file-based content** (the user's "developed from scratch" plan is already scaffolded in code — content arrays are empty). No CMS, no markdown pipeline, no external fetch.

## 5.1 Module map

| Concern | Blog | Case studies |
|---|---|---|
| Content file | `lib/data/posts.ts` — `posts: Post[]` (currently `[]`) | `lib/data/case-studies.ts` — `caseStudies: CaseStudy[]` (currently `[]`) |
| Listing route | `/blog` → `app/blog/page.tsx` + `BlogGrid.tsx` (client) | `/case-studies` → `app/case-studies/page.tsx` + `CaseStudyGrid.tsx` |
| Detail route | `/blog/[slug]` → `app/blog/[slug]/page.tsx` | `/case-studies/[slug]` → `app/case-studies/[slug]/page.tsx` |
| Visibility gate | `if (!posts.length) notFound()` — listing 404s while empty | same |
| Draft flag | `draft: true` → excluded from listing, sitemap, homepage preview, **and direct URL** | same |
| Ordering | `publishedAt` desc (string compare — use `YYYY-MM-DD`) | array order = display order |
| Homepage surfacing | `BlogPreview` slider (`app/page.tsx`) — returns `null` when empty | `CaseStudies` auto-slider — returns `null` when empty |
| Sitemap | `/blog` + `/blog/{slug}` emitted only when non-empty; `lastModified` = `modifiedAt` | same (`/case-studies/{slug}`) |
| JSON-LD | `BlogPosting` + `BreadcrumbList` | `Article` + `BreadcrumbList` |
| Filters | Client-side category tabs ("All" + unique `category` values) | Client-side industry tabs (unique `industry` values) |
| Related content | Same `category` first, fill to 3 | Any other case studies, up to 2 |
| Category/archive routes | **None** — categories are display/filter labels only | **None** |

## 5.2 Article page layout (what a post renders)

Green hero (category label → H1 title → excerpt → date · read time · author) → breadcrumb bar → 21:9 featured image (or monogram fallback) → 70/30 split:

- **Left (70%):** excerpt lead paragraph → auto "In This Article" TOC card (from `<h2>` ids) → `.prose` body (`dangerouslySetInnerHTML`) → "Key Insight" callout (reuses `excerpt`) → author bio card (initial avatar + `authorRole`/`authorBio`) → Related Posts (≤3) → `BottomCTA`.
- **Right (30%, sticky):** "Need help with this?" card → `/contact` "Book Free Call"; "More in {category}" card (2 related links); `ReadingProgress` top bar.

## 5.3 Case study page layout

Hero (industry badge, `{client} Case Study` H1, result/metric strip + `heroMetrics`) → breadcrumb → 21:9 image → left column: description → "The Challenge" (`challengeHtml`, `.prose`) → "Our Approach" (numbered `approachSteps`) → "The Results" (`results` 3-col grid) → optional testimonial blockquote → More Case Studies → `BottomCTA`. Sidebar: CTA card + "Key Results" + industry tag.

---

# SECTION 6 — BLOG CONTENT STORAGE LOCATION & REQUIRED FILE FORMAT

## 6.1 Where content lives

- **Posts:** `lib/data/posts.ts` — append objects to `export const posts: Post[]`.
- **Case studies:** `lib/data/case-studies.ts` — append to `caseStudies` array.
- **Featured images:** `public/images/blog/<file>.jpg` and `public/images/case-studies/<file>.jpg` (directories don't exist yet — create on first use). **Remote/external image URLs are not allowed** (`next/image` has no `remotePatterns`). Local paths only.
- **Body format:** **HTML string in `bodyHtml`** (and `challengeHtml` for case studies). **There is no Markdown/MDX/frontmatter pipeline** — "frontmatter" = the object's fields.

## 6.2 `Post` interface (required vs optional)

| Field | Required | Consumed by |
|---|---|---|
| `slug` | ✓ | `/blog/{slug}` URL, sitemap, related links. Must be unique; manual — **not auto-slugified** (use lowercase-hyphen) |
| `title` | ✓ | H1, meta title fallback, OG/Twitter/JSON-LD headline, cards |
| `excerpt` | ✓ | Meta description fallback, OG/JSON-LD description fallback, card text, **hero sub, lead paragraph AND "Key Insight" callout** (reused 3× on the page — write it as a real summary) |
| `bodyHtml` | ✓ | `.prose` article; `<h2>` auto-get `id` → TOC; `<h3>` styled but NOT in TOC |
| `publishedAt` | ✓ | Display date ("Month D, YYYY"), sort order, schema `datePublished`, OG `article:published_time` — use `YYYY-MM-DD` |
| `category` | optional | Card badge (default "General"/"Blog"), filter tabs, related-posts grouping, sidebar heading |
| `modifiedAt` | optional | schema `dateModified`, OG `modified_time`, sitemap `lastModified` |
| `estimatedReadTime` | optional | Read-time display (auto = words/200, min 1; cards fall back to 5 when falsy) |
| `image` | optional | Featured hero + card image + OG fallback; monogram tile when absent |
| `imageAlt` | optional | `alt` on images (falls back to title) |
| `author` | optional | "By {author}", author card, OG `article:author`, schema `Person.name` (defaults "Optimax Studio" in schema, "Optimax Team" in UI) |
| `authorRole` | optional | Author card subtitle (default "Optimax Team") |
| `authorBio` | optional | Author card bio paragraph |
| `draft` | optional | `true` = hidden everywhere incl. direct URL |
| `seo` | optional | `{ title?, description?, ogImage? }` — see §7 |

## 6.3 Complete working sample (copy-paste ready)

```ts
// lib/data/posts.ts
export const posts: Post[] = [
  {
    slug: "how-much-does-a-business-website-cost-in-india",
    title: "How Much Does a Business Website Cost in India? (2026 Guide)",
    excerpt:
      "Honest price ranges for business websites in India — what drives the cost, what to avoid, and how to budget for design, development and ongoing care.",
    bodyHtml:
      "<p>A five-page business website in India can cost anywhere from a few thousand rupees to several lakhs. The spread confuses most buyers — this guide breaks down what you are actually paying for.</p>" +
      "<h2>What actually drives website cost</h2>" +
      "<p>Price comes from scope, not page count: custom design versus templates, content writing, integrations like WhatsApp or payment gateways, and who maintains the site after launch.</p>" +
      "<h2>Typical price ranges in India</h2>" +
      "<ul><li><strong>Template/site-builder sites:</strong> ₹5,000–₹15,000 — fast but generic.</li>" +
      "<li><strong>Custom small-business websites:</strong> ₹25,000–₹80,000 — designed around your brand, SEO-ready.</li>" +
      "<li><strong>Web applications and portals:</strong> ₹1,00,000+ — quoted on requirements.</li></ul>" +
      "<h2>Red flags in cheap quotes</h2>" +
      "<p>Prices that exclude domain, hosting, SSL, content or revisions usually grow later. Ask for the full first-year cost in writing.</p>" +
      "<h2>How to choose the right budget</h2>" +
      "<p>Match spend to business value: if a website is your primary lead source, a custom build usually pays for itself within months.</p>",
    category: "Web Design",
    publishedAt: "2026-12-10",
    modifiedAt: "2026-12-10",
    estimatedReadTime: 5,
    image: "/images/blog/website-cost-india.jpg",
    imageAlt: "Cost breakdown of a business website for Indian small businesses",
    author: "Optimax Team",
    authorRole: "Web Development",
    authorBio:
      "The Optimax Studio team builds SEO-ready websites and custom web applications for businesses across India.",
    draft: false,
    seo: {
      title: "Business Website Cost in India — 2026 Pricing Guide",
      description:
        "Real price ranges for business websites in India — what drives cost and how to budget smartly. Transparent breakdown from a web development agency.",
      ogImage: "/images/blog/website-cost-india.jpg",
    },
  },
];
```

```ts
// lib/data/case-studies.ts — required fields: slug, title, client, industry,
// result, metric, description, challengeHtml, publishedAt, heroMetrics, approachSteps, results
export const caseStudies: CaseStudy[] = [
  {
    slug: "gurgaon-real-estate-lead-gen",
    title: "Gurgaon Real Estate Developer — Lead Generation System",
    client: "Gurgaon real-estate developer", // anonymized label — no names without written approval
    industry: "Real Estate",
    city: "Gurgaon",
    result: "3x",
    metric: "More qualified leads",
    description: "How a custom CRM and landing pages tripled lead quality.",
    challengeHtml: "<p>The client relied on manual follow-ups across WhatsApp and spreadsheets…</p>",
    publishedAt: "2026-12-10",
    heroMetrics: [{ value: "6 weeks", label: "To launch" }],
    approachSteps: [
      { title: "Audit", description: "Mapped the existing lead flow and drop-off points." },
      { title: "Build", description: "Landing pages plus a custom CRM with auto-assignment." },
    ],
    results: [
      { value: "3x", label: "Qualified leads", description: "Within 90 days of launch." },
    ],
    image: "/images/case-studies/real-estate-leads.jpg",
    seo: { title: "…", description: "…" },
  },
];
```

---

# SECTION 7 — SEO METADATA & "FRONTMATTER" FIELDS SUPPORTED

There is **no frontmatter** (no `.md`/`.mdx`). The metadata surface is:

## 7.1 The `Seo` object (`lib/seo.ts`) — supported on `Post`, `CaseStudy`, `Service`, `Industry`

```ts
interface Seo {
  title?: string;        // meta title override — do NOT append "| Optimax Studio" (template adds it)
  description?: string;  // meta description override — auto-clamped to 160 chars + "…"
  ogImage?: string;      // OG/Twitter image override — falls back to `image` field
}
```

## 7.2 What `cmsMetadata()` generates for every post/case-study

| Tag | Value |
|---|---|
| `<title>` | `seo.title` → falls back to post `title`; layout template renders `%s \| Optimax Studio` |
| meta description | `seo.description` → `excerpt` fallback; **hard-clamped at 160 chars** with trailing `…` |
| canonical | `alternates.canonical: /blog/{slug}` (relative → `metadataBase` = `SITE_URL`) |
| OG | `type: "article"`, `title: "{metaTitle} \| Optimax Studio"`, `url`, `siteName`, `article:published_time`/`modified_time`/`author` |
| Twitter | `card: "summary_large_image"`, title/description, image |
| JSON-LD | `BlogPosting` (posts) / `Article` (case studies) + `BreadcrumbList` |

**Not supported** (do not assume they exist): tags, category archive pages, series, difficulty, canonical override per post, `noindex` per post, RSS, video schema, review/rating schema (deliberate policy).

**Case-study auto-title:** when `seo.title` is absent the meta title = `{client} Case Study — {result} {metric}`.

---

# SECTION 8 — BLOG CONVENTIONS: CATEGORIES, AUTHOR, IMAGES, SLUGS

- **Slug:** manual, unique within the array, becomes `/blog/{slug}`. Convention: lowercase, hyphenated, keyword-led (e.g. `real-estate-website-cost-india`). Slugs are NOT auto-generated from titles.
- **Category:** single free-form string per post (no taxonomy table). Filter tabs and related-posts grouping derive from exact string matches — **pick a small fixed set and reuse exact spellings.** Recommended starter set aligned to services: `Web Design`, `SEO`, `Digital Marketing`, `Real Estate`, `CRM & Automation`. Uncategorized posts show badge "General"/"Blog" and still render.
- **Author:** `author` display name (UI default "Optimax Team"; schema default "Optimax Studio"), `authorRole` (e.g. "SEO Specialist"), `authorBio` (1–2 sentences). No author archive pages; avatar is an auto-generated initial chip.
- **Featured image:** local file in `public/images/blog/`; rendered 21:9 on the article and 16:10 on cards → supply landscape images (~1600×800 or larger), < ~300 KB, with `imageAlt`. Missing image renders a branded monogram tile — acceptable but weaker for OG sharing (OG falls back to `seo.ogImage` → `image` → nothing).
- **Dates:** ISO `YYYY-MM-DD` strings; `modifiedAt` optional (drives `dateModified` + sitemap `lastModified`).
- **Body HTML rules:** sections as `<h2>` (auto-`id` → TOC entries + anchor scroll offset `scroll-mt-24`); `<h3>` allowed but excluded from TOC; styled elements: `p, a, strong, ul, ol, li, blockquote, img` inside `.prose`; existing `id` attributes are preserved, duplicate headings get `-2` suffixes. Avoid `<h1>` inside `bodyHtml` (page already has the title H1).
- **Internal links in body:** plain `<a href="/path">` inside `bodyHtml` works (see §10 whitelist).
- **Draft workflow:** `draft: true` keeps a post fully hidden (listing, sitemap, homepage preview, direct URL) — use it for the review queue.

---

# SECTION 9 — SITEMAP, ROBOTS, CANONICAL & SCHEMA (UPDATED)

## 9.1 `app/sitemap.ts`

Static priorities: `/` 1.0 · `/services`, `/contact`, `/real-estate-website-development` 0.9 · `/industries` 0.8 · `/about`, `/blog`, `/case-studies` 0.7 · `/pricing` 0.6 · `/careers` 0.3 · `/privacy-policy`, `/terms` 0.2. Collection URLs: services 0.9, industries 0.7, posts/case-studies 0.6. `/blog` and `/case-studies` are emitted **only when their arrays are non-empty**; `lastModified` from `modifiedAt` when present. No `revalidate` export anymore (static at build).

## 9.2 `app/robots.ts`

`Allow: /`, `Disallow: /api`, `Sitemap: {SITE_URL}/sitemap.xml`, **`Host: {SITE_URL}`** (new). No per-page meta-robots — everything defaults index/follow.

## 9.3 Canonicals

`alternates.canonical` on every page; dedicated service/campaign pages use absolute self-canonicals; data-driven pages use relative paths resolved against `metadataBase = SITE_URL`. www→non-www 301 at host level. No trailing-slash enforcement beyond Next default (redirects to non-trailing).

## 9.4 Structured data inventory (current)

| Schema | Page(s) | Source | Notes |
|---|---|---|---|
| `Organization` + `WebSite` | `/` | `app/page.tsx` | `@id` `#organization`/`#website`, logo = `/web-app-manifest-512x512.png`, ContactPoint, 4 `sameAs`, approved stats |
| `ProfessionalService` (local business) | `/` (rendered in homepage, not layout) | `components/seo/LocalBusinessSchema.tsx` | address, geo, `areaServed` Gurugram + India, OfferCatalog of 5 services |
| `Organization` + `AboutPage` | `/about` | `app/about/page.tsx` | verified address block |
| `Service` + `OfferCatalog` (+ INR prices) | 5 service pages + campaign LP | page files | per §4 |
| `FAQPage` | service pages, campaign LP, industry pages | page files / data arrays | mirrors visible FAQs |
| `BreadcrumbList` | service, industry, blog, case-study, campaign pages | page files | — |
| `ItemList` | `/industries` | `app/industries/page.tsx` | industry collection |
| `BlogPosting` + `BreadcrumbList` | `/blog/[slug]` | `app/blog/[slug]/page.tsx` | **publisher logo URL `/logo.png` does not exist** (actual file is `/images/logo.png`) — issue §13 |
| `Article` + `BreadcrumbList` | `/case-studies/[slug]` | `app/case-studies/[slug]/page.tsx` | same `/logo.png` issue |

No review/rating schema anywhere (deliberate anti-fake-review policy).

---

# SECTION 10 — INTERNAL LINKING & CTA DESTINATIONS (UPDATED)

## 10.1 Global navigation (`components/layout/Header.tsx`)

Home · **Services** dropdown = **Real Estate Websites `/real-estate-website-development`** (NEW first item) + the 5 service pages · **Industries** dropdown = 7 industry pages · Pricing · Contact · "Book Free Call" button → `/contact`. **Blog/Case Studies remain deliberately excluded from nav** (comment: "temporarily hidden … until genuine published content exists" — re-enabling nav links is a manual step after publishing, NOT automatic).

## 10.2 Footer

Services column (incl. Real Estate Websites LP) · Industries ×7 · Company (About, Pricing, Contact, Careers) · Contact info + WhatsApp button + 4 socials · Legal (Privacy, Terms). No blog/case-studies links.

## 10.3 Contextual links

Homepage sections → services, industries, LP promo band (`RealEstatePromo`), `BlogPreview` + `CaseStudies` sliders (auto-appear when content exists); industry pages → relevant service pages + real-estate→LP banner + optional `caseStudy` teaser (field exists, unused); blog detail → related posts + `/contact` CTAs; campaign LP → anchors + `/` only.

## 10.4 Verified URL whitelist for articles

```
/                                     /services/crm-custom-portals
/about                                /services/search-engine-optimization
/services                             /industries
/services/web-design-development      /industries/{7 slugs}
/services/digital-marketing           /contact        /pricing        /careers
/services/social-media-management     /privacy-policy /terms
/real-estate-website-development
```

**Do NOT link:** `/blog` or `/case-studies` from *within* article bodies until the module is live (self-links to sibling articles are fine — e.g. `/blog/{slug}`), `/payment/success`, `/locations*` (removed), `/products/*` (never existed), WP-era URLs (`blog.optimaxstudio.com`, `/wp-*`).

## 10.5 Verified CTA destinations

`/contact` (form; service dropdown incl. Real Estate, E-commerce, Business Automation) · `https://cal.com/optimax-studio` (5 service pages + contact) · `wa.me/918957079052?text=…` via `whatsappLink()` · `tel:+918957079052` · `/pricing` · campaign anchors `#enquiry`/`#pricing` · blog-article `BottomCTA` + sidebar card → `/contact` · `mailto:hello@optimaxstudio.com`.

**Pillar destinations for the 20-article program:** `/services/search-engine-optimization`, `/services/web-design-development`, `/real-estate-website-development` (transactional real-estate funnel), `/services/digital-marketing`, `/services/social-media-management`, `/services/crm-custom-portals`, matching `/industries/*` pages, `/pricing`, `/contact`.

---

# SECTION 11 — PORTFOLIO PROJECTS & LIVE URLS

**No general portfolio route exists.** Only showcase = campaign LP `#portfolio` section (`lib/data/real-estate-portfolio.ts`).

| Project | Category | Type | Live URL |
|---|---|---|---|
| Property Listing Portal | `property-listing` | `demo-project` (badged "Concept Design") | none |
| Broker Website with Lead Dashboard | `broker` | `demo-project` | none |
| Developer Project Showcase | `builder-developer` | `demo-project` | none |

**CHANGED:** the taxonomy now supports 6 categories — `broker`, `channel-partner`, `builder-developer`, `project-landing`, `luxury`, `property-listing` (+ "All Websites" tab) — and 3 project types: `client-project` (requires `websiteUrl`), `demo-project`, `team-previous-work`. Adding real work = append object + screenshots in `public/images/real-estate/portfolio/<slug>/desktop.webp` (+ optional `mobile.webp`).

**Total real client projects published: 0.** Articles must not cite client names, results, or live client URLs.

---

# SECTION 12 — ANALYTICS & SEARCH CONSOLE (CURRENT)

| Tool | Status |
|---|---|
| GTM / GA4 / Google Ads / Meta Pixel | `CampaignAnalytics` mounted **only on the campaign LP**; env keys exist in `.env.local` but are **EMPTY** (only `TO_EMAIL` has a value) → nothing loads locally. Production env values unknown — NOT VERIFIED. |
| Rest of site | No analytics wiring outside `/real-estate-website-development`. |
| Google Search Console / Bing | **No verification meta/file in repo.** PRD claimed accounts exist — still NOT VERIFIED; no performance data in repo. |
| Events (`lib/analytics.ts`) | `campaign_page_view, portfolio_view, portfolio_filter, portfolio_live_website_click, portfolio_preview, pricing_view, package_selected, enquiry_modal_open, lead_form_start, lead_form_submit_success, whatsapp_click, phone_click, faq_expand` — campaign scope only; `trackLeadConversion()` fires ads `conversion` + Meta `Lead` after backend-confirmed submit. |
| Attribution | `utm_*` + `gclid`/`fbclid` → sessionStorage → enquiry payload/email (`lib/attribution.ts`). |

**Implication:** all keyword/rank/traffic baselines must come from external research; nothing is measurable in-repo.

---

# SECTION 13 — REMAINING TECHNICAL SEO ISSUES (current backlog)

| # | Issue | Detail | Status vs prev. report |
|---|---|---|---|
| 1 | **Broken OG images ×2** | `/og/digital-marketing.jpg` referenced, file is `digital-marketin.jpg`; `/og/crm-custom-portals.jpg` referenced, file is `crm-custom-portal.jpg` | persists |
| 2 | **NEW: broken publisher logo in article schema** | `BlogPosting`/`Article` JSON-LD `publisher.logo.url = /logo.png` — file is actually `/images/logo.png` | **NEW** |
| 3 | `/payment/success` | Orphan, indexable, no `metadata` export → inherits root title/description | persists |
| 4 | No sitewide analytics | GTM/GA/Pixel only wired on campaign page; env keys empty locally | persists |
| 5 | `/api/payment` dead-end | `VALID_AMOUNTS` match abandoned `.draft` product prices; `RazorpayButton` has zero importers; no UI posts to the endpoint | persists |
| 6 | Empty-collection 404s | `/blog`, `/case-studies` return 404 by design; they self-activate when arrays populate — **but nav/footer must be manually re-enabled** | persists |
| 7 | `manifest.ts` stale branding | `theme_color #2563EB`, `background_color #0A0F1E`, description "We build digital machines that generate revenue" — from an old navy/blue brand, not current green/cream | NEW (not previously flagged) |
| 8 | OG locale inconsistent | root OG `en_US`; campaign LP `en_IN` | persists |
| 9 | Long meta tags | `/` description ~174 chars; SEO page ~173; campaign title ~100 chars (intentional) — `cmsMetadata` now clamps collection pages at 160, dedicated pages unaffected | persists |
| 10 | Missing verification/feeds | No GSC/Bing verification, no RSS, no category archive routes, no HSTS header, no pagination (grids render all posts, filter-only) | persists |
| 11 | Unverified content claims | `homeFaqs` "100% satisfaction guarantee" + support durations; hidden fictional testimonials/case-studies arrays; `IntegrationsGrid` still advertises WordPress/Sanity as "Tools We Use" | persists |
| 12 | Stale docs | `docs/setup-guide.html` (WP), PRD (WP strategy), `.windsurf/workflows/sanity-deploy.md` (Sanity), previous research file | **NEW** |
| 13 | Repo state | **The entire WordPress removal is uncommitted working-tree state** (52 files changed, +609/−1717); the real-estate campaign module was never committed either — last commit `e161261` predates both | NEW |
| 14 | Dead routes/data | `/services/[slug]` unreachable (all slugs shadowed); `industries[].relevantProducts` unreferenced-dead field; `services[].relatedCaseStudy` unconsumed | persists |

---

# SECTION 14 — DEPLOYMENT & FUTURE BLOG PUBLISHING PROCESS

## 14.1 Deployment

| Step | Detail |
|---|---|
| Host | Hostinger cPanel, Phusion Passenger, Node 22 (`/opt/alt/alt-nodejs22`), app root `/home/u838799593/domains/optimaxstudio.com/nodejs` |
| Startup | `server.js` (custom Node HTTP server) via `PassengerStartupFile`; `npm start` = `node server.js`, port from `PORT` |
| Build | `npm run build` → `next build --webpack` (dev uses `--turbopack`) |
| Static caching | `.htaccess`: 1-yr immutable for hashed assets, explicit MIME types (fixes Apache `text/plain` CSS bug), `Options -Indexes` |
| Env | `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `FROM_EMAIL`, `TO_EMAIL`, `RAZORPAY_KEY_ID/SECRET`, `NEXT_PUBLIC_{GTM,GA,GOOGLE_ADS,GOOGLE_ADS_LEAD_LABEL,META_PIXEL}_ID` (`.env.example` is the reference; secrets live outside git) |
| Restart | Passenger restart dir `tmp/` (`PassengerRestartDir`); `.builds` preload timestamp |

## 14.2 Publishing a blog post (the actual workflow)

1. Write the article as a `Post` object appended to `posts` in `lib/data/posts.ts` (format in §6; set `draft: true` while in review).
2. Add the featured image to `public/images/blog/` (`/images/blog/<file>.jpg`, landscape, `imageAlt` required for accessibility).
3. Fill `seo.title` (no site suffix — template adds it) + `seo.description` (~150 chars; hard cap 160).
4. Flip `draft` off (or omit) → `npm run build` → commit → push → deploy → Passenger restart.
5. Effects on publish (all automatic once content exists): `/blog` listing goes live, `/blog/{slug}` static page generated, sitemap entries appear, homepage `BlogPreview` activates, related-posts links form.
6. **Manual follow-up needed:** re-add Blog/Case Studies links to `Header`/`Footer` when the module should be public (currently hard-hidden); there is no RSS — announce new posts via social/newsletter manually.

**No CMS preview exists.** Review drafts via `next dev` locally; there is no staging URL convention in repo.

---

# SECTION 15 — HANDOVER ESSENTIALS (verified facts & rules for content production)

## 15.1 Business facts safe to use

Optimax Studio — website development, custom web applications & digital solutions agency; **team experience since 2019 · 250+ websites · 8+ large-scale applications** · real-estate-technology expertise. HQ: 104, GLS Crown Avenue, Wazirpur Road, Gurugram, Haryana 122505. `+91 89570 79052` · `wa.me/918957079052` · `hello@optimaxstudio.com` · `cal.com/optimax-studio`. Socials: X `@optimaxstudio`, LinkedIn `/company/optimaxstudio`, Instagram `@optimaxstudioin`, Facebook `OptimaxStudio.IN`. Languages English + Hindi. Market: Gurgaon/Delhi NCR primary, India-wide remote.

## 15.2 Content rules (unchanged hard constraints)

- No invented clients, testimonials, results, rankings, or traffic figures. Approved stats only (§15.1).
- Never promise guaranteed rankings — SEO page explicitly disclaims them.
- Link only whitelist URLs (§10.4); all internal links must exist.
- Case studies: anonymized `client` labels unless written approval; `testimonial` field requires client consent.
- Prices in articles must match §4 (don't cite the dead `.draft` product prices or `PricingCards.tsx`).
- Voice: professional, direct, honest; INR pricing; Gurgaon/Delhi NCR context; WhatsApp-first; Playfair-rendered headings; `.prose` formatting (h2 sections).

## 15.3 Open items needing owner confirmation

- Whether the satisfaction/money-back FAQ claims reflect current policy.
- Whether hidden testimonials/case studies may be verified & published.
- Whether `.draft` products return to the strategy (affects `/api/payment` + topics).
- Whether WP/Sanity stay in the public "Tools We Use" marquee and web-dev CMS FAQ.
- GA4/GSC access + whether sitewide analytics will be added.
- Whether blog/case-study nav links should auto-restore after first publish.

## 15.4 Everything requiring external research (not in repo)

Search volumes, keyword difficulty, CPC, SERP features, competitors, backlinks, current rankings, GSC queries — none exist in this repository.

---

## APPENDIX — KEY SOURCE FILES (post-removal)

| Area | Files |
|---|---|
| Site/SEO config | `lib/site.ts`, `lib/seo.ts`, `lib/html.ts` |
| Content data | `lib/data/{posts, case-studies, services, industries, faqs, real-estate-content, real-estate-faqs, real-estate-portfolio, real-estate-pricing}.ts` |
| Blog | `app/blog/{page, BlogGrid, [slug]/page}.tsx`, `components/sections/BlogPreview.tsx`, `components/ui/ReadingProgress.tsx` |
| Case studies | `app/case-studies/{page, CaseStudyGrid, [slug]/page}.tsx`, `components/sections/CaseStudies.tsx` |
| Routes/SEO infra | `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/not-found.tsx`, `next.config.ts` |
| Campaign | `app/real-estate-website-development/page.tsx`, `components/real-estate-campaign/*`, `components/seo/{CampaignAnalytics, LocalBusinessSchema}.tsx`, `lib/{analytics, attribution}.ts` |
| APIs | `app/api/{contact, payment, real-estate-enquiry}/route.ts` |
| Hosting | `server.js`, `.htaccess`, `.env.example`, `package.json` |
| Stale docs | `docs/setup-guide.html`, `Optimax_Studio_Website_PRD_v1.0.md`, `.windsurf/workflows/sanity-deploy.md`, `OPTIMAX-SEO-CONTENT-RESEARCH-DATA.md` |

*End of updated report. All findings derive from repository source; anything requiring live-site or owner confirmation is marked NOT VERIFIED.*
