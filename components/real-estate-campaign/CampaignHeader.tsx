"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappLink } from "@/lib/site";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/data/real-estate-content";
import { trackEvent } from "@/lib/analytics";
import { useEnquiry } from "./EnquiryContext";

const navItems = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
];

export function CampaignHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-border shadow-sm" : ""
        }`}
        style={{ background: scrolled ? "#f0ede6" : "transparent" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center" aria-label="Optimax Studio — home">
              <Image
                src="/images/logo.png"
                alt="Optimax Studio"
                width={140}
                height={40}
                className="h-9 lg:h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative text-sm font-medium text-text-secondary transition-colors hover:text-text"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* CTAs + Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent("phone_click", { cta_source: "header" })}
                aria-label={`Call ${BUSINESS.phoneDisplay}`}
                className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-accent transition-colors hover:bg-surface-alt"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { cta_source: "header" })}
                aria-label="Chat on WhatsApp"
                className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-[#1e9e54] transition-colors hover:bg-surface-alt"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <button
                onClick={() => openModal(undefined, "header")}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow"
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-text transition-colors hover:bg-surface-alt"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu — mirrors the main site menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[60] overflow-y-auto lg:hidden"
            style={{ background: "#1e5040" }}
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-4">
              <Link href="/" onClick={closeMenu} className="flex items-center">
                <Image
                  src="/images/logo.png"
                  alt="Optimax Studio"
                  width={160}
                  height={46}
                  className="h-10 w-auto object-contain brightness-0 invert"
                  priority
                />
              </Link>
              <button
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex items-center justify-center rounded-full transition-colors hover:bg-white/10"
                style={{ width: 40, height: 40, border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <X className="h-5 w-5" style={{ color: "rgba(255,255,255,0.8)" }} />
              </button>
            </div>

            <nav className="flex flex-col px-6 pb-12">
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }} />
              {navItems.map((item) => (
                <div key={item.href} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block font-semibold font-display transition-opacity hover:opacity-70"
                    style={{ fontSize: 28, color: "#f5f0e8", padding: "22px 0" }}
                  >
                    {item.label}
                  </a>
                </div>
              ))}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block font-semibold font-display transition-opacity hover:opacity-70"
                  style={{ fontSize: 28, color: "#f5f0e8", padding: "22px 0" }}
                >
                  Main Website
                </Link>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }} />

              <div className="mt-8 flex flex-col gap-4">
                <button
                  onClick={() => {
                    closeMenu();
                    openModal(undefined, "header-mobile");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-opacity hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #c9a84c 0%, #e8c96a 100%)",
                    color: "#1a2e1a",
                    boxShadow: "0 4px 24px rgba(201, 168, 76, 0.38)",
                  }}
                >
                  Get Free Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="flex gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    onClick={() => trackEvent("phone_click", { cta_source: "header-mobile" })}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4" />
                    Call Us
                  </a>
                  <a
                    href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { cta_source: "header-mobile" })}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25d366]/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#25d366]/15"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
