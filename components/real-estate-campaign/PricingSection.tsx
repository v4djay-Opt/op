"use client";

import { useEffect, useRef } from "react";
import { Check, Clock, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING_PACKAGES, whatsappPackageMessage } from "@/lib/data/real-estate-pricing";
import { PRICING_TERMS } from "@/lib/data/real-estate-content";
import { whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { useEnquiry } from "./EnquiryContext";
import { PricingComparison } from "./PricingComparison";

export function PricingSection() {
  const { openModal } = useEnquiry();
  const viewedRef = useRef(false);

  /* pricing_view — once, when the section scrolls into view */
  useEffect(() => {
    const el = document.getElementById("pricing");
    if (!el || viewedRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !viewedRef.current) {
          viewedRef.current = true;
          trackEvent("pricing_view");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" className="scroll-mt-24 py-12 lg:py-20 px-4 bg-surface-alt">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="TRANSPARENT PRICING"
          title={
            <>
              Choose the Right Website for <em className="italic text-accent">Your Business</em>
            </>
          }
          description="One-time pricing with domain, hosting and support included for the first year. No hidden fees."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 items-start">
          {PRICING_PACKAGES.map((pkg, i) => (
            <FadeIn
              key={pkg.id}
              delay={i * 0.08}
              className={pkg.featured ? "md:order-none order-first" : ""}
            >
              <div
                className={`relative flex flex-col rounded-2xl p-6 h-full transition-shadow hover:shadow-card-hover ${
                  pkg.featured
                    ? "bg-accent text-white border-2 border-accent shadow-lg xl:-mt-4 xl:mb-4"
                    : "bg-white border border-border"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-highlight px-3 py-1 text-xs font-bold text-white border border-highlight whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <h3
                  className={`text-lg font-semibold font-display ${
                    pkg.featured ? "text-white" : "text-text"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    pkg.featured ? "text-white/70" : "text-muted"
                  }`}
                >
                  {pkg.idealFor}
                </p>

                <div className="mt-5 flex items-baseline gap-1">
                  <span
                    className={`text-3xl font-bold font-display ${
                      pkg.featured ? "text-white" : "text-text"
                    }`}
                  >
                    {pkg.priceLabel}
                  </span>
                </div>

                <ul
                  className={`mt-6 space-y-2.5 flex-1 text-sm ${
                    pkg.featured ? "text-white/90" : "text-text-secondary"
                  }`}
                >
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          pkg.featured ? "text-white" : "text-accent"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-5 flex items-center gap-2 text-xs ${
                    pkg.featured ? "text-white/70" : "text-muted"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  Delivery: {pkg.delivery}
                </div>

                <button
                  onClick={() => openModal(pkg.id, "pricing-card")}
                  className={`mt-5 block w-full text-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                    pkg.featured
                      ? "bg-white text-accent hover:bg-white/90"
                      : "border border-border text-text hover:bg-surface-alt"
                  }`}
                >
                  {pkg.ctaLabel}
                </button>

                <a
                  href={whatsappLink(whatsappPackageMessage(pkg))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { cta_source: "pricing-card", package: pkg.id })
                  }
                  className={`mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium transition-colors ${
                    pkg.featured ? "text-white/75 hover:text-white" : "text-muted hover:text-accent"
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Enquire about {pkg.name} on WhatsApp
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Detailed comparison */}
        <PricingComparison />

        {/* Terms */}
        <FadeIn>
          <div className="mt-10 rounded-2xl border border-border bg-white p-6 lg:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[1.5px] text-text mb-4">
              Pricing Terms
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              {PRICING_TERMS.map((term) => (
                <li key={term} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
