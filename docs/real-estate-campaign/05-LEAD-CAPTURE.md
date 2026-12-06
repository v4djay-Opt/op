# 05 — Lead Capture & Enquiry Pipeline

## Flow

```
EnquiryForm (section #enquiry or EnquiryModal)
        │  POST /api/real-estate-enquiry
        ▼
validation → honeypot check → rate limit → duplicate guard → Resend email
        │                                                        │
        ▼                                                        ▼
success state shown ONLY on HTTP 200                    to: TO_EMAIL
```

## Endpoint

`app/api/real-estate-enquiry/route.ts` — mirrors `/api/contact`'s posture:

- **Rate limit:** 5 requests / minute / IP (429)
- **Honeypot:** hidden `site_url` field — silently accepts & drops bots
- **Duplicate guard:** same phone + package within 10 min → 409
- **Validation (server):** required fields, 10-digit mobile (strips +91),
  optional email format, business type + package whitelisted from the data
  files, field length caps
- **Escaping:** every interpolated value is HTML-escaped before emailing
- No data is stored; submissions are forwarded by email only

## Required env vars

```
RESEND_API_KEY=      # Resend API key (resend.com)
FROM_EMAIL=          # verified sender, e.g. leads@optimaxstudio.com
TO_EMAIL=            # inbox that receives enquiries
```

Without `RESEND_API_KEY` the endpoint returns **503** and the form shows an
error — it never fakes a success.

## Form fields

Required: Full Name, Mobile Number, Business Name, Business Type, Preferred
Package. Optional: Email, City, Existing Website, Additional Requirements.

Business types & package options come from
`lib/data/real-estate-content.ts` (`BUSINESS_TYPES`) and
`lib/data/real-estate-pricing.ts` (`PACKAGE_OPTIONS`) — server and client share
them, so the lists can never drift apart.

## Campaign attribution

`lib/attribution.ts` captures on first page view (sessionStorage, first-touch
wins): `utm_source/medium/campaign/content/term`, `gclid`, `fbclid`,
landing page URL, referrer, plus `ctaSource` (which button opened the form —
`hero`, `header`, `pricing-card`, `sticky-cta`, `final-cta`, `form-section`).

All of it lands in the enquiry email's "Campaign Attribution" table. Nothing
else is collected — no cookies, no fingerprinting.

## Modal triggers

`openModal(packageId?, ctaSource?)` from `EnquiryContext` — used by header,
hero, pricing cards, mobile sticky bar and final CTA. Accessibility: focus
trap, ESC closes, `aria-modal`, focus restored on close.
