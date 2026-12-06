"use client";

import { FEATURES, FEATURES_NOTE } from "@/lib/data/real-estate-content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 py-12 lg:py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="WHAT'S INCLUDED"
          title={
            <>
              Everything Your Real Estate <em className="italic text-accent">Website Needs</em>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {FEATURES.map((feature, i) => (
            <FadeIn key={feature.label} delay={(i % 4) * 0.06}>
              <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-white px-4 py-3.5 shadow-sm transition-all hover:border-accent/20 hover:shadow-card">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <feature.icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-text leading-snug">{feature.label}</span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <p className="mt-8 text-center text-sm text-muted max-w-2xl mx-auto leading-relaxed">
            {FEATURES_NOTE}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
