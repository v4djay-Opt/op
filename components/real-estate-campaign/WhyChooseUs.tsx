"use client";

import { WHY_CHOOSE } from "@/lib/data/real-estate-content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="py-12 lg:py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="WHY OPTIMAX STUDIO"
          title={
            <>
              Your Real Estate <em className="italic text-accent">Website Development Partner</em>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {WHY_CHOOSE.map((item, i) => (
            <FadeIn key={item.title} delay={(i % 4) * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:border-accent/20 hover:shadow-card-hover hover:-translate-y-1">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text font-display leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
