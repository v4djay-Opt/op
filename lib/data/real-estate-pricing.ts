/**
 * Real estate campaign — pricing configuration (single source of truth).
 *
 * Used by: pricing cards, comparison table, enquiry form dropdown,
 * selected-package display, WhatsApp messages and analytics events.
 * Edit package details here only — never hardcode prices in components.
 */

export type PricingPackageId = "starter" | "professional" | "premium" | "enterprise";

export interface PricingPackage {
  id: PricingPackageId;
  name: string;
  /** Human-readable price shown on cards, e.g. "₹9,999" or "₹59,999 onwards". */
  priceLabel: string;
  /** Short price used inside WhatsApp messages. */
  whatsappPrice: string;
  idealFor: string;
  features: string[];
  delivery: string;
  ctaLabel: string;
  featured: boolean;
  /** Cell values for the detailed comparison table, keyed by COMPARISON_ROWS key. */
  comparison: Record<string, string>;
}

/** Rows shown in the detailed package comparison table (order = display order). */
export const COMPARISON_ROWS: { key: string; label: string }[] = [
  { key: "pages", label: "Standard website pages" },
  { key: "listings", label: "Initial property listings" },
  { key: "design", label: "Design type" },
  { key: "responsive", label: "Mobile responsive design" },
  { key: "domainHosting", label: "Domain & hosting (1 year)" },
  { key: "ssl", label: "SSL certificate" },
  { key: "propertyManagement", label: "Property listing management" },
  { key: "searchFilters", label: "Property search & filters" },
  { key: "adminPanel", label: "Admin dashboard" },
  { key: "leadManagement", label: "Lead management" },
  { key: "marketing", label: "Marketing integrations" },
  { key: "seo", label: "SEO" },
  { key: "backups", label: "Automated backups" },
  { key: "security", label: "Security configuration" },
  { key: "revisions", label: "Revision rounds" },
  { key: "support", label: "Technical support" },
  { key: "delivery", label: "Delivery timeline" },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    priceLabel: "₹9,999",
    whatsappPrice: "₹9,999",
    idealFor: "Individual brokers, agents and small real estate businesses.",
    features: [
      "Up to 5 standard website pages",
      "Up to 5 initial property listings",
      "Premium reusable website layout",
      "Static property listings",
      "Property detail pages",
      "Property image gallery",
      "Floor plans and amenities",
      "Brochure downloads",
      "RERA information section",
      "WhatsApp integration",
      "Click-to-call",
      "Lead enquiry form",
      "Google Maps integration",
      "Basic on-page SEO",
      "Mobile responsive design",
      "Standard domain for 1 year",
      "Standard hosting for 1 year",
      "SSL certificate",
      "1 revision round",
      "30 days technical support",
    ],
    delivery: "3–5 working days",
    ctaLabel: "Choose Starter",
    featured: false,
    comparison: {
      pages: "Up to 5",
      listings: "Up to 5",
      design: "Premium reusable layout",
      responsive: "Included",
      domainHosting: "Standard",
      ssl: "Included",
      propertyManagement: "Static listings",
      searchFilters: "—",
      adminPanel: "—",
      leadManagement: "Enquiry form",
      marketing: "—",
      seo: "Basic on-page SEO",
      backups: "—",
      security: "Standard",
      revisions: "1 round",
      support: "30 days",
      delivery: "3–5 working days",
    },
  },
  {
    id: "professional",
    name: "Professional",
    priceLabel: "₹19,999",
    whatsappPrice: "₹19,999",
    idealFor: "Channel partners, property dealers and consultants.",
    features: [
      "Up to 12 standard website pages",
      "Up to 20 initial property listings",
      "Semi-custom website design",
      "Dynamic property management",
      "Basic website admin dashboard",
      "Property search and filters",
      "Featured properties",
      "Property detail pages",
      "Basic lead management",
      "Site visit enquiries",
      "Brochure downloads",
      "Google Analytics setup",
      "Google Search Console setup",
      "Meta Pixel integration",
      "Google Ads conversion tracking",
      "Standard domain for 1 year",
      "Standard hosting for 1 year",
      "SSL certificate",
      "Automated backup setup",
      "2 revision rounds",
      "60 days technical support",
    ],
    delivery: "5–7 working days",
    ctaLabel: "Choose Professional",
    featured: true,
    comparison: {
      pages: "Up to 12",
      listings: "Up to 20",
      design: "Semi-custom design",
      responsive: "Included",
      domainHosting: "Standard",
      ssl: "Included",
      propertyManagement: "Dynamic",
      searchFilters: "Basic filters",
      adminPanel: "Basic",
      leadManagement: "Basic",
      marketing: "GA4, Search Console, Meta Pixel, Ads tracking",
      seo: "On-page + Search Console",
      backups: "Automated",
      security: "Standard",
      revisions: "2 rounds",
      support: "60 days",
      delivery: "5–7 working days",
    },
  },
  {
    id: "premium",
    name: "Premium",
    priceLabel: "₹34,999",
    whatsappPrice: "₹34,999",
    idealFor: "Builders, developers and established real estate agencies.",
    features: [
      "Up to 25 standard website pages",
      "Up to 50 initial property listings",
      "Custom website UI/UX",
      "Advanced website admin dashboard",
      "Dynamic project management",
      "Advanced property filters",
      "Ongoing and completed projects",
      "Blog management",
      "Team management",
      "Multiple office locations",
      "Advanced lead management",
      "Floor plans and amenities",
      "Project brochure management",
      "Analytics and advertising tracking",
      "Advanced technical SEO setup",
      "Advanced performance optimization",
      "Automated backup setup",
      "Standard domain for 1 year",
      "Suitable hosting for 1 year",
      "SSL certificate",
      "3 revision rounds",
      "90 days technical support",
    ],
    delivery: "7–12 working days",
    ctaLabel: "Choose Premium",
    featured: false,
    comparison: {
      pages: "Up to 25",
      listings: "Up to 50",
      design: "Custom UI/UX",
      responsive: "Included",
      domainHosting: "Standard domain + suitable hosting",
      ssl: "Included",
      propertyManagement: "Dynamic + project management",
      searchFilters: "Advanced filters",
      adminPanel: "Advanced",
      leadManagement: "Advanced",
      marketing: "Analytics + advertising tracking",
      seo: "Advanced technical SEO",
      backups: "Automated",
      security: "Advanced",
      revisions: "3 rounds",
      support: "90 days",
      delivery: "7–12 working days",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceLabel: "₹59,999 onwards",
    whatsappPrice: "₹59,999 onwards",
    idealFor: "Large developers and real estate companies.",
    features: [
      "Up to 40 standard website pages",
      "Up to 100 initial property listings",
      "Advanced custom UI/UX",
      "Advanced property management",
      "Advanced project management",
      "Advanced website admin dashboard",
      "Role-based admin access",
      "Multi-location management",
      "Advanced lead management",
      "Standard supported CRM integration",
      "Advanced technical SEO setup",
      "Advanced security configuration",
      "Performance optimization",
      "Automated backup setup",
      "Standard domain for 1 year",
      "Suitable hosting for 1 year",
      "SSL certificate",
      "4 revision rounds",
      "180 days technical support",
    ],
    delivery: "15–25 working days",
    ctaLabel: "Request Proposal",
    featured: false,
    comparison: {
      pages: "Up to 40",
      listings: "Up to 100",
      design: "Advanced custom UI/UX",
      responsive: "Included",
      domainHosting: "Standard domain + suitable hosting",
      ssl: "Included",
      propertyManagement: "Advanced + project management",
      searchFilters: "Advanced filters",
      adminPanel: "Advanced + role-based access",
      leadManagement: "Advanced + CRM integration",
      marketing: "Analytics + advertising tracking",
      seo: "Advanced technical SEO",
      backups: "Automated",
      security: "Advanced configuration",
      revisions: "4 rounds",
      support: "180 days",
      delivery: "15–25 working days",
    },
  },
];

/** Value used in the enquiry form when the visitor needs help choosing. */
export const CONSULTATION_OPTION = { id: "not-sure", label: "Not Sure — Need Consultation" } as const;

/** Options for the enquiry form "Preferred Package" dropdown. */
export const PACKAGE_OPTIONS: { id: string; label: string }[] = [
  ...PRICING_PACKAGES.map((p) => ({ id: p.id, label: `${p.name} — ${p.priceLabel}` })),
  { id: CONSULTATION_OPTION.id, label: CONSULTATION_OPTION.label },
];

export function getPackage(id: string): PricingPackage | undefined {
  return PRICING_PACKAGES.find((p) => p.id === id);
}

export function packageLabel(id: string): string {
  return PACKAGE_OPTIONS.find((o) => o.id === id)?.label ?? id;
}

/** Package-specific WhatsApp enquiry text (URL-encoded by whatsappLink). */
export function whatsappPackageMessage(pkg: PricingPackage): string {
  return `Hi Optimax Studio, I am interested in your ${pkg.name} real estate website package priced at ${pkg.whatsappPrice}. Please share more details.`;
}
