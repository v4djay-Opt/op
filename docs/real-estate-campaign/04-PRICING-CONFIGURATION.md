# 04 — Pricing Configuration

**Single source of truth:** `lib/data/real-estate-pricing.ts`

Everything that displays price reads from this file:

- the four pricing cards (`PricingSection.tsx`)
- the expandable comparison table (`PricingComparison.tsx`)
- the enquiry form "Preferred Package" dropdown (`PACKAGE_OPTIONS`)
- the "Selected package" line in the enquiry modal (`packageLabel`)
- package-specific WhatsApp messages (`whatsappPackageMessage`)
- analytics `package_selected` / lead conversion payloads

Never hardcode a price inside a component.

## Edit a package

```ts
{
  id: "professional",            // stable id — used in form + analytics
  name: "Professional",
  priceLabel: "₹19,999",         // shown on cards, table header, dropdown
  whatsappPrice: "₹19,999",      // injected into the WhatsApp message
  idealFor: "…",
  features: [ … ],               // bullet list on the card
  delivery: "5–7 working days",
  ctaLabel: "Choose Professional",
  featured: true,                // exactly one should be true (highlight card)
  comparison: { pages: "Up to 12", … },   // one key per COMPARISON_ROWS row
}
```

## Add/remove a comparison row

Edit `COMPARISON_ROWS` (`{ key, label }`), then add the same `key` to each
package's `comparison` object. `"—"` renders a dash, `"Included"` renders a
check icon, anything else renders as text.

## Pricing terms block

`PRICING_TERMS` lives in `lib/data/real-estate-content.ts`.

## Behaviour on selection

Clicking a package CTA opens the enquiry modal with that package pre-selected,
records `cta_source: "pricing-card"`, fires `package_selected`, and the
package-specific WhatsApp link sits under each CTA.
