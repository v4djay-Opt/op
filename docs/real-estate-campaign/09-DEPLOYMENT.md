# 09 — Deployment

Same pipeline as the rest of the site — nothing campaign-specific to deploy.

## Build

```bash
npm run build      # next build --webpack  (webpack pinned — see below)
npm start          # node server.js (custom host server, e.g. Hostinger)
```

The project intentionally builds with **webpack** (`--webpack` in both `dev`
and `build`) because `next.config.ts` carries a `webpack()` alias override —
Next 16 defaults to Turbopack which would ignore it.

## Environment variables to set before go-live

Required for enquiries:

```
RESEND_API_KEY=
FROM_EMAIL=        # sender verified in Resend
TO_EMAIL=          # lead inbox
```

Optional ads stack (see 06-ADS-TRACKING.md):

```
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GOOGLE_ADS_ID=
NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=
NEXT_PUBLIC_META_PIXEL_ID=
```

`NEXT_PUBLIC_SITE_URL` should be `https://optimaxstudio.com` so canonical/OG
URLs resolve correctly.

## Deploy checklist

1. Set env vars on the host (Hostinger panel / `.env` alongside the app)
2. `npm run build` → confirm `/real-estate-website-development` is `○` static
3. Restart the Node process (`server.js`)
4. Smoke-test:
   - page loads on desktop + phone
   - submit the enquiry form once → confirm the lead email arrives
   - click a package CTA → modal opens with package pre-selected
   - open `?utm_source=test&utm_campaign=smoke` → submit test enquiry →
     attribution shows in the email
5. In Google Ads/Meta: point campaign final URL at
   `https://optimaxstudio.com/real-estate-website-development` with your UTM
   template; verify the lead conversion fires once tracking IDs are set.

## Rollback

The page is additive-only. Removing `app/real-estate-website-development/`
plus the `CAMPAIGN_PATHS` entry and sitemap line fully removes the campaign;
no shared state or schema is involved.
