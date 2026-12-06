"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { BUSINESS, whatsappLink } from "@/lib/site";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/data/real-estate-content";
import { trackEvent } from "@/lib/analytics";

/**
 * Lightweight campaign footer — same dark green branding as the global
 * footer, minus the newsletter and multi-column nav.
 */
export function CampaignFooter() {
  return (
    <footer className="relative bg-[#1e5040] border-t border-white/10 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center" aria-label="Optimax Studio — main website">
              <Image
                src="/images/logo.png"
                alt="Optimax Studio"
                width={140}
                height={40}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-xs">
              Premium real estate website development for brokers, channel
              partners, builders and developers across India.
            </p>
            <Link
              href="/"
              className="group inline-flex items-center gap-1 text-sm font-medium text-[#e8c96a] transition-colors hover:text-white"
            >
              Visit Main Website
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e8c96a] font-display">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#e8c96a]" />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-sm text-[#d0d8d0] transition-colors hover:text-white"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#e8c96a]" />
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => trackEvent("phone_click", { cta_source: "footer" })}
                  className="text-sm text-[#d0d8d0] transition-colors hover:text-white"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#e8c96a] mt-0.5" />
                <span className="text-sm text-[#d0d8d0] leading-relaxed">
                  104, GLS Crown Avenue, Wazirpur Road, Gurugram — 122505
                </span>
              </li>
            </ul>
          </div>

          {/* WhatsApp + legal */}
          <div className="space-y-4 md:text-right">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e8c96a] font-display">
              Quick Enquiry
            </h3>
            <div>
              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { cta_source: "footer" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366]/20 border border-[#25d366]/40 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#25d366]/30"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
            <ul className="space-y-2 md:pt-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-[#d0d8d0] transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-[#d0d8d0] transition-colors hover:text-white"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-sm text-[#e8c96a] font-mono tracking-wide">
            © 2026 Optimax Studio. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Real Estate Website Development — Campaign Landing Page
          </p>
        </div>
      </div>
    </footer>
  );
}
