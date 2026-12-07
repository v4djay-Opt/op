# Optimax Studio Website

Production Next.js website for Optimax Studio — services, industries, portfolio,
10 case studies, 20 SEO articles, and the `/real-estate-website-development`
campaign landing page.

## Stack

- Next.js 16.5 (App Router, static prerender) + React 19 + TypeScript
- Tailwind CSS 4 · lucide-react / @tabler/icons-react / simple-icons
- Framer Motion, GSAP · Resend (contact emails) · Custom `server.js`
  (Hostinger Passenger / liteSpeed Node)

## Commands

```bash
npm run dev          # dev server
npm run build        # production build (.next)
npm run lint         # eslint
npx tsc --noEmit     # typecheck
PORT=3100 NODE_ENV=production node server.js   # local production server
```

Restart `server.js` after every build — the server caches chunk references.

## Content management (no CMS)

All content lives in TypeScript data files under `lib/data/`:

- `seo-posts.ts` — 20 blog articles (bodyHtml, metadata, covers in `public/images/blog/`)
- `services.ts` · `industries.ts` · `case-studies.ts` · `portfolio.ts`
- `real-estate-landing.ts` — campaign data (packages, packagesConfig)

Edit data files → `npm run build` → restart `server.js`.

## Environment (.env.local, never commit)

- `RESEND_API_KEY` (required for forms), `FROM_EMAIL`, `TO_EMAIL`
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (only if payment endpoint enabled)
- `NEXT_PUBLIC_GA_ID` etc. — public analytics identifiers only

See `.env.example`. Private secrets must never use `NEXT_PUBLIC_`.

## Deployment (Hostinger Passenger)

Serve `server.js` via Passenger (see `.htaccess`). Deploy only:

    app/  components/  lib/  public/  .env.production values (env, not files)
    .htaccess  next.config.ts  package.json  package-lock.json
    postcss.config.mjs  server.js  tsconfig.json  .next/ (if host does not build)

Never deploy: `.env*`, `.git`, `node_modules` (if host runs `npm install`),
reports/research archives, `*.tsbuildinfo`, OS files.

Security: CSP + headers in `next.config.ts`; HSTS must be enabled at the
host level once the full domain/subdomain setup is verified. Rate limiting in
API routes is per-process — under Passenger multi-process it is best-effort.
