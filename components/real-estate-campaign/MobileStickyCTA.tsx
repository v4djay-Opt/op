"use client";

import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS, whatsappLink } from "@/lib/site";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/data/real-estate-content";
import { trackEvent } from "@/lib/analytics";
import { useEnquiry } from "./EnquiryContext";

/**
 * Mobile-only sticky conversion bar. Hidden while the enquiry modal is open
 * so it never overlaps the dialog.
 */
export function MobileStickyCTA() {
  const { modalOpen, openModal } = useEnquiry();

  if (modalOpen) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-border bg-white/95 backdrop-blur-sm shadow-lg"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <a
          href={BUSINESS.phoneHref}
          onClick={() => trackEvent("phone_click", { cta_source: "sticky-cta" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-border text-xs font-semibold text-text transition-colors hover:bg-surface-alt"
        >
          <Phone className="h-4 w-4 text-accent" />
          Call Now
        </a>
        <a
          href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { cta_source: "sticky-cta" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#25d366]/40 bg-[#25d366]/10 text-xs font-semibold text-[#137a40] transition-colors hover:bg-[#25d366]/20"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <button
          onClick={() => openModal(undefined, "sticky-cta")}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-accent text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Get Quote
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
