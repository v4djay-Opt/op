export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://optimaxstudio.com").replace(/\/+$/, "");

export const SITE_NAME = "Optimax Studio";

/** Business contact details — single source of truth for campaign pages. */
export const BUSINESS = {
  phoneDisplay: "+91 89570 79052",
  phoneHref: "tel:+918957079052",
  whatsappNumber: "918957079052",
  email: "hello@optimaxstudio.com",
  addressLines: ["104, GLS Crown Avenue", "Wazirpur Road, Gurugram — 122505"],
} as const;

/**
 * Owner-approved business achievements — the only verified figures
 * permitted in public-facing content. Figures represent the team's
 * cumulative work since 2019, not claims about the legal entity.
 */
export const BUSINESS_INFO = {
  brandName: "Optimax Studio",
  experienceSince: 2019,
  websitesDelivered: 250,
  websiteCountSuffix: "+",
  largeApplicationsDelivered: 8,
  applicationCountSuffix: "+",
  primaryExpertise: "Real Estate Technology",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Landing pages that render their own campaign-specific header/footer
 * instead of the global site chrome (see components/layout/Header|Footer).
 */
export const CAMPAIGN_PATHS = new Set(["/real-estate-website-development"]);

export function isCampaignPath(pathname: string | null): boolean {
  return !!pathname && CAMPAIGN_PATHS.has(pathname);
}
