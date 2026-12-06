"use client";

/**
 * Sitewide analytics loader + interaction tracker.
 *
 * The only place GTM / GA4 gtag / Meta Pixel scripts are injected — mounted
 * once in the root layout. Scripts are only injected when the matching env
 * var is set; with no env vars this component renders nothing and
 * trackEvent() calls are no-ops.
 *
 *   NEXT_PUBLIC_GTM_ID               e.g. GTM-XXXXXXX  (preferred — loads GA4/Ads via GTM)
 *   NEXT_PUBLIC_GA_ID                e.g. G-XXXXXXX    (standalone GA4, used when no GTM)
 *   NEXT_PUBLIC_GOOGLE_ADS_ID        e.g. AW-XXXXXXXXX (gtag config + conversion send_to)
 *   NEXT_PUBLIC_META_PIXEL_ID        e.g. 1234567890
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL conversion label for lead_form_submit_success
 *
 * Events emitted here:
 *   dataLayer "page_view"            every pathname change (GTM trigger contract)
 *   gtag "page_view"                 subsequent SPA navigations only — the
 *                                    initial view is already sent by gtag('config')
 *   consultation_click               any link to /contact
 *   blog_cta_click                   /contact click originating on /blog*
 *   blog_to_service_click            service/industry/pricing click on /blog*
 *   whatsapp_click / phone_click     wa.me / tel: links — skipped on campaign
 *                                    paths, where components fire them explicitly
 */
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { isCampaignPath } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export function SiteAnalytics() {
  const pathname = usePathname();
  const firstRender = useRef(true);

  /* SPA page views — single listener on pathname so every route change is
   * captured exactly once. */
  useEffect(() => {
    const page_path = pathname + window.location.search;
    const page_title = document.title;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "page_view", page_path, page_title });
    const isFirst = firstRender.current;
    firstRender.current = false;
    if (!isFirst) {
      window.gtag?.("event", "page_view", { page_path, page_title });
      window.fbq?.("trackCustom", "page_view", { page_path });
    }
  }, [pathname]);

  /* Delegated click tracking — one listener covers the whole document. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");

      if (!isCampaignPath(pathname)) {
        if (/^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/.test(href)) {
          trackEvent("whatsapp_click", { cta_source: "site", page: pathname });
          return;
        }
        if (href.startsWith("tel:")) {
          trackEvent("phone_click", { cta_source: "site", page: pathname });
          return;
        }
      }
      if (href === "/contact" || href.startsWith("/contact#")) {
        trackEvent("consultation_click", { cta_source: "site", page: pathname });
        if (onBlog) trackEvent("blog_cta_click", { target: "/contact", page: pathname });
        return;
      }
      if (
        onBlog &&
        (/^\/services\//.test(href) ||
          /^\/industries\//.test(href) ||
          href === "/real-estate-website-development" ||
          href === "/pricing")
      ) {
        trackEvent("blog_to_service_click", { target: href, page: pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return (
    <>
      {/* Google Tag Manager */}
      {GTM_ID && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}

      {/* Standalone GA4 / Google Ads (skip when GTM is installed) */}
      {!GTM_ID && (GA_ID || ADS_ID) && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID || ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${GA_ID ? `gtag('config','${GA_ID}');` : ""}${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
          </Script>
        </>
      )}

      {/* Meta Pixel */}
      {PIXEL_ID && (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
          </Script>
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      )}
    </>
  );
}
