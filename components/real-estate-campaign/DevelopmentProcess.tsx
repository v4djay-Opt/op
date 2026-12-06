"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/lib/data/real-estate-content";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DevelopmentProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-12 lg:py-20 px-4 bg-surface-alt">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="PROCESS"
          title={
            <>
              How Your Website <em className="italic text-accent">Gets Built</em>
            </>
          }
        />

        <div className="relative">
          {/* Desktop connecting line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] hidden lg:block h-[2px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          {/* Mobile connecting line */}
          <div className="absolute left-8 top-8 bottom-8 w-[2px] lg:hidden bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.1}>
                <div
                  className="flex lg:flex-col items-stretch lg:items-center gap-5 lg:text-center cursor-default h-full"
                  onMouseEnter={() => setActiveStep(i)}
                >
                  <div
                    className={`relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-bold font-display text-lg transition-all duration-500 ${
                      i === activeStep
                        ? "bg-accent text-white shadow-xl scale-110"
                        : "bg-white text-accent border-2 border-accent/20 shadow-md"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div
                    className={`relative flex-1 rounded-2xl border p-6 transition-all duration-500 group ${
                      i === activeStep
                        ? "bg-white border-accent/20 shadow-card-hover lg:-translate-y-2"
                        : "bg-white/70 border-border/60 shadow-card hover:border-accent/15 hover:shadow-card-hover hover:-translate-y-1"
                    }`}
                  >
                    <div
                      className={`absolute top-0 left-8 right-8 h-[2px] rounded-full transition-all duration-500 ${
                        i === activeStep ? "bg-accent" : "bg-transparent group-hover:bg-accent/30"
                      }`}
                    />
                    <h3
                      className={`text-base lg:text-lg font-semibold font-display mb-2 transition-colors duration-300 ${
                        i === activeStep ? "text-accent" : "text-text group-hover:text-accent"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
