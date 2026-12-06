# Completion and validation

| Deliverable | Verified count |
|---|---:|
| Complete article drafts | 20 |
| Total article body words | 23,883 |
| Distinct WebP covers | 20 |
| TypeScript content files | 1 |
| TypeScript Post records | 20 |
| New research documents and data tables | 10 |
| Previous handoff documents preserved | 7 |
| Future roadmap topics | 100 |
| Internal links checked against the route catalogue | 116 |
| Source-link occurrences checked for valid HTTPS format | 43 |
| Raw Planner observations reconciled | 49,613 |
| Deduplicated keyword/geography pairs | 37,847 |
| Shortlisted terms with an exact match | 61 |
| Editorial candidates lacking an exact match | 34 |
| Public competitor evidence | 13 workbook domains plus 3 additions |
| Workbook competitors with unresolved source pages | 2 |

Word counts include article headings, prose, examples, tables, FAQs and CTAs. Titles, related-guide links and references are excluded. Covers are 1,200 × 675 WebP, 50,864–92,082 bytes each, with alt text, correct file paths and verified hashes.

| ID | Guide | Body words | WebP bytes |
|---:|---|---:|---:|
| 1 | Real Estate Website Development Cost in India: A Buyer’s Guide | 1,256 | 80,024 |
| 2 | Essential Real Estate Website Features for Builders and Brokers | 1,223 | 86,088 |
| 3 | Real Estate Agent Website Design: Turn Property Searches into Conversations | 1,209 | 77,690 |
| 4 | Real Estate Landing Page Design: A Practical Project Launch Checklist | 1,201 | 90,594 |
| 5 | Property Listing Website Development: Catalogue or Full Portal? | 1,194 | 92,082 |
| 6 | Real Estate Lead Generation: Connect Your Website to the Sales Process | 1,181 | 69,038 |
| 7 | Website Development Cost in India: How to Budget for a Business Website | 1,186 | 66,964 |
| 8 | How to Choose a Website Development Company for Your Business | 1,198 | 71,448 |
| 9 | Website Redesign Cost: What to Fix Before Rebuilding Your Site | 1,213 | 70,266 |
| 10 | E-commerce Website Development Cost in India: Plan Beyond the Storefront | 1,180 | 78,738 |
| 11 | Manufacturing Website Design: A B2B Enquiry Checklist | 1,176 | 64,130 |
| 12 | SEO Services Cost in India: What Should a Monthly Package Include? | 1,191 | 62,782 |
| 13 | SEO-Friendly Website Design: A Checklist Before Launch | 1,203 | 68,080 |
| 14 | Local SEO for Small Businesses: A Gurugram and Delhi NCR Checklist | 1,177 | 70,554 |
| 15 | Custom CRM Development: When Should Your Business Build Its Own CRM? | 1,196 | 59,922 |
| 16 | Custom Software Development Cost in India: How to Scope a Reliable Estimate | 1,186 | 54,704 |
| 17 | Web Portal Development: A Practical Guide to Roles and Workflows | 1,185 | 69,496 |
| 18 | Google Ads vs Facebook Ads: Which Fits Your Business Enquiry Goal? | 1,181 | 50,864 |
| 19 | Landing Page Optimization: Improve the Path from Visit to Enquiry | 1,184 | 60,044 |
| 20 | Social Media Management Cost in India: Compare Scope, Not Post Count | 1,163 | 78,678 |

## Tests completed

- Both source archives passed integrity checks. The workbook's eight sheets were parsed and reconciled.
- Checked 20 distinct slugs against editorial files, the related-guide links, route catalogue, TypeScript HTML and matched cover files.
- All twenty TypeScript records passed a strict type check against the reported Post interface in a standalone merge fixture. This verifies the data shape, not the real application's runtime.
- Checked HTML tag balance, tag and attribute allowlist, headings, URL schemes, metadata uniqueness and length, draft flags and asset sizes/digests.
- Confirmed cover composition by visually inspecting all five source sheets. Decoded each WebP and verified dimensions.
- Verified the original seven handoff files were preserved byte-for-byte. Rechecked all output archive entries at packaging.

## Remaining blockers and release tasks

- The real updated Next.js source checkout was unavailable. Run Cursor integration, the actual build, template rendering, mobile crop and table checks, indexability, sitemap verification and form/analytics tests there.
- Two competitor pages, GRN IT Solutions and Zoom Digital, could not be retrieved. They remain workbook-only references.
- Keyword Planner estimates are coarse. Exact terms without exported metrics remain unverified. Search Console, first-party rankings and conversion baselines were unavailable.
- Confirm current quote details, package inclusions and dates before changing the draft flags. Production publishing and deployment remain under owner control.
