"use client";

import { Zap, Shield, Clock, BarChart3 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Zap,
    title: "Working Since 2019",
    description:
      "Team experience across 250+ websites and 8+ large-scale applications.",
  },
  {
    icon: Clock,
    title: "Transparent Process",
    description:
      "Clear milestones, agreed timelines, and regular progress updates.",
  },
  {
    icon: Shield,
    title: "Dedicated Support",
    description:
      "Post-launch technical support according to your selected plan.",
  },
  {
    icon: BarChart3,
    title: "Business Focused",
    description:
      "Every decision is backed by data and aligned with your goals.",
  },
];

export function WhyOptimax() {
  return (
    <section className="relative py-[64px] lg:py-[120px] px-4">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Why Us"
          title={<>Why Choose <em className="italic text-accent">Optimax</em></>}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <FadeIn key={reason.title} delay={i * 0.1} className="h-full">
              <div className="group flex flex-col h-full rounded-2xl bg-white border border-border p-6 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1.5">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <reason.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-text font-display mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed flex-grow">
                  {reason.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
