# OPTIMAX STUDIO
## Website SEO, Headless CMS & CRM — Product Requirements Document

**Version:** 1.0  
**Date:** 17 November 2026  
**Status:** Implementation-ready scope; live URL and technical baseline audit required before development  
**Primary website:** https://optimaxstudio.com/  
**Document owner:** Optimax Studio

> **Core decision:** Preserve the current website's established design language and any valuable search rankings. Improve UX and SEO selectively, connect the existing Next.js website to a fully headless WordPress CMS, and send enquiries to a separate custom PHP CRM. Do not rebuild or rename working pages merely to fit a proposed sitemap.

## 1. Project summary

Optimax Studio needs an English-language agency website optimized first for organic enquiries in **Gurgaon (Gurugram)** and **Gorakhpur**, then **Lucknow, Basti, Deoria, and Kushinagar**. The two primary service families are **Website Development** and **Social Media Advertising / Lead Generation**. Within Website Development, business websites, industry-specific websites and e-commerce are equally important. Other Indian markets remain open to business, but nationwide acquisition will mainly be supported by paid campaigns rather than large-scale national SEO expansion.

The existing website is built with Next.js/React and currently stores content in source code, JSON and/or MDX. WordPress is installed but is fresh, not connected and not yet placed on the intended CMS subdomain. GA4 and Google Search Console are connected, but conversion-event configuration and GSC baseline are not fully validated. Google Business Profile currently exists in Gurgaon only.

**Verification caveat:** The live site could not be rendered reliably during this document preparation. Existing page names and reported content come from the preceding discovery discussions; do not assume any example URL in this PRD already exists. The first development activity must be a source-code, crawl and GSC inventory.

## 2. Business objectives and success measures

| Objective | How it will be measured | Release requirement |
|---|---|---|
| Protect existing organic equity | Existing URL list, GSC query/page exports, backlink destinations, index status | No high-value URL changed without approved mapping |
| Improve 6-city organic visibility | Impressions, non-brand clicks, rankings by target city/service | Baselines recorded; monthly reporting ready |
| Generate qualified enquiries | Qualified CRM leads from organic traffic by service and city | Forms are delivered, attributed and deduplicated |
| Improve conversion usability | Enquiry rate by landing page; phone/WhatsApp interactions | Three visible enquiry channels; mobile QA passed |
| Enable editorial independence | Content updates through WordPress without code deployments | Editors can create, edit, preview and publish supported content types |
| Preserve and improve user experience | Core Web Vitals and accessibility checks | Target good CWV thresholds and WCAG 2.2 AA checks |

**Important:** Traffic, rank-1 positions, lead counts and revenue targets are not invented in this PRD. Numerical growth targets will be set after a minimum baseline is exported from GSC/GA4/CRM. Ranking is a goal, not a guaranteed delivery outcome.

## 3. Users and primary journeys

**Primary visitors:** owners/managers of small businesses; established companies; industry-specific firms (education, healthcare, real estate, hospitality and similar); decision-makers seeking website development or paid social lead generation.

**Journey A — Organic local visitor:** Search for a service in Gurgaon/Gorakhpur → relevant service/location page → evidence and FAQs → Get a Custom Quote / Call / WhatsApp → lead enters CRM with landing page, target city and service.

**Journey B — Industry-specific buyer:** Industry solution → relevant website-development offering → applicable anonymized project proof → custom quote form.

**Journey C — Paid national visitor:** Campaign-specific landing page → compelling offer and credibility → enquiry form → CRM source and UTM attribution. These pages may have different conversion layouts but must not create duplicate SEO doorway pages.

**Journey D — Content editor:** Sign in to WordPress → edit structured page → preview on staging → approve/publish → Next.js cache revalidation → public HTML/meta/sitemap updated.

**Journey E — Sales agent:** Sign in to PHP CRM → view incoming lead → qualify and assign → follow-up → update status → report by channel, city and service.

## 4. Scope and prioritization

**P0 — Must be in first release:** Existing-URL/SEO baseline; preserve design system; homepage and two priority service families; Gurgaon and Gorakhpur local relevance; high-value lead CTAs; secure website-to-PHP CRM API; WordPress core content models and migration; canonical/meta/sitemap/schema; form conversion tracking; mobile and functional QA.

**P1 — Soon after first release:** Four secondary-city useful pages; more anonymized case studies; industry-specific content enhancement; blog cluster program; reporting dashboard improvements; eligible Gorakhpur Google Business Profile setup.

**P2 — Based on demand and evidence:** Additional service-by-city pages; more subservice pages; advanced editorial workflow; CRM automations; more landing-page experiments; deeper call/WhatsApp conversation integrations.

**Out of scope for this release:** Full redesign, new public pricing tables, e-commerce checkout for Optimax services, a complete invoicing/ERP platform, guaranteed Google rankings, fake local offices or projects, and automatic import of private client identities.

## 5. Information architecture and navigation

**Desktop top navigation (proposed):** Home · Services · Industries · Locations · Case Studies · Insights · About · Contact · **Get a Custom Quote**.

**Mobile:** Accessible collapsible navigation; obvious quote, phone and WhatsApp routes; no persistent overlay that covers content or consent UI. A compact sticky CTA can be tested, not assumed.

### 5.1 URL principles

1. **Existing indexed or ranking URLs are authoritative.** Keep them exactly where possible, including slugs and trailing-slash behavior.
2. All routes below are **proposed patterns**, not instructions to overwrite current URLs.
3. A new page needs differentiated search intent, useful original content and internal links; never publish city-name-swap clones.
4. New service families should not cannibalize the present Website Development / Digital Marketing / Social Media pages. Assign one primary intent cluster to one canonical URL.
5. A URL change requires a documented old→new map, relevant 301/308 redirects, updated internal links and an approved rollback plan.

### 5.2 Page and route matrix

| Page or cluster | Action | Target intent | Release |
|---|---|---|---|
| Homepage `/` | Edit existing; preserve look | Brand + overall service discovery | P0 |
| Existing website-development page | Edit existing canonical URL | Website development agency/service | P0 |
| Existing social-media/digital-marketing pages | Reposition after keyword mapping | Paid social/lead generation vs broad marketing | P0 |
| Existing business-websites solution, if present | Improve; otherwise consider new | Business website development | P0/P1 |
| Existing e-commerce solution, if present | Improve; otherwise consider new | E-commerce website development | P0/P1 |
| Industry website solutions | Consolidate/reuse existing industry URLs | Schools, clinics, real estate, hotels, etc. | P1 |
| Meta Ads / paid social page | Add only if no existing URL owns intent | Meta/Facebook/Instagram advertising | P0/P1 |
| Lead generation page | Add only if distinct intent is validated | Paid lead generation service | P0/P1 |
| Gurgaon city hub | New if no equivalent exists | Web and advertising agency in Gurgaon | P0 |
| Gorakhpur city hub | New if no equivalent exists | Web and advertising agency in Gorakhpur | P0 |
| Lucknow / Basti / Deoria / Kushinagar hubs | Research-led city pages | Genuine remote service + travel coverage | P1 |
| Case studies listing + details | Improve existing; populate proof | Commercial credibility | P0 |
| About | Edit existing | Trust + verified office information | P1 |
| Contact / Custom Quote | Improve existing contact; optional quote flow | Lead collection | P0 |
| Existing pricing URL | Keep and rework or redirect only with evidence | Custom-quote guidance without public rates | P0 |
| Blog and article URLs | Keep; improve templates/taxonomy | Information + topical support | P1 |
| Privacy / Terms / thank-you | Update/add as appropriate | Compliance and conversion UX | P0 |

**Candidate URL examples ONLY:** `/locations/gurgaon/`, `/locations/gorakhpur/`, `/locations/lucknow/`, `/locations/basti/`, `/locations/deoria/`, `/locations/kushinagar/`. URL format must be decided after the crawl; an existing competing route takes precedence.

### 5.3 Location page decision rule

Start with **six useful city hub pages** where justified. Do **not** automatically generate 6 × all services. Consider a dedicated Gurgaon or Gorakhpur service-by-city page only when (a) distinct SERP intent exists, (b) sufficient unique material is available, (c) internal-link navigation is clear, and (d) no existing page already satisfies the intent. Secondary cities currently have **no local completed client projects**; show legitimate projects from elsewhere with honest labeling rather than inventing local proof.

## 6. Page-level content and design requirements

### 6.1 Global design preservation

Retain the site's existing logo, brand palette, type style, component aesthetic, visual rhythm and successful layouts unless screenshot-based audit reveals a usability/accessibility defect. No speculative recoloring or redesign. Before editing, create desktop/mobile baseline screenshots of key templates and save component inventory.

**Global components:** header, breadcrumbs where useful, responsive service cards, proof/case-study cards, FAQs, relevant internal links, footer, reusable CTA strip, consent-aware enquiry form. Buttons use consistent language: **Get a Custom Quote**, **WhatsApp**, **Call Now**. Do not show public package prices or “starting at” amounts.

### 6.2 Homepage

Retain existing high-quality visual sections but ensure the page quickly explains Website Development and Paid Social Lead Generation. Proposed sequence: hero → verified proof → two main services → website solutions → industries → anonymized results → process → office/service coverage → FAQs → final quote CTA. Sequence is adjustable if current layout performs better. Claims (e.g., client counts or website counts) require supporting evidence and consistency across all pages.

### 6.3 Service pages

Each priority service page requires a distinctive H1, clear positioning, outcomes/deliverables, intended customers, workflow, verified examples, FAQs, contextual links, and multi-channel contact options. Website-development subsections: business websites, industry websites and e-commerce. Advertising sections: Meta campaign strategy, landing pages, creatives, measurement, lead quality and reporting. Do not claim guaranteed CPL or sales.

### 6.4 City hubs

Each city hub must identify actual service availability, relevant service links, remote/on-site meeting arrangements, useful local context and accurate office status. Gurgaon is the head office with an existing Google Business Profile. Gorakhpur is a staffed home-office branch with client visits; its public-address Business Profile remains subject to signage, operating-hours, customer-facing eligibility and verification. Lucknow, Basti, Deoria and Kushinagar have **no office and no local case studies**; describe services delivered remotely with travel for meetings when needed. Do not add false local addresses, profiles or reviews.

### 6.5 Case studies and proof

Create anonymized templates with: industry category, project city where genuinely applicable, business problem, engagement scope, baseline, work completed, results, measurement timeframe, screenshots with identifying information removed, methodology/limitations, and related service CTA. Do not publish client names, identifiable URLs, logos or private metrics without approval. Results must be traceable to authentic evidence.

### 6.6 Contact and custom quote

Provide short accessible forms with: name, phone, email optional or required based on funnel test, business type, service, target city, project brief, privacy consent, hidden source/UTM/landing-page fields. Server validates all inputs. After a real success, display confirmation and send one lead to CRM; a click on Submit alone is **not** a conversion. Provide click-to-call and WhatsApp with a prefilling option, but do not treat clicks as proven sales conversations.

## 7. SEO requirements

### 7.1 Before edits — baseline capture

- Export available Search Console pages, queries, impressions, clicks, CTR, average position, indexing and sitemap status; record date windows and low-data limitations.
- Crawl all HTTP routes including redirects, 404s, canonicals, metadata, H1, internal links, status codes and robots directives.
- Snapshot URLs with external links, organic traffic, form enquiries and existing on-page content.
- Audit exact page-to-query intent for priority services and all six cities with SERP and Keyword Planner evidence.
- Record “keep / improve / merge / redirect / create” decision for **every** known URL before implementation.

### 7.2 Technical SEO acceptance

- Important public pages have crawlable, server-rendered HTML and proper HTTP 200 status.
- One correct canonical per indexable page; consistent host and slash policy; noncanonical variants redirected or canonically consolidated.
- Unique editable title and meta description, correct heading order, descriptive breadcrumbs and contextual anchor text.
- Automated sitemap contains only canonical indexable public URLs; robots.txt does not accidentally block critical resources.
- JSON-LD follows visible facts: Organization globally; LocalBusiness where accurate; BreadcrumbList and Article where relevant. Do not assume FAQ rich results are available.
- WordPress content paths, staging, admin and duplicate public views do not appear as indexable copies of Next.js pages.
- Error pages use real 404/410 where appropriate; changed URLs use relevant server-side permanent redirects.
- Open Graph/Twitter image fields are managed; images have dimensions, alt text where meaningful and optimized formats.
- No automatic location-based redirects or cloaking; an English-language site is sufficient without unnecessary `hreflang`.

### 7.3 Internal linking

Homepage → primary services and key cities; service pages → relevant industries/cities/case studies; city hubs → appropriate canonical service pages; case studies → service and city hubs where legitimately relevant; articles → relevant service pages; no orphaned priority pages.

### 7.4 Local SEO operations

Gurgaon: verify business name, address/contact, hours, categories, website URLs, photos, genuine reviews, landing page and structured data consistency. Gorakhpur: establish office eligibility and permanent signage first; then create a legitimate separate listing if eligible and approved. Both may use the same contact number. Secondary cities: organic landing pages only until genuine office eligibility changes; no fictional listings.

## 8. Headless WordPress CMS requirements

### 8.1 Technical architecture

**Public site:** existing Next.js frontend on `optimaxstudio.com`.  
**Private editorial stack:** WordPress on proposed `cms.optimaxstudio.com` (DNS and hosting configuration pending).  
**Content API:** WPGraphQL or equivalent supported API.  
**Lead operations:** separate PHP CRM; do not use WordPress as the primary lead database.

The WordPress install is currently fresh, with no content, and not connected. Do not assume an app router or pages router until repository review. Verify hosting, PHP runtime, Node runtime, TLS, reverse proxy and deployment approach before subdomain setup.

### 8.2 WordPress content models

| Type | Required fields / behavior |
|---|---|
| Global Settings | Logo reference, menus, phone/WhatsApp, addresses, social links, default metadata |
| Pages | Public URL path, page template, modular sections, hero, SEO and publish status |
| Services | Canonical URL, service family, features, FAQ, related industries, related cases, SEO |
| Industries | Industry challenges, services, examples, FAQs, CTA and SEO |
| Locations | City, office-status category, coverage, unique copy, local FAQs, related services, SEO |
| Case Studies | Anonymous title, city if applicable, challenge, solution, metrics, dates, approved media |
| Articles | Title, excerpt, author, categories, related services, hero image, SEO |
| FAQs | Question, answer, applicable entity references, editorial status |
| Redirects | Source path, destination, HTTP code, reason, owner, date, audit record |
| Forms/CTAs | CTA labels and consent copy; no storage of sensitive leads in public content API |

Fields must have validation, slug uniqueness, preview, revisions, role-based access and protected draft content. Editors can create and change pages via WordPress without changing source code for every new page. Frontend must control canonical tags, HTML output, JSON-LD and sitemap from CMS data.

### 8.3 Content migration workflow

Inventory code/JSON/MDX content → export copy, metadata, images and route paths → create mapped WordPress entries → validate parity in preview → perform QA against saved source snapshots → switch frontend content source behind feature flag or controlled deployment → revalidate caches → monitor search and CRM. Never expose unfinished WordPress pages as duplicate search results.

**Publishing behavior:** draft/preview states protected; publish/unpublish webhook with authentication; targeted cache invalidation; safe fallback if CMS temporarily unavailable; content failures logged; scheduled backups and restore test.

## 9. Custom PHP CRM specification

**Preferred implementation:** Laravel (PHP) + MySQL/MariaDB on an isolated service, proposed at `crm.optimaxstudio.com`. Separate authentication, database users and permissions from WordPress. The final framework choice depends on hosting/runtime verification.

### 9.1 Lead API contract

**Endpoint (illustrative):** `POST /api/v1/leads` — backend-to-backend only, authenticated.  
**Required:** name, valid phone, selected service, enquiry text or business requirement, page URL, consent flag and request timestamp.  
**Optional:** email, intended city, campaign attribution, UTM source/medium/campaign/content/term, referrer, GCLID where consent and policy permit, WhatsApp origin, click identifier, anonymized session ID.  
**Response:** success flag and lead ID. Never expose CRM API tokens to the browser.

Implement server-side validation and sanitization, spam controls, rate limits, idempotency key/deduplication, strict CORS where appropriate, reliable error logging, consent/privacy handling and failure retry alerting. A submission should be recorded exactly once even if the user retries. No secret keys or personal lead data in analytics payloads.

### 9.2 CRM MVP modules

- Lead inbox, filters/search, source/city/service fields and contact history.
- Stages: New → Contacted → Qualified → Proposal Sent → Won/Lost (admin-configurable).
- Assignment, next follow-up date, reminders, notes and activity log.
- Dashboard: incoming leads, qualified leads, conversion by source, city and service, follow-up backlog.
- User roles: admin, sales user; least-privilege access, audit log and export permissions.
- Manual call/WhatsApp outcome recording; actual conversations require future platform integrations.

## 10. Analytics, attribution and reporting

GA4 and Search Console are connected, but verify installation, duplicate tags, consent setup, referral exclusions and actual event configuration. Define:

| Event | Trigger / treatment |
|---|---|
| `generate_lead` | Server-confirmed successful enquiry form, once per lead |
| `click_whatsapp` | WhatsApp button click; engagement event, not validated lead |
| `click_phone` | `tel:` click; engagement event, not completed call |
| `click_get_quote` | Quote CTA click; micro-conversion |
| `form_start` | First eligible form interaction |
| `lead_qualified` | Server-side/offline event only if CRM-to-analytics consent and matching setup permit |

UTMs/referrer/landing page flow to CRM with clear attribution precedence and safe data retention. Build monthly reports for first-priority vs secondary cities, service categories, organic vs paid, qualified leads and high-converting landing pages. Google Ads conversion import is a separate controlled integration, not assumed to be present.

## 11. Nonfunctional and quality standards

**Performance targets:** Core Web Vitals measured at the 75th percentile of real user visits: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. Apply appropriate caching, image/font optimization, lean scripts and server-rendered critical content; determine budgets after real baseline data.

**Accessibility:** WCAG 2.2 AA as design/engineering target; keyboard navigation, focus visibility, contrast, semantic headings, labeled forms, screen-reader errors and accessible menus.

**Security:** HTTPS/TLS, least-privilege roles, login hardening and MFA for staff, secure secrets, regular WordPress/plugin updates, API authentication, audit logs, backups, data minimization, consent and privacy notices. Protect staging with authentication; noindex alone is insufficient to protect confidential content.

**Reliability:** Daily backups with retention policy and tested restoration; uptime monitoring; deploy rollback; CMS/CRM error alerts; documented ownership of DNS, hosting and certificates.

**Compatibility:** Major modern desktop/mobile browsers; responsive experiences from 320px up to large desktop widths; no blocking horizontal overflow; tested on actual or emulated touch devices.

## 12. Release plan, dependencies and rollout gates

| Phase | Deliverables | Must pass before next phase |
|---|---|---|
| 0 — Audit & Baseline | URL inventory, search baseline, mobile screenshots, content backup, keyword-to-URL map | All high-value routes classified and signed off |
| 1 — UX & Content | Approved design changes, core page copy, quote flows, anonymized case-study evidence | UI review, content/legal review and conversion test cases |
| 2 — CMS Foundation | WordPress subdomain, API, content models, editorial preview and migration | Draft security, publishing, metadata and parity tests |
| 3 — CRM & Tracking | PHP CRM MVP, secure form API, attribution, GA4 events | Successful/failed submission and duplicate tests |
| 4 — Local SEO | Gurgaon/Gorakhpur hubs; secondary hubs as content becomes ready | No duplicate intent, false claims, or missing links |
| 5 — Staging QA & Launch | SEO crawl comparison, redirect map, accessibility/performance checks | Release acceptance checklist signed off |
| 6 — Post-launch | GSC monitoring, indexability, lead dashboard, editorial schedule | Incidents fixed and growth backlog prioritized |

**Dependencies not yet supplied or verified:** complete source repository, router type, current production crawl, access to GSC/GA4, approved office address/hours/signage details, evidence and permission boundaries for case studies, WordPress/Hostinger runtime details, business contact number confirmation, and final CRM operator roles. These are implementation inputs, not reasons to rewrite approved business scope.

## 13. QA and acceptance criteria

### 13.1 SEO-safe release blockers (all required)

- [ ] Source URL baseline exported and signed off.
- [ ] All high-value existing public URLs continue to work, or have approved relevant server-side redirects.
- [ ] No accidental `noindex`, robots block or canonical to CMS/staging on production pages.
- [ ] Public sitemap lists only live, indexable, canonical URLs.
- [ ] Meta titles/descriptions, headings, breadcrumbs, Open Graph and structured data pass route-template tests.
- [ ] No duplicate city pages or unverified local office/project claims.
- [ ] Existing page content is preserved or explicitly approved for improvement.

### 13.2 UX and content acceptance

- [ ] Existing visual identity retained; redesign only where approved from a screenshot-based review.
- [ ] Every primary service and city page has visible Quote, WhatsApp and Call routes where applicable.
- [ ] No public package prices or invented pricing promises remain in active copy.
- [ ] Forms work at mobile width; validation/errors are accessible and confirmation is clear.
- [ ] All case-study results have real provenance and client identity is anonymized.
- [ ] Gurgaon/Gorakhpur vs secondary city office status is accurately represented.

### 13.3 CMS/CRM and tracking acceptance

- [ ] WordPress editors can draft, preview, publish and edit all in-scope content types.
- [ ] A publish action updates Next.js content, metadata and sitemap without manual source-code changes.
- [ ] CMS draft/admin content is not publicly indexed.
- [ ] Successful enquiry creates one CRM lead with expected service, city and attribution values.
- [ ] Invalid, duplicate, spam and API-failure cases have controlled behavior and logs.
- [ ] GA4 records verified events once and does not receive private lead details.
- [ ] A rollback restores the previous working site if critical deployment issues arise.

## 14. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Existing rankings fall after migration | Preserve URLs, baseline crawl, canary QA, redirects only where essential, post-launch GSC monitoring |
| City pages flagged as thin/doorway | Research-led page creation; distinct local value; no bulk templates with city swaps |
| WordPress and Next.js duplicate public pages | Auth-protect editorial surfaces; noindex where publicly accessible; canonical/sitemap only from public frontend |
| SEO cannibalization among marketing pages | Keyword-to-URL ownership map before creating new services |
| CRM lead loss/duplication | Idempotent server API, queues/retries where appropriate, observability and test cases |
| Client privacy breach | Approved anonymous proof, scrub images/URLs/metrics, restricted CMS fields |
| Current design quality degrades | Screenshot baseline, component reuse, mobile reviews and sign-off before shipping |
| Hostinger/runtime limitations | Confirm actual hosting architecture, runtimes and TLS before deployment |

## 15. Decisions recorded

1. Website language: **English only**.
2. Organic geography: **Gurgaon and Gorakhpur first**; **Lucknow, Basti, Deoria and Kushinagar second**.
3. Main service SEO focus: **Website Development** and **Social Media Advertising / Lead Generation**.
4. Website Development subcategories: **business, industry-specific, e-commerce — equal importance**.
5. Wider India: accept enquiries; primarily supported by **paid acquisition**.
6. Design: **preserve and refine**; no blanket redesign.
7. Pricing: **hide public amounts; use Get a Custom Quote**.
8. Enquiry channels: **WhatsApp, phone and forms**, shared contact number across the two offices.
9. CMS: **full headless WordPress**, currently installed but fresh and not connected.
10. Frontend: existing **Next.js/React**; router type may be confirmed later.
11. CRM: **separate custom PHP CRM**, not WordPress lead management.
12. Case studies: completed projects and measurable results exist in Gurgaon and Gorakhpur, but **client names must remain private**.
13. Four secondary cities: **no local completed projects**; online delivery with travel for client meetings.
14. GBP: **Gurgaon exists**; Gorakhpur requires eligibility/signage verification before a public-address listing.
15. Analytics: **GA4 and GSC connected**; event tracking not yet confirmed.

## 16. Source references and interpretation

- Google Search Central — Site moves with URL changes: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google Search Central — Spam policies / doorway abuse: https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central — Local business structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- WPGraphQL — Custom post types: https://www.wpgraphql.com/docs/custom-post-types
- WPGraphQL — Security: https://www.wpgraphql.com/docs/security
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Google Web Vitals: https://web.dev/articles/vitals

**This PRD is a scope and acceptance baseline, not a completed technical audit.** Implementation must begin with a verified URL/site inventory and source/repository review. No ranking outcomes are guaranteed.
