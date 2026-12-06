# OPTIMAX STUDIO — RELEASE READINESS

**Date:** December 6, 2026 · **Head commit:** `7bfc1e7` · **Status:** ✅ READY TO DEPLOY (pending owner actions below)

Release-check only — full audit results in `OPTIMAX-PRE-DEPLOYMENT-REPORT.md`.

---

## CHECKS PERFORMED (ALL VERIFIED ON PRODUCTION BUILD)

| # | Check | Result |
|---|---|---|
| 1 | E-commerce industry URL | **Resolved.** Canonical = `/industries/retail-ecommerce` (data slug + `KEYWORD-TO-URL-MAPPING.csv` + all nav/footer/blog links). Both variants 308 → canonical: `/industries/ecommerce` (existing) and `/industries/e-commerce` (**added**, commit `7bfc1e7`). Canonical tag → `https://optimaxstudio.com/industries/retail-ecommerce`. Single canonical, link equity preserved. |
| 2 | Google Ads env naming | **Consistent.** Code reads `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` in `SiteAnalytics.tsx` and `lib/analytics.ts` (`trackLeadConversion`); matches `.env.example` and production `.env.local` keys exactly. Backward compatible — no rename needed. |
| 3 | Duplicate tracking prevention | **Safe by construction.** Scripts inject in one place (`SiteAnalytics`, mounted once in root layout). Standalone gtag loads **only when GTM is unset** (`!GTM_ID && (GA_ID \|\| ADS_ID)`) → no double GA4 page view. Meta Pixel loads once. `CampaignAnalytics` injects no scripts — it emits events only via `trackEvent`/`trackLeadConversion`; conversions fire only after backend-confirmed submit and only when ID+label are both set. |
| 4 | Production env vars | Verified present in `.env.example` and set-or-empty in `.env.local` (values not exposed): `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `FROM_EMAIL`, `TO_EMAIL`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`, `NEXT_PUBLIC_META_PIXEL_ID`. All analytics vars no-op when empty. |
| 5 | Blog publication dates | **20/20** posts = `2026-12-06` — the actual go-live date. Not backdated. |
| 6 | Rollback commit refs | Valid: `7bfc1e7` (this fix) → `21c03e4` (audit fixes) → `e8599cd` (impl. report) → `2643e5b` (SEO impl.) → `ba1d373` (pre-package checkpoint). All exist in `git log`. |
| 7 | Non-public files | Verified over HTTP: `OPTIMAX-FINAL-SEO-PACKAGE/*`, all `OPTIMAX-*.md`, `/.env.local`, `/.env.example`, `/package.json`, `/server.js`, `/next.config.ts`, PRD, `/docs/*` → **all 404** (dir requests slash-normalize then 404). Only `public/` + app routes are served. |
| 8 | Final gates | `npm run lint` → 0 errors/0 warnings · `tsc --noEmit` → clean · `npm run build` → 54 pages ✓ |

## REMAINING OWNER ACTIONS

1. Set production env vars on the server (list above) — email + Razorpay required for forms/payments; analytics optional.
2. Verify Resend delivery + Razorpay with live credentials after deploy.
3. Point `optimaxstudio.com` DNS to the server; enable HTTPS (TLS cert) + HSTS at host level.
4. Supply real GA4/GTM/Ads/Meta IDs when ready (site works fine without them).
5. Optional: stagger future post dates — current 20 share the go-live date.

## HOSTINGER DEPLOYMENT STEPS

This app needs a persistent Node process (`node server.js`) — use a **Hostinger VPS** (or any Node-capable plan); static shared hosting will not run it.

```bash
# 1. On the VPS (Ubuntu), install Node 20 LTS + git, then:
git clone <repo-url> /var/www/optimaxstudio && cd /var/www/optimaxstudio

# 2. Configure production environment
cp .env.example .env.local   # fill real values; chmod 600

# 3. Install + build
npm ci
npm run build

# 4. Run persistently (PM2 recommended)
npm i -g pm2
PORT=3000 NODE_ENV=production pm2 start server.js --name optimax
pm2 save && pm2 startup

# 5. Reverse proxy (Nginx → :3000) + TLS via Certbot
#    proxy_pass http://127.0.0.1:3000; add HSTS + gzip

# 6. Post-deploy smoke test
curl -I https://optimaxstudio.com/            # 200
curl -I https://optimaxstudio.com/blog        # 200
curl https://optimaxstudio.com/sitemap.xml    # 43 URLs
```

## ROLLBACK

```bash
pm2 stop optimax
git fetch && git reset --hard <known-good-commit>   # e.g. 21c03e4
npm ci && npm run build && pm2 restart optimax
```

Valid rollback points: `7bfc1e7` · `21c03e4` · `e8599cd` · `ba1d373` (pre-SEO checkpoint).

---
*Nothing was deployed. All checks executed on the local production build; unexecuted items are listed under Owner Actions.*
