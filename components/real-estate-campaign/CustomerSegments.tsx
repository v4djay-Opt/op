"use client";

import { SEGMENTS } from "@/lib/data/real-estate-content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CustomerSegments() {
  return (
    <section className="py-12 lg:py-20 px-4 bg-surface-alt">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="WHO WE BUILD FOR"
          title={
            <>
              Built for Every <em className="italic text-accent">Real Estate Business</em>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {SEGMENTS.map((segment, i) => (
            <FadeIn key={segment.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-white p-6 shadow-card transition-all hover:border-accent/20 hover:shadow-card-hover hover:-translate-y-1">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <segment.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text font-display">
                  {segment.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {segment.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
