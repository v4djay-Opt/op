# 06 — Ads Tracking (Google Ads / GA4 / Meta)

## How it works

`components/seo/CampaignAnalytics.tsx` loads each platform's script **only when
its env var is set**. Nothing loads by default — no fake IDs, no stray scripts.

`lib/analytics.ts` provides:

- `trackEvent(name, params)` → `dataLayer.push` (GTM) + `gtag('event')` (GA4)
  + `fbq('trackCustom')` (Meta). Safe no-ops when nothing is installed.
- `trackLeadConversion(packageId)` → Google Ads `gtag('conversion')` +
  Meta `fbq('track','Lead')` + `lead_form_submit_success`. **Only fires after
  the backend confirms a successful submission.**

## Owner-side setup

Set env vars in `.env.local` / hosting panel, then redeploy:

```
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX           # preferred: manage GA4 + Ads inside GTM
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX           # standalone GA4 (ignored when GTM set)
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXX   # gtag config + conversion id
NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=AbC-D_efG-hijKlmN  # conversion label
NEXT_PUBLIC_META_PIXEL_ID=1234567890123456
```

- **Recommended:** install only `NEXT_PUBLIC_GTM_ID` and configure
  GA4/Ads/Meta tags inside GTM. `trackEvent` pushes to `dataLayer` — map the
  custom events to tags in GTM.
- **Google Ads conversion:** create a conversion action in Google Ads → the
  `send_to` is `NEXT_PUBLIC_GOOGLE_ADS_ID/NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`.
- **Meta Conversions API:** not implemented (requires a server secret). The
  browser pixel covers client-side events.

## Fired events

| Event | When | Params |
|---|---|---|
| `campaign_page_view` | page load | `page` |
| `portfolio_view` | portfolio section first in view | — |
| `portfolio_filter` | category tab click | `category` |
| `portfolio_preview` | screenshot preview opened | `project` |
| `portfolio_live_website_click` | live-site link | `project` |
| `pricing_view` | pricing section first in view | — |
| `package_selected` | package CTA opens modal | `package`, `cta_source` |
| `enquiry_modal_open` | any quote CTA | `package`, `cta_source` |
| `lead_form_start` | first form focus | `package`, `cta_source` |
| `lead_form_submit_success` | backend-confirmed submit | `package` |
| `whatsapp_click` | any WhatsApp link | `cta_source` (+`package` on cards) |
| `phone_click` | any tel: link | `cta_source` |
| `faq_expand` | FAQ item opened | `question` (truncated) |

WhatsApp/call clicks are **not** reported as leads — only confirmed form
submissions fire the Ads conversion.

## Privacy

- No PII (name/email/phone) is ever sent as an event parameter.
- Attribution stays client-side until a user actively submits the form.
- Consent: this page loads trackers only when you configure the IDs; if you add
  a consent banner later, gate `CampaignAnalytics` behind it.

## CSP (already updated in next.config.ts)

```
script-src  + connect.facebook.net          (Meta Pixel)
frame-src   + www.googletagmanager.com      (GTM noscript iframe)
connect-src + google-analytics.com, analytics.google.com,
              region1.google-analytics.com, connect.facebook.net,
              facebook.com                  (beacons)
img-src     already permits https:          (pixels)
```
