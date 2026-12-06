"use client";

/**
 * Campaign-page analytics bootstrap.
 *
 * Scripts (GTM/GA4/Ads/Meta Pixel) are injected sitewide by
 * components/seo/SiteAnalytics.tsx — mounted once in the root layout — so
 * this component only needs to capture campaign attribution and emit the
 * campaign page-view event. With no env vars configured, trackEvent()
 * calls are no-ops.
 */
import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";

export function CampaignAnalytics() {
  useEffect(() => {
    captureAttribution();
    trackEvent("campaign_page_view", { page: "real-estate-website-development" });
  }, []);

  return null;
}
