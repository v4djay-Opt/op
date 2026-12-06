"use client";

import { ArrowRight, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { BUSINESS } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { useEnquiry } from "./EnquiryContext";

export function FinalCTA() {
  const { openModal } = useEnquiry();

  return (
    <section className="relative py-16 lg:py-24 px-4 overflow-hidden">
      {/* Dark green background — same treatment as site CTA banner */}
      <div className="absolute inset-0 bg-[#1a3c2e]" />
      <div
        className="absolute -top-24 -left-24 h-[400px] w-[400px] blob-1 pointer-events-none animate-blob-float"
        style={{ background: "rgba(255,255,255,0.04)" }}
      />
      <div
        className="absolute -bottom-16 -right-16 h-[320px] w-[320px] blob-2 pointer-events-none animate-blob-float-delayed"
        style={{ background: "rgba(255,255,255,0.03)" }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <FadeIn>
          <h2 className="text-[28px] lg:text-[40px] font-bold text-white/95 font-display leading-tight">
            Ready to Launch Your Real Estate Website?
          </h2>
          <p className="mt-4 text-base text-white/60 max-w-xl mx-auto leading-relaxed">
            Get a professional website tailored to your real estate business,
            with transparent pricing and dedicated technical support.
          </p>
          <div className="mt-5 inline-flex items-center rounded-full border border-[#c9a84c]/50 bg-[#c9a84c]/15 px-4 py-1.5">
            <span className="text-sm font-semibold text-[#e8c96a]">
              Packages Starting at ₹9,999
            </span>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openModal(undefined, "final-cta")}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1a3c2e] transition-all hover:bg-white/90 hover:shadow-lg"
            >
              Get My Website
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => trackEvent("phone_click", { cta_source: "final-cta" })}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Talk to Our Team
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
