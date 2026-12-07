# OPTIMAX STUDIO — FINAL PRODUCTION CLEANUP, SECURITY HARDENING & RELEASE AUDIT

**Date:** 2026-12-07 · **Environment tested:** local production (`NODE_ENV=production node server.js`, :3100) · **Status:** READY pending owner items below

---

## 1. CLEANUP SUMMARY

| Metric | Before | After |
|---|---|---|
| Root-level items (excl. node_modules) | 26 | 13 |
| Vulnerabilities (`npm audit`) | 8 (1 critical, 6 high, 1 mod) | **0** |
| `razorpay` npm dep + axios chain | present, **unused** | removed |
| `next` | 16.2.6 (critical advisories) | **16.5.0** (minor bump, same major) |
| Dead components | LogoStrip, PricingCards, RazorpayButton | removed (zero live refs; verified incl. dynamic) |
| Boilerplate SVGs | file/globe/next/vercel/window.svg | removed (zero refs in code/manifests) |
| `.draft/` product pages + docs/ + favicon/ | in repo | archived externally |
| JSON-LD `</script>` breakout guard | absent | `replace(/</g,"\u003c")` on all **8** injection points |

**External archive:** `/Applications/XAMPP/xamppfiles/htdocs/optimax-dev-archive-2026-12-07/` (2.6 MB, 14 items — all reports, PRD, research, `OPTIMAX-FINAL-SEO-PACKAGE/` incl. the 100-blog roadmap for future content, `.draft/`, `docs/`, `favicon/`). No secrets copied — archive contains only .md/research/html/draft-code. Verified before removal: all 20 article bodies live in `lib/data/seo-posts.ts`, all 20 covers in `public/images/blog/`, all portfolio/case-study shots in `public/images/` — the SEO package was only a source staging area.

**Rollback:** every prior state is a git commit (`git log`); archive holds removed docs verbatim; `git checkout <sha>` restores any file.

## 2. SECURITY FINDINGS

| ID | Sev | Item | Evidence | Remediation / status |
|---|---|---|---|---|
| F1 | **Critical (fixed)** | `next@16.2.6` — 25 advisories (RCE in image-opt, SSRF in Server Actions, cache poisoning…) | `npm audit` | → **16.5.0** (same major, zero breaking changes; build+full crawl green) |
| F2 | High (fixed) | axios chain via unused `razorpay` package | `npm ls axios` | dep removed — payment route uses raw `fetch`, not the SDK |
| F3 | High (fixed) | postcss & sharp nested under next | npm audit | resolved by the 16.5.0 upgrade |
| F4 | Medium (fixed) | JSON-LD could break out of `<script>` via `</script>` in data | 8 raw `JSON.stringify` injections | `\u003c` escaping applied to all 8 |
| F5 | Low — **owner decision** | `POST /api/payment` publicly reachable but has **no live caller** (RazorpayButton existed only in archived `.draft/`) | code search | **RESOLVED 2026-12-07** — removed with owner approval; see §7 Corrections Round 2 |
| F6 | Low | In-memory rate limiting is per-process — under Passenger multi-process it's best-effort | route code | Documented in README; adequate for current volume; upgrade path = Passenger sticky or store |
| F7 | Info | `x-forwarded-for` trusted for rate-limit keying — spoofable only to *bypass* limits, not to affect others | route code | Behind Passenger, XFF comes from the front proxy; acceptable. Hardened note added |
| F8 | Info | HSTS absent — requires verified full-domain HTTPS incl. subdomains | headers audit | Host-level (cPanel) task post-launch; intentionally not preloaded |
| F9 | Passed | Contact/enquiry forms — honeypot, 5/min limit, dedupe (phone+package 10min), field caps, email regex, allowlisted packages, `escapeHtml` on all interpolated fields, generic errors | live tests below | No changes needed |
| F10 | Passed | `dangerouslySetInnerHTML` usage — 4 content fields (bodyHtml, overviewHtml, challengeHtml, campaign HTML) all render **trusted local TypeScript** compiled at build; zero user-controlled input reaches them | grep + source review | Trust model sound; if any future field becomes user-sourced, sanitize before render |
| F11 | Passed | Secrets — `.env.local` never git-tracked (verified `git ls-files`); `.gitignore` covers `.env*`; `.env.example` placeholders only; no `NEXT_PUBLIC_` on private keys; no secrets in client bundle path | git + file audit | Clean |

## 3. LIVE TEST RESULTS (all executed on the production build)

- **Routes:** 34/34 → 200 (all 20 blogs, 11 case-study routes, 5 services, 7 industries, campaign, payment-success, sitemap, robots)
- **Sensitive files over HTTP:** `/.env`, `/.env.local`, `/.git/config`, `/package.json`, `/server.js`, `/.htaccess`, `*.tsbuildinfo`, report files → **all 404**
- **Path traversal** `/%2e%2e/%2e%2e/etc/passwd` → 404 · **unknown path** → 404
- **API:** GET /api/contact → 405 · empty body → 400 · 5000-char name + bad email + `<script>` payload → 400 · honeypot → 200 silently dropped · 8 rapid enquiries → 400×5 then **429×3** (limit fires) · payment invalid amount → 400 · valid amount without keys → 503 (no external call possible)
- **Headers:** CSP set (GA/GTM/Ads/Meta/Razorpay/cal.com scoped, `frame-ancestors 'self'`) · `X-Content-Type-Options: nosniff` · Referrer-Policy · Permissions-Policy
- **Images:** blog cover sample 200 (full 20-cover + portfolio sweep verified 200 in the prior module audit; public/ untouched since)
- **Regression:** `tsc --noEmit` clean · `eslint` clean · `next build` green — all routes prerendered on 16.5.0
- **SEO preserved:** sitemap.xml + robots 200, all JSON-LD still emitted (verified in served HTML), no route removed, canonicals unchanged
- **Analytics:** unchanged — SiteAnalytics delegating by href; no new scripts; no PII in payloads (contact data never sent to GA events)

## 4. DEPLOYMENT PACKAGE

Allowlist documented in `README.md`: `app/ components/ lib/ public/ .htaccess next.config.ts package.json package-lock.json postcss.config.mjs server.js tsconfig.json` + `.next/` if the host runs the artifact, plus env values via panel (not files). Excludes: `.git`, `.env*`, node_modules (if host installs), archives, tsbuildinfo, OS files.

## 4b. SECOND-PASS ADDITIONS (2026-12-07)

- **F12 Medium (fixed):** API routes accepted unbounded bodies — 5MB JSON parsed before rejection. `Content-Length > 64KB → 413` guard added to all 3 POST routes; retested: 5MB → **413**.
- **Images optimized:** 5 service hero PNGs (1.2–1.5MB each, 6.9MB total) → WebP q82 = **334KB total (~95% smaller)**, refs updated, PNGs removed. Served `image/webp` 200.
- **Extended secret scan:** `.env.local` never in git history (`git log --all` empty); zero key patterns (re_, rzp_live, key secrets, PEM) in `.next/static` client chunks.
- **Sourcemaps:** 137 `.map` files exist locally in `.next` but return **404** over HTTP — not publicly exposed.
- `og/*.jpg` confirmed referenced (service-page OG images) — kept. `-process.jpg` series referenced — kept.

## 5. REMAINING OWNER ITEMS

1. Approve/remove `/api/payment` + `/payment/success` (F5) — no live caller
2. Enable HSTS at host level once domain/subdomain HTTPS verified (F8)
3. Supply real case-study durations (field wired, intentionally empty — spec forbids fabricated timelines)
4. Confirm real WhatsApp/`cal.com` destinations are final

## 6. RECOMMENDATION

**Release-ready.** No known critical/high unremediated issue; `npm audit` = 0 across 372 packages. F5–F8 are documented low/info items with owner actions. Nothing deployed automatically.

**Not claimed:** zero-vulnerability status — audit covers known advisories on installed versions only; dependencies should be re-audited at deploy time.

## 7. CORRECTIONS ROUND 2 (2026-12-07 — owner-directed)

| # | Correction | Evidence |
|---|---|---|
| C1 | **Archive relocated outside htdocs** → `~/Documents/optimax-dev-archive-2026-12-07` | `ls` verified: 13 items, 2.6MB; nothing matching remains under htdocs |
| C2 | **Razorpay fully removed** (owner-approved) | `app/api/payment/` + `app/payment/` deleted → both return 404; `RAZORPAY_*` removed from `.env.example`/`.env.local`; `checkout.razorpay.com`/`api.razorpay.com` removed from CSP script-src/frame-src/connect-src. Marketing copy mentions (pricing FAQ, integrations icon grid, privacy disclosure) kept intentionally — they describe client services, not site function |
| C3 | **JSON-LD escaping verified** — all 8 `JSON.stringify` injections use `.replace(/</g,"\u003c")`; zero unescaped remain | grep census: 8 escaped / 0 raw |
| C4 | **Regression test added** — `scripts/regression-test.mjs` (no deps): full sitemap crawl + headers + sensitive-file probes + 9-check API battery | executed: **21/21 pass** |
| C5 | **Real body-size enforcement** — `lib/api/request-guard.ts` streams the body with a hard 64KB cap enforced during the read; forged/missing Content-Length and chunked bodies cannot bypass; drains without storing so clients receive clean 413 (no RST); malformed JSON → 400 | live: 200KB declared → 413; chunked no-length → 413; `{}` → 400 |
| C6 | **Trusted-proxy hardening** — `clientIp()` takes the LAST XFF entry (appended by Passenger/Apache; earlier entries client-controlled) + charset/length validation, `"direct"` fallback; rate/dedupe maps bounded (>5000 → clear) to prevent memory growth | live: 6th request from fixed IP → 429 |
| C7 | **Full git-history secret scan** — `git log -all -p` scanned for key/token patterns (Resend, Razorpay, PEM, AWS, Slack) | **0 matches** across all commits |
| C8 | **Dependency re-audit** — `npm audit --omit=dev` on next@16.5.0 | **0 vulnerabilities** |
| C9 | **Route-count reconciliation** — prior "34/34" was the enumerated sample; authoritative count = sitemap crawl: **55 public URLs, all 200** (verified every run by the regression script) | regression output §1 |
| C10 | Gates re-run post-corrections | lint clean · `tsc --noEmit` clean · `next build` green · prod restart verified |

**Owner approvals recorded:** Razorpay removal (this round). Still open: host-level HSTS, real case-study durations.
