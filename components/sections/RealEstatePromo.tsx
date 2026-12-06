"use client";

import Link from "next/link";
import { ArrowRight, Building2, FileText, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const highlights = [
  {
    icon: Building2,
    title: "Property Websites",
    description: "Listing websites, project landing pages and portals for brokers, channel partners and builders.",
  },
  {
    icon: MessageCircle,
    title: "Enquiry & WhatsApp",
    description: "Lead capture, property enquiry management and WhatsApp integration built in.",
  },
  {
    icon: FileText,
    title: "Custom Applications",
    description: "Real estate CRM development, marketing tracking and business automation.",
  },
];

export function RealEstatePromo() {
  return (
    <section className="relative py-12 lg:py-20 px-4 overflow-hidden bg-surface-alt">
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          label="REAL ESTATE"
          title="Specialized Digital Solutions for Real Estate"
          description="Professional property websites, project landing pages and custom technology solutions for brokers, channel partners, builders and real estate developers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-10">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="flex flex-col h-full rounded-2xl bg-white border border-border p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-alt text-muted mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base lg:text-lg font-semibold text-text font-display mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center gap-4">
            <span className="inline-block rounded-full bg-accent/10 text-accent px-4 py-1.5 text-sm font-semibold">
              Website Packages Starting at ₹9,999
            </span>
            <Link
              href="/real-estate-website-development"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-glow"
            >
              Explore Real Estate Website Packages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
