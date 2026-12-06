"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "./EnquiryForm";
import { BUSINESS, whatsappLink } from "@/lib/site";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/data/real-estate-content";
import { trackEvent } from "@/lib/analytics";

export function LeadSection() {
  return (
    <section id="enquiry" className="scroll-mt-24 py-12 lg:py-20 px-4 bg-surface-alt">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="GET STARTED"
          title={
            <>
              Let&apos;s Build Your <em className="italic text-accent">Real Estate Website</em>
            </>
          }
          description="Tell us about your business and preferred package — our team will call you back with a clear plan and timeline."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Form */}
          <FadeIn className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-card">
              <EnquiryForm ctaSource="form-section" />
            </div>
          </FadeIn>

          {/* Direct contact options */}
          <FadeIn delay={0.15} className="lg:col-span-2">
            <div className="space-y-5">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent("phone_click", { cta_source: "form-section" })}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 transition-all hover:border-accent/20 hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text">Call Us Directly</div>
                  <div className="text-sm text-muted">{BUSINESS.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { cta_source: "form-section" })}
                className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-5 transition-all hover:bg-green-100"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-green-700">Chat on WhatsApp</div>
                  <div className="text-sm text-green-600">Usually replies within minutes</div>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5 transition-all hover:border-accent/20 hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text">Email Us</div>
                  <div className="text-sm text-muted">{BUSINESS.email}</div>
                </div>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
