/**
 * Campaign analytics helper.
 *
 * Fires events through whichever ad/analytics stack is configured — all calls
 * are no-ops when nothing is installed, so components can call them freely.
 *
 * Supported sinks (loaded by components/seo/CampaignAnalytics.tsx, gated by env):
 *   - Google Tag Manager        → window.dataLayer.push({ event, ... })
 *   - Google Analytics 4 / Ads  → window.gtag("event", ...)
 *   - Meta Pixel                → window.fbq("trackCustom", ...)
 *
 * NEVER send PII (name, email, phone) as event parameters.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type CampaignEvent =
  | "campaign_page_view"
  | "portfolio_view"
  | "portfolio_filter"
  | "portfolio_live_website_click"
  | "portfolio_preview"
  | "pricing_view"
  | "package_selected"
  | "enquiry_modal_open"
  | "lead_form_start"
  | "lead_form_submit_success"
  | "whatsapp_click"
  | "phone_click"
  | "faq_expand"
  /* Sitewide events (components/seo/SiteAnalytics.tsx, app/contact/page.tsx) */
  | "contact_form_submit_success"
  | "consultation_click"
  | "blog_cta_click"
  | "blog_to_service_click";

export function trackEvent(event: CampaignEvent, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    window.gtag?.("event", event, params);
    window.fbq?.("trackCustom", event, params);
  } catch {
    /* analytics must never break the page */
  }
}

/**
 * Fires the paid-ads lead conversion — call ONLY after the backend has
 * confirmed a successful enquiry submission.
 */
export function trackLeadConversion(packageId: string): void {
  if (typeof window === "undefined") return;
  try {
    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
    const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
    if (adsId && adsLabel) {
      window.gtag?.("event", "conversion", { send_to: `${adsId}/${adsLabel}` });
    }
    window.fbq?.("track", "Lead", { content_name: `real-estate-${packageId}` });
    trackEvent("lead_form_submit_success", { package: packageId });
  } catch {
    /* noop */
  }
}
